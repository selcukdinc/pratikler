// Hesap formlarının ortak parçaları

import { useCallback, useEffect, useId, useRef, useState, type ClipboardEvent, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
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

interface KodAlaniProps {
  kod: string;
  setKod: (k: string) => void;
  hata?: string | null;
  inputRef?: Ref<HTMLInputElement>;
  onTamamla?: (kod: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  etiket?: string;
}

// Tek gerçek <input> + 6 görsel kutucuk (OTP Input).
// Ekran okuyucular ve mobil "one-time-code" otomatik doldurma tek girdiyle sorunsuz çalışır;
// yapıştırmada boşluk/tire temizlenir, 6 hane tamamlanınca isteğe bağlı otomatik gönderim tetiklenir.
export function KodAlani({
  kod,
  setKod,
  hata,
  inputRef,
  onTamamla,
  disabled,
  autoFocus = true,
  etiket = `${KOD_HANE} haneli kod`,
}: KodAlaniProps) {
  const id = useId();
  const notId = `${id}-not`;
  const icRef = useRef<HTMLInputElement | null>(null);
  const sonTamamlanan = useRef<string>("");
  const [odakli, setOdakli] = useState(false);

  const birlesikRef = useCallback(
    (el: HTMLInputElement | null) => {
      icRef.current = el;
      if (typeof inputRef === "function") inputRef(el);
      else if (inputRef && "current" in inputRef) (inputRef as { current: HTMLInputElement | null }).current = el;
    },
    [inputRef],
  );

  // Kod silinir ya da kısalırsa aynı 6 haneli kod tekrar yazıldığında yeniden tetiklenebilsin
  useEffect(() => {
    if (kod.length < KOD_HANE) sonTamamlanan.current = "";
  }, [kod]);

  const isle = (ham: string) => {
    const temiz = ham.replace(/\D/g, "").slice(0, KOD_HANE);
    setKod(temiz);
    if (temiz.length === KOD_HANE && !disabled && onTamamla && sonTamamlanan.current !== temiz) {
      sonTamamlanan.current = temiz;
      onTamamla(temiz);
    }
  };

  const yapistir = (e: ClipboardEvent<HTMLInputElement>) => {
    const metin = e.clipboardData.getData("text");
    if (!metin) return;
    e.preventDefault();
    isle(metin);
  };

  const aktifIndeks = Math.min(kod.length, KOD_HANE - 1);

  return (
    <div className="alan kod-alan">
      <label htmlFor={id}>{etiket}</label>
      <div
        className={`otp-kap${odakli ? " odakli" : ""}${hata ? " hatali" : ""}${disabled ? " pasif" : ""}`}
        onClick={() => icRef.current?.focus()}
      >
        <input
          id={id}
          ref={birlesikRef}
          className="otp-girdi"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern={`[0-9]{${KOD_HANE}}`}
          value={kod}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-invalid={hata ? true : undefined}
          aria-describedby={notId}
          onChange={(e) => isle(e.target.value)}
          onPaste={yapistir}
          onFocus={() => setOdakli(true)}
          onBlur={() => setOdakli(false)}
        />
        <div className="otp-kutular" aria-hidden="true">
          {Array.from({ length: KOD_HANE }, (_, i) => {
            const karakter = kod[i] ?? "";
            const etkin = odakli && !disabled && i === aktifIndeks;
            return (
              <span
                key={i}
                className={`otp-kutu mono${karakter ? " dolu" : ""}${etkin ? " etkin" : ""}${i === 3 ? " ayrik" : ""}`}
              >
                {karakter || (etkin ? <span className="otp-imlec" /> : null)}
              </span>
            );
          })}
        </div>
      </div>
      <div id={notId} className={hata ? "alan-hata" : "alan-not"} role={hata ? "alert" : undefined}>
        {hata ?? (onTamamla ? "Kodu yaz ya da yapıştır; 6 hane dolunca kendiliğinden doğrulanır." : "E-postana gelen 6 haneli kodu yaz ya da yapıştır.")}
      </div>
    </div>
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
