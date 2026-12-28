// Tek-seçimli segment denetimi (Toggle Group / Segmented Control).
// role="radiogroup" + ok tuşlarıyla gezinme + en az 44 px dokunma hedefi.

import { useRef } from "react";

export interface Secenek<T extends string | number> {
  deger: T;
  etiket: string;
}

interface Props<T extends string | number> {
  etiket: string;
  secenekler: readonly Secenek<T>[];
  deger: T;
  onDegistir: (yeni: T) => void;
  ariaLabel?: string;
  "data-tur"?: string;
}

export function SecimCubugu<T extends string | number>({
  etiket,
  secenekler,
  deger,
  onDegistir,
  ariaLabel,
  "data-tur": dataTur,
}: Props<T>) {
  const grupRef = useRef<HTMLDivElement>(null);

  const tus = (e: React.KeyboardEvent, i: number) => {
    let hedef = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") hedef = (i + 1) % secenekler.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") hedef = (i - 1 + secenekler.length) % secenekler.length;
    else if (e.key === "Home") hedef = 0;
    else if (e.key === "End") hedef = secenekler.length - 1;
    if (hedef < 0) return;
    e.preventDefault();
    onDegistir(secenekler[hedef]!.deger);
    const dugmeler = grupRef.current?.querySelectorAll<HTMLButtonElement>("[role='radio']");
    dugmeler?.[hedef]?.focus();
  };

  return (
    <div className="secici-satir" data-tur={dataTur}>
      <span className="secici-etiket">{etiket}</span>
      <div className="segment-grup" role="radiogroup" aria-label={ariaLabel ?? etiket} ref={grupRef}>
        {secenekler.map((s, i) => {
          const secili = s.deger === deger;
          return (
            <button
              key={String(s.deger)}
              type="button"
              role="radio"
              aria-checked={secili}
              tabIndex={secili ? 0 : -1}
              className={`segment-oge${secili ? " etkin" : ""}`}
              onClick={() => onDegistir(s.deger)}
              onKeyDown={(e) => tus(e, i)}
            >
              {s.etiket}
            </button>
          );
        })}
      </div>
    </div>
  );
}
