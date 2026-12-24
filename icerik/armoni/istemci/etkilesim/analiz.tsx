// 1. ünite deneyi: roman rakamıyla analiz. İki kip: kendi yazdığımız koralleri baştan
// sona analiz et ya da rastgele gelen tek akorları tanı. Cevaplar akordan tanınan
// roman rakamıyla (src/armoni/ton.ts akorTani) karşılaştırılır.
import { useMemo, useRef, useState } from "react";
import { Porte } from "../../../../src/armoni/Porte";
import { pasajOku, SESLER, type PasajAkoru } from "../../../../src/armoni/denetim";
import { akorTani, romaOku, romaYazi, tonAdi, ton as tonOku, type RomaRakami } from "../../../../src/armoni/ton";
import { akorUret, MAJOR_TONLAR, MINOR_TONLAR, sec } from "../../../../src/armoni/uretec";
import { cal } from "../../../../src/armoni/ses";
import type { Nota } from "../../../../src/armoni/nota";
import { ANALIZ_KORALLERI, TANI_MAJOR, TANI_MINOR } from "../senaryolar";
import { Gorev, Skor, useSkor } from "./ortak";

type Sonuc = "dogru" | "cevrim" | "yanlis";

// Öğrencinin yazdığını akorla karşılaştırır: derece ve tür doğru ama çevrim rakamı
// eksik ya da yanlışsa "cevrim"
export function cevapDenetle(tonYazi: string, akor: PasajAkoru, cevap: string): { sonuc: Sonuc; beklenen: RomaRakami | null } {
  const notalar = SESLER.map((s) => akor[s]).filter((n): n is Nota => !!n);
  const beklenen = akorTani(tonOku(tonYazi), notalar);
  const r = romaOku(cevap);
  if (!beklenen || !r) return { sonuc: "yanlis", beklenen };
  const ayni = r.derece === beklenen.derece && r.tur === beklenen.tur && r.yedili === beklenen.yedili && romaYazi(r).replace(/\d/g, "") === romaYazi(beklenen).replace(/\d/g, "");
  if (!ayni) return { sonuc: "yanlis", beklenen };
  return { sonuc: r.cevrim === beklenen.cevrim ? "dogru" : "cevrim", beklenen };
}

const SIMGELER = ["I", "V", "i", "v", "°", "ø", "+", "6", "64", "7", "65", "43", "42"];

function Klavye({ ekle }: { ekle: (s: string) => void }) {
  return (
    <div className="ar-klavye" role="group" aria-label="Simge klavyesi">
      {SIMGELER.map((s) => (
        <button key={s} type="button" className="cip" onMouseDown={(e) => e.preventDefault()} onClick={() => ekle(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}

function AnalizAlani({ tonYazi, akorlar, ust, bitince }: { tonYazi: string; akorlar: PasajAkoru[]; ust?: string[]; bitince?: (hepsiDogru: boolean) => void }) {
  const [cevaplar, setCevaplar] = useState<string[]>(() => akorlar.map(() => ""));
  const [denetlendi, setDenetlendi] = useState(false);
  const [goster, setGoster] = useState(false);
  const sayildi = useRef(false);
  const odak = useRef(0);
  const sonuclar = cevaplar.map((c, i) => cevapDenetle(tonYazi, akorlar[i]!, c));
  const dogruSayi = sonuclar.filter((s) => s.sonuc === "dogru").length;
  const ekle = (s: string) => {
    const i = odak.current;
    setCevaplar((x) => x.map((c, k) => (k === i ? c + s : c)));
    setDenetlendi(false);
    document.getElementById(`ar-analiz-${i}`)?.focus();
  };
  return (
    <>
      <div className="ar-porte-kutu">
        <Porte akorlar={akorlar} secenekler={{ ton: tonYazi, ust, alt: goster ? sonuclar.map((s) => (s.beklenen ? romaYazi(s.beklenen) : "?")) : undefined, olcu: undefined }} etiket={`${tonAdi(tonOku(tonYazi))} pasaj, ${akorlar.length} akor`} />
      </div>
      <div className="ar-analiz">
        <span className="ar-not">{tonAdi(tonOku(tonYazi))}:</span>
        {akorlar.map((_, i) => (
          <label key={i}>
            {i + 1}
            <input
              id={`ar-analiz-${i}`}
              type="text"
              value={cevaplar[i]}
              autoComplete="off"
              spellCheck={false}
              aria-label={`${i + 1}. akorun roman rakamı`}
              className={denetlendi ? (sonuclar[i]!.sonuc === "dogru" ? "ar-dogru" : "ar-yanlis") : ""}
              onFocus={() => (odak.current = i)}
              onChange={(e) => {
                const v = e.target.value;
                setCevaplar((x) => x.map((c, k) => (k === i ? v : c)));
                setDenetlendi(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") setDenetlendi(true);
              }}
            />
          </label>
        ))}
      </div>
      <Klavye ekle={ekle} />
      <div className="ar-satir">
        <button
          type="button"
          className="cip ar-ana"
          onClick={() => {
            setDenetlendi(true);
            // Skor yalnız ilk denetlemede sayılır
            if (!sayildi.current && !goster) bitince?.(dogruSayi === akorlar.length);
            sayildi.current = true;
          }}
        >
          Denetle
        </button>
        <button type="button" className="cip" onClick={() => cal(akorlar)}>▶ Dinle</button>
        <button type="button" className="cip" onClick={() => ((sayildi.current = true), setGoster((g) => !g))}>{goster ? "Cevapları gizle" : "Cevapları göster"}</button>
        <button type="button" className="cip" onClick={() => (setCevaplar(akorlar.map(() => "")), setDenetlendi(false))}>Temizle</button>
      </div>
      {denetlendi && (
        <ul className="ar-sorunlar" aria-live="polite">
          {dogruSayi === akorlar.length ? (
            <li className="ar-tamam">✓ {akorlar.length > 1 ? "Bütün akorlar doğru." : "Doğru."}</li>
          ) : (
            sonuclar.map((s, i) =>
              s.sonuc === "dogru" ? null : (
                <li key={i} className={s.sonuc === "cevrim" ? "ar-uyari" : "ar-hata"}>
                  <b>{i + 1}. akor:</b>{" "}
                  {!cevaplar[i]!.trim()
                    ? "boş."
                    : !romaOku(cevaplar[i]!)
                      ? `"${cevaplar[i]}" okunamadı; V, ii°6, V65 gibi yaz.`
                      : s.sonuc === "cevrim"
                        ? "akor doğru ama çevrim rakamı tutmuyor. Bastaki notaya bak: kök mü, üçlü mü, beşli mi?"
                        : "akor tutmuyor. Notaları üçlüler yığını olarak dizip kökü bul."}
                </li>
              ),
            )
          )}
        </ul>
      )}
    </>
  );
}

function Koral() {
  const [k, setK] = useState(0);
  const koral = ANALIZ_KORALLERI[k]!;
  const akorlar = useMemo(() => pasajOku(koral.pasaj), [koral]);
  return (
    <>
      <div className="ar-senaryolar" role="group" aria-label="Koral">
        {ANALIZ_KORALLERI.map((x, i) => (
          <button key={x.ad} type="button" className="cip" aria-pressed={i === k} onClick={() => setK(i)}>
            {x.ad}
          </button>
        ))}
      </div>
      <Gorev>
        Her akorun altına roman rakamını yaz. Çevrimdeki akorlarda rakamı da ekle (<strong>V6</strong>, <strong>ii°6</strong>, <strong>I64</strong>). Minör tonda yedenin yükseltildiğini unutma.
      </Gorev>
      <AnalizAlani key={k} tonYazi={koral.ton} akorlar={akorlar} ust={akorlar.map((_, i) => String(i + 1))} />
    </>
  );
}

function HizliTani() {
  const skor = useSkor();
  const yeni = () => {
    for (;;) {
      const minor = Math.random() < 0.45;
      const t = sec(Math.random, minor ? MINOR_TONLAR : MAJOR_TONLAR);
      const r = sec(Math.random, minor ? TANI_MINOR : TANI_MAJOR);
      const a = akorUret(Math.random, t, r);
      if (a) return { t, akor: { ...a, sure: 1 } as PasajAkoru, no: Math.random() };
    }
  };
  const [soru, setSoru] = useState(yeni);
  return (
    <>
      <Gorev>Tek akor gelir; tonu altında yazıyor. Roman rakamını çevrim rakamıyla birlikte yaz ve Denetle'ye bas.</Gorev>
      <AnalizAlani key={soru.no} tonYazi={soru.t} akorlar={[soru.akor]} bitince={(d) => skor.ekle(d)} />
      <div className="ar-satir">
        <button type="button" className="cip" onClick={() => setSoru(yeni())}>Yeni akor →</button>
        <Skor s={skor} />
      </div>
    </>
  );
}

export function AnalizDeneyi() {
  const [kip, setKip] = useState<"koral" | "tani">("koral");
  return (
    <div className="ar">
      <div className="ar-senaryolar" role="group" aria-label="Kip">
        <button type="button" className="cip" aria-pressed={kip === "koral"} onClick={() => setKip("koral")}>Koral analizi</button>
        <button type="button" className="cip" aria-pressed={kip === "tani"} onClick={() => setKip("tani")}>Hızlı tanı</button>
      </div>
      {kip === "koral" ? <Koral /> : <HizliTani />}
    </div>
  );
}
