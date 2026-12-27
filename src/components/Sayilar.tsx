// Hareketli sayılar. Ekran okuyucu yalnızca son değeri okur; hareketli kopya gizlidir.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hareketAzaltilmis } from "./Daktilo";

const RAKAM = Array.from({ length: 10 }, (_, i) => i);
// Oturum boyunca bir kez saymış anahtarlar: veri yeniden gelince baştan saymaz
const OYNANDI = new Set<string>();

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

// 0'dan hedefe 600 ms'de sayan değer; son kare hedefin kendisidir.
// etkin: görünür olunca başlar. anahtar: aynı oturumda yeniden saymayı önler.
export function useSayac(hedef: number, etkin = true, anahtar?: string): number {
  const zatenOynandi = (anahtar !== undefined && OYNANDI.has(anahtar)) || hareketAzaltilmis();
  const oynandi = useRef(zatenOynandi);
  const [n, setN] = useState(() => (zatenOynandi ? hedef : 0));

  useEffect(() => {
    if (hareketAzaltilmis() || oynandi.current || (anahtar !== undefined && OYNANDI.has(anahtar))) {
      oynandi.current = true;
      setN(hedef);
      return;
    }
    if (!etkin) return;
    oynandi.current = true;
    if (anahtar !== undefined) OYNANDI.add(anahtar);
    const bas = performance.now();
    let kare = requestAnimationFrame(function adim(an) {
      const t = Math.min(1, Math.max(0, (an - bas) / 600));
      setN(t < 1 ? Math.round(hedef * (1 - (1 - t) ** 3)) : hedef);
      if (t < 1) kare = requestAnimationFrame(adim);
    });
    return () => cancelAnimationFrame(kare);
  }, [hedef, etkin, anahtar]);

  return n;
}

// Görünür olunca bir kez sayan bileşen; genişlik son değere göre ayrılır, zıplamaz
export function Sayac({
  deger,
  onek = "",
  sonek = "",
  anahtar,
  bicimle,
}: {
  deger: number;
  onek?: string;
  sonek?: string;
  anahtar?: string;
  bicimle?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [gorunur, setGorunur] = useState(() => hareketAzaltilmis() || typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (gorunur) return;
    const el = ref.current;
    if (!el) return;
    const g = new IntersectionObserver(
      (girdiler) => {
        if (girdiler.some((e) => e.isIntersecting)) {
          setGorunur(true);
          g.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    g.observe(el);
    return () => g.disconnect();
  }, [gorunur]);

  const n = useSayac(deger, gorunur, anahtar);
  const bicimli = (x: number) => (bicimle ? bicimle(x) : String(x));
  const sonSayi = bicimli(deger);
  const son = `${onek}${sonSayi}${sonek}`;
  return (
    <span ref={ref} className="sayac">
      <span className="sr-only">{son}</span>
      <span aria-hidden="true">
        {onek}
        <span style={n !== deger ? { display: "inline-block", minWidth: `${sonSayi.length}ch`, textAlign: "right" } : undefined}>{bicimli(n)}</span>
        {sonek}
      </span>
    </span>
  );
}
