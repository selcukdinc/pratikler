// Son 12 haftanın günlük çalışma ısı haritası (İlerlemem ve Profil sayfalarında ortak).
// Dokunulan günün ayrıntısı alttaki satırda yazar. 84 hücre Tab sırasına girmez; klavye ve
// ekran okuyucu için aynı bilgi aşağıdaki tablodadır.

import { useState } from "react";
import { basamak } from "../lib/ilerleme";
import { ALEV, KIVILCIM, PARILTI, gunSusu } from "../../shared/motivasyon";
import type { IlerlemeAyrintisi } from "../../shared/api";

type Gun = IlerlemeAyrintisi["takvim"][number];

const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const GUN_ADLARI = ["", "Pzt", "", "Çar", "", "Cum", "", ""];
const SUS_ADI: Record<string, string> = { kivilcim: " · kıvılcım", parilti: " · parıltı", alev: " · alev günü 🔥" };

function tarihYaz(gun: string) {
  const [y, a, g] = gun.split("-").map(Number);
  return `${g} ${AYLAR[a! - 1]} ${y}`;
}

function gunOzeti(g: Gun) {
  return `${tarihYaz(g.gun)}: ${g.deneme ? `${g.deneme} deneme, ${g.dogru} doğru` : "deneme yok"}${SUS_ADI[gunSusu(g.dogru) ?? ""] ?? ""}`;
}

export function Takvim({ takvim }: { takvim: Gun[] }) {
  const [secili, setSecili] = useState<Gun | null>(null);
  if (!takvim.length) return null;
  const enCok = Math.max(1, ...takvim.map((g) => g.deneme));
  const aktifGun = takvim.filter((g) => g.deneme > 0).length;
  // Sütunlar haftalar, satırlar Pazartesi-Pazar; ilk günün haftadaki yeri kadar boşluk bırakılır
  const ilk = (new Date(`${takvim[0]!.gun}T12:00:00Z`).getUTCDay() + 6) % 7;
  const hucreler: (Gun | null)[] = [...Array(ilk).fill(null), ...takvim];
  const sutunlar: (Gun | null)[][] = [];
  for (let i = 0; i < hucreler.length; i += 7) sutunlar.push(hucreler.slice(i, i + 7));
  const ayEtiketi = (s: (Gun | null)[], i: number) => {
    const g = s.find((x) => x);
    if (!g) return "";
    const ay = Number(g.gun.slice(5, 7));
    const onceki = i > 0 ? sutunlar[i - 1]!.find((x) => x) : null;
    return !onceki || Number(onceki.gun.slice(5, 7)) !== ay ? AYLAR[ay - 1] : "";
  };

  return (
    <figure className="takvim">
      <div className="takvim-kaydir kaydirma-golge">
        <div className="takvim-izgara" role="group" aria-label="Son 12 haftanın günlük deneme sayıları; ayrıntılar aşağıdaki tabloda">
          <div className="takvim-gunler" aria-hidden="true">
            {GUN_ADLARI.map((g, i) => <span key={i}>{g}</span>)}
          </div>
          {sutunlar.map((s, i) => (
            <div className="takvim-sutun" key={i}>
              <span className="takvim-ay" aria-hidden="true">{ayEtiketi(s, i)}</span>
              {s.map((g, j) =>
                g ? (
                  <button
                    key={j}
                    type="button"
                    tabIndex={-1}
                    className={`takvim-hucre b${basamak(g.deneme, enCok)} ${gunSusu(g.dogru) ?? ""}${secili?.gun === g.gun ? " secili" : ""}`}
                    aria-label={gunOzeti(g)}
                    aria-pressed={secili?.gun === g.gun}
                    title={gunOzeti(g)}
                    onClick={() => setSecili((eski) => (eski?.gun === g.gun ? null : g))}
                  />
                ) : (
                  <span key={j} className="takvim-hucre bos" aria-hidden="true" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="takvim-secili" aria-live="polite">
        {secili ? <strong>{gunOzeti(secili)}</strong> : <span className="hint">Son 12 haftada {aktifGun} aktif gün · ayrıntı için bir güne dokun.</span>}
      </div>
      <figcaption className="takvim-lejant">
        Az
        {[0, 1, 2, 3, 4].map((b) => <span key={b} className={`takvim-hucre b${b}`} aria-hidden="true" />)}
        Çok
        <span className="hint"> (en yoğun gün: {enCok} deneme)</span>
        <span className="takvim-suslar">
          <span className="takvim-hucre b2 kivilcim" aria-hidden="true" /> {KIVILCIM}+ doğru
          <span className="takvim-hucre b3 parilti" aria-hidden="true" /> {PARILTI}+
          <span className="takvim-hucre b4 alev" aria-hidden="true" /> {ALEV}+ alev
        </span>
      </figcaption>
      <details className="takvim-tablo">
        <summary>Tablo olarak göster</summary>
        <table>
          <thead><tr><th>Gün</th><th>Deneme</th><th>Doğru</th></tr></thead>
          <tbody>
            {takvim.filter((g) => g.deneme).reverse().map((g) => (
              <tr key={g.gun}><td>{tarihYaz(g.gun)}</td><td>{g.deneme}</td><td>{g.dogru}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
