// 5. ünite deneyleri: hareket türünü tanıma, paralel avı ve serbest ses yürütme
// tezgahı. Paralel avındaki geçişler rastgele dizilişlerden seçilir; hangi ses
// çiftinde hangi hatanın olduğunu kural denetimi söyler.
import { useMemo, useState } from "react";
import { Porte } from "../../../../src/armoni/Porte";
import { NotaEditoru } from "../../../../src/armoni/NotaEditoru";
import { SorunListesi } from "../../../../src/armoni/SorunListesi";
import { denetle, hareket, HAREKET_ADI, hatalar, pasajOku, SES_ADI, type Hareket, type KuralId, type PasajAkoru, type Ses, type Sorun } from "../../../../src/armoni/denetim";
import { aralik, aralikAdi } from "../../../../src/armoni/nota";
import { romaOku, tonAdi, ton as tonOku } from "../../../../src/armoni/ton";
import { dizilisler, hareketUret, MAJOR_TONLAR, MINOR_TONLAR, sec } from "../../../../src/armoni/uretec";
import { cal } from "../../../../src/armoni/ses";
import { HATALI_KORALLER } from "../senaryolar";
import { Gorev, Secenekler, Skor, Sonuc, useSkor } from "./ortak";

const r = Math.random;

// ---------------- Hareket türü ----------------

const TURLER: Hareket[] = ["duragan", "egik", "zit", "benzer", "paralel"];

function hareketSorusu() {
  const tur = sec(r, TURLER);
  const [u1, l1, u2, l2] = hareketUret(r, tur);
  return { tur, akorlar: [{ sure: 2, S: u1, A: l1 }, { sure: 2, S: u2, A: l2, olcuSonu: true }] as PasajAkoru[], no: r() };
}

export function HareketDeneyi() {
  const skor = useSkor();
  const [soru, setSoru] = useState(hareketSorusu);
  const [cevap, setCevap] = useState<Hareket | null>(null);
  const [a, b] = soru.akorlar as [PasajAkoru, PasajAkoru];
  const x1 = aralik(a.A!, a.S!);
  const x2 = aralik(b.A!, b.S!);
  const aciklama: Record<Hareket, string> = {
    duragan: "İki ses de yerinde kalıyor.",
    egik: "Seslerden biri yerinde kalırken öteki hareket ediyor.",
    zit: "Sesler ters yönlere gidiyor.",
    benzer: `İki ses aynı yöne gidiyor ama aradaki aralık değişiyor (${aralikAdi(x1)} → ${aralikAdi(x2)}).`,
    paralel: `İki ses aynı yöne gidiyor ve aradaki aralık aynı kalıyor (${aralikAdi(x1)} → ${aralikAdi(x2)}).`,
  };
  return (
    <div className="ar">
      <Gorev>İki ses arasındaki hareket hangisi?</Gorev>
      <div className="ar-porte-kutu">
        <Porte akorlar={soru.akorlar} secenekler={{ tekPorte: true }} etiket="İki sesli iki akor" />
      </div>
      <Secenekler<Hareket> secenekler={TURLER.map((t) => [t, HAREKET_ADI[t]])} dogru={soru.tur} cevap={cevap} sec={(v) => (setCevap(v), skor.ekle(v === soru.tur))} />
      <div className="ar-satir">
        <button type="button" className="cip" onClick={() => cal(soru.akorlar)}>▶ Dinle</button>
        <button type="button" className="cip" onClick={() => (setSoru(hareketSorusu()), setCevap(null))}>Yeni soru →</button>
        <Skor s={skor} />
      </div>
      {cevap && <Sonuc dogru={cevap === soru.tur}>{aciklama[soru.tur]}</Sonuc>}
    </div>
  );
}

// ---------------- Paralel avı ----------------

const AV_KURALLARI = new Set<KuralId>(["paralel-5", "paralel-8", "zit-5", "zit-8"]);
const CIFTLER: [Ses, Ses][] = [["S", "A"], ["S", "T"], ["S", "B"], ["A", "T"], ["A", "B"], ["T", "B"]];
const ciftAdi = ([u, l]: [Ses, Ses]) => `${u}–${l}`;
const GECISLER_MAJOR: [string, string][] = [["I", "IV"], ["I", "V"], ["IV", "V"], ["V", "vi"], ["I", "ii"], ["ii", "V"], ["vi", "IV"], ["I", "vi"]];
const GECISLER_MINOR: [string, string][] = [["i", "iv"], ["i", "V"], ["iv", "V"], ["V", "VI"], ["VI", "iv"], ["i", "VI"]];

function avSorusu() {
  for (;;) {
    const minor = r() < 0.4;
    const t = sec(r, minor ? MINOR_TONLAR : MAJOR_TONLAR) as string;
    const [r1, r2] = sec(r, minor ? GECISLER_MINOR : GECISLER_MAJOR);
    const A = dizilisler(t, r1);
    const B = dizilisler(t, r2);
    if (!A.length || !B.length) continue;
    const temizIste = r() < 0.25;
    for (let d = 0; d < 600; d++) {
      const a = sec(r, A);
      const b = sec(r, B);
      const s = denetle([a, b], { ton: tonOku(t), roma: [r1, r2] });
      // Yalnız av kurallarından (paralel ve zıt 5'li/8'li) oluşan sorunlar; uyarılar da olmasın
      if (s.some((x) => !AV_KURALLARI.has(x.kural))) continue;
      if (temizIste !== !s.length) continue;
      return { t, roma: [r1, r2], akorlar: [{ ...a, sure: 2 }, { ...b, sure: 2, olcuSonu: true }] as PasajAkoru[], sorunlar: s, no: r() };
    }
  }
}

export function ParalelAvi() {
  const skor = useSkor();
  const [soru, setSoru] = useState(avSorusu);
  const [secilen, setSecilen] = useState<Set<string>>(new Set());
  const [cevap, setCevap] = useState<boolean | null>(null);
  const beklenen = new Set(soru.sorunlar.map((s) => `${s.sesler[0]}–${s.sesler[1]}`));
  const ver = (bos: boolean) => {
    const sec2 = bos ? new Set<string>() : secilen;
    const d = sec2.size === beklenen.size && [...beklenen].every((x) => sec2.has(x));
    setCevap(d);
    skor.ekle(d);
  };
  const cizgi = cevap !== null ? soru.sorunlar.map((s) => [0, s.sesler[0]!, s.sesler[1]!] as [number, Ses, Ses]) : [];
  return (
    <div className="ar">
      <Gorev>
        {tonAdi(tonOku(soru.t))}, {soru.roma.join(" → ")}. Paralel ya da zıt hareketle ardışık 5'li/8'li yapan ses çiftlerini işaretle. Hiçbiri yoksa <strong>Temiz</strong>'e bas.
      </Gorev>
      <div className="ar-porte-kutu">
        <Porte akorlar={soru.akorlar} secenekler={{ ton: soru.t, alt: soru.roma, cizgi }} etiket={`${tonAdi(tonOku(soru.t))}, iki akor`} />
      </div>
      <div className="ar-secenekler" role="group" aria-label="Ses çiftleri">
        {CIFTLER.map((c) => {
          const ad = ciftAdi(c);
          const isaretli = secilen.has(ad);
          const durum = cevap === null ? "" : beklenen.has(ad) ? " ar-dogru" : isaretli ? " ar-yanlis" : "";
          return (
            <button
              key={ad}
              type="button"
              className={`cip${durum}`}
              aria-pressed={isaretli}
              disabled={cevap !== null}
              title={`${SES_ADI[c[0]]} ile ${SES_ADI[c[1]]}`}
              onClick={() =>
                setSecilen((x) => {
                  const y = new Set(x);
                  if (y.has(ad)) y.delete(ad);
                  else y.add(ad);
                  return y;
                })
              }
            >
              {ad}
            </button>
          );
        })}
      </div>
      <div className="ar-satir">
        <button type="button" className="cip ar-ana" disabled={cevap !== null || !secilen.size} onClick={() => ver(false)}>Denetle</button>
        <button type="button" className="cip" disabled={cevap !== null} onClick={() => ver(true)}>Temiz</button>
        <button type="button" className="cip" onClick={() => cal(soru.akorlar)}>▶ Dinle</button>
        <button type="button" className="cip" onClick={() => (setSoru(avSorusu()), setSecilen(new Set()), setCevap(null))}>Yeni geçiş →</button>
        <Skor s={skor} />
      </div>
      {cevap !== null && <Sonuc dogru={cevap}>{soru.sorunlar.length ? soru.sorunlar.map((s) => s.mesaj).join(" ") : "Bu geçişte paralel ya da zıt hareketle ardışık 5'li/8'li yok."}</Sonuc>}
    </div>
  );
}

// ---------------- Ses yürütme tezgahı ----------------

const BOS = (n: number): PasajAkoru[] => Array.from({ length: n }, (_, i) => ({ sure: 2, olcuSonu: i % 2 === 1 || i === n - 1 }));
const TEZGAH_TONLARI = [...MAJOR_TONLAR, ...MINOR_TONLAR] as string[];

export function Tezgah() {
  const [tonYazi, setTon] = useState("C");
  const [akorlar, setAkorlar] = useState<PasajAkoru[]>(() => BOS(4));
  const [roma, setRoma] = useState<string[]>(() => ["I", "IV", "V", "I"]);
  const [hedef, setHedef] = useState<number | null>(null);
  const t = tonOku(tonYazi);
  const gecerliRoma = roma.map((x) => (x.trim() && romaOku(x) ? x.trim() : undefined));
  const sorunlar: Sorun[] = useMemo(() => denetle(akorlar, { ton: t, roma: gecerliRoma }), [akorlar, roma, tonYazi]);
  const dolu = akorlar.some((a) => a.S || a.A || a.T || a.B);
  const yukle = (i: number) => {
    const h = HATALI_KORALLER[i]!;
    setTon(h.ton);
    setAkorlar(pasajOku(h.pasaj));
    setRoma([...h.roma]);
    setHedef(i);
  };
  const bosalt = (n: number) => {
    setAkorlar(BOS(n));
    setRoma(Array.from({ length: n }, () => ""));
    setHedef(null);
  };
  const kalan = hatalar(sorunlar).length;
  return (
    <div className="ar">
      <div className="ar-senaryolar" role="group" aria-label="Senaryo">
        {HATALI_KORALLER.map((h, i) => (
          <button key={h.ad} type="button" className="cip" aria-pressed={hedef === i} onClick={() => yukle(i)}>
            Düzelt: {h.ad} ({h.hata} hata)
          </button>
        ))}
        <button type="button" className="cip" aria-pressed={hedef === null} onClick={() => bosalt(4)}>Boş sayfa</button>
      </div>
      <Gorev>
        {hedef !== null ? (
          <>
            Bu koralde <strong>{HATALI_KORALLER[hedef]!.hata} hata</strong> var. Notaları seçip ok tuşlarıyla ya da yeniden tıklayarak oynat; bütün hataları gider. Roman rakamlarını değiştirmeden düzelt.
          </>
        ) : (
          <>Tonu seç, akorların roman rakamlarını yaz ve dört sesi porteye yerleştir. Yazdıkça bütün kurallar denetlenir.</>
        )}
      </Gorev>
      <div className="ar-izgara">
        <label>
          Ton
          <select value={tonYazi} onChange={(e) => (setTon(e.target.value), setHedef(null))}>
            {TEZGAH_TONLARI.map((x) => (
              <option key={x} value={x}>
                {tonAdi(tonOku(x))}
              </option>
            ))}
          </select>
        </label>
        <label>
          Akor sayısı
          <select value={akorlar.length} onChange={(e) => bosalt(Number(e.target.value))}>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="ar-analiz">
        <span className="ar-not">Roman rakamları:</span>
        {akorlar.map((_, i) => (
          <label key={i}>
            {i + 1}
            <input
              type="text"
              value={roma[i] ?? ""}
              aria-label={`${i + 1}. akorun roman rakamı`}
              className={roma[i]?.trim() && !romaOku(roma[i]!) ? "ar-yanlis" : ""}
              onChange={(e) => setRoma((x) => Object.assign([...x], { [i]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      <NotaEditoru
        tonYazi={tonYazi}
        akorlar={akorlar}
        degistir={setAkorlar}
        sesler={["S", "A", "T", "B"]}
        secenekler={{ alt: gecerliRoma }}
        etiket={`${tonAdi(t)} ses yürütme tezgahı, ${akorlar.length} akor`}
      />
      {dolu && <SorunListesi sorunlar={sorunlar} tamamYazi={hedef !== null ? "Bütün hatalar giderildi." : "Kural ihlali yok."} />}
      {hedef !== null && kalan > 0 && <p className="ar-not">Kalan hata: {kalan}. Uyarılar (katlama, gizli 5'li gibi) hata sayılmaz ama düzeltmek iyi olur.</p>}
    </div>
  );
}
