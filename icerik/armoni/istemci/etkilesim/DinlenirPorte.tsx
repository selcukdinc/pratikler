// Ders şekli: porte çizimi ve "Dinle" düğmesi. Şekil, kodundan pasajlar.ts'te bulunur.
import { Porte } from "../../../../src/armoni/Porte";
import { pasajOku } from "../../../../src/armoni/denetim";
import { cal, durdur } from "../../../../src/armoni/ses";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { pasajBul } from "../../pasajlar";

export function DinlenirPorte({ g }: { g: Gorsel }) {
  const p = pasajBul(g.kod);
  if (!p) return null;
  const akorlar = pasajOku(p.pasaj);
  return (
    <div className="ar">
      <Porte akorlar={akorlar} secenekler={p.sec} etiket={`${g.baslik}. ${g.aciklama}`} />
      <div className="ar-satir">
        <button type="button" className="cip" onClick={() => cal(akorlar)}>▶ Dinle</button>
        <button type="button" className="cip" onClick={() => durdur()}>■ Durdur</button>
      </div>
    </div>
  );
}
