// G-H6-02: seçilen diziyi arayan Moore ve Mealy makinesine bit bit giriş verilir.
// Her şey tarayıcıda hesaplanır; sunucuya bir şey gitmez.
import { useState } from "react";
import type { Gorsel } from "../../../../src/gorseller/tip";
import { FSM_VARSAYILAN, fsmCizimi } from "../gorseller/ileri";
import { fsmIzi } from "./mantik";

const DESENLER = ["11", "101", "110", "1011"];
const AZAMI = 12;

export function Fsm({ g }: { g: Gorsel }) {
  const [desen, setDesen] = useState(FSM_VARSAYILAN.desen);
  const [bitler, setBitler] = useState(FSM_VARSAYILAN.bitler);
  const [ortusen, setOrtusen] = useState(FSM_VARSAYILAN.ortusen);
  const iz = fsmIzi(desen, bitler, ortusen);
  const son = iz[iz.length - 1];
  const doluMu = bitler.length >= AZAMI;
  const durum = son
    ? `${son.bit} okundu. Moore S${son.moore}, y = ${son.mooreCikis} (kenardan sonra). Mealy S${son.mealy}; bit gelirken, kenardan önce y = ${son.mealyCikis} idi.`
    : "İki makine de S0'da. Bir bit gir; her bit bir saat kenarında okunur.";
  return (
    <>
      <svg viewBox={`0 0 ${g.en} ${g.boy}`} role="img" aria-label={`${g.baslik}. Aranan ${desen}. ${durum}`} dangerouslySetInnerHTML={{ __html: fsmCizimi(desen, bitler, ortusen) }} />
      <div className="etkilesim-denetim">
        <div className="etkilesim-alanlar" role="group" aria-label="Aranan dizi">
          {DESENLER.map((d) => (
            <button key={d} type="button" className="cip mono" aria-pressed={desen === d} onClick={() => setDesen(d)}>
              {d}
            </button>
          ))}
          <button type="button" className="cip" aria-pressed={ortusen} onClick={() => setOrtusen(!ortusen)}>
            Örtüşen: {ortusen ? "açık" : "kapalı"}
          </button>
        </div>
        <div className="etkilesim-alanlar" role="group" aria-label="Giriş biti">
          {["0", "1"].map((b) => (
            <button key={b} type="button" className="cip mono" disabled={doluMu} onClick={() => setBitler(bitler + b)}>
              x = {b}
            </button>
          ))}
          <button type="button" className="cip" disabled={!bitler} onClick={() => setBitler(bitler.slice(0, -1))}>
            ◀ Geri al
          </button>
          <button type="button" className="cip" disabled={!bitler} onClick={() => setBitler("")}>
            Reset
          </button>
        </div>
        <div className="md-tablo">
          <table>
            <tbody>
              <tr><th scope="row">x</th>{iz.map((a, i) => <td key={i} className="mono">{a.bit}</td>)}</tr>
              <tr><th scope="row">y Mealy</th>{iz.map((a, i) => <td key={i} className="mono">{a.mealyCikis ? <strong>1</strong> : 0}</td>)}</tr>
              <tr><th scope="row">y Moore</th>{iz.map((a, i) => <td key={i} className="mono">{a.mooreCikis ? <strong>1</strong> : 0}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p aria-live="polite">{durum}</p>
      </div>
    </>
  );
}
