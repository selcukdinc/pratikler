// G-H7-02: dört gözlü FIFO. Yaz, oku ya da ikisini aynı saat kenarında yap; "hatalı
// sayaç" kipi aynı anda yazma ve okumada bozulan sayacı gösterir. Sunucuya istek yok.
import { useState } from "react";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { FIFO_VARSAYILAN, fifoCizimi } from "../gorseller/ileri";
import { fifoBos, fifoKenar, gercekSayi } from "./mantik";

const BASLANGIC = { ...FIFO_VARSAYILAN, not: "Üç eleman var. Yaz, oku ya da ikisini aynı kenarda dene." };

export function Fifo({ g }: { g: Gorsel }) {
  const [f, setF] = useState(BASLANGIC);
  const [hatali, setHatali] = useState(false);
  const adim = (wr: boolean, rd: boolean) => setF(fifoKenar(f, wr, rd, hatali));
  const gercek = gercekSayi(f);
  const durum = `${f.not} count = ${f.sayac}.${gercek !== f.sayac ? ` Dikkat: içeride aslında ${gercek} eleman var, sayaç yanlış.` : ""}`;
  return (
    <>
      <svg viewBox={`0 0 ${g.en} ${g.boy}`} role="img" aria-label={`${g.baslik}. ${durum}`} dangerouslySetInnerHTML={{ __html: fifoCizimi(f) }} />
      <div className="etkilesim-denetim">
        <div className="etkilesim-alanlar" role="group" aria-label="Saat kenarı">
          <button type="button" className="cip" onClick={() => adim(true, false)}>Yaz ({f.siradaki})</button>
          <button type="button" className="cip" onClick={() => adim(false, true)}>Oku</button>
          <button type="button" className="cip" onClick={() => adim(true, true)}>Yaz ve oku</button>
          <button type="button" className="cip" onClick={() => setF(fifoBos())}>Reset</button>
          <button type="button" className="cip" aria-pressed={hatali} onClick={() => { setHatali(!hatali); setF(BASLANGIC); }}>
            Hatalı sayaç: {hatali ? "açık" : "kapalı"}
          </button>
        </div>
        <p aria-live="polite">{durum}</p>
      </div>
    </>
  );
}
