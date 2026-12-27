// Yöneticinin duyurusu. Tek satıra sığan duyuru durur; sığmayan ya da birden çok satırlı
// olan kayar. "Durdur" metni kırpılmadan alt alta gösterir ve tarayıcıda hatırlanır.

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { hareketAzaltilmis } from "./Daktilo";
import { inline } from "./Markdown";

const DUR = "pratik:duyuru-dur";
const HIZ = 45; // piksel/saniye
const ARA = 64; // öğeler arası boşluk; styles.css .duyuru-grup ile aynı

function durduOku() {
  try {
    return localStorage.getItem(DUR) === "1";
  } catch {
    return false;
  }
}

export function Duyuru({ metin }: { metin: string }) {
  const satirlar = metin.split("\n").map((s) => s.trim()).filter(Boolean);
  const [durdu, setDurdu] = useState(durduOku);
  // tekrar: içeriğin kabı doldurmak için kaç kez yazıldığı; 0 ise kaymaz
  const [olcu, setOlcu] = useState({ tekrar: 0, en: 0 });
  const kap = useRef<HTMLDivElement>(null);
  const olcek = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const k = kap.current, m = olcek.current;
    if (!k || !m) return;
    const olc = () => {
      const en = m.offsetWidth, yer = k.clientWidth;
      const kayar = !hareketAzaltilmis() && (satirlar.length > 1 || en > yer);
      setOlcu(kayar ? { tekrar: Math.max(1, Math.ceil(yer / (en + ARA))), en: en + ARA } : { tekrar: 0, en: 0 });
    };
    olc();
    const ro = new ResizeObserver(olc);
    ro.observe(k);
    ro.observe(m);
    return () => ro.disconnect();
  }, [metin]); // eslint-disable-line react-hooks/exhaustive-deps

  const degistir = () => {
    setDurdu(!durdu);
    try {
      if (durdu) localStorage.removeItem(DUR);
      else localStorage.setItem(DUR, "1");
    } catch {
      // yalnızca bu sayfada geçerli
    }
  };

  const kayiyor = olcu.tekrar > 0 && !durdu;
  const icerik = satirlar.map((s, i) => <span key={i}>{inline(s)}</span>);
  return (
    <section className={`duyuru${kayiyor ? " kayar" : ""}`} aria-label="Duyuru">
      <div ref={kap} className="duyuru-kap">
        <span ref={olcek} className="duyuru-olcek duyuru-grup" aria-hidden="true" inert>{icerik}</span>
        <div className="duyuru-yol" style={kayiyor ? ({ "--sure": `${(olcu.en * olcu.tekrar) / HIZ}s` } as CSSProperties) : undefined}>
          <div className="duyuru-grup" role="status">{icerik}</div>
          {/* Kesintisiz akış için kopyalar: okunmaz ve odak almaz */}
          {kayiyor && Array.from({ length: olcu.tekrar * 2 - 1 }, (_, i) => <div key={i} className="duyuru-grup" aria-hidden="true" inert>{icerik}</div>)}
        </div>
      </div>
      {olcu.tekrar > 0 && (
        <button type="button" className="icon duyuru-dugme" aria-pressed={durdu} onClick={degistir} aria-label="Duyuruyu durdur" title={durdu ? "Duyuruyu kaydır" : "Duyuruyu durdur"}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={durdu ? "M3 1l9 6-9 6z" : "M2 1h3.5v12H2zM8.5 1H12v12H8.5z"} /></svg>
        </button>
      )}
    </section>
  );
}
