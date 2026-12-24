// 2. ünite deneyi: akor dizisine melodi yazma. Her akora bir dörtlük; yazarken melodi
// kuralları (akora uyma, artık aralık, sıçrama sonrası, tek tepe, kapanış) anında
// denetlenir. "Akorlarla dinle" melodinin altına üç sesi kendisi yazıp çalar.
import { useMemo, useState } from "react";
import { NotaEditoru } from "../../../../src/armoni/NotaEditoru";
import { SorunListesi } from "../../../../src/armoni/SorunListesi";
import { melodiDenetle, type PasajAkoru } from "../../../../src/armoni/denetim";
import { tonAdi, ton as tonOku } from "../../../../src/armoni/ton";
import { diziSesle, melodiOner } from "../../../../src/armoni/uretec";
import { cal } from "../../../../src/armoni/ses";
import { MELODI_SENARYOLARI } from "../senaryolar";
import { Gorev } from "./ortak";

const bos = (n: number): PasajAkoru[] => Array.from({ length: n }, (_, i) => ({ sure: 4, olcuSonu: i % 4 === 3 || i === n - 1 }));

export function MelodiDeneyi() {
  const [k, setK] = useState(0);
  const sen = MELODI_SENARYOLARI[k]!;
  const [akorlar, setAkorlar] = useState(() => bos(sen.roma.length));
  const [not, setNot] = useState<string | null>(null);
  const t = tonOku(sen.ton);
  const notalar = akorlar.map((a) => a.S);
  const sorunlar = useMemo(() => melodiDenetle(t, notalar, sen.roma), [akorlar, k]);
  const tamam = notalar.every(Boolean);

  const senaryo = (i: number) => {
    setK(i);
    setAkorlar(bos(MELODI_SENARYOLARI[i]!.roma.length));
    setNot(null);
  };
  const ornek = () => {
    const m = melodiOner(sen.ton, sen.roma);
    if (!m) return setNot("Bu dizi için örnek bulunamadı.");
    setAkorlar(akorlar.map((a, i) => ({ ...a, S: m[i] })));
    setNot("Örnek çözüm: çoğunlukla adımla ilerler, tek tepe noktası vardır ve toniğe adımla varır. Başka doğru çözümler de var; kendi melodini yazıp karşılaştır.");
  };
  const akorlarlaDinle = () => {
    if (!tamam) return setNot("Önce her akorun melodi notasını yaz.");
    const uyum = diziSesle(sen.ton, sen.roma, { S: notalar });
    if (!uyum) {
      setNot("Bu melodinin altına kurallara uyan üç ses yazılamadı; yalnız melodiyi çalıyorum. Genellikle bunun nedeni akora uymayan bir nota ya da dış seslerde kaçınılmaz bir paralel olur.");
      return cal(akorlar);
    }
    setNot(null);
    cal(uyum.map((a, i) => ({ ...a, sure: 4, olcuSonu: akorlar[i]!.olcuSonu })));
  };

  return (
    <div className="ar">
      <div className="ar-senaryolar" role="group" aria-label="Akor dizisi">
        {MELODI_SENARYOLARI.map((s, i) => (
          <button key={i} type="button" className="cip" aria-pressed={i === k} onClick={() => senaryo(i)}>
            {i + 1}. {tonAdi(tonOku(s.ton))}
          </button>
        ))}
      </div>
      <Gorev>
        {tonAdi(t)}: <strong>{sen.roma.join(" ")}</strong>. Her akora bir dörtlük yaz; nota o akorun üyesi olsun. Çoğunlukla adımla ilerle, tek bir tepe noktası kur ve toniğe adımla var.
      </Gorev>
      <NotaEditoru
        tonYazi={sen.ton}
        akorlar={akorlar}
        degistir={(a) => (setAkorlar(a), setNot(null))}
        sesler={["S"]}
        secenekler={{ tekPorte: true, alt: sen.roma, olcu: [4, 4] }}
        etiket={`${tonAdi(t)} melodi yazma alanı, ${sen.roma.length} akor`}
        ekDugmeler={
          <>
            <button type="button" className="cip" onClick={akorlarlaDinle}>▶ Akorlarla dinle</button>
            <button type="button" className="cip" onClick={ornek}>Örnek çözüm</button>
            <button type="button" className="cip" onClick={() => senaryo(k)}>Temizle</button>
          </>
        }
      />
      {not && <p className="ar-not">{not}</p>}
      {notalar.some(Boolean) && <SorunListesi sorunlar={sorunlar} tamamYazi={tamam ? "Melodi bütün kurallara uyuyor." : "Şimdiye kadar sorun yok; devam et."} />}
    </div>
  );
}
