// "Benzerini çöz" yığını: düğmeye basınca aynı mantıktaki sıradaki soru, çözülen kartın
// üstüne aşağıdan biner; alttakiler üst kenarlarından hafifçe küçülür ve ince birer
// basamak olarak görünür kalır. Basamağa ya da numaraya basınca o karta dönülür;
// kartlar yerinde kaldığı için verilen cevaplar kaybolmaz, yalnızca açık çözüm kapanır.
import { useLayoutEffect, useRef, useState } from "react";
import { QuestionCard } from "../pages/Questions";
import type { Question, SoruDurumlari } from "../../shared/api";
import { hareketAzaltilmis } from "./Daktilo";

export interface YiginKarti {
  q: Question;
  // İlk kartta yok
  fark?: string;
}

export function KartYigini({ kartlar: ilkKartlar, n, durumlar, dersBagi = false }: { kartlar: YiginKarti[]; n: number; durumlar: SoruDurumlari; dersBagi?: boolean }) {
  // Liste değişse de açılmış yığının kartları yerinde kalır
  const [kartlar] = useState(ilkKartlar);
  const [acilan, setAcilan] = useState(1);
  const [on, setOn] = useState(0);
  // Geçişi bitmiş ön kart: eski kartın çözümü ancak geçiş bitince kapanır, yoksa gözün önünde kaybolur
  const [duran, setDuran] = useState(0);
  const [sonuclar, setSonuclar] = useState<Record<string, boolean>>({});
  const kok = useRef<HTMLDivElement>(null);
  const deste = useRef<HTMLDivElement>(null);
  // Geçişten önceki görünüm: destenin boyu, ekrandaki yeri ve öndeki kart
  const once = useRef<{ boy: number; ust: number; on: number } | null>(null);
  const bitir = useRef<(() => void) | null>(null);

  const git = (i: number) => {
    if (i === on) return;
    bitir.current?.();
    const d = deste.current!;
    once.current = { boy: d.offsetHeight, ust: d.getBoundingClientRect().top, on };
    setAcilan((a) => Math.max(a, i + 1));
    setOn(i);
  };

  // Sayfa hemen yeni yerine kaydırılır, ama eski kart aynı miktarda ters yöne çekildiği için
  // yerinde duruyor görünür; yeni kart onun üstüne biner. Uzun çözümden geçerken görüntü sıçramaz.
  useLayoutEffect(() => {
    if (!once.current) return;
    const { boy, ust, on: eskiSira } = once.current;
    once.current = null;
    const d = deste.current!;
    const kart = d.children[on] as HTMLElement;
    const eski = d.children[eskiSira] as HTMLElement;
    kart.focus({ preventScroll: true });
    if (kok.current!.getBoundingClientRect().top < parseFloat(getComputedStyle(kok.current!).scrollMarginTop)) kok.current!.scrollIntoView({ block: "start", behavior: "instant" });
    if (hareketAzaltilmis()) return setDuran(on);
    const kayma = d.getBoundingClientRect().top - ust;
    const ilkBoy = Math.max(0, boy - kayma);
    const sonBoy = d.offsetHeight;
    const sure = { duration: 460, easing: "cubic-bezier(.4, 0, .2, 1)" };
    const geri = on < eskiSira;
    // Geri dönerken kalkan kart, inene kadar üstte görünür kalır
    if (geri) {
      eski.hidden = false;
      eski.classList.add("kalkan");
    }
    const icerik = eski.querySelector<HTMLElement>(".question")!;
    const hareketler = [
      d.animate([{ height: `${ilkBoy}px`, overflow: "clip" }, { height: `${sonBoy}px`, overflow: "clip" }], sure),
      icerik.animate([{ transform: `translateY(${-kayma}px)` }, { transform: `translateY(${-kayma}px)` }], sure),
      geri
        ? eski.animate([{ transform: "none" }, { transform: `translateY(${Math.max(ilkBoy, sonBoy)}px)` }], sure)
        : kart.animate([{ transform: `translateY(${ilkBoy}px)` }, { transform: "none" }], sure),
    ];
    const son = () => {
      if (bitir.current !== son) return;
      bitir.current = null;
      hareketler.forEach((h) => h.cancel());
      setDuran(on);
      if (geri) {
        eski.hidden = true;
        eski.classList.remove("kalkan");
      }
    };
    bitir.current = son;
    hareketler[0]!.onfinish = son;
  }, [on]);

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
            onClick={i < on ? () => git(i) : undefined}
            title={i < on ? "Bu karta dön" : undefined}
          >
            <div className="yigin-ic" inert={i < on}>
              <QuestionCard q={q} n={i ? `${n}.${i}` : n} dersBagi={dersBagi} durum={durumlar[q.id]} fark={fark} arkada={i !== on && i !== duran} onSonuc={(dogru) => setSonuclar((s) => ({ ...s, [q.id]: dogru }))} />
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
