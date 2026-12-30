// Etkileşimli adlandırma (G-H18-21): molekül seçilir, zincir, numara, dal ve ad sırayla açılır.
import { useState } from "react";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { Markdown } from "../../../../src/components/Markdown";
import { ADLANDIRMALAR, adimCiz } from "./organik";

const ADIMLAR = ["En uzun zinciri boya", "Karbonları numarala", "Dalları işaretle", "Adı yaz"];

export function Adlandirma({ g }: { g: Gorsel }) {
  const [sira, setSira] = useState(0);
  const [adim, setAdim] = useState(0);
  const a = ADLANDIRMALAR[sira]!;
  const sec = (i: number) => { setSira(i); setAdim(0); };
  return (
    <>
      <div className="etkilesim-denetim">
        <div role="group" aria-label="Molekül">
          {ADLANDIRMALAR.map((_, i) => (
            <button key={i} type="button" className="cip" aria-pressed={i === sira} onClick={() => sec(i)}>{i + 1}. molekül</button>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${g.en} ${g.boy}`} role="img" aria-label={`${sira + 1}. molekül${adim > 0 ? `: ${ADIMLAR[adim - 1]}` : ""}`} dangerouslySetInnerHTML={{ __html: adimCiz(a, adim) }} />
      <div className="etkilesim-denetim">
        <div aria-live="polite">
          {adim === 0 && <p>Önce kendin dene: en uzun zinciri parmağınla izle, karbonları say. Sonra ilk adımı aç.</p>}
          {a.adimlar.slice(0, adim).map((t, i) => <Markdown key={`${sira}-${i}`} text={`**${i + 1}. ${ADIMLAR[i]}.** ${t}`} />)}
        </div>
        <p>
          {adim < 4
            ? <button type="button" className="il-dugme birincil" onClick={() => setAdim(adim + 1)}>{adim + 1}. {ADIMLAR[adim]}</button>
            : <button type="button" className="il-dugme birincil" onClick={() => sec((sira + 1) % ADLANDIRMALAR.length)}>{sira + 1 < ADLANDIRMALAR.length ? "Sonraki molekül" : "Baştan başla"}</button>}
        </p>
      </div>
    </>
  );
}
