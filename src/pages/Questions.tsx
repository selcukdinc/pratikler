import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { Cozum, cozumParcalari } from "../components/Cozum";
import { hareketAzaltilmis } from "../components/Daktilo";
import { Sik } from "../components/Sik";
import { PRATIK, uniteBul, uniteYazi } from "../lib/pratik";
import { doneminiBul, donemliMi } from "../dersler";
import { DONEM_ADI, DONEMLER } from "../dersler/tipler";
import { api } from "../lib/api";
import { uye, useOturum } from "../lib/oturum";
import { Markdown, inline } from "../components/Markdown";
import { href, tabanaEkle, type Route } from "../lib/router";
import { boslukEtiketi, bosluklariAyir } from "../lib/bosluk";
import { enUzunSatir, koduAyir, SUTUNA_SIGAN } from "../lib/kodAyir";
import { sonucCumlesi } from "../lib/sonuc";
import { bolumId, soruBolumu } from "../dersler/bolumBul";
import { BUGUNLER, bugunSuz, useBugun, type BugunSecimi } from "../lib/bugun";
import { bugunDurumlar } from "../lib/kuyruk";
import type { AnswerResult, Etiket, Question, SoruDurumlari, SoruIstatistigi, Topic } from "../../shared/api";
import type { Answer, OzDegerlendirme } from "../../shared/grade";
import { SembolKlavyesi, sembolEkle } from "../components/SembolKlavyesi";
import { KartYigini } from "../components/KartYigini";
import { benzerleriBul } from "../lib/benzer";
import { HavuzIskeleti, SoruIskeleti } from "../components/Iskelet";

// Kod soruları (FPGA) editörü ve simülatörüyle ayrı parça olarak yalnızca gerektiğinde indirilir
const KodSorusu = lazy(() => import("../components/KodSorusu").then((m) => ({ default: m.KodSorusu })));

// dersBagi: kartın başlığında sorunun anlatıldığı ders bölümüne bağlantı
// (ders sayfasının kendisinde gereksiz olduğu için kapatılır).
// durum: kişinin bu soruyu daha önce (havuzda, derste ya da tekrarda) çözüp çözmediği
interface KartOzellikleri {
  q: Question;
  // Yığındaki benzer sorular "2.1" gibi numaralanır
  n: number | string;
  dersBagi?: boolean;
  durum?: "dogru" | "yanlis";
  // Cevap kontrol edilince (karma testte puanlamak için)
  onSonuc?: (dogru: boolean) => void;
  // Benzer sorular yığınındaki kart: öncekinden farkı bilgi satırının üstünde yazar
  fark?: string;
  // Başka soruya geçilince (true) açık çözüm kapanır, geri dönünce kapalı kalır;
  // undefined: sıra yok (test sonucu, soru listesi), çözüm açık gelir
  arkada?: boolean;
}

export function QuestionCard({ q, n, dersBagi = true, durum, onSonuc, fark, arkada }: KartOzellikleri) {
  if (q.type === "code" && q.payload.kod) return <KodKarti q={q} n={n} dersBagi={dersBagi} durum={durum} onSonuc={onSonuc} />;
  return <KapaliKart q={q} n={n} dersBagi={dersBagi} durum={durum} onSonuc={onSonuc} fark={fark} arkada={arkada} />;
}

function DersBagi({ q }: { q: Question }) {
  const b = soruBolumu(q);
  if (!b) return null;
  const adres = href({ page: "ders", hafta: b.hafta }) + (b.bolum === null ? "" : `#${bolumId(b.bolum)}`);
  return <a href={adres} title="Bu sorunun konusunu derste oku">Derste oku: {b.baslik}</a>;
}

type IcOzellikler = Required<Omit<KartOzellikleri, "durum" | "onSonuc" | "fark" | "arkada">> & Pick<KartOzellikleri, "durum" | "onSonuc" | "fark" | "arkada">;

// Sorunun kimliği (kaynak, ünite, zorluk, ders bağlantısı): kartın üstünde sessiz tek satır
function Bilgi({ q, dersBagi, durum }: Pick<IcOzellikler, "q" | "dersBagi" | "durum">) {
  return (
    <p className="q-bilgi" data-tur="soru-ust">
      {durum === "dogru" && <span className="tag-cozuldu" title="Bu soruyu daha önce doğru çözdün">✓ Çözdün</span>}
      {durum === "yanlis" && <span className="tag-yanlisti" title="Bu soruyu denedin ama henüz doğru çözmedin">Yanlış yapmıştın</span>}
      <EtiketRozetleri q={q} />
      <span>{uniteYazi(q.week)}</span>
      {q.type === "num" && <span>Sayısal</span>}
      {q.type === "code" && <span>Kod</span>}
      <span title={`Zorluk ${q.difficulty}/3`}><span className="sr-only">Zorluk {q.difficulty}/3</span><span aria-hidden="true">{"★".repeat(q.difficulty)}{"☆".repeat(3 - q.difficulty)}</span></span>
      {dersBagi && <DersBagi q={q} />}
      {q.source === "original" && q.sourceRef && <span>{q.sourceRef}</span>}
      {q.oneren && <span>Öneren: <a href={tabanaEkle(`/profil/${encodeURIComponent(q.oneren)}`)}>@{q.oneren}</a></span>}
    </p>
  );
}

// Kod yazma sorusu: öğrenci mimariyi yazar, tasarım tarayıcıda gizli bir testbench'le sınanır
function KodKarti({ q, n, dersBagi, durum, onSonuc }: IcOzellikler) {
  const [dogru, setDogru] = useState<boolean | null>(null);
  const sonuc = (d: boolean | null) => {
    setDogru(d);
    if (d !== null) onSonuc?.(d);
  };
  return (
    <article className={`question kod kodlu${dogru === null ? "" : dogru ? " correct" : " wrong"}`} data-soru={q.id} id={`soru-${q.id}`}>
      <header><span className="q-num">Soru {n}</span></header>
      <div className="q-metin"><Markdown text={q.prompt} terim /></div>
      <Suspense fallback={<p className="empty">Kod editörü yükleniyor…</p>}>
        <KodSorusu id={q.id} bilgi={q.payload.kod!} onSonuc={sonuc} />
      </Suspense>
      <Bilgi q={q} dersBagi={dersBagi} durum={durum} />
    </article>
  );
}

const etiketBul = (id: string) => PRATIK.etiketler.find((e) => e.id === id);
export const etiketAdi = (id: string) => etiketBul(id)?.ad ?? id;

export function EtiketRozetleri({ q }: { q: Pick<Question, "etiketler"> }) {
  return (
    <>
      {q.etiketler.map((e) => {
        const t = etiketBul(e);
        return (
          <span key={e} className={`tag tag-renk-${t?.renk ?? "turetilmis"}`} title={t?.aciklama}>{t?.ad ?? e}</span>
        );
      })}
    </>
  );
}

// Soru metni; kod bloğu varsa önü, kod ve arkası ayrı öğeler olur (geniş
// ekranda kod sağ sütuna yerleşir, dar ekranda sıra aynen korunur)
export function SoruMetni({ metin }: { metin: string }) {
  const p = koduAyir(metin);
  if (!p) return <Markdown text={metin} terim />;
  return (
    <>
      {p.once.trim() && <div className="q-metin"><Markdown text={p.once} terim /></div>}
      <div className="q-kod"><Markdown text={p.kod} /></div>
      {p.sonra.trim() && <div className="q-sonra"><Markdown text={p.sonra} terim /></div>}
    </>
  );
}

// Şıkların hepsi kısaysa ızgaranın sütun genişliği (en uzun şıkka göre), değilse undefined
const KISA_SIK = 24;
export function sikIzgarasi(siklar: string[]): string | undefined {
  const boy = Math.max(...siklar.map((s) => s.replace(/\\[a-z]+|[$*{}^_\\]/gi, "").length));
  return boy <= KISA_SIK ? `calc(${boy * 0.9}ch + 76px)` : undefined;
}

function KapaliKart({ q, n, dersBagi, durum, onSonuc, fark, arkada }: IcOzellikler) {
  const [tf, setTf] = useState<boolean | null>(null);
  // choice: şıkkın asıl sırası (sunucuya giden). sira: ekranda gösterilen sıra,
  // soru her açıldığında ve "Tekrar dene"de karışır; şıkkın yeri ezberlenmesin
  const [choice, setChoice] = useState<number | null>(null);
  const sikSirasi = () => (q.payload.sabit ? Array.from({ length: q.payload.choices?.length ?? 0 }, (_, i) => i) : karistir(q.payload.choices?.length ?? 0));
  const [sira, setSira] = useState(sikSirasi);
  const [blanks, setBlanks] = useState<string[]>(() => Array(q.payload.blanks ?? 0).fill(""));
  const [result, setResult] = useState<AnswerResult | null>(null);
  // Açılan çözüm "Tekrar dene" demeden kapatılıp açılır; açılmış adımlar unutulmaz
  const [cozumGizli, setCozumGizli] = useState(false);
  useEffect(() => { if (arkada !== false) setCozumGizli(!!arkada); }, [arkada]);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const girdiler = useRef<(HTMLInputElement | null)[]>([]);
  // "Tekrar dene"den sonra imlecin gideceği ilk yanlış boşluk
  const [odak, setOdak] = useState<number | null>(null);
  // Sembol klavyesinin yazacağı son boşluk (Ayrık)
  const sonBosluk = useRef(0);
  // Yazma (klasik) sorusu: öğrencinin cevabı, örnek çözüm ve öz değerlendirme
  const [yazi, setYazi] = useState("");
  const [cozum, setCozum] = useState<string | null>(null);
  const [oz, setOz] = useState<OzDegerlendirme | null>(null);
  const yaziKutusu = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (odak === null) return;
    girdiler.current[odak]?.focus();
    setOdak(null);
  }, [odak]);

  // Doğru şık işaretlenir; adım adım çözümde yanlıştan sonra işaretlenmez, öğrenci adımlarla kendisi bulsun
  const dogruSik = result && (result.correct || !cozumParcalari(result.explanation ?? "").adimlar.length) ? result.dogruSik : undefined;
  const sikDurumu = (i: number) => (i === dogruSik ? "dogru" : result && !result.correct && i === choice ? "yanlis" : undefined);
  // Sonuç cümlesi ekranın altında (ya da yapışkan düğmelerin arkasında) kaldıysa görünür olur
  const sonucSatiri = useRef<HTMLElement>(null);
  useEffect(() => {
    if (result) sonucSatiri.current?.scrollIntoView({ block: "nearest", behavior: hareketAzaltilmis() ? "auto" : "smooth" });
  }, [result]);
  // Enter cevabı kontrol eder; odak "Sonraki"ye geçtiği için aynı tuş onu da tetiklemesin
  const enter = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" || e.repeat || result) return;
    e.preventDefault();
    void submit();
  };

  const answer: Answer | null =
    q.type === "tf" ? (tf === null ? null : { value: tf })
    : q.type === "mcq" ? (choice === null ? null : { index: choice })
    : q.type === "fill" || q.type === "num" ? (blanks.every((b) => b.trim()) ? { blanks } : null)
    : null;

  const submit = async (gonderilen: Answer | null = answer) => {
    if (!gonderilen) return;
    setSending(true);
    setError(null);
    try {
      const r = await api.answer(q, gonderilen);
      setResult(r);
      onSonuc?.(r.correct);
    } catch (e) {
      setError(String(e));
    } finally {
      setSending(false);
    }
  };

  const cozumuGoster = async () => {
    setSending(true);
    setError(null);
    try {
      setCozum((await api.cozum(q)).cozum);
    } catch (e) {
      setError(String(e));
    } finally {
      setSending(false);
    }
  };
  const degerlendir = (d: OzDegerlendirme) => {
    setOz(d);
    void submit({ oz: d, ...(yazi.trim() ? { yazi } : {}) });
  };

  // Boşluk doldurmada doğru boşluklar yerinde kalır, yalnızca yanlışlar
  // temizlenir ve imleç ilk yanlış boşluğa gider
  const bosSonuc = result?.bosluklar;
  const reset = () => {
    setResult(null);
    setCozumGizli(false);
    setTf(null);
    setChoice(null);
    setSira(sikSirasi());
    setCozum(null);
    setOz(null);
    if (bosSonuc && !result?.correct && bosSonuc.length === blanks.length) {
      setBlanks(blanks.map((b, i) => (bosSonuc[i] ? b : "")));
      setOdak(Math.max(0, bosSonuc.indexOf(false)));
    } else {
      setBlanks(Array(q.payload.blanks ?? 0).fill(""));
    }
  };
  // Sondaki düğme çözümle birlikte kalkar; odak baştakine geçer ve o görünür kalır
  const cozumUst = useRef<HTMLSpanElement>(null);
  const cozumuAcKapa = () => {
    setCozumGizli(!cozumGizli);
    requestAnimationFrame(() => {
      cozumUst.current?.querySelector("button")?.focus({ preventScroll: true });
      sonucSatiri.current?.scrollIntoView({ block: "nearest" });
    });
  };
  const dogruBosluk = bosSonuc?.filter(Boolean).length ?? 0;

  const bosluklu = q.type === "fill" || q.type === "num";
  const bosluk = bosluklu ? bosluklariAyir(q.prompt, blanks.length) : null;
  const metin = bosluk ? bosluk.metin : q.prompt;
  const parca = koduAyir(metin);
  // Kod sağ sütuna sığmıyorsa soru metninin altında tam genişlikte durur
  const kodlu = parca !== null && enUzunSatir(parca.kod) <= SUTUNA_SIGAN;

  // Çözümün hem başında hem sonunda durur: okuyan da, karta geri dönen de kapatabilsin
  const cozumDugmesi = result?.explanation && q.type !== "yaz" && (
    <button className="bagli-dugme" aria-expanded={!cozumGizli} aria-controls={`cozum-${q.id}`} onClick={cozumuAcKapa}>
      {cozumGizli ? "Çözümü göster" : "Çözümü gizle"}
    </button>
  );
  // Bilgi satırı üstte, kısa şıklar ızgarada; küçükken de okunan şekiller (meta.kucukSekil) yanda
  const izgara = q.type === "tf" ? sikIzgarasi(["Yanlış"]) : q.type === "mcq" ? sikIzgarasi(q.payload.choices ?? []) : undefined;
  const sikListesi = { className: `sik-listesi${izgara ? " kisa" : ""}`, style: izgara ? ({ "--sik-en": izgara } as React.CSSProperties) : undefined };

  return (
    <article className={`question sikisik${PRATIK.kucukSekil ? " sekil-yan" : ""}${kodlu ? " kodlu" : ""}${result ? (result.correct ? " correct" : " wrong") : ""}`} data-soru={q.id} id={`soru-${q.id}`}>
      <header>
        {fark && <p className="q-fark"><strong>Farkı:</strong> {fark}</p>}
        <span className="q-num">Soru {n}</span>
        <Bilgi q={q} dersBagi={dersBagi} durum={durum} />
      </header>
      <SoruMetni metin={metin} />

      {q.type === "tf" && (
        <div {...sikListesi} role="radiogroup" aria-label="Doğru mu, yanlış mı?" onKeyDown={enter}>
          {[true, false].map((v) => (
            <Sik key={String(v)} name={q.id} harf={v ? "D" : "Y"} harfGizli secili={tf === v} sec={result ? undefined : () => setTf(v)}
              durum={result && tf !== null ? (v === (result.correct === tf) ? "dogru" : v === tf ? "yanlis" : undefined) : undefined}
              not={result && tf === v && (result.correct ? "✓ seçtiğin" : "✗ seçtiğin")}>
              {v ? "Doğru" : "Yanlış"}
            </Sik>
          ))}
        </div>
      )}

      {q.type === "mcq" && (
        <div {...sikListesi} role="radiogroup" aria-label="Şıklar" onKeyDown={enter}>
          {sira.map((i, yer) => (
            <Sik key={i} name={q.id} harf={String.fromCharCode(65 + yer)} secili={choice === i} sec={result ? undefined : () => setChoice(i)}
              durum={sikDurumu(i)} not={result && (i === dogruSik ? "✓ doğru" : i === choice && "✗ seçtiğin")}>
              {inline(q.payload.choices![i]!, true)}
            </Sik>
          ))}
        </div>
      )}

      {bosluklu && (
        <div className="choices">
          {blanks.map((b, i) => (
            <label key={i} className={`bosluk${bosSonuc ? (bosSonuc[i] ? " bosluk-dogru" : " bosluk-yanlis") : ""}`}>
              <span className="bosluk-etiket">
                {boslukEtiketi(i, blanks.length)}
                {bosluk?.adlar[i] && <>: {inline(bosluk.adlar[i]!, true)}</>}
                {bosSonuc && bosSonuc.length > 1 && <span className={bosSonuc[i] ? "ok" : "bad"}> {bosSonuc[i] ? "✓ doğru" : "✗ yanlış"}</span>}
              </span>
              <input
                ref={(el) => { girdiler.current[i] = el; }}
                className="mono"
                value={b}
                aria-invalid={bosSonuc ? !bosSonuc[i] : undefined}
                disabled={!!result}
                onFocus={() => { sonBosluk.current = i; }}
                onChange={(e) => setBlanks(blanks.map((x, j) => (j === i ? e.target.value : x)))}
                onKeyDown={enter}
                inputMode={q.type === "num" ? "text" : undefined}
                autoComplete="off"
                spellCheck={false}
              />
            </label>
          ))}
          {q.payload.semboller && (
            <SembolKlavyesi
              disabled={!!result}
              onSembol={(sb) => {
                const i = sonBosluk.current;
                sembolEkle(girdiler.current[i] ?? null, sb, (v) => setBlanks((eski) => eski.map((x, j) => (j === i ? v : x))));
              }}
            />
          )}
        </div>
      )}

      {q.type === "yaz" && (
        <div className="yaz">
          <label className="yaz-etiket" htmlFor={`yaz-${q.id}`}>Cevabın (istersen kâğıtta çöz, burayı boş bırak)</label>
          <textarea
            id={`yaz-${q.id}`}
            ref={yaziKutusu}
            className="yaz-alan"
            rows={5}
            value={yazi}
            readOnly={cozum !== null}
            onChange={(e) => setYazi(e.target.value)}
          />
          {cozum === null && PRATIK.yazSembolleri && <SembolKlavyesi onSembol={(sb) => sembolEkle(yaziKutusu.current, sb, setYazi)} />}
          {cozum !== null && (
            <div className="yaz-cozum">
              <h3>Örnek çözüm</h3>
              <Cozum text={cozum} />
            </div>
          )}
        </div>
      )}

      {q.type === "num" && !result && (
        <p className="hint sayi-ipucu">
          Ondalık için virgül ya da nokta yazabilirsin; 3/4, pi/2, sqrt(2) gibi ifadeler de olur. Dizi cevabında elemanları
          boşlukla ayır: <code>1 2 -1</code> (dizide ondalık için nokta kullan).
        </p>
      )}

      <footer>
        {result ? (
          <>
            <strong ref={sonucSatiri} role="status" className={`sonuc-satiri ${result.correct ? "ok" : oz === "kismen" ? "kismen" : "bad"}`}>{sonucCumlesi(q.type, result.correct, tf, bosSonuc, dogruBosluk, oz)}</strong>
            <span ref={cozumUst} className="cozum-ust">{cozumDugmesi}</span>
            {result.explanation && q.type !== "yaz" && <div className="cozum-kap" id={`cozum-${q.id}`} hidden={cozumGizli}><Cozum key={result.explanation} text={result.explanation} /></div>}
            {!cozumGizli && cozumDugmesi}
            <button className="bagli-dugme" onClick={reset}>{!result.correct && dogruBosluk > 0 ? "Yanlış boşlukları düzelt" : "Tekrar dene"}</button>
            {result.istatistik && <Istatistik i={result.istatistik} secilen={choice} sira={sira} />}
          </>
        ) : q.type === "yaz" ? (
          cozum === null ? (
            <button className="il-dugme birincil" onClick={cozumuGoster} disabled={sending}>
              {sending ? "Yükleniyor…" : "Çözümü göster"}
            </button>
          ) : (
            <div className="oz-degerlendirme" role="group" aria-label="Kendini değerlendir">
              <span>Çözümle karşılaştır, kendini değerlendir:</span>
              {OZ_SECENEKLERI.map(([d, ad, dolgu]) => (
                <button key={d} className="il-dugme" onClick={() => degerlendir(d)} disabled={sending}><span className={`kabarcik ${dolgu}`} aria-hidden="true" />{ad}</button>
              ))}
            </div>
          )
        ) : answer && (
          <button className="il-dugme birincil" onClick={() => submit()} disabled={sending}>
            {sending ? "Gönderiliyor…" : "Cevabı kontrol et"}
          </button>
        )}
        {error && <span className="bad" role="alert">{error}</span>}
      </footer>
    </article>
  );
}

const OZ_SECENEKLERI: [OzDegerlendirme, string, string][] = [["dogru", "Doğru yaptım", "dolu"], ["kismen", "Kısmen", "yarim"], ["yanlis", "Yapamadım", ""]];

// 0..n-1 sayılarının rastgele bir sırası (Fisher-Yates)
export function karistir(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

// Cevaptan sonra gösterilen anonim istatistik: herkesin ilk denemesi sayılır
function Istatistik({ i, secilen, sira }: { i: SoruIstatistigi; secilen: number | null; sira: number[] }) {
  if (!i.kisi) return null;
  const toplam = i.siklar?.reduce((a, b) => a + b, 0) ?? 0;
  const oran = (
    <>İlk denemesinde doğru cevaplayanlar: <strong>%{Math.round((i.ilkDogru / i.kisi) * 100)}</strong> ({i.kisi} kişi denedi)</>
  );
  if (!i.siklar || !toplam) return <p className="soru-istatistik">{oran}</p>;
  return (
    <details className="soru-istatistik">
      <summary>{oran}</summary>
      <p className="hint">Şıkların ilk denemelerde seçilme oranı:</p>
      <ul className="sik-dagilimi" aria-label="İlk denemelerde şıkların seçilme oranı">
        {sira.map((j, yer) => {
          const n = i.siklar![j] ?? 0;
          const pct = Math.round((n / toplam) * 100);
          return (
            <li key={j} className={secilen === j ? "secilen" : undefined}>
              <span className="choice-letter">{String.fromCharCode(65 + yer)})</span>
              <div className="bar" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
              <span>%{pct}{secilen === j ? " · senin seçimin" : ""}</span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

// Üniteler ve konular menü yerine sayfanın üstünde
function KonuSecici({ topics, topic, hafta }: { topics: Topic[]; topic?: string; hafta?: number }) {
  const haftalar = [...new Set(topics.map((t) => t.week))].sort((a, b) => a - b);
  const seciliHafta = hafta ?? topics.find((t) => t.id === topic)?.week;
  const konular = seciliHafta ? topics.filter((t) => t.week === seciliHafta) : [];
  if (!haftalar.length) return null;
  return (
    <nav className="konu-secici" data-tur="konu-secici" aria-label="Hafta ve konu">
      {/* Ünitelerin sınav dönemi varsa (kimya: vize/final) her dönem ayrı satırda */}
      {(donemliMi() ? DONEMLER : [null]).map((donem, i) => {
        const liste = donem ? haftalar.filter((h) => doneminiBul(h) === donem) : haftalar;
        if (!liste.length) return null;
        return (
          <div key={donem ?? "hepsi"} className="secici-satir">
            <span className="secici-etiket">{donem ? DONEM_ADI[donem] : "Ünite"}</span>
            {i === 0 && <a className="cip" href={href({ page: "sorular" })} aria-current={!seciliHafta ? "page" : undefined}>Tümü</a>}
            {liste.map((h) => (
              <a key={h} className="cip" href={href({ page: "sorular", hafta: h })} title={uniteBul(h)?.baslik}
                aria-current={seciliHafta === h && !topic ? "page" : seciliHafta === h ? "true" : undefined}>
                {h}
              </a>
            ))}
          </div>
        );
      })}
      {konular.length > 1 && (
        <div className="secici-satir">
          <span className="secici-etiket">Konu</span>
          <a className="cip" href={href({ page: "sorular", hafta: seciliHafta })} aria-current={!topic ? "page" : undefined}>Ünitenin tümü</a>
          {konular.map((k) => (
            <a key={k.id} className="cip" href={href({ page: "sorular", topic: k.id })} aria-current={topic === k.id ? "page" : undefined}>
              {k.title}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

type Durum = "tumu" | "cozulmemis" | "yanlis" | "dogru" | BugunSecimi;
const DURUMLAR: [Durum, string][] = [["cozulmemis", "Çözmediklerim"], ["tumu", "Tümü"], ["yanlis", "Yanlışlarım"], ["dogru", "Doğrularım"]];
const bugunSecimi = (d: Durum): BugunSecimi | "" => BUGUNLER.find(([b]) => b === d)?.[0] ?? "";
// Havuz açılınca çözülen sorular gizlenir; derste ya da tekrarda çözülenler de sayılır
const VARSAYILAN_DURUM: Durum = "cozulmemis";
const TURLER: [string, string][] = [["", "Tüm türler"], ["tf", "Doğru/Yanlış"], ["mcq", "Çoktan seçmeli"], ["fill", "Boşluk doldurma"], ["num", "Sayısal"], ["yaz", "Yazma (klasik)"], ["code", "Kod"]];

// Kaynak süzgeci: "gercek" kitabın ve çıkmış sınavların sorularıdır (türetilmişler hariç)
export type KaynakSecimi = "" | "gercek" | Etiket;
// Kaynak süzgeci: Hepsi, (pratikte gerçek soru etiketi varsa) yalnız gerçek sorular ve her etiket
const GERCEK = PRATIK.etiketler.filter((e) => e.gercek).map((e) => e.id);
export const KAYNAKLAR: [KaynakSecimi, string][] = [
  ["", "Hepsi"],
  ...(GERCEK.length ? [["gercek", "Yalnız gerçek sorular"] as [KaynakSecimi, string]] : []),
  ...PRATIK.etiketler.map((e) => [e.id, e.ad] as [KaynakSecimi, string]),
];
export function kaynagaUyar(q: Pick<Question, "etiketler">, k: KaynakSecimi): boolean {
  if (!k) return true;
  if (k === "gercek") return q.etiketler.some((e) => GERCEK.includes(e));
  return q.etiketler.includes(k);
}

type Sira = "karisik" | "kitap";

interface Suzgec {
  durum: Durum;
  kaynak: KaynakSecimi;
  sira: Sira;
  tur: string;
  zorluk: number;
  ara: string;
}

function suzgecOku(): Suzgec {
  const p = new URLSearchParams(location.search);
  const durum = p.get("durum") as Durum;
  const zorluk = Number(p.get("zorluk"));
  return {
    durum: DURUMLAR.some(([d]) => d === durum) || bugunSecimi(durum) ? durum : VARSAYILAN_DURUM,
    kaynak: KAYNAKLAR.some(([k]) => k === p.get("kaynak")) ? (p.get("kaynak") as KaynakSecimi) : "",
    sira: p.get("sira") === "kitap" ? "kitap" : "karisik",
    tur: TURLER.some(([t]) => t === p.get("tur")) ? p.get("tur")! : "",
    zorluk: [1, 2, 3].includes(zorluk) ? zorluk : 0,
    ara: p.get("ara") ?? "",
  };
}

// Süzgeçler adreste tutulur; sayfa yenilenince ya da bağlantı paylaşılınca korunur
function suzgecYaz(s: Suzgec) {
  const p = new URLSearchParams(location.search);
  for (const k of ["durum", "kaynak", "sira", "tur", "zorluk", "ara"]) p.delete(k);
  if (s.durum !== VARSAYILAN_DURUM) p.set("durum", s.durum);
  if (s.kaynak) p.set("kaynak", s.kaynak);
  if (s.sira === "kitap") p.set("sira", "kitap");
  if (s.tur) p.set("tur", s.tur);
  if (s.zorluk) p.set("zorluk", String(s.zorluk));
  if (s.ara.trim()) p.set("ara", s.ara.trim());
  const q = p.toString();
  history.replaceState(history.state, "", location.pathname + (q ? `?${q}` : "") + location.hash);
}

const sade = (x: string) => x.toLocaleLowerCase("tr").replace(/[~`*]/g, "");

const SAYFA_BOYUTU = 20;
const durumEtiketi = (d: Durum): string => {
  const genel = DURUMLAR.find(([k]) => k === d)?.[1];
  if (genel) return genel;
  const b = BUGUNLER.find(([k]) => k === d)?.[1];
  return b ? `Bugün: ${b}` : d;
};

// gezinti: her sayfa geçişinde yenilenen rota (sayfa gizliyken de açık kalır)
export function Questions({ topic, hafta, topics, gezinti }: { topic?: string; hafta?: number; topics: Topic[]; gezinti: Route }) {
  const { me, epostaAcik } = useOturum();
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Durumlar sayfa açılırken bir kez alınır; çözdükçe liste kaymasın diye canlı güncellenmez
  const [durumlar, setDurumlar] = useState<SoruDurumlari | null>(null);
  // Bugünkü durumlar: sayılar canlıdır, liste ise durumlar gibi süzgeç seçilince yenilenir
  const bugun = useBugun();
  const [bugunAn, setBugunAn] = useState<SoruDurumlari>({});
  const durumlariAl = () => api.soruDurumlari().then((d) => (setDurumlar(d), setBugunAn(bugunDurumlar())), () => setDurumlar({}));
  const [suzgec, setSuzgec] = useState<Suzgec>(suzgecOku);
  // 20'şer soru gösterilir; "20 soru daha" ile ya da #soru- bağlantısıyla artar
  const [adet, setAdet] = useState(SAYFA_BOYUTU);
  // Karışık sırada her sorunun yeri; sorular yüklenince ve "Yeniden karıştır"da yenilenir
  const [karisim, setKarisim] = useState<Map<string, number>>(new Map());
  const yenidenKaristir = (liste: Question[]) => {
    const sira = karistir(liste.length);
    setKarisim(new Map(liste.map((q, i) => [q.id, sira[i]!])));
  };

  useEffect(() => {
    setQuestions(null);
    setAdet(SAYFA_BOYUTU);
    setSuzgec(suzgecOku());
    api.questions(topic).then((q) => {
      const liste = hafta ? q.filter((x) => x.week === hafta) : q;
      yenidenKaristir(liste);
      setQuestions(liste);
    }, (e) => setError(String(e)));
    void durumlariAl();
  }, [topic, hafta]); // eslint-disable-line react-hooks/exhaustive-deps

  // Açık kalan havuza süzgeçli bir bağlantıyla dönülürse (?durum=) o süzgeç uygulanır
  useEffect(() => {
    if (gezinti.page !== "sorular" || !new URLSearchParams(location.search).has("durum")) return;
    setSuzgec(suzgecOku());
    setAdet(SAYFA_BOYUTU);
    void durumlariAl();
  }, [gezinti]);

  const degistir = (yeni: Partial<Suzgec>) => {
    const s = { ...suzgec, ...yeni };
    setSuzgec(s);
    setAdet(SAYFA_BOYUTU);
    suzgecYaz(s);
  };

  const durumSec = (durum: Durum) => {
    degistir({ durum });
    void durumlariAl();
  };

  // Aynı bilgiyi soran ikizlerden yalnızca biri listelenir (shared/benzerler.ts)
  const denendi = (id: string) => durumlar?.[id] !== undefined;
  const tekil = useMemo(() => questions && bugunSuz(questions, "", {}, denendi, PRATIK.benzerler), [questions, durumlar]); // eslint-disable-line react-hooks/exhaustive-deps
  const bugunSayilari = useMemo(
    () => questions && BUGUNLER.map(([b]) => bugunSuz(questions, b, bugun, denendi, PRATIK.benzerler).length),
    [questions, durumlar, bugun], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const gorunen = useMemo(() => {
    if (!questions) return null;
    const ara = sade(suzgec.ara.trim());
    // Kaynak önce süzülür: ikizin öbür kaynaktaki eşi, seçilen kaynağın sorusunu düşürmesin
    const kaynaktan = bugunSuz(questions.filter((q) => kaynagaUyar(q, suzgec.kaynak)), bugunSecimi(suzgec.durum), bugunAn, denendi, PRATIK.benzerler);
    const suzulen = kaynaktan.filter((q) => {
      const d = durumlar?.[q.id];
      if (suzgec.durum === "cozulmemis" && d === "dogru") return false;
      if (suzgec.durum === "yanlis" && d !== "yanlis") return false;
      if (suzgec.durum === "dogru" && d !== "dogru") return false;
      if (suzgec.tur && q.type !== suzgec.tur) return false;
      if (suzgec.zorluk && q.difficulty !== suzgec.zorluk) return false;
      return !ara || sade(q.id).includes(ara) || sade(q.prompt).includes(ara);
    });
    if (suzgec.sira === "karisik") suzulen.sort((a, b) => (karisim.get(a.id) ?? 0) - (karisim.get(b.id) ?? 0));
    return suzulen;
  }, [questions, durumlar, bugunAn, suzgec, karisim]); // eslint-disable-line react-hooks/exhaustive-deps

  // Yanlışlar listesinden gelen #soru-<id> bağlantısı, soru daha aşağıdaysa oraya kadar yükleyip kaydırır
  const islenenHash = useRef<string | null>(null);
  useEffect(() => {
    if (!gorunen || !location.hash.startsWith("#soru-")) return;
    if (islenenHash.current === location.hash) return;
    const hedefId = decodeURIComponent(location.hash.slice("#soru-".length));
    const idx = gorunen.findIndex((q) => q.id === hedefId);
    if (idx < 0) return;
    if (idx >= adet) {
      setAdet(Math.ceil((idx + 1) / SAYFA_BOYUTU) * SAYFA_BOYUTU);
      return;
    }
    islenenHash.current = location.hash;
    document.getElementById(`soru-${hedefId}`)?.scrollIntoView();
  }, [gorunen, adet, gezinti]);

  const etkinler: { id: string; ad: string; kaldir: () => void }[] = [
    ...(suzgec.durum !== VARSAYILAN_DURUM ? [{ id: "durum", ad: durumEtiketi(suzgec.durum), kaldir: () => durumSec(VARSAYILAN_DURUM) }] : []),
    ...(suzgec.kaynak ? [{ id: "kaynak", ad: KAYNAKLAR.find(([k]) => k === suzgec.kaynak)?.[1] ?? suzgec.kaynak, kaldir: () => degistir({ kaynak: "" }) }] : []),
    ...(suzgec.tur ? [{ id: "tur", ad: TURLER.find(([t]) => t === suzgec.tur)?.[1] ?? suzgec.tur, kaldir: () => degistir({ tur: "" }) }] : []),
    ...(suzgec.zorluk ? [{ id: "zorluk", ad: "★".repeat(suzgec.zorluk) + "☆".repeat(3 - suzgec.zorluk), kaldir: () => degistir({ zorluk: 0 }) }] : []),
    ...(suzgec.sira === "kitap" ? [{ id: "sira", ad: "Kitap sırası", kaldir: () => degistir({ sira: "karisik" }) }] : []),
  ];
  const suzuluyor = etkinler.length > 0 || !!suzgec.ara.trim();
  const cozulen = tekil && durumlar ? tekil.filter((q) => durumlar[q.id] === "dogru").length : 0;
  const gosterilen = gorunen ? gorunen.slice(0, adet) : null;
  const kalanSoru = gorunen ? gorunen.length - adet : 0;
  const sayfadakiler = new Set(gosterilen?.map((q) => q.id));

  return (
    <div className="questions">
      <div className="sayfa-baslik-satir">
        <h1 className="sayfa-h1">Soru havuzu</h1>
        <a className="il-dugme soru-oner-bag" href={tabanaEkle("/oner")}>+ Soru öner</a>
      </div>
      <a className="atla-yerel" href="#soru-listesi">Sorulara geç</a>
      <KonuSecici topics={topics} topic={topic} hafta={hafta} />
      {questions && questions.length > 0 && (
        <div className="soru-suzgec" role="search" data-tur="soru-suzgec">
          <div className="suzgec-satir">
            <input
              type="search"
              className="suzgec-ara"
              aria-label="Sorularda ara"
              placeholder="Sorularda ara…"
              value={suzgec.ara}
              onChange={(e) => degistir({ ara: e.target.value })}
            />
            <details className="suzgec-panel">
              <summary className="suzgec-dugme">
                Süzgeç{etkinler.length > 0 ? ` (${etkinler.length})` : ""}
              </summary>
              <div className="suzgec-panel-ic">
                <div className="secici-satir" role="group" aria-label="Durum" data-tur="soru-durum">
                  <span className="secici-etiket">Durum</span>
                  {DURUMLAR.map(([d, ad]) => (
                    <button key={d} type="button" className="cip" aria-pressed={suzgec.durum === d} onClick={() => durumSec(d)}>
                      {ad}
                    </button>
                  ))}
                  {BUGUNLER.map(([b, ad], i) => (
                    <button key={b} type="button" className="cip" aria-pressed={suzgec.durum === b} onClick={() => durumSec(b)}>
                      Bugün: {ad}
                      <span className="cip-sayi">{bugunSayilari![i]}</span>
                    </button>
                  ))}
                </div>
                <div className="secici-satir" role="group" aria-label="Kaynak">
                  <span className="secici-etiket">Kaynak</span>
                  {KAYNAKLAR.map(([k, ad]) => (
                    <button key={k} type="button" className="cip" aria-pressed={suzgec.kaynak === k} onClick={() => degistir({ kaynak: k })}>
                      {ad}
                    </button>
                  ))}
                </div>
                <div className="secici-satir" role="group" aria-label="Sıra">
                  <span className="secici-etiket">Sıra</span>
                  <button type="button" className="cip" aria-pressed={suzgec.sira === "karisik"} onClick={() => degistir({ sira: "karisik" })}>Karışık</button>
                  <button type="button" className="cip" aria-pressed={suzgec.sira === "kitap"} onClick={() => degistir({ sira: "kitap" })}>Kitap sırası</button>
                  {suzgec.sira === "karisik" && <button type="button" className="cip" onClick={() => questions && yenidenKaristir(questions)}>Yeniden karıştır</button>}
                </div>
                <div className="suzgec-alanlar">
                  <select aria-label="Soru türü" value={suzgec.tur} onChange={(e) => degistir({ tur: e.target.value })}>
                    {TURLER.map(([t, ad]) => <option key={t} value={t}>{ad}</option>)}
                  </select>
                  <select aria-label="Zorluk" value={suzgec.zorluk} onChange={(e) => degistir({ zorluk: Number(e.target.value) })}>
                    <option value={0}>Tüm zorluklar</option>
                    {[1, 2, 3].map((z) => <option key={z} value={z}>{"★".repeat(z)}{"☆".repeat(3 - z)}</option>)}
                  </select>
                </div>
              </div>
            </details>
            {etkinler.length > 0 && (
              <div className="suzgec-etkin" aria-label="Etkin süzgeçler">
                {etkinler.map((e) => (
                  <button key={e.id} type="button" className="cip suzgec-cip" onClick={e.kaldir} aria-label={`${e.ad} süzgecini kaldır`}>
                    {e.ad} <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="bagli-dugme"
                  onClick={() => degistir({ durum: VARSAYILAN_DURUM, kaynak: "", sira: "karisik", tur: "", zorluk: 0, ara: "" })}
                >
                  Temizle
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <div id="soru-listesi" tabIndex={-1}>
        {error ? (
          <p className="empty">Sorular yüklenemedi: {error}</p>
        ) : !questions ? (
          <HavuzIskeleti />
        ) : !gorunen || !gosterilen ? (
          <SoruIskeleti />
        ) : questions.length === 0 ? (
          <p className="empty">Burada henüz soru yok.</p>
        ) : (
          <>
            <p className="hint">
              {suzuluyor
                ? `${tekil!.length} sorudan ${gorunen.length} tanesi gösteriliyor. `
                : `${tekil!.length} soru, ${cozulen} tanesini çözdün${cozulen ? "; çözdüklerin gizli, görmek için Süzgeç'ten Tümü'nü seç" : ""}. `}
              {!uye(me) && (
                <>
                  Giriş yapmadan da çözebilirsin; ilerlemen bu tarayıcıda misafir olarak saklanır.
                  {epostaAcik ? <> <a href={tabanaEkle("/kayit")}>Hesap açarsan</a> bu ilerleme hesabına taşınır.</> : " Hesap açma yakında açılacak; o zaman bu ilerleme hesabına taşınabilecek."}
                </>
              )}{" "}
              Aklına iyi bir soru geldiyse <a href={tabanaEkle("/oner")}>öner</a>.
            </p>
            {gorunen.length === 0 && (
              <p className="empty">
                {suzgec.durum === "cozulmemis" ? "Burada çözmediğin soru kalmamış." : suzgec.durum === "yanlis" ? "Burada yanlış yaptığın soru yok." : suzgec.durum === "bugun-yanlis" ? "Burada bugün çözemediğin soru yok." : suzgec.durum === "bugun-dogru" ? "Burada bugün çözdüğün soru yok." : "Bu süzgeçlere uyan soru yok."}
              </p>
            )}
            {gosterilen.map((q, i) => {
              const benzer = benzerleriBul(q, questions, sayfadakiler, PRATIK.benzerler);
              return benzer.length
                ? <KartYigini key={q.id} kartlar={[{ q }, ...benzer]} n={i + 1} durumlar={durumlar ?? {}} dersBagi />
                : <QuestionCard key={q.id} q={q} n={i + 1} durum={durumlar?.[q.id]} />;
            })}
            {kalanSoru > 0 && (
              <div className="soru-daha">
                <button type="button" className="il-dugme" onClick={() => setAdet((n) => n + SAYFA_BOYUTU)}>
                  {Math.min(SAYFA_BOYUTU, kalanSoru)} soru daha
                </button>
                <span className="hint">{gosterilen.length} / {gorunen.length} soru gösteriliyor</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
