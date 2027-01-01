// Tıklanarak açılıp kapanan bilgi balonu (Toggletip / Popover).
// Formu kalabalıklaştırmadan kuralları (ör. günlük öneri sınırı) açıklar; Escape ve dış tıklamayla kapanır.

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface Props {
  etiket: string;
  children: ReactNode;
}

export function BilgiIpuclari({ etiket, children }: Props) {
  const [acik, setAcik] = useState(false);
  const id = useId();
  const kapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!acik) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAcik(false);
    };
    const tikla = (e: MouseEvent) => {
      if (kapRef.current && !kapRef.current.contains(e.target as Node)) setAcik(false);
    };
    document.addEventListener("keydown", tus);
    document.addEventListener("mousedown", tikla);
    return () => {
      document.removeEventListener("keydown", tus);
      document.removeEventListener("mousedown", tikla);
    };
  }, [acik]);

  return (
    <span className="ipucu-kap" ref={kapRef}>
      <button
        type="button"
        className="ipucu-dugme"
        aria-expanded={acik}
        aria-controls={id}
        aria-label={etiket}
        title={etiket}
        onClick={() => setAcik((v) => !v)}
      >
        <span aria-hidden="true">?</span>
      </button>
      {acik && (
        <span id={id} className="ipucu-balon" role="note">
          {children}
        </span>
      )}
    </span>
  );
}
