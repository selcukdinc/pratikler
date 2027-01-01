// Üyelerin soru önerileri ve yöneticiyle yazışmaları: /api/oneriler, /api/yazismalar.
// Misafirler bu uçları kullanamaz. Kullanıcı metinleri düz metin olarak saklanır.

import { Hono, type Context } from "hono";
import {
  GUNLUK_MESAJ, GUNLUK_ONERI, konuHatasi, mesajHatasi, oneriHatasi,
  type Okunmamis, type Oneri, type OneriGirdi, type Yazisma, type YazismaMesaji, type YazismaOzeti,
} from "../shared/sosyal";
import type { Env } from "./session";
import { pid, pratikKoku } from "./pratik";
import { yoneticiyeIlet } from "./eposta";

type C = Context<Env>;
const GUN = 24 * 60 * 60 * 1000;

const sosyal = new Hono<Env>();

sosyal.use("*", async (c, next) => {
  if (c.get("me")?.kind !== "member") return c.json({ error: "Bunun için giriş yapmalısın." }, 401);
  await next();
});

async function govde<T>(c: C): Promise<Partial<T>> {
  const b = await c.req.json<T>().catch(() => null);
  return b && typeof b === "object" ? b : {};
}

// Yöneticiye e-posta kopyası; cevabı bekletmez, gönderilemezse yalnızca günlüğe yazılır
function yoneticiyeBildir(c: C, i: { konu: string; metin: string; yol: string }) {
  const me = c.get("me")!;
  if (me.role === "admin") return;
  const pratik = c.get("pratik")?.ad ?? "Pratikler";
  const kim = me.displayName && me.username && me.displayName !== me.username ? `${me.displayName} (@${me.username})` : `@${me.username ?? me.id}`;
  const gonder = yoneticiyeIlet(c.env, {
    konu: `[${pratik}] ${i.konu}`,
    metin: `${kim}${me.email ? ` <${me.email}>` : ""} · ${pratik}\n\n${i.metin}`,
    baglanti: `${pratikKoku(c)}${i.yol}`,
    yanitla: me.email,
  }).catch((e) => console.log(`[eposta] yönetici iletisi gönderilemedi: ${String(e)}`));
  try {
    c.executionCtx.waitUntil(gonder);
  } catch {
    // executionCtx yoksa (testler) gönderim kendi hızında sürer
  }
}

export const susturuldu = (mutedUntil: number | null) => !!mutedUntil && mutedUntil > Date.now();

// ---- Öneriler ----

export type OneriSatiri = {
  id: string; topic_id: string; topic_title: string; practice_id: string; type: Oneri["type"]; prompt: string; payload: string; answer: string;
  explanation: string; show_name: number; status: Oneri["status"]; admin_note: string | null; question_id: string | null;
  created_at: number; decided_at: number | null; user_unread: number;
};

export const ONERI_SQL = `SELECT s.*, t.title AS topic_title, t.practice_id FROM suggestions s JOIN topics t ON t.id = s.topic_id`;

export function oneriSatiri(r: OneriSatiri): Oneri {
  return {
    id: r.id, topicId: r.topic_id, topicTitle: r.topic_title, pratik: r.practice_id, type: r.type, prompt: r.prompt,
    choices: (JSON.parse(r.payload) as { choices?: string[] }).choices ?? [],
    answer: JSON.parse(r.answer), explanation: r.explanation, showName: r.show_name === 1, status: r.status,
    adminNote: r.admin_note, questionId: r.question_id, createdAt: r.created_at, decidedAt: r.decided_at,
    unread: r.user_unread === 1,
  };
}

sosyal.get("/oneriler", async (c) => {
  const { results } = await c.env.DB.prepare(`${ONERI_SQL} WHERE s.user_id = ? AND t.practice_id = ? ORDER BY s.created_at DESC LIMIT 100`)
    .bind(c.get("me")!.id, pid(c))
    .all<OneriSatiri>();
  return c.json(results.map(oneriSatiri));
});

// Listeyi görünce kararlar okunmuş sayılır
sosyal.post("/oneriler/okundu", async (c) => {
  await c.env.DB.prepare("UPDATE suggestions SET user_unread = 0 WHERE user_id = ? AND user_unread = 1").bind(c.get("me")!.id).run();
  return c.json({ ok: true });
});

sosyal.post("/oneriler", async (c) => {
  const me = c.get("me")!;
  if (susturuldu(me.mutedUntil)) return c.json({ error: "Hesabın şu an öneri gönderemiyor. Sorun olduğunu düşünüyorsan yöneticiye yaz." }, 403);
  const g = await govde<OneriGirdi>(c);
  const h = oneriHatasi(g);
  if (h) return c.json({ error: h }, 400);
  const db = c.env.DB;
  if (!(await db.prepare("SELECT 1 FROM topics WHERE id = ? AND practice_id = ?").bind(g.topicId, pid(c)).first())) return c.json({ error: "Böyle bir konu yok." }, 400);
  const id = crypto.randomUUID();
  const kapali = g.type !== "code";
  // Günlük sınır ekleme ile aynı sorguda: aynı anda gelen istekler sınırı aşamaz
  const r = await db.prepare(
    `INSERT INTO suggestions (id, user_id, topic_id, type, prompt, payload, answer, explanation, show_name, created_at)
     SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10
     WHERE (SELECT COUNT(*) FROM suggestions WHERE user_id = ?2 AND created_at > ?10 - ${GUN}) < ${GUNLUK_ONERI}`,
  ).bind(
    id, me.id, g.topicId, g.type, g.prompt!.trim(),
    JSON.stringify(g.type === "mcq" ? { choices: g.choices!.map((x) => x.trim()) } : g.type === "fill" ? { blanks: (g.answer as { blanks: string[][] }).blanks.length } : {}),
    JSON.stringify(kapali ? g.answer : {}), g.explanation!.trim(), g.showName ? 1 : 0, Date.now(),
  ).run();
  if (!r.meta.changes) return c.json({ error: `Günde en fazla ${GUNLUK_ONERI} soru önerebilirsin. Yarın tekrar dene.` }, 429);
  yoneticiyeBildir(c, {
    konu: "Yeni soru önerisi",
    metin: [g.prompt!.trim(), ...(g.type === "mcq" ? g.choices!.map((x, i) => `${"ABCDEFGH"[i]}) ${x.trim()}`) : []), "", `Açıklama: ${g.explanation!.trim()}`].join("\n"),
    yol: "/yonetim/oneriler",
  });
  return c.json({ id });
});

// ---- Yazışmalar ----

type YazismaSatiri = {
  id: string; subject: string; status: "open" | "closed"; created_at: number; updated_at: number; user_unread: number;
  admin_unread: number; username?: string | null;
};

export const yazismaOzeti = (r: YazismaSatiri, panel = false): YazismaOzeti => ({
  id: r.id, subject: r.subject, status: r.status, createdAt: r.created_at, updatedAt: r.updated_at,
  unread: (panel ? r.admin_unread : r.user_unread) === 1,
  ...(panel ? { username: r.username ?? null } : {}),
});

export async function mesajlar(db: D1Database, id: string): Promise<YazismaMesaji[]> {
  const { results } = await db.prepare("SELECT id, from_admin, body, created_at FROM thread_messages WHERE thread_id = ? ORDER BY id")
    .bind(id)
    .all<{ id: number; from_admin: number; body: string; created_at: number }>();
  return results.map((m) => ({ id: m.id, yonetici: m.from_admin === 1, body: m.body, createdAt: m.created_at }));
}

// Günlük sınır ekleme ile aynı sorguda: aynı anda gelen istekler sınırı aşamaz
const mesajEkle = (db: D1Database, yazisma: string, userId: string, body: string, simdi: number) =>
  db.prepare(
    `INSERT INTO thread_messages (thread_id, body, created_at) SELECT ?1, ?2, ?3
     WHERE (SELECT COUNT(*) FROM thread_messages m JOIN threads t ON t.id = m.thread_id
            WHERE t.user_id = ?4 AND m.from_admin = 0 AND m.created_at > ?3 - ${GUN}) < ${GUNLUK_MESAJ}`,
  ).bind(yazisma, body, simdi, userId);

const COK_MESAJ = `Günde en fazla ${GUNLUK_MESAJ} mesaj gönderebilirsin. Yarın tekrar dene.`;

sosyal.get("/yazismalar", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT * FROM threads WHERE user_id = ? ORDER BY updated_at DESC LIMIT 100")
    .bind(c.get("me")!.id)
    .all<YazismaSatiri>();
  return c.json(results.map((r) => yazismaOzeti(r)));
});

sosyal.post("/yazismalar", async (c) => {
  const me = c.get("me")!;
  const b = await govde<{ subject: string; body: string }>(c);
  const h = konuHatasi(b.subject) ?? mesajHatasi(b.body);
  if (h) return c.json({ error: h }, 400);
  const id = crypto.randomUUID();
  const simdi = Date.now();
  const r = await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO threads (id, user_id, subject, created_at, updated_at) VALUES (?, ?, ?, ?, ?)").bind(
      id, me.id, b.subject!.trim(), simdi, simdi,
    ),
    mesajEkle(c.env.DB, id, me.id, b.body!.trim(), simdi),
    // Sınıra takıldıysa mesajsız yazışma kalmaz
    c.env.DB.prepare("DELETE FROM threads WHERE id = ?1 AND NOT EXISTS (SELECT 1 FROM thread_messages WHERE thread_id = ?1)").bind(id),
  ]);
  if (!r[1]!.meta.changes) return c.json({ error: COK_MESAJ }, 429);
  yoneticiyeBildir(c, { konu: `Yeni mesaj: ${b.subject!.trim()}`, metin: b.body!.trim(), yol: `/yonetim/mesajlar/${id}` });
  return c.json({ id });
});

// Açınca okunmuş sayılır
sosyal.get("/yazismalar/:id", async (c) => {
  const db = c.env.DB;
  const r = await db.prepare("SELECT * FROM threads WHERE id = ? AND user_id = ?").bind(c.req.param("id"), c.get("me")!.id).first<YazismaSatiri>();
  if (!r) return c.json({ error: "yazışma bulunamadı" }, 404);
  if (r.user_unread) await db.prepare("UPDATE threads SET user_unread = 0 WHERE id = ?").bind(r.id).run();
  return c.json<Yazisma>({ ...yazismaOzeti(r), unread: false, mesajlar: await mesajlar(db, r.id) });
});

sosyal.post("/yazismalar/:id", async (c) => {
  const me = c.get("me")!;
  const db = c.env.DB;
  const b = await govde<{ body: string }>(c);
  const h = mesajHatasi(b.body);
  if (h) return c.json({ error: h }, 400);
  const r = await db.prepare("SELECT id, status, subject FROM threads WHERE id = ? AND user_id = ?").bind(c.req.param("id"), me.id).first<{ id: string; status: string; subject: string }>();
  if (!r) return c.json({ error: "yazışma bulunamadı" }, 404);
  if (r.status === "closed") return c.json({ error: "Bu yazışma kapatıldı. Yeni bir mesaj başlatabilirsin." }, 409);
  const simdi = Date.now();
  const e = await mesajEkle(db, r.id, me.id, b.body!.trim(), simdi).run();
  if (!e.meta.changes) return c.json({ error: COK_MESAJ }, 429);
  await db.prepare("UPDATE threads SET updated_at = ?, admin_unread = 1 WHERE id = ?").bind(simdi, r.id).run();
  yoneticiyeBildir(c, { konu: `Cevap: ${r.subject}`, metin: b.body!.trim(), yol: `/yonetim/mesajlar/${r.id}` });
  return c.json({ ok: true });
});

// Menüdeki sayaç
export async function okunmamisSayilari(db: D1Database, id: string): Promise<Okunmamis> {
  const r = await db.prepare(
    `SELECT (SELECT COUNT(*) FROM threads WHERE user_id = ?1 AND user_unread = 1) AS mesaj,
            (SELECT COUNT(*) FROM suggestions WHERE user_id = ?1 AND user_unread = 1) AS oneri`,
  )
    .bind(id)
    .first<Okunmamis>();
  return { mesaj: r?.mesaj ?? 0, oneri: r?.oneri ?? 0 };
}

sosyal.get("/okunmamis", async (c) => c.json<Okunmamis>(await okunmamisSayilari(c.env.DB, c.get("me")!.id)));

export { sosyal };
