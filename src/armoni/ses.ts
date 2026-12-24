// Akorları tarayıcıda çalar (Web Audio). Ses dosyası indirilmez; her nota kısa
// zarflı iki osilatörle üretilir. Kulakla paralel 5'liyi duymak, kâğıtta görmek
// kadar öğreticidir.

import { midi, type Nota } from "./nota.ts";
import { SESLER, type PasajAkoru } from "./denetim.ts";

let baglam: AudioContext | null = null;
let calan: { durdur: () => void } | null = null;

const frekans = (n: Nota) => 440 * 2 ** ((midi(n) - 69) / 12);

function notaCal(ctx: AudioContext, hedef: AudioNode, n: Nota, bas: number, sure: number) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, bas);
  g.gain.linearRampToValueAtTime(0.16, bas + 0.02);
  g.gain.exponentialRampToValueAtTime(0.09, bas + 0.25);
  g.gain.setValueAtTime(0.09, bas + Math.max(0.26, sure - 0.08));
  g.gain.linearRampToValueAtTime(0.0001, bas + sure);
  g.connect(hedef);
  for (const [tur, carpan, ses] of [["triangle", 1, 1], ["sine", 2, 0.25]] as const) {
    const o = ctx.createOscillator();
    o.type = tur;
    o.frequency.value = frekans(n) * carpan;
    const og = ctx.createGain();
    og.gain.value = ses;
    o.connect(og).connect(g);
    o.start(bas);
    o.stop(bas + sure + 0.05);
  }
}

// Akorları sırayla çalar; dörtlük = 60/tempo saniye. Önceki çalış durur.
export function cal(akorlar: PasajAkoru[], tempo = 84, sadece?: (keyof PasajAkoru)[]) {
  durdur();
  const AC = (globalThis as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  baglam ??= new AC();
  const ctx = baglam;
  void ctx.resume();
  const ana = ctx.createGain();
  ana.gain.value = 0.8;
  ana.connect(ctx.destination);
  const dortluk = 60 / tempo;
  let t = ctx.currentTime + 0.05;
  for (const a of akorlar) {
    const sure = (4 / a.sure) * dortluk * (a.noktali ? 1.5 : 1);
    for (const s of SESLER) {
      const n = a[s];
      if (n && (!sadece || sadece.includes(s))) notaCal(ctx, ana, n, t, sure * 0.95);
    }
    t += sure;
  }
  calan = {
    durdur: () => {
      ana.gain.cancelScheduledValues(ctx.currentTime);
      ana.gain.setValueAtTime(0, ctx.currentTime);
      ana.disconnect();
    },
  };
}

export function durdur() {
  calan?.durdur();
  calan = null;
}
