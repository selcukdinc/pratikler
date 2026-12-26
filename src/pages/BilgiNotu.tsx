// Bilgi notu (cheat sheet): dersin özeti bir A4'ün önünde ve arkasında. İçerik
// icerik/<pratik>/istemci'den gelir (bilgiNotu); yazdırma sınav kağıdıyla ortaktır.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { KAGIT_MM } from "../../shared/sinav";
import { Markdown } from "../components/Markdown";
import { OZELLIKLER, type BilgiNotuIcerigi } from "../lib/icerik";
import { kagitYazdir } from "../lib/kagitYazdir";
import { PRATIK } from "../lib/pratik";
import "./BilgiNotu.css";

const A4 = KAGIT_MM.A4;
// En büyük punto, 45 karakterlik kod satırının sütuna sığdığı değerdir
const PUNTO = { en: 5.9, az: 4 };

export function BilgiNotu() {
  const [not, setNot] = useState<BilgiNotuIcerigi | null>(null);
  const [hata, setHata] = useState(false);
  const [olcek, setOlcek] = useState(1.3);
  const kok = useRef<HTMLDivElement>(null);

  useEffect(() => {
    OZELLIKLER.bilgiNotu?.().then(setNot, () => setHata(true));
  }, []);

  // İki yüze de sığan en büyük punto; yazı tipi bilgisayara göre değiştiği için ölçülür
  useLayoutEffect(() => {
    const el = kok.current;
    if (!el || !not) return;
    const sutunlar = [...el.querySelectorAll<HTMLElement>(".not-sutunlar")];
    const sigdir = () => {
      for (let p = PUNTO.en; p >= PUNTO.az; p = Math.round((p - 0.1) * 10) / 10) {
        el.style.setProperty("--punto", `${p}pt`);
        if (sutunlar.every((s) => s.scrollWidth <= s.clientWidth + 1)) return;
      }
    };
    sigdir();
    void document.fonts?.ready.then(sigdir);
  }, [not]);

  if (!OZELLIKLER.bilgiNotu) return <p className="empty">Bu pratiğin bilgi notu henüz yok.</p>;
  if (hata) return <p className="empty" role="alert">Bilgi notu yüklenemedi. Sayfayı yenile.</p>;
  if (!not) return <p className="empty" role="status">Yükleniyor…</p>;
  return (
    <div className="bilgi-notu">
      <div className="not-arac">
        <button className="primary" data-tur="not-yazdir" onClick={() => kagitYazdir(kok.current, A4, not.baslik)}>Yazdır / PDF indir</button>
        <label>Yakınlık <input type="range" min={0.5} max={2} step={0.1} value={olcek} onChange={(e) => setOlcek(Number(e.target.value))} /></label>
        <span className="not-ipucu">Bir A4, ön ve arka. Yazdırırken çift taraflıyı aç, ölçeği %100 bırak, üstbilgi ve altbilgiyi kapat.</span>
      </div>
      <div className="not-kaydir" ref={kok} tabIndex={0} role="region" aria-label={`${not.baslik} önizlemesi`} style={{ ["--kagit-olcek" as string]: olcek }}>
        <div className="kagit-sayfalar">
          {not.yuzler.map((bolumler, i) => (
            <section key={i} className="kagit kagit-sayfa not-sayfa" style={{ width: `${A4.en}mm`, height: `${A4.boy}mm` }}>
              <header><strong>{not.baslik}</strong><span>{PRATIK.ad} · {i === 0 ? "ön yüz" : "arka yüz"}</span></header>
              <div className="not-sutunlar">
                {bolumler.map((b) => (
                  <article key={b.baslik}>
                    <h2>{b.baslik}</h2>
                    <Markdown text={b.metin} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
