// Cevap şeridi: her soru bir çizgi. Doğru tam boy, yanlış yarım boy, boş yalnızca taban
// (renk ayırt edilemese de okunur). Sayılar yanındaki metinde yazdığı için ekran okuyucuya kapalı.
import type { CSSProperties } from "react";

// canli: yeni cevabın çizgisi tabandan yükselir. sirali: çizgiler soldan sağa art arda yükselir (sonuç)
export function Serit({ sonuclar, simdi, canli, sirali }: { sonuclar: (boolean | undefined)[]; simdi?: number; canli?: boolean; sirali?: boolean }) {
  return (
    <span className={`serit${sonuclar.length > 120 ? " sik-cizgi" : ""}${canli || sirali ? " canli" : ""}`} aria-hidden="true">
      {sonuclar.map((d, i) => (
        <i key={i} className={`${d === undefined ? "" : d ? "dogru" : "yanlis"}${i === simdi ? " simdi" : ""}`}
          style={sirali ? ({ "--g": `${Math.round((i / sonuclar.length) * 400)}ms` } as CSSProperties) : undefined} />
      ))}
    </span>
  );
}
