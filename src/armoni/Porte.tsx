// Porte çiziminin React sarmalayıcısı: çizim porteCizim.ts'ten gelir, üstüne tıklama
// alanları, seçili nota halkası ve fareyle gezerken hayalet nota konur.

import { useRef, useState, type KeyboardEvent } from "react";
import { porteCiz, type PorteSecenekleri } from "./porteCizim";
import type { PasajAkoru, Ses } from "./denetim";
import "./armoni.css";

export interface PorteOlaylari {
  // Akor sütununda boş bir yere tıklandı: dizek konumu ve porte
  yerTikla?: (akor: number, dizek: number, porte: "sol" | "fa") => void;
  notaTikla?: (akor: number, ses: Ses) => void;
  // Klavye: seçili notayı oynatmak için
  tus?: (e: KeyboardEvent<SVGSVGElement>) => void;
}

export function Porte({
  akorlar,
  secenekler,
  etiket,
  secili,
  olaylar,
  hayaletPorte,
}: {
  akorlar: PasajAkoru[];
  secenekler: PorteSecenekleri;
  etiket: string;
  secili?: { akor: number; ses: Ses } | null;
  olaylar?: PorteOlaylari;
  // Hayalet nota yalnız bu porteye düşer (seçili ses S/A ise sol, T/B ise fa); yoksa tıklanan yerin portesi
  hayaletPorte?: "sol" | "fa";
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [hayalet, setHayalet] = useState<{ akor: number; d: number; porte: "sol" | "fa" } | null>(null);
  const etkilesimli = !!(olaylar?.yerTikla || olaylar?.notaTikla);
  const { svg, yer } = porteCiz(akorlar, { minEn: 380, ...secenekler, ekGenislik: etkilesimli ? 10 : 0 });

  const konum = (e: { clientX: number; clientY: number }) => {
    const s = ref.current;
    const m = s?.getScreenCTM();
    if (!s || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return p;
  };
  const yerBul = (e: { clientX: number; clientY: number }, akor: number) => {
    const p = konum(e);
    if (!p) return null;
    const porte = hayaletPorte ?? yer.porteBul(p.y);
    const d = yer.dizekBul(p.y, porte);
    return { akor, d, porte };
  };

  return (
    <svg
      ref={ref}
      className={`ar-porte${etkilesimli ? " ar-etkilesimli" : ""}`}
      viewBox={`0 0 ${yer.en} ${yer.boy}`}
      // Kısa pasajlar ekranı boydan boya kaplayıp dev görünmesin
      style={{ maxWidth: Math.round(yer.en * 1.7) }}
      role="img"
      aria-label={etiket}
      tabIndex={olaylar?.tus ? 0 : undefined}
      onKeyDown={olaylar?.tus}
      onMouseLeave={() => setHayalet(null)}
    >
      <g dangerouslySetInnerHTML={{ __html: svg }} />
      {olaylar?.yerTikla &&
        yer.akorlar.map((a, i) => (
          <rect
            key={`s${i}`}
            className="ar-sutun"
            x={a.x - 16}
            y={yer.solUst - 40}
            width={32}
            height={yer.boy - yer.solUst + 20}
            onMouseMove={(e) => setHayalet(yerBul(e, i))}
            onClick={(e) => {
              const h = yerBul(e, i);
              if (h) olaylar.yerTikla!(h.akor, h.d, h.porte);
            }}
          >
            <title>{`${i + 1}. akor: nota koymak için tıkla`}</title>
          </rect>
        ))}
      {hayalet && olaylar?.yerTikla && (
        <ellipse className="ar-hayalet" cx={yer.akorlar[hayalet.akor]!.x} cy={yer.dizekY(hayalet.d, hayalet.porte)} rx={5.7} ry={4.1} transform={`rotate(-22 ${yer.akorlar[hayalet.akor]!.x} ${yer.dizekY(hayalet.d, hayalet.porte)})`} />
      )}
      {secili &&
        yer.notalar
          .filter((n) => n.akor === secili.akor && n.ses === secili.ses)
          .map((n) => <circle key="secili" className="ar-secili" cx={n.x} cy={n.y} r={9.5} />)}
      {olaylar?.notaTikla &&
        yer.notalar.map((n) => (
          <circle
            key={`n${n.akor}-${n.ses}`}
            className="ar-nota-alani"
            cx={n.x}
            cy={n.y}
            r={7}
            onClick={(e) => {
              e.stopPropagation();
              olaylar.notaTikla!(n.akor, n.ses);
            }}
          >
            <title>{`${n.akor + 1}. akor, ${({ S: "soprano", A: "alto", T: "tenor", B: "bas" } as const)[n.ses]}`}</title>
          </circle>
        ))}
    </svg>
  );
}
