// Porte üzerinde nota yazma: ses seç, sütuna tıkla, değişim işaretini düğmeyle ver,
// ok tuşlarıyla adım adım oynat. Senaryo deneyleri (A-T doldurma, melodi, serbest
// tezgah) bu bileşeni kullanır; hangi seslerin değişebileceğini deney söyler.

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { Porte } from "./Porte";
import { dizek, dizektenNota, notaGoster, type Nota } from "./nota";
import { donanim, donanimDegisimi, ton as tonOku } from "./ton";
import { SES_ADI, type PasajAkoru, type Ses } from "./denetim";
import type { PorteSecenekleri } from "./porteCizim";
import { cal, durdur } from "./ses";

export interface Secim {
  akor: number;
  ses: Ses;
}

export function NotaEditoru({
  tonYazi,
  akorlar,
  degistir,
  sesler,
  kilitli,
  secenekler,
  etiket,
  ekDugmeler,
}: {
  tonYazi: string;
  akorlar: PasajAkoru[];
  degistir: (yeni: PasajAkoru[]) => void;
  // Düzenlenebilen sesler (seçim çipleri)
  sesler: Ses[];
  // Değiştirilemeyen notalar: "0-S" (verilen soprano gibi)
  kilitli?: Set<string>;
  secenekler?: PorteSecenekleri;
  etiket: string;
  ekDugmeler?: ReactNode;
}) {
  const [ses, setSes] = useState<Ses>(sesler[0]!);
  const [secili, setSecili] = useState<Secim | null>(null);
  const t = tonOku(tonYazi);
  const don = donanim(t);
  const kilitliMi = (akor: number, s: Ses) => kilitli?.has(`${akor}-${s}`) ?? false;

  const koy = (akor: number, s: Ses, n: Nota | undefined) => {
    const yeni = akorlar.map((a, i) => (i === akor ? { ...a, [s]: n } : a));
    if (!n) delete yeni[akor]![s];
    degistir(yeni);
  };

  const yerTikla = (akor: number, d: number) => {
    if (!sesler.includes(ses) || kilitliMi(akor, ses)) return;
    const harf = ((d % 7) + 7) % 7;
    const n = dizektenNota(d, donanimDegisimi(don, harf));
    koy(akor, ses, n);
    setSecili({ akor, ses });
  };

  const notaTikla = (akor: number, s: Ses) => {
    if (sesler.includes(s)) setSes(s);
    setSecili({ akor, ses: s });
  };

  const seciliNota = secili ? akorlar[secili.akor]?.[secili.ses] : undefined;
  const degisebilir = !!secili && !!seciliNota && sesler.includes(secili.ses) && !kilitliMi(secili.akor, secili.ses);

  const degisimVer = (d: number) => {
    if (!degisebilir || !seciliNota) return;
    koy(secili!.akor, secili!.ses, { ...seciliNota, degisim: d });
  };
  const oynat = (adim: number) => {
    if (!degisebilir || !seciliNota) return;
    const yd = dizek(seciliNota) + adim;
    koy(secili!.akor, secili!.ses, dizektenNota(yd, donanimDegisimi(don, ((yd % 7) + 7) % 7)));
  };
  const tus = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      oynat(e.key === "ArrowUp" ? (e.shiftKey ? 7 : 1) : e.shiftKey ? -7 : -1);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      if (degisebilir) koy(secili!.akor, secili!.ses, undefined);
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (!secili) return;
      const akor = Math.max(0, Math.min(akorlar.length - 1, secili.akor + (e.key === "ArrowRight" ? 1 : -1)));
      setSecili({ akor, ses: secili.ses });
    }
  };

  const hayaletPorte = secenekler?.tekPorte ? "sol" : ses === "S" || ses === "A" ? "sol" : "fa";

  return (
    <div className="ar-editor">
      <div className="ar-arac" role="toolbar" aria-label="Nota yazma araçları">
        {sesler.length > 1 && (
          <span className="ar-grup" role="group" aria-label="Yazılacak ses">
            {sesler.map((s) => (
              <button key={s} type="button" className="cip" aria-pressed={ses === s} onClick={() => setSes(s)} title={SES_ADI[s]}>
                {SES_ADI[s][0]!.toUpperCase() + SES_ADI[s].slice(1)}
              </button>
            ))}
          </span>
        )}
        <span className="ar-grup" role="group" aria-label="Değişim işareti">
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => degisimVer(-1)} title="Bemol">♭</button>
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => degisimVer(0)} title="Natürel">♮</button>
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => degisimVer(1)} title="Diyez">♯</button>
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => oynat(1)} title="Bir adım yukarı">↑</button>
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => oynat(-1)} title="Bir adım aşağı">↓</button>
          <button type="button" className="cip" disabled={!degisebilir} onClick={() => koy(secili!.akor, secili!.ses, undefined)}>Sil</button>
        </span>
        <span className="ar-grup">
          <button type="button" className="cip" onClick={() => cal(akorlar)}>▶ Dinle</button>
          <button type="button" className="cip" onClick={() => durdur()}>■</button>
          {ekDugmeler}
        </span>
      </div>
      <div className="ar-porte-kutu">
        <Porte akorlar={akorlar} secenekler={{ ton: tonYazi, ...secenekler }} etiket={etiket} secili={secili} olaylar={{ yerTikla, notaTikla, tus }} hayaletPorte={hayaletPorte} />
      </div>
      <p className="ar-ipucu" aria-live="polite">
        {seciliNota && secili
          ? `${secili.akor + 1}. akor, ${SES_ADI[secili.ses]}: ${notaGoster(seciliNota)}${degisebilir ? " · ok tuşlarıyla oynat, ♯ ♭ ♮ ile değiştir" : " · bu nota verilmiş, değişmez"}`
          : `Önce sesi seç (${sesler.map((s) => SES_ADI[s]).join(", ")}), sonra akorun sütununda notanın yerine tıkla. Donanımdaki diyez ve bemoller kendiliğinden gelir.`}
      </p>
    </div>
  );
}
