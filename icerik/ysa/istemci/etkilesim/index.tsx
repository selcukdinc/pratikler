// Etkileşimli ders şekilleri: perceptron eğitimi (G-H4-01) ve SOM/LVQ yarışması (G-H8-02)
import { useState, type ComponentType } from "react";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { Cizim, Denetim, Kaydirici, Kaydiricilar, Olcumler, Secim } from "../../../dsp/istemci/etkilesim/ortak";
import { perceptronCiz, yarismaCiz } from "../gorseller/etkilesimli";
import { LVQ_BAS, PERCEPTRON_BAS, perceptronAdimi, SOM_BAS, YARISMA, yarismaAdimi, yonBul, type Kapi, type Yarisma } from "./mantik";

const v = (x: number, b = 3) => String(Number(x.toFixed(b)) + 0).replace("-", "−");
const vek = (w: number[]) => `(${w.map((x) => v(x)).join(", ")})`;

function Perceptron({ g }: { g: Gorsel }) {
  const [kapi, setKapi] = useState<Kapi>("or");
  const [eta, setEta] = useState(0.5);
  const [d, setD] = useState(PERCEPTRON_BAS);
  const epokuBitir = () => {
    let y = perceptronAdimi(kapi, d, eta);
    while (y.sira < 4) y = perceptronAdimi(kapi, y, eta);
    setD(y);
  };
  const durum = d.bitti
    ? `${d.epok}. epokta hiç hata olmadı: eğitim bitti.`
    : kapi === "xor" && d.epok >= 6
      ? "Hata bitmiyor: XOR'un dolu noktalarını tek doğru ayıramaz, ağırlıklar dönüp duruyor."
      : d.son
        ? d.son.e
          ? `Çıktı ${d.son.c}, hedef ${d.son.B}: ağırlıklar düzeltildi.`
          : `Çıktı ${d.son.c}, hedef ${d.son.B}: doğru, değişiklik yok.`
        : "İlk örneği göstererek başla. NET > 0 ise çıktı 1.";
  return (
    <>
      <Cizim g={g} html={perceptronCiz(kapi, d)} etiket={`${kapi.toUpperCase()}, w = ${vek(d.h.w)}, b = ${v(d.h.b)}.`} />
      <Denetim>
        <Secim<Kapi> ad="Mantık işlemi" secenekler={[["and", "AND"], ["or", "OR"], ["xor", "XOR"]]} deger={kapi} degis={(k) => { setKapi(k); setD(PERCEPTRON_BAS); }} />
        <div className="etkilesim-alanlar">
          <button type="button" className="cip" aria-disabled={d.bitti} onClick={() => !d.bitti && setD(perceptronAdimi(kapi, d, eta))}>Sonraki örnek</button>
          <button type="button" className="cip" aria-disabled={d.bitti} onClick={() => !d.bitti && epokuBitir()}>Epoku bitir</button>
          <button type="button" className="cip" onClick={() => setD(PERCEPTRON_BAS)}>Baştan</button>
        </div>
        <Kaydiricilar>
          <Kaydirici ad="Öğrenme katsayısı η" deger={eta} min={0.1} max={1} adim={0.1} yaz={(x) => v(x)} degis={(x) => { setEta(x); setD(PERCEPTRON_BAS); }} />
        </Kaydiricilar>
        <Olcumler>
          <span>epok {d.epok}</span>
          {d.son && <span>x = {vek(d.son.x)}</span>}
          {d.son && <span>NET = {v(d.son.net)}</span>}
          {d.son && <span>E = {v(d.son.e)}</span>}
          <span>w = {vek(d.h.w)}</span>
          <span>b = {v(d.h.b)}</span>
          <span>epoktaki hata: {d.hata}</span>
        </Olcumler>
        <p role="status">{durum}</p>
      </Denetim>
    </>
  );
}

function YarismaGoster({ g }: { g: Gorsel }) {
  const [t, setT] = useState<Yarisma>("som");
  const [alfa, setAlfa] = useState(0.2);
  const [d, setD] = useState(SOM_BAS);
  const bas = (y: Yarisma) => { setT(y); setD(y === "som" ? SOM_BAS : LVQ_BAS); };
  const girdi = YARISMA[t].girdiler[d.sira]!;
  const k = d.kazanan;
  const yakin = k !== undefined && yonBul(t, d) === 1;
  const durum =
    k === undefined
      ? "Girdiye hangi vektör en yakın? Tahmin et, sonra kazananı bul."
      : !d.onceki
        ? `Kazanan ${k + 1}.${t === "lvq" ? ` Sınıfı ${YARISMA.lvq.sinif![k]}, girdinin sınıfı ${girdi.sinif}: ${yakin ? "doğru, yaklaştırılacak" : "yanlış, uzaklaştırılacak"}.` : " Girdiye yaklaştırılacak."}`
        : `${k + 1}. vektör ${vek(d.onceki)} noktasından ${vek(d.W[k]!)} noktasına ${yakin ? "yaklaştı" : "uzaklaştı"}.`;
  return (
    <>
      <Cizim g={g} html={yarismaCiz(t, d)} etiket={durum} />
      <Denetim>
        <Secim<Yarisma> ad="Ağ" secenekler={[["som", "SOM"], ["lvq", "LVQ"]]} deger={t} degis={bas} />
        <div className="etkilesim-alanlar">
          <button type="button" className="cip" onClick={() => setD(yarismaAdimi(t, d, alfa))}>{k === undefined ? "Kazananı bul" : d.onceki ? "Sonraki girdi" : "Ağırlığı güncelle"}</button>
          <button type="button" className="cip" onClick={() => bas(t)}>Baştan</button>
        </div>
        <Kaydiricilar>
          <Kaydirici ad="Öğrenme katsayısı α" deger={alfa} min={0.1} max={1} adim={0.1} yaz={(x) => v(x)} degis={setAlfa} />
        </Kaydiricilar>
        <Olcumler>
          <span>X = {vek(girdi.x)}</span>
          {d.uzaklik?.map((u, i) => <span key={i}>{i === k ? <b>d{i + 1} = {v(u)}</b> : `d${i + 1} = ${v(u)}`}</span>)}
        </Olcumler>
        <p role="status">{durum}</p>
        <p>Burada yalnızca kazanan taşınır; gerçek SOM eğitiminde komşuları da daha küçük bir katsayıyla güncellenir.</p>
      </Denetim>
    </>
  );
}

export const ETKILESIMLER: Record<string, ComponentType<{ g: Gorsel }>> = { perceptron: Perceptron, yarisma: YarismaGoster };
