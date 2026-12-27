// Derse sonradan giriş karşılaması: açılış ekranı gösterilmediyse (ör. 8 saat içinde
// katalogda görüldüyse) ve kullanıcı bu oturumda bu pratiğe ilk kez girdiyse,
// sayfa başlığının üstünde 500 ms'de çözülen tek satırlık karşılama gösterir.

import { useEffect, useRef, useState } from "react";
import { hareketAzaltilmis } from "./Daktilo";
import { useOturum, uye } from "../lib/oturum";
import { PRATIK, PRATIK_YA_DA_KATALOG } from "../lib/pratik";

const KUME = "ABCDE0123456789+−=∑∫πΩ√";
const rastgele = () => KUME[Math.floor(Math.random() * KUME.length)]!;

let karar: boolean | null = null;

function selamKarari(): boolean {
  if (karar !== null) return karar;
  if (!PRATIK_YA_DA_KATALOG || typeof sessionStorage === "undefined") return (karar = false);
  if (typeof window !== "undefined" && (window as { __pratikAcilisAcik?: boolean }).__pratikAcilisAcik) return (karar = false);
  try {
    const anahtar = `pratik:selam:${PRATIK.id}`;
    if (sessionStorage.getItem(anahtar)) return (karar = false);
    sessionStorage.setItem(anahtar, "1");
    return (karar = true);
  } catch {
    return (karar = false);
  }
}

export function DersSelami() {
  const { me, yuklendi } = useOturum();
  const [goster] = useState(selamKarari);
  const [hazir, setHazir] = useState(yuklendi);
  const animRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!goster) return;
    if (yuklendi) {
      setHazir(true);
      return;
    }
    const t = setTimeout(() => setHazir(true), 800);
    return () => clearTimeout(t);
  }, [goster, yuklendi]);

  const ad = yuklendi ? (uye(me) ? me.username : "Ziyaretçi") : "";
  const metin = `${PRATIK.ad} Pratiğine Hoş geldin${ad ? ` ${ad}` : ""}`;

  useEffect(() => {
    if (!goster || !hazir) return;
    // Bu oturumda başka bir açılış sayfasına geçilirse tekrar oynamasın
    const t = setTimeout(() => { karar = false; }, 0);
    const kap = animRef.current;
    if (!kap) return () => clearTimeout(t);
    if (hareketAzaltilmis()) {
      kap.textContent = metin;
      return () => clearTimeout(t);
    }

    const harfler: { b: HTMLElement; h: HTMLElement; son: string; kilit: number; kilitli: boolean }[] = [];
    const frag = document.createDocumentFragment();
    const kelimeler = metin.split(" ");
    const toplam = Math.max(1, metin.replace(/ /g, "").length - 1);
    let idx = 0;

    kelimeler.forEach((kelime, ki) => {
      if (ki > 0) frag.appendChild(document.createTextNode(" "));
      const w = document.createElement("span");
      w.className = "w";
      for (const ch of kelime) {
        const h = document.createElement("span");
        h.className = "h";
        const iEl = document.createElement("i");
        iEl.textContent = ch;
        const bEl = document.createElement("b");
        bEl.textContent = rastgele();
        h.append(iEl, bEl);
        w.appendChild(h);
        harfler.push({ b: bEl, h, son: ch, kilit: (idx / toplam) * 380 + Math.random() * 120, kilitli: false });
        idx++;
      }
      frag.appendChild(w);
    });
    kap.replaceChildren(frag);

    const bas = performance.now();
    let sonDeg = bas;
    let raf = 0;
    const adim = (simdi: number) => {
      const gecen = simdi - bas;
      const degis = simdi - sonDeg >= 40;
      if (degis) sonDeg = simdi;
      let kaldi = false;
      for (const h of harfler) {
        if (h.kilitli) continue;
        if (gecen >= h.kilit) {
          h.kilitli = true;
          h.b.textContent = h.son;
          h.h.classList.add("kilit");
        } else {
          kaldi = true;
          if (degis) h.b.textContent = rastgele();
        }
      }
      if (kaldi) raf = requestAnimationFrame(adim);
    };
    raf = requestAnimationFrame(adim);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [goster, hazir, metin]);

  if (!goster || !hazir) return null;
  return (
    <p className="ders-selam">
      <span className="sr-only">{metin}</span>
      <span ref={animRef} className="acilis-anim" aria-hidden="true" />
    </p>
  );
}
