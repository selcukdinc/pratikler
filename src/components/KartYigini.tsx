// "Benzerini çöz" yığını: düğmeye basınca aynı mantıktaki sıradaki soru, çözülen kartın
// üstüne aşağıdan biner; alttakiler üst kenarlarından hafifçe küçülür ve ince birer
// basamak olarak görünür kalır. Basamağa ya da numaraya basınca o karta dönülür;
// kartlar yerinde kaldığı için verilen cevaplar kaybolmaz.
import { useLayoutEffect, useRef, useState } from "react";
import { QuestionCard } from "../pages/Questions";
import type { Question, SoruDurumlari } from "../../shared/api";
import { hareketAzaltilmis } from "./Daktilo";

export interface YiginKarti {
  q: Question;
  // İlk kartta yok
  fark?: string;
}

export function KartYigini({ kartlar, n, durumlar }: { kartlar: YiginKarti[]; n: number; durumlar: SoruDurumlari }) {
  const [acilan, setAcilan] = useState(1);
  const [on, setOn] = useState(0);
  const [sonuclar, setSonuclar] = useState<Record<string, boolean>>({});
  const kok = useRef<HTMLDivElement>(null);
  const deste = useRef<HTMLDivElement>(null);
  const eskiBoy = useRef<number | null>(null);

  const git = (i: number) => {
    if (i === on) return;
    eskiBoy.current = deste.current!.offsetHeight;
    setAcilan((a) => Math.max(a, i + 1));
    setOn(i);
  };

  useLayoutEffect(() => {
    const d = deste.current!;
    if (eskiBoy.current === null) return;
    const eski = eskiBoy.current;
    eskiBoy.current = null;
    const kart = d.children[on] as HTMLElement;
    kart.focus({ preventScroll: true });
    if (!hareketAzaltilmis()) {
      const sure = { duration: 420, easing: "cubic-bezier(.4, 0, .2, 1)" };
      // Boy da birlikte geçer: kısa kart uzun kartın üstüne binerken alttaki birden kesilmez
      d.animate([{ height: `${eski}px`, overflow: "clip" }, { height: `${d.offsetHeight}px`, overflow: "clip" }], sure);
      // Öne dönülen kartın kendisi kaymaz, üstündekiler kalkar
      if (kart.dataset.yon === "ileri") kart.animate([{ transform: `translateY(${eski}px)` }, { transform: "none" }], sure);
    }
    // Sayfanın sabit başlığının altında kalmasın (pay styles.css'te)
    if (kok.current!.getBoundingClientRect().top < parseFloat(getComputedStyle(kok.current!).scrollMarginTop)) kok.current!.scrollIntoView({ block: "start", behavior: hareketAzaltilmis() ? "auto" : "smooth" });
  }, [on]);

  const onceki = useRef(0);
  const ileri = on > onceki.current;
  useLayoutEffect(() => { onceki.current = on; }, [on]);

  const siradaki = kartlar[on + 1];
  const sonuc = sonuclar[kartlar[on]!.q.id];
  return (
    <div className="kart-yigini" ref={kok}>
      <div className="kart-deste" ref={deste}>
        {kartlar.slice(0, acilan).map(({ q, fark }, i) => (
          <div
            key={q.id}
            className={`yigin-kart${i < on ? " altta" : ""}`}
            style={{ "--i": i, "--ust": on - i } as React.CSSProperties}
            hidden={i > on}
            tabIndex={-1}
            role="group"
            aria-label={i ? `Benzer soru ${i}` : `Soru ${n}`}
            data-yon={i === on && ileri ? "ileri" : undefined}
            onClick={i < on ? () => git(i) : undefined}
            title={i < on ? "Bu karta dön" : undefined}
          >
            <div className="yigin-ic" inert={i < on}>
              {fark && <p className="yigin-fark"><strong>Farkı:</strong> {fark}</p>}
              <QuestionCard q={q} n={i ? `${n}.${i}` : n} dersBagi={false} durum={durumlar[q.id]} onSonuc={(dogru) => setSonuclar((s) => ({ ...s, [q.id]: dogru }))} />
            </div>
          </div>
        ))}
      </div>
      <div className="yigin-alt">
        {siradaki ? (
          <>
            <button type="button" className={`il-dugme${sonuc === undefined ? "" : " birincil"}`} onClick={() => git(on + 1)}>
              {on + 1 < acilan ? "Sonraki karta dön" : "Benzerini çöz"}
            </button>
            {sonuc !== undefined && on + 1 >= acilan && (
              <span className="hint">{sonuc ? "Doğru. Sıradakinde burada olmayan bir ayrıntı var." : "Aynı mantıkta bir soru daha çöz, otursun."}</span>
            )}
          </>
        ) : (
          sonuc !== undefined && <span className="hint">Bu gruptaki benzer sorular bitti.</span>
        )}
        {acilan > 1 && (
          <nav className="yigin-no" aria-label="Yığındaki kartlar">
            {kartlar.slice(0, acilan).map(({ q }, i) => (
              <button key={q.id} type="button" aria-current={i === on || undefined} aria-label={i ? `Benzer soru ${i}` : `Soru ${n}`} onClick={() => git(i)}>{i + 1}</button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
