// Hesap formlarının ortak parçaları

import { useEffect, useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { KOD_HANE, parolaGucu } from "../../shared/hesap";

interface AlanProps extends InputHTMLAttributes<HTMLInputElement> {
  etiket: string;
  hata?: string | null;
  not?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
  onDeger: (v: string) => void;
}

export function Alan({ etiket, hata, not, inputRef, onDeger, ...input }: AlanProps) {
  const id = useId();
  const notId = `${id}-not`;
  return (
    <div className="alan">
      <label htmlFor={id}>{etiket}</label>
      <input
        id={id}
        ref={inputRef}
        {...input}
        onChange={(e) => onDeger(e.target.value)}
        aria-invalid={hata ? true : undefined}
        aria-describedby={hata || not ? notId : undefined}
      />
      {(hata || not) && (
        <div id={notId} className={hata ? "alan-hata" : "alan-not"}>
          {hata ?? not}
        </div>
      )}
    </div>
  );
}

const SEVIYE = ["Kabul edilmez", "Zayıf", "Orta", "Güçlü"] as const;

export function ParolaGucuCubugu({ parola, ilgili }: { parola: string; ilgili: string[] }) {
  if (!parola) return null;
  const g = parolaGucu(parola, ilgili);
  return (
    <div className={`parola-gucu seviye-${g.seviye}`} aria-live="polite">
      <div className="parola-gucu-cubuk" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={g.seviye >= i ? "dolu" : undefined} />
        ))}
      </div>
      <span className="parola-gucu-ad">{SEVIYE[g.seviye]}</span>
      {g.ipucu && <span className="parola-gucu-ipucu">{g.ipucu}</span>}
    </div>
  );
}

// "Kodu yeniden gönder" için geri sayım
export function useGeriSayim(baslangic: number): [number, (s: number) => void] {
  const [kalan, setKalan] = useState(baslangic);
  useEffect(() => {
    if (kalan <= 0) return;
    const t = setTimeout(() => setKalan((k) => k - 1), 1000);
    return () => clearTimeout(t);
  }, [kalan]);
  return [kalan, setKalan];
}

export function KodAlani({ kod, setKod, hata, inputRef }: { kod: string; setKod: (k: string) => void; hata?: string | null; inputRef?: Ref<HTMLInputElement> }) {
  return (
    <Alan
      etiket={`${KOD_HANE} haneli kod`}
      inputRef={inputRef}
      className="kod-girisi mono"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern={`[0-9]{${KOD_HANE}}`}
      maxLength={KOD_HANE}
      value={kod}
      onDeger={(v) => setKod(v.replace(/\D/g, "").slice(0, KOD_HANE))}
      hata={hata}
      autoFocus
    />
  );
}

export function FormHatasi({ hata }: { hata: string | null }) {
  if (!hata) return null;
  return (
    <p className="form-hata" role="alert">
      {hata}
    </p>
  );
}

export function HesapFaydalari() {
  return (
    <aside className="hesap-fayda" aria-label="Hesap ne kazandırır">
      <h2>Hesap ne kazandırır?</h2>
      <ul>
        <li>İlerlemen ve tekrar sıran kaybolmaz; misafirken çözdüklerin hesabına taşınır.</li>
        <li>Telefon, tablet ve bilgisayarda kaldığın yerden devam edersin.</li>
        <li>Kendi sorularını önerebilir, yöneticiyle doğrudan mesajlaşabilirsin.</li>
      </ul>
    </aside>
  );
}
