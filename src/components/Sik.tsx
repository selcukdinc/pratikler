// Optik form şıkkı: harfli kabarcık işaretlenir, bütün satır basılabilir. Cevaptan sonra
// doğru metnin üstünden fosforlu kalem, yanlış seçimin üstünden kırmızı çizgi geçer.
// Soru kartı, çıkmış sınav denemesi, seviye testi ve soru önizlemesi bunu kullanır.
import type { ReactNode } from "react";

interface Props {
  // Aynı sorunun şıkları aynı adı taşır
  name: string;
  harf: string;
  // Doğru/Yanlış sorusunda harf metni yineler; okunmaz
  harfGizli?: boolean;
  secili: boolean;
  sec?: () => void;
  durum?: "dogru" | "yanlis";
  not?: ReactNode;
  children: ReactNode;
}

export function Sik({ name, harf, harfGizli, secili, sec, durum, not, children }: Props) {
  return (
    <label className={`sik${durum ? ` ${durum}` : ""}`}>
      <input className="sr-only" type="radio" name={name} checked={secili} onChange={sec} disabled={!sec} />
      <span className={`kabarcik${secili ? " dolu" : ""}`} aria-hidden={harfGizli}>{harf}</span>
      <span className="sik-govde">
        <span className="sik-metin">{children}</span>
        {not && <span className="sik-not"> {not}</span>}
      </span>
    </label>
  );
}
