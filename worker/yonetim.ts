// Yönetim paneli API'si: /api/yonetim. Her istek yetkisiVar() ile, Cloudflare
// Access açıksa ayrıca Access belirteciyle kontrol edilir. Her değişiklik
// admin_log tablosuna yazılır.

import { Hono, type Context } from "hono";
import type { Me } from "../shared/api";
import {
  soruGirdisiHatasi, soruSutunlari,
  CLAUDE_ISTEK_EN_UZUN, yeniPratikHatasi, type AjanDurumu, type ClaudeIsi, type ClaudeIsGunlugu, type ClaudeOlayi, type ClaudeIsTuru, type PanelPratik, type YeniPratikGirdi,
  type PanelAyarlar, type PanelKayit, type PanelPano, type PanelKullanici, type PanelOzet, type PanelSoru, type SoruGirdi,
} from "../shared/yonetim";
import type { PanelOneri, Yazisma } from "../shared/sosyal";
import { accessAcik, accessEposta } from "./access";
import { bildirimGonder } from "./eposta";
import { ONERI_SQL, mesajlar, oneriSatiri, yazismaOzeti, type OneriSatiri } from "./sosyal";
import type { Env } from "./session";
import { yetkisiVar, type Izin } from "./yetki";
import { pratikKosulu } from "./ortak";
import { pid, pratikKoku } from "./pratik";
import { PRATIKLER } from "../icerik/index";
import { IS_SQL, isSatiri, nabizOku } from "./claude";

type C = Context<Env>;

const yonetim = new Hono<Env>();

yonetim.use("*", async (c, next) => {
  const me = c.get("me");
  if (!yetkisiVar(me, "yonetim.giris")) return c.json({ error: "Bu sayfa için yetkin yok." }, 403);
  if (accessAcik(c.env)) {
    const eposta = await accessEposta(c.env, c.req.header("Cf-Access-Jwt-Assertion"));
    if (!eposta || eposta !== me!.email) return c.json({ error: "Cloudflare Access doğrulaması gerekli." }, 403);
  }
  await next();
});

// Belirli bir izin isteyen uç noktalar için
const izin = (i: Izin) => async (c: C, next: () => Promise<void>) => {
  if (!yetkisiVar(c.get("me"), i)) return c.json({ error: "Bu işlem için yetkin yok." }, 403);
  await next();
};

function kayit(c: C, action: string, target: string | null, detail?: unknown): D1PreparedStatement {
  return c.env.DB.prepare("INSERT INTO admin_log (user_id, action, target, detail, created_at) VALUES (?, ?, ?, ?, ?)").bind(
    c.get("me")!.id, action, target, detail === undefined ? null : JSON.stringify(detail), Date.now(),
  );
}

// Ayarlar pratik başınadır: "<pratik>:current_week" gibi
async function ayarlariOku(db: D1Database, pratik: string): Promise<PanelAyarlar> {
  const { results } = await db.prepare("SELECT key, value FROM settings WHERE key LIKE ?").bind(`${pratik}:%`).all<{ key: string; value: string }>();
  const m = new Map(results.map((r) => [r.key.slice(pratik.length + 1), r.value]));
  return {
    showOriginal: m.get("show_original") !== "0",
    currentWeek: Number(m.get("current_week") ?? 1),
    announcement: m.get("announcement") ?? "",
  };
}

// ---- Genel ----

yonetim.get("/ozet", async (c) => {
  const db = c.env.DB;
  const bu = pratikKosulu(pid(c));
  const s = await db.prepare(
    `SELECT COUNT(*) AS toplam,
            SUM(status = 'published' AND active = 1) AS yayinda,
            SUM(status = 'draft') AS taslak,
            SUM(status = 'published' AND active = 0) AS gizli,
            SUM(source = 'original') AS orijinal
     FROM questions q WHERE ${bu}`,
  ).first<PanelOzet["soru"]>();
  const u = await db.prepare(
    `SELECT SUM(kind = 'member') AS uye, SUM(kind = 'guest') AS misafir,
            (SELECT COUNT(*) FROM attempts a JOIN questions q ON q.id = a.question_id WHERE ${bu}) AS deneme FROM users`,
  ).first<{ uye: number; misafir: number; deneme: number }>();
  const k = await db.prepare(
    `SELECT (SELECT COUNT(*) FROM suggestions s JOIN topics t ON t.id = s.topic_id WHERE s.status = 'pending' AND ${pratikKosulu(pid(c), "t")}) AS oneri,
            (SELECT COUNT(*) FROM threads WHERE admin_unread = 1) AS mesaj`,
  ).first<{ oneri: number; mesaj: number }>();
  return c.json<PanelOzet>({
    bekleyenOneri: k?.oneri ?? 0,
    okunmamisMesaj: k?.mesaj ?? 0,
    ...(await ayarlariOku(db, pid(c))),
    soru: { toplam: s?.toplam ?? 0, yayinda: s?.yayinda ?? 0, taslak: s?.taslak ?? 0, gizli: s?.gizli ?? 0, orijinal: s?.orijinal ?? 0 },
    uye: u?.uye ?? 0,
    misafir: u?.misafir ?? 0,
    deneme: u?.deneme ?? 0,
  });
});

// Sekmelerdeki sayaçlar; çatıda bütün pratiklerin bekleyen önerileri
yonetim.get("/sayac", async (c) => {
  const r = await c.env.DB.prepare(
    `SELECT (SELECT COUNT(*) FROM suggestions s JOIN topics t ON t.id = s.topic_id WHERE s.status = 'pending' AND ${ONERI_KAPSAMI}) AS oneri,
            (SELECT COUNT(*) FROM threads WHERE admin_unread = 1) AS mesaj`,
  ).bind(oneriKapsami(c)).first<{ oneri: number; mesaj: number }>();
  return c.json({ oneri: r?.oneri ?? 0, mesaj: r?.mesaj ?? 0 });
});

const GUN_MS = 86_400_000;
const TR_FARK = 3 * 3_600_000;
const gunAdi = (ms: number) => new Date(ms + TR_FARK).toISOString().slice(0, 10);

yonetim.get("/pano", async (c) => {
  const db = c.env.DB;
  const bu = pratikKosulu(pid(c));
  const bugun = Math.floor((Date.now() + TR_FARK) / GUN_MS) * GUN_MS - TR_FARK;
  const bas = bugun - 6 * GUN_MS;
  const [g, y] = await db.batch([
    db.prepare(
      `SELECT date((a.created_at + ?) / 1000, 'unixepoch') AS gun, COUNT(*) AS deneme, SUM(a.correct) AS dogru
       FROM attempts a JOIN questions q ON q.id = a.question_id WHERE ${bu} AND a.created_at >= ? GROUP BY gun`,
    ).bind(TR_FARK, bas),
    db.prepare(
      `SELECT q.id, q.prompt, q.type, COUNT(a.id) AS deneme, SUM(a.correct = 0) AS yanlis
       FROM questions q JOIN attempts a ON a.question_id = q.id
       WHERE ${bu}
       GROUP BY q.id HAVING deneme >= 3 AND yanlis > 0
       ORDER BY CAST(yanlis AS REAL) / deneme DESC, deneme DESC LIMIT 5`,
    ),
  ]);
  const gunler = new Map((g!.results as { gun: string; deneme: number; dogru: number }[]).map((r) => [r.gun, r]));
  const gunluk = Array.from({ length: 7 }, (_, i) => {
    const gun = gunAdi(bas + i * GUN_MS);
    const r = gunler.get(gun);
    return { gun, deneme: r?.deneme ?? 0, dogru: r?.dogru ?? 0 };
  });
  return c.json<PanelPano>({
    gunluk,
    enCokYanlis: y!.results as PanelPano["enCokYanlis"],
  });
});

// ---- Pratikler (Faz 1): bütün pratiklerin durumu yan yana ----

yonetim.get("/pratikler", async (c) => {
  const db = c.env.DB;
  const hafta = Date.now() - 7 * GUN_MS;
  const [ayar, soru, d7, kisi, oneri] = await db.batch([
    db.prepare("SELECT key, value FROM settings WHERE key LIKE '%:current_week'"),
    db.prepare(
      `SELECT q.practice_id AS id,
              SUM(q.status = 'published' AND q.active = 1 AND q.yedek = 0
                  AND q.week <= COALESCE((SELECT CAST(value AS INTEGER) FROM settings WHERE key = q.practice_id || ':current_week'), 1)) AS soru,
              SUM(q.status = 'draft') AS taslak
       FROM questions q GROUP BY q.practice_id`,
    ),
    db.prepare(
      `SELECT q.practice_id AS id, COUNT(*) AS deneme7, COUNT(DISTINCT a.user_id) AS kisi7
       FROM attempts a JOIN questions q ON q.id = a.question_id WHERE a.created_at >= ? GROUP BY q.practice_id`,
    ).bind(hafta),
    db.prepare(
      `SELECT q.practice_id AS id, COUNT(DISTINCT a.user_id) AS kisi
       FROM attempts a JOIN questions q ON q.id = a.question_id GROUP BY q.practice_id`,
    ),
    db.prepare(
      `SELECT t.practice_id AS id, COUNT(*) AS oneri FROM suggestions s JOIN topics t ON t.id = s.topic_id
       WHERE s.status = 'pending' GROUP BY t.practice_id`,
    ),
  ]);
  const harita = <T,>(r: D1Result) => new Map((r.results as (T & { id: string })[]).map((x) => [x.id, x]));
  const hafta_ = new Map((ayar!.results as { key: string; value: string }[]).map((r) => [r.key.split(":")[0]!, Number(r.value)]));
  const s = harita<{ soru: number; taslak: number }>(soru!);
  const d = harita<{ deneme7: number; kisi7: number }>(d7!);
  const k = harita<{ kisi: number }>(kisi!);
  const o = harita<{ oneri: number }>(oneri!);
  return c.json<PanelPratik[]>(
    PRATIKLER.map((p) => ({
      id: p.id, ad: p.ad, alt: p.alt, yayinda: p.yayinda,
      acikUnite: hafta_.get(p.id) ?? 1, uniteSayisi: p.uniteler.at(-1)?.no ?? 0,
      soru: s.get(p.id)?.soru ?? 0, taslak: s.get(p.id)?.taslak ?? 0,
      deneme7: d.get(p.id)?.deneme7 ?? 0, kisi7: d.get(p.id)?.kisi7 ?? 0,
      kisi: k.get(p.id)?.kisi ?? 0, bekleyenOneri: o.get(p.id)?.oneri ?? 0,
    })),
  );
});

// ---- Claude'a iş (Faz 2): kuyruğa yazılır, yerel ajan alır ----
// Pratik adresinde işler o pratiğe aittir; çatı adresinde (pratikler.) kapsam "*" olur
// ve yeni pratik açma işleri buradan verilir.
const kapsam = (c: C) => c.get("pratik")?.id ?? "*";

yonetim.get("/claude", async (c) => {
  const { results } = await c.env.DB.prepare(`${IS_SQL} WHERE i.practice_id = ? ORDER BY i.created_at DESC LIMIT 50`)
    .bind(kapsam(c)).all<Parameters<typeof isSatiri>[0]>();
  return c.json<ClaudeIsi[]>(results.map(isSatiri));
});

async function isEkle(c: C, tur: ClaudeIsTuru, istek: string) {
  const id = crypto.randomUUID();
  const simdi = Date.now();
  await c.env.DB.batch([
    c.env.DB.prepare("INSERT INTO claude_isleri (id, practice_id, tur, istek, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(id, kapsam(c), tur, istek, c.get("me")!.id, simdi, simdi),
    kayit(c, `claude.${tur}`, id),
  ]);
  return c.json({ id });
}

yonetim.post("/claude", izin("soru.ekle"), async (c) => {
  if (!c.get("pratik")) return c.json({ error: "Çatı panelinden yalnızca yeni pratik açma işi verilir; bir pratiğe iş vermek için o pratiğin panelini kullan." }, 400);
  const b = await c.req.json<{ istek?: string }>().catch(() => ({}) as { istek?: string });
  const istek = typeof b.istek === "string" ? b.istek.trim() : "";
  if (istek.length < 10) return c.json({ error: "İsteği biraz daha açık yaz (en az 10 karakter)." }, 400);
  if (istek.length > CLAUDE_ISTEK_EN_UZUN) return c.json({ error: `İstek en fazla ${CLAUDE_ISTEK_EN_UZUN} karakter olabilir.` }, 400);
  return isEkle(c, "is", istek);
});

// Yeni pratik (yalnızca çatı panelinden). İstek JSON olarak saklanır; ajan Claude'a çevirir.
yonetim.post("/claude/pratik", izin("soru.ekle"), async (c) => {
  if (c.get("pratik")) return c.json({ error: "Yeni pratik pratikler.selcukdinc.dev panelinden açılır." }, 400);
  const g = await c.req.json<Partial<YeniPratikGirdi>>().catch(() => ({}) as Partial<YeniPratikGirdi>);
  const h = yeniPratikHatasi(g, PRATIKLER);
  if (h) return c.json({ error: h }, 400);
  const temiz: YeniPratikGirdi = {
    ad: g.ad!.trim(), id: g.id!, alt: g.alt!, onek: g.onek!, alan: g.alan!.trim(),
    kaynakKlasoru: g.kaynakKlasoru!.trim(), notlar: (g.notlar ?? "").trim(),
  };
  return isEkle(c, "pratik", JSON.stringify(temiz));
});

// Ajanı dene: Claude çalıştırılmaz; ajan makinesindeki claude, gh ve depo durumunu bildirir
yonetim.post("/claude/test", async (c) => isEkle(c, "test", "Ajan testi"));

yonetim.get("/ajan", async (c) =>
  c.json<AjanDurumu>({ anahtarTanimli: !!c.env.AJAN_TOKEN, nabiz: await nabizOku(c.env.DB) }),
);

// Bekleyen iş hemen iptal olur; çalışan işte durdurma istenir, ajan bir sonraki
// günlük gönderiminde (en geç birkaç saniye) görüp durur.
yonetim.post("/claude/:id/iptal", izin("soru.ekle"), async (c) => {
  const db = c.env.DB;
  const [bekleyen, calisan] = await db.batch([
    db.prepare("UPDATE claude_isleri SET durum = 'iptal', updated_at = ? WHERE id = ? AND practice_id = ? AND durum = 'bekliyor'")
      .bind(Date.now(), c.req.param("id"), kapsam(c)),
    db.prepare("UPDATE claude_isleri SET iptal_istendi = 1 WHERE id = ? AND practice_id = ? AND durum = 'calisiyor'")
      .bind(c.req.param("id"), kapsam(c)),
  ]);
  if (!bekleyen!.meta.changes && !calisan!.meta.changes) return c.json({ error: "Bekleyen ya da çalışan böyle bir iş yok." }, 404);
  return c.json({ ok: true });
});

// Canlı günlük: işin son hali ve "sonra" kimliğinden sonraki olaylar (en çok 500)
yonetim.get("/claude/:id/olaylar", async (c) => {
  const db = c.env.DB;
  const is = await db.prepare(`${IS_SQL} WHERE i.id = ? AND i.practice_id = ?`).bind(c.req.param("id"), kapsam(c))
    .first<Parameters<typeof isSatiri>[0] & { iptal_istendi: number }>();
  if (!is) return c.json({ error: "iş bulunamadı" }, 404);
  const sonra = Math.max(0, Number(c.req.query("sonra")) || 0);
  const { results } = await db.prepare("SELECT id, tur, metin, zaman FROM claude_is_olaylari WHERE is_id = ? AND id > ? ORDER BY id LIMIT 500")
    .bind(is.id, sonra).all<ClaudeOlayi>();
  return c.json<ClaudeIsGunlugu>({ is: isSatiri(is), iptalIstendi: is.iptal_istendi === 1, olaylar: results });
});

yonetim.post("/ayarlar", izin("ayar.duzenle"), async (c) => {
  const b = (await c.req.json<Partial<PanelAyarlar>>().catch(() => ({}))) as Partial<PanelAyarlar>;
  const once = await ayarlariOku(c.env.DB, pid(c));
  const sonra: PanelAyarlar = {
    showOriginal: typeof b.showOriginal === "boolean" ? b.showOriginal : once.showOriginal,
    currentWeek: b.currentWeek === undefined ? once.currentWeek : Number(b.currentWeek),
    announcement: typeof b.announcement === "string" ? b.announcement.trim() : once.announcement,
  };
  if (!Number.isInteger(sonra.currentWeek) || sonra.currentWeek < 1 || sonra.currentWeek > 14) {
    return c.json({ error: "Ünite 1 ile 14 arasında olmalı." }, 400);
  }
  if (sonra.announcement.length > 300) return c.json({ error: "Duyuru en fazla 300 karakter olabilir." }, 400);

  const yaz = (k: string, v: string) =>
    c.env.DB.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(`${pid(c)}:${k}`, v);
  const degisen = Object.fromEntries(
    (Object.keys(sonra) as (keyof PanelAyarlar)[]).filter((k) => sonra[k] !== once[k]).map((k) => [k, sonra[k]]),
  );
  if (Object.keys(degisen).length === 0) return c.json(sonra);
  await c.env.DB.batch([
    yaz("show_original", sonra.showOriginal ? "1" : "0"),
    yaz("current_week", String(sonra.currentWeek)),
    yaz("announcement", sonra.announcement),
    kayit(c, "ayar", pid(c), degisen),
  ]);
  return c.json(sonra);
});

// ---- Sorular ----

yonetim.get("/konular", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT id, title, week FROM topics WHERE practice_id = ? ORDER BY week, sort").bind(pid(c)).all();
  return c.json(results);
});

type SoruSatiri = {
  id: string; topic_id: string; week: number; type: PanelSoru["type"]; source: PanelSoru["source"]; prompt: string;
  payload: string; answer: string; explanation: string | null; difficulty: number; source_ref: string | null;
  status: PanelSoru["status"]; active: number; updated_at: number | null; yedek: number; deneme: number; dogru: number;
};

const SORU_SQL = `SELECT q.id, q.topic_id, q.week, q.type, q.source, q.prompt, q.payload, q.answer, q.explanation,
                         q.difficulty, q.source_ref, q.status, q.active, q.updated_at, q.yedek,
                         COUNT(a.id) AS deneme, COALESCE(SUM(a.correct), 0) AS dogru
                  FROM questions q JOIN topics t ON t.id = q.topic_id
                  LEFT JOIN attempts a ON a.question_id = q.id`;

function panelSoru(r: SoruSatiri): PanelSoru {
  return {
    id: r.id,
    topicId: r.topic_id,
    week: r.week,
    type: r.type,
    source: r.source,
    prompt: r.prompt,
    explanation: r.explanation ?? "",
    difficulty: r.difficulty,
    sourceRef: r.source_ref ?? "",
    choices: (JSON.parse(r.payload) as { choices?: string[] }).choices ?? [],
    answer: JSON.parse(r.answer),
    status: r.status,
    active: r.active === 1,
    updatedAt: r.updated_at,
    yedek: r.yedek === 1,
    deneme: r.deneme,
    dogru: r.dogru,
  };
}

yonetim.get("/sorular", async (c) => {
  const q = c.req.query();
  const kosul: string[] = [pratikKosulu(pid(c))];
  const deger: (string | number)[] = [];
  if (q.konu) (kosul.push("q.topic_id = ?"), deger.push(q.konu));
  if (q.hafta) (kosul.push("q.week = ?"), deger.push(Number(q.hafta)));
  if (q.kaynak) (kosul.push("q.source = ?"), deger.push(q.kaynak));
  if (q.durum === "taslak") kosul.push("q.status = 'draft'");
  if (q.durum === "yayinda") kosul.push("q.status = 'published' AND q.active = 1");
  if (q.durum === "gizli") kosul.push("q.status = 'published' AND q.active = 0");
  if (q.ara) (kosul.push("(q.id LIKE ? OR q.prompt LIKE ?)"), deger.push(`%${q.ara}%`, `%${q.ara}%`));
  const sql = `${SORU_SQL}${kosul.length ? ` WHERE ${kosul.join(" AND ")}` : ""}
               GROUP BY q.id ORDER BY q.week, t.sort, q.difficulty, q.rowid`;
  const { results } = await c.env.DB.prepare(sql).bind(...deger).all<SoruSatiri>();
  return c.json(results.map(panelSoru));
});

yonetim.get("/sorular/:id", async (c) => {
  const r = await c.env.DB.prepare(`${SORU_SQL} WHERE q.id = ? AND ${pratikKosulu(pid(c))} GROUP BY q.id`).bind(c.req.param("id")).first<SoruSatiri>();
  return r ? c.json(panelSoru(r)) : c.json({ error: "soru bulunamadı" }, 404);
});

async function girdiOku(c: C): Promise<{ g: SoruGirdi; week: number } | { hata: string }> {
  const g = (await c.req.json<Partial<SoruGirdi>>().catch(() => ({}))) as Partial<SoruGirdi>;
  const hata = soruGirdisiHatasi(g);
  if (hata) return { hata };
  const konu = await c.env.DB.prepare("SELECT week FROM topics WHERE id = ? AND practice_id = ?").bind(g.topicId, pid(c)).first<{ week: number }>();
  if (!konu) return { hata: "Böyle bir konu yok." };
  return { g: { ...(g as SoruGirdi), prompt: g.prompt!.trim(), explanation: g.explanation!.trim(), sourceRef: g.sourceRef!.trim() }, week: konu.week };
}

yonetim.post("/sorular", izin("soru.ekle"), async (c) => {
  const o = await girdiOku(c);
  if ("hata" in o) return c.json({ error: o.hata }, 400);
  const { g, week } = o;
  const id = `${pid(c)}-p-${crypto.randomUUID().slice(0, 8)}`;
  const { payload, answer } = soruSutunlari(g);
  const me = c.get("me")!;
  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref,
                              status, active, created_by, updated_at, updated_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(id, pid(c), g.topicId, week, g.type, g.source, g.prompt, payload, answer, g.explanation, g.difficulty, g.sourceRef || null,
      g.status, g.active ? 1 : 0, me.id, Date.now(), me.id),
    kayit(c, "soru.ekle", id, { durum: g.status }),
  ]);
  return c.json({ id });
});

// Kendi eklediği soruyu düzenleme gibi kurallar RBAC'de bu fonksiyona eklenir
async function duzenleyebilir(c: C, id: string): Promise<boolean> {
  const me: Me | null = c.get("me");
  return yetkisiVar(me, "soru.duzenle") && !!(await c.env.DB.prepare("SELECT 1 FROM questions WHERE id = ? AND practice_id = ?").bind(id, pid(c)).first());
}

yonetim.put("/sorular/:id", async (c) => {
  const id = c.req.param("id");
  if (!(await duzenleyebilir(c, id))) return c.json({ error: "soru bulunamadı" }, 404);
  const o = await girdiOku(c);
  if ("hata" in o) return c.json({ error: o.hata }, 400);
  const { g, week } = o;
  const { payload, answer } = soruSutunlari(g);
  const me = c.get("me")!;
  await c.env.DB.batch([
    c.env.DB.prepare(
      `UPDATE questions SET topic_id = ?, week = ?, type = ?, source = ?, prompt = ?, payload = ?, answer = ?, explanation = ?,
                            difficulty = ?, source_ref = ?, status = ?, active = ?, updated_at = ?, updated_by = ?
       WHERE id = ?`,
    ).bind(g.topicId, week, g.type, g.source, g.prompt, payload, answer, g.explanation, g.difficulty, g.sourceRef || null,
      g.status, g.active ? 1 : 0, Date.now(), me.id, id),
    kayit(c, "soru.duzenle", id),
  ]);
  return c.json({ id });
});

// Listeden tek tıkla gizle / göster, taslak / yayında
yonetim.post("/sorular/:id/durum", async (c) => {
  const id = c.req.param("id");
  if (!(await duzenleyebilir(c, id))) return c.json({ error: "soru bulunamadı" }, 404);
  const b = (await c.req.json<{ active?: boolean; status?: string }>().catch(() => ({}))) as { active?: boolean; status?: string };
  const set: string[] = [];
  const deger: (string | number)[] = [];
  if (typeof b.active === "boolean") (set.push("active = ?"), deger.push(b.active ? 1 : 0));
  if (b.status === "draft" || b.status === "published") (set.push("status = ?"), deger.push(b.status));
  if (!set.length) return c.json({ error: "değişiklik yok" }, 400);
  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE questions SET ${set.join(", ")}, updated_at = ?, updated_by = ? WHERE id = ?`).bind(
      ...deger, Date.now(), c.get("me")!.id, id,
    ),
    kayit(c, "soru.durum", id, b),
  ]);
  return c.json({ ok: true });
});

// ---- Kullanıcılar ----

yonetim.get("/kullanicilar", izin("kullanici.yonet"), async (c) => {
  const ara = c.req.query("ara")?.toLowerCase();
  const { results } = await c.env.DB.prepare(
    `SELECT u.id, u.username, u.email, u.role, u.public_profile, u.created_at, u.muted_until, COUNT(a.id) AS deneme,
            (SELECT group_concat(practice_id) FROM akademisyen_alanlari aa WHERE aa.user_id = u.id) AS alanlar
     FROM users u LEFT JOIN attempts a ON a.user_id = u.id
     WHERE u.kind = 'member'${ara ? " AND (u.username LIKE ?1 OR u.email LIKE ?1)" : ""}
     GROUP BY u.id ORDER BY u.created_at DESC LIMIT 200`,
  )
    .bind(...(ara ? [`%${ara}%`] : []))
    .all<{
      id: string; username: string; email: string | null; role: string; public_profile: number; created_at: number;
      muted_until: number | null; deneme: number; alanlar: string | null;
    }>();
  return c.json<PanelKullanici[]>(
    results.map((r) => ({
      id: r.id, username: r.username, email: r.email, role: r.role, publicProfile: r.public_profile === 1,
      createdAt: r.created_at, deneme: r.deneme, mutedUntil: r.muted_until, alanlar: r.alanlar ? r.alanlar.split(",").sort() : [],
    })),
  );
});

yonetim.post("/kullanicilar/:id/rol", izin("kullanici.yonet"), async (c) => {
  const id = c.req.param("id");
  const { role } = (await c.req.json<{ role?: string }>().catch(() => ({}))) as { role?: string };
  if (role !== "user" && role !== "admin" && role !== "akademisyen") return c.json({ error: "Rol geçersiz." }, 400);
  // Kendini yöneticilikten çıkarıp panele kilitlenmeyi önler
  if (id === c.get("me")!.id && role !== "admin") return c.json({ error: "Kendi yönetici rolünü kaldıramazsın." }, 400);
  const u = await c.env.DB.prepare("SELECT username FROM users WHERE id = ? AND kind = 'member'").bind(id).first<{ username: string }>();
  if (!u) return c.json({ error: "kullanıcı bulunamadı" }, 404);
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET role = ? WHERE id = ?").bind(role, id),
    kayit(c, "kullanici.rol", u.username, { role }),
  ]);
  return c.json({ ok: true });
});

// Akademisyenin alanları: verilen liste olduğu gibi yazılır (eklenen ve çıkarılanlar işlem
// kaydına geçer). Rol akademisyen değilken de saklanır ama etkisizdir.
yonetim.put("/kullanicilar/:id/alanlar", izin("kullanici.yonet"), async (c) => {
  const id = c.req.param("id");
  const { alanlar } = (await c.req.json<{ alanlar?: unknown }>().catch(() => ({}))) as { alanlar?: unknown };
  const gecerli = new Set(PRATIKLER.map((p) => p.id));
  if (!Array.isArray(alanlar) || alanlar.length > 50 || !alanlar.every((a) => typeof a === "string" && gecerli.has(a))) {
    return c.json({ error: "Alan listesi geçersiz." }, 400);
  }
  const db = c.env.DB;
  const u = await db.prepare("SELECT username FROM users WHERE id = ? AND kind = 'member'").bind(id).first<{ username: string }>();
  if (!u) return c.json({ error: "kullanıcı bulunamadı" }, 404);
  const { results } = await db.prepare("SELECT practice_id FROM akademisyen_alanlari WHERE user_id = ?").bind(id).all<{ practice_id: string }>();
  const eski = new Set(results.map((r) => r.practice_id));
  const yeni = new Set(alanlar as string[]);
  const eklenen = [...yeni].filter((a) => !eski.has(a));
  const cikan = [...eski].filter((a) => !yeni.has(a));
  if (!eklenen.length && !cikan.length) return c.json({ alanlar: [...yeni].sort() });
  const simdi = Date.now();
  await db.batch([
    ...cikan.map((a) => db.prepare("DELETE FROM akademisyen_alanlari WHERE user_id = ? AND practice_id = ?").bind(id, a)),
    ...eklenen.map((a) => db.prepare("INSERT INTO akademisyen_alanlari (user_id, practice_id, atayan, created_at) VALUES (?, ?, ?, ?)").bind(id, a, c.get("me")!.id, simdi)),
    kayit(c, "kullanici.alan", u.username, { eklenen, cikan }),
  ]);
  return c.json({ alanlar: [...yeni].sort() });
});

// Susturma: gün sayısı kadar, -1 kalıcı, 0 kaldırır. Susturulan kullanıcı öneri gönderemez.
yonetim.post("/kullanicilar/:id/sustur", izin("kullanici.yonet"), async (c) => {
  const id = c.req.param("id");
  const { gun } = (await c.req.json<{ gun?: number }>().catch(() => ({}))) as { gun?: number };
  if (typeof gun !== "number" || !Number.isInteger(gun) || gun < -1 || gun > 365) return c.json({ error: "Süre geçersiz." }, 400);
  if (id === c.get("me")!.id) return c.json({ error: "Kendini susturamazsın." }, 400);
  const u = await c.env.DB.prepare("SELECT username FROM users WHERE id = ? AND kind = 'member'").bind(id).first<{ username: string }>();
  if (!u) return c.json({ error: "kullanıcı bulunamadı" }, 404);
  const bitis = gun === 0 ? null : gun === -1 ? 253402300799000 : Date.now() + gun * 24 * 60 * 60 * 1000;
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET muted_until = ? WHERE id = ?").bind(bitis, id),
    kayit(c, "kullanici.sustur", u.username, { gun }),
  ]);
  return c.json({ mutedUntil: bitis });
});

// ---- Öneriler ----

const panelOnerisi = (r: OneriSatiri & { username: string | null }): PanelOneri => ({ ...oneriSatiri(r), username: r.username });
const PANEL_ONERI_SQL = ONERI_SQL.replace("FROM suggestions s", "FROM suggestions s LEFT JOIN users u ON u.id = s.user_id")
  .replace("SELECT s.*", "SELECT s.*, u.username");

// Pratik panelinde o pratiğin, çatı panelinde bütün pratiklerin önerileri
const ONERI_KAPSAMI = "(?1 IS NULL OR t.practice_id = ?1)";
const oneriKapsami = (c: C) => c.get("pratik")?.id ?? null;

yonetim.get("/oneriler", izin("oneri.yonet"), async (c) => {
  const durum = c.req.query("durum");
  const gecerli = durum === "pending" || durum === "accepted" || durum === "rejected";
  const { results } = await c.env.DB.prepare(
    `${PANEL_ONERI_SQL} WHERE ${ONERI_KAPSAMI}${gecerli ? " AND s.status = ?2" : ""} ORDER BY s.status = 'pending' DESC, s.created_at DESC LIMIT 200`,
  )
    .bind(oneriKapsami(c), ...(gecerli ? [durum] : []))
    .all<OneriSatiri & { username: string | null }>();
  return c.json(results.map(panelOnerisi));
});

yonetim.get("/oneriler/:id", izin("oneri.yonet"), async (c) => {
  const r = await c.env.DB.prepare(`${PANEL_ONERI_SQL} WHERE ${ONERI_KAPSAMI} AND s.id = ?2`).bind(oneriKapsami(c), c.req.param("id")).first<OneriSatiri & { username: string | null }>();
  return r ? c.json(panelOnerisi(r)) : c.json({ error: "öneri bulunamadı" }, 404);
});

const notOku = async (c: C) => {
  const { not } = (await c.req.json<{ not?: string }>().catch(() => ({}))) as { not?: string };
  return typeof not === "string" && not.trim() ? not.trim().slice(0, 1000) : null;
};

// Kapalı uçlu öneri taslak soruya dönüşür; kod önerisi yalnızca kabul edildi olarak işaretlenir
yonetim.post("/oneriler/:id/kabul", izin("oneri.yonet"), async (c) => {
  const db = c.env.DB;
  const s = await db.prepare(
    `SELECT s.*, t.practice_id, t.week FROM suggestions s JOIN topics t ON t.id = s.topic_id WHERE ${ONERI_KAPSAMI} AND s.id = ?2 AND s.status = 'pending'`,
  ).bind(oneriKapsami(c), c.req.param("id")).first<{
    practice_id: string; week: number; id: string; user_id: string; topic_id: string; type: string; prompt: string; payload: string; answer: string;
    explanation: string; show_name: number;
  }>();
  if (!s) return c.json({ error: "Bekleyen böyle bir öneri yok." }, 404);
  const not = await notOku(c);
  const me = c.get("me")!;
  const simdi = Date.now();
  const questionId = s.type === "code" ? null : `${s.practice_id}-p-${crypto.randomUUID().slice(0, 8)}`;
  await db.batch([
    ...(questionId
      ? [db.prepare(
          `INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty,
                                  status, active, created_by, suggested_by, updated_at, updated_by)
           VALUES (?, ?, ?, ?, ?, 'derived', ?, ?, ?, ?, 1, 'draft', 1, ?, ?, ?, ?)`,
        ).bind(questionId, s.practice_id, s.topic_id, s.week, s.type, s.prompt, s.payload, s.answer, s.explanation, me.id,
          s.show_name ? s.user_id : null, simdi, me.id)]
      : []),
    db.prepare("UPDATE suggestions SET status = 'accepted', admin_note = ?, question_id = ?, decided_at = ?, user_unread = 1 WHERE id = ?")
      .bind(not, questionId, simdi, s.id),
    kayit(c, "oneri.kabul", s.id, questionId ? { soru: questionId } : undefined),
  ]);
  return c.json({ questionId });
});

yonetim.post("/oneriler/:id/red", izin("oneri.yonet"), async (c) => {
  const id = c.req.param("id");
  const not = await notOku(c);
  const r = await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE suggestions SET status = 'rejected', admin_note = ?1, decided_at = ?2, user_unread = 1
       WHERE id = ?3 AND status = 'pending' AND (?4 IS NULL OR topic_id IN (SELECT id FROM topics WHERE practice_id = ?4))`)
      .bind(not, Date.now(), id, oneriKapsami(c)),
    kayit(c, "oneri.red", id ?? null),
  ]);
  if (!r[0]!.meta.changes) return c.json({ error: "Bekleyen böyle bir öneri yok." }, 404);
  return c.json({ ok: true });
});

// ---- Mesajlar ----

yonetim.get("/yazismalar", izin("mesaj.cevapla"), async (c) => {
  const durum = c.req.query("durum");
  const gecerli = durum === "open" || durum === "closed";
  const { results } = await c.env.DB.prepare(
    `SELECT t.*, u.username FROM threads t LEFT JOIN users u ON u.id = t.user_id
     ${gecerli ? "WHERE t.status = ?" : ""} ORDER BY t.admin_unread DESC, t.updated_at DESC LIMIT 200`,
  )
    .bind(...(gecerli ? [durum] : []))
    .all<Parameters<typeof yazismaOzeti>[0]>();
  return c.json(results.map((r) => yazismaOzeti(r, true)));
});

yonetim.get("/yazismalar/:id", izin("mesaj.cevapla"), async (c) => {
  const db = c.env.DB;
  const r = await db.prepare("SELECT t.*, u.username FROM threads t LEFT JOIN users u ON u.id = t.user_id WHERE t.id = ?")
    .bind(c.req.param("id"))
    .first<Parameters<typeof yazismaOzeti>[0]>();
  if (!r) return c.json({ error: "yazışma bulunamadı" }, 404);
  if (r.admin_unread) await db.prepare("UPDATE threads SET admin_unread = 0 WHERE id = ?").bind(r.id).run();
  return c.json<Yazisma>({ ...yazismaOzeti(r, true), unread: false, mesajlar: await mesajlar(db, r.id) });
});

// Cevap kullanıcıya sitede okunmamış olarak görünür; isterse e-postayla da haber verilir
yonetim.post("/yazismalar/:id", izin("mesaj.cevapla"), async (c) => {
  const db = c.env.DB;
  const { body } = (await c.req.json<{ body?: string }>().catch(() => ({}))) as { body?: string };
  if (typeof body !== "string" || !body.trim() || body.length > 4000) return c.json({ error: "Cevap boş olamaz (en fazla 4000 karakter)." }, 400);
  const t = await db.prepare(
    "SELECT t.id, t.subject, u.email, u.notify_email FROM threads t JOIN users u ON u.id = t.user_id WHERE t.id = ?",
  )
    .bind(c.req.param("id"))
    .first<{ id: string; subject: string; email: string | null; notify_email: number }>();
  if (!t) return c.json({ error: "yazışma bulunamadı" }, 404);
  const simdi = Date.now();
  await db.batch([
    db.prepare("INSERT INTO thread_messages (thread_id, from_admin, admin_id, body, created_at) VALUES (?, 1, ?, ?, ?)")
      .bind(t.id, c.get("me")!.id, body.trim(), simdi),
    db.prepare("UPDATE threads SET updated_at = ?, user_unread = 1, admin_unread = 0, status = 'open' WHERE id = ?").bind(simdi, t.id),
    kayit(c, "mesaj.cevap", t.id),
  ]);
  if (t.email && t.notify_email) {
    const gonder = bildirimGonder(
      c.env, t.email, `Mesajına cevap var: ${t.subject}`,
      `${c.get("pratik")?.ad ?? "Pratikler"} Pratik yöneticisi "${t.subject}" konulu mesajına cevap yazdı.\n\nCevabı okumak için: ${pratikKoku(c)}/mesajlar/${t.id}\n\n` +
        "Bu e-postaları Ayarlar sayfasından kapatabilirsin.",
    ).catch((e) => console.log(`[eposta] cevap bildirimi gönderilemedi: ${String(e)}`));
    try {
      c.executionCtx.waitUntil(gonder);
    } catch {
      await gonder;
    }
  }
  return c.json({ ok: true });
});

yonetim.post("/yazismalar/:id/durum", izin("mesaj.cevapla"), async (c) => {
  const { status } = (await c.req.json<{ status?: string }>().catch(() => ({}))) as { status?: string };
  if (status !== "open" && status !== "closed") return c.json({ error: "Durum geçersiz." }, 400);
  const r = await c.env.DB.batch([
    c.env.DB.prepare("UPDATE threads SET status = ? WHERE id = ?").bind(status, c.req.param("id")),
    kayit(c, "mesaj.durum", c.req.param("id") ?? null, { status }),
  ]);
  if (!r[0]!.meta.changes) return c.json({ error: "yazışma bulunamadı" }, 404);
  return c.json({ ok: true });
});

// ---- İşlem kaydı ----

yonetim.get("/kayit", async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT l.id, u.username, l.action, l.target, l.detail, l.created_at AS createdAt
     FROM admin_log l LEFT JOIN users u ON u.id = l.user_id ORDER BY l.id DESC LIMIT 200`,
  ).all<PanelKayit>();
  return c.json(results);
});

export { yonetim };
