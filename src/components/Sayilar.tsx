// Hareketli sayılar. Ekran okuyucu yalnızca son değeri okur; hareketli kopya gizlidir.
import { useEffect, useState, type CSSProperties } from "react";
import { hareketAzaltilmis } from "./Daktilo";

const RAKAM = Array.from({ length: 10 }, (_, i) => i);

// Kilometre sayacı: yalnızca değer değişince ilgili basamak döner, ilk çizimde durur
export function Odometre({ n }: { n: number }) {
  const b = String(n);
  return (
    <>
      <span className="sr-only">{n}</span>
      <span className="odometre" aria-hidden="true">
        {[...b].map((d, i) => (
          // Sağdan numaralanır: 9'dan 10'a geçerken birler basamağı yerinde döner
          <span key={b.length - i}><i style={{ "--d": d } as CSSProperties}>{RAKAM.map((r) => <b key={r}>{r}</b>)}</i></span>
        ))}
      </span>
    </>
  );
}

// 0'dan hedefe 600 ms'de sayan değer; son kare hedefin kendisidir
export function useSayac(hedef: number): number {
  const [n, setN] = useState(() => (hareketAzaltilmis() ? hedef : 0));
  useEffect(() => {
    if (hareketAzaltilmis()) return setN(hedef);
    const bas = performance.now();
    let kare = requestAnimationFrame(function adim(an) {
      const t = Math.min(1, Math.max(0, (an - bas) / 600));
      setN(t < 1 ? Math.round(hedef * (1 - (1 - t) ** 3)) : hedef);
      if (t < 1) kare = requestAnimationFrame(adim);
    });
    return () => cancelAnimationFrame(kare);
  }, [hedef]);
  return n;
}
