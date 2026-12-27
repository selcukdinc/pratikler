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
const PX_MM = 96 / 25.4;
// En büyük punto, 45 karakterlik kod satırının sütuna sığdığı değerdir
const PUNTO = { en: 5.9, az: 4 };

const DAR_MEDYA = "(max-width: 640px)";
function useDar(): boolean {
  const [dar, setDar] = useState(() => typeof matchMedia === "function" && matchMedia(DAR_MEDYA).matches);
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const m = matchMedia(DAR_MEDYA);
    const f = () => setDar(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return dar;
}

const SUTUN = 4; // BilgiNotu.css column-count ile aynı

// Safari yazdırırken CSS sütunlarını yok sayar (tek geniş sütun basar). Bu yüzden içerik,
// ekranda sütunların bölündüğü yerlerden ayrı kutulara kopyalanır.
function sutunlaraBol(s: HTMLElement): HTMLElement[] {
  const kutu = s.getBoundingClientRect();
  const r = document.createRange();
  const sutunlari = (n: Node, a: number, b: number) => {
    r.setStart(n, a);
    r.setEnd(n, b);
    return [...r.getClientRects()].map((k) => Math.floor((SUTUN * (k.left - kutu.left)) / kutu.width));
  };
  const sinirlar: Range[] = [];
  let simdiki = 0;
  const gez = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
  for (let n = gez.nextNode(); n; n = gez.nextNode()) {
    const metin = n.nodeValue ?? "";
    if (!metin.trim() || Math.max(...sutunlari(n, 0, metin.length)) <= simdiki) continue;
    for (let i = 0; i < metin.length; i++) {
      const sutun = Math.max(...sutunlari(n, i, i + 1));
      if (sutun <= simdiki || sinirlar.length === SUTUN - 1) continue;
      simdiki = sutun;
      const sinir = document.createRange();
      sinir.setStart(n, i);
      // Öğenin başındaysa sınır öğenin önüne alınır; tablo bölünmez
      let e: Node = n.parentElement?.closest(".md-tablo") ?? n;
      if (e !== n || i === 0) {
        // Başlık da metninden ayrılmaz
        while (e.parentNode !== s && (!e.previousSibling || (e.previousSibling.nodeName === "H2" && !e.previousSibling.previousSibling))) e = e.parentNode!;
        sinir.setStartBefore(e);
      }
      sinirlar.push(sinir);
    }
  }
  return [null, ...sinirlar].map((bas, i) => {
    const parca = document.createRange();
    parca.selectNodeContents(s);
    if (bas) parca.setStart(bas.startContainer, bas.startOffset);
    const son = sinirlar[i];
    if (son) parca.setEnd(son.startContainer, son.startOffset);
    const div = document.createElement("div");
    div.append(parca.cloneContents());
    // Önceki sütundan süren madde yeniden işaret almaz
    if (bas?.startContainer.parentElement?.closest("li") && bas.startContainer.nodeType === Node.TEXT_NODE) div.querySelector("li")!.style.listStyle = "none";
    return div;
  });
}

export function BilgiNotu() {
  const [not, setNot] = useState<BilgiNotuIcerigi | null>(null);
  const [hata, setHata] = useState(false);
  const [olcek, setOlcek] = useState(1);
  const dar = useDar();
  const [kagitGor, setKagitGor] = useState(false);
  const kok = useRef<HTMLDivElement>(null);
  const olcekAyarlandi = useRef(false);
  const kagitAcik = !dar || kagitGor;

  useEffect(() => {
    OZELLIKLER.bilgiNotu?.().then(setNot, () => setHata(true));
  }, []);

  // Açılışta sayfaya sığdır (masaüstü / kağıt görünümü)
  useLayoutEffect(() => {
    const el = kok.current;
    if (!el || !not || !kagitAcik || olcekAyarlandi.current) return;
    const en = el.clientWidth - 28;
    if (en > 0) {
      const sigan = en / (A4.en * PX_MM);
      const yuvarlak = Math.min(2, Math.max(0.5, Math.round(sigan * 20) / 20));
      setOlcek(yuvarlak);
      olcekAyarlandi.current = true;
    }
  }, [not, kagitAcik]);

  // İki yüze de sığan en büyük punto; yazı tipi bilgisayara göre değiştiği için ölçülür
  useLayoutEffect(() => {
    const el = kok.current;
    if (!el || !not || !kagitAcik) return;
    const sutunlar = [...el.querySelectorAll<HTMLElement>(".not-sutunlar")];
    const sigdir = () => {
      for (let p = PUNTO.en; p >= PUNTO.az; p = Math.round((p - 0.1) * 10) / 10) {
        el.style.setProperty("--punto", `${p}pt`);
        if (sutunlar.every((s) => s.scrollWidth <= s.clientWidth + 1)) return;
      }
    };
    sigdir();
    void document.fonts?.ready.then(sigdir);
  }, [not, kagitAcik]);

  const yazdir = (ad: string) =>
    kagitYazdir(kok.current, A4, ad, (kopya) => {
      kopya.style.setProperty("--punto", kok.current!.style.getPropertyValue("--punto"));
      const asil = kok.current!.querySelectorAll<HTMLElement>(".not-sutunlar");
      // Sınırlar baskı boyunda ve altta pay bırakılarak ölçülür (.olcum)
      kok.current!.classList.add("olcum");
      kopya.querySelectorAll(".not-sutunlar").forEach((e, i) => {
        e.classList.add("bolunmus");
        e.replaceChildren(...sutunlaraBol(asil[i]));
      });
      kok.current!.classList.remove("olcum");
    });

  if (!OZELLIKLER.bilgiNotu) return <p className="empty">Bu pratiğin bilgi notu henüz yok.</p>;
  if (hata) return <p className="empty" role="alert">Bilgi notu yüklenemedi. Sayfayı yenile.</p>;
  if (!not) return <p className="empty" role="status">Yükleniyor…</p>;

  if (!kagitAcik) {
    const bolumler = not.yuzler.flat();
    return (
      <div className="bilgi-notu not-okuma-kap">
        <div className="not-arac">
          <h1 className="sayfa-h1">{not.baslik}</h1>
          <button type="button" onClick={() => setKagitGor(true)}>Kağıdı gör / yazdır</button>
        </div>
        <div className="not-okuma">
          {bolumler.map((b) => (
            <section key={b.baslik} className="not-okuma-bolum">
              <h2>{b.baslik}</h2>
              <Markdown text={b.metin} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bilgi-notu">
      <div className="not-arac">
        {dar && <button type="button" onClick={() => setKagitGor(false)}>← Okuma görünümü</button>}
        <button className="primary" data-tur="not-yazdir" onClick={() => yazdir(not.baslik)}>Yazdır / PDF indir</button>
        <label>
          Yakınlık
          <input type="range" min={0.5} max={2} step={0.05} value={olcek} onChange={(e) => setOlcek(Number(e.target.value))} />
          <span className="not-yuzde">%{Math.round(olcek * 100)}</span>
        </label>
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
