// Turu driver.js ile çalıştırır. Yalnızca tur başlarken yüklenir (TurDugmesi).
import { driver, type Driver } from "driver.js";
import "driver.js/dist/driver.css";
import "./tur.css";
import { hareketAzaltilmis } from "../components/Daktilo";
import type { Route } from "../lib/router";
import { ILK_TUR, KATALOG, ekranTuru, type Adim } from "./adimlar";

const SURE = 380;

// Ekranda yer kaplayan ilk hedef: gizli tutulan sayfalar ve telefonda kapalı duran menü sayılmaz
function hedefBul(hedef: Adim["hedef"]): HTMLElement | undefined {
  for (const ad of [hedef].flat())
    for (const el of document.querySelectorAll<HTMLElement>(`[data-tur="${ad}"]`)) {
      const k = el.getBoundingClientRect();
      if (k.width > 0 && k.height > 0 && k.right > 0 && k.left < innerWidth) return el;
    }
}

const SAYI = /-?\d+(?:\.\d+)?(?:e-?\d+)?/g;
// Aynı biçimdeki iki SVG yolunun arası
function yolArasi(eski: string, yeni: string, t: number): string {
  const e = eski.match(SAYI) ?? [];
  let i = 0;
  return yeni.replace(SAYI, (y) => {
    const x = Number(e[i++] ?? y);
    return String(x + (Number(y) - x) * t);
  });
}

// driver.js her adımda balonu yeniden kurar, yani balon kaymaz. Kütüphanenin geçişi bu yüzden
// kapalıdır: her şey yeni yerine konur, ışık ve balon eski yerinden oraya birlikte kaydırılır.
function kaydir(d: Driver, eski: { yol: string; x: number; y: number }, bitti: () => void): () => void {
  const yol = document.querySelector(".driver-overlay path");
  const balon = d.getState().popover?.wrapper;
  if (!yol || !balon) return () => {};
  const son = balon.getBoundingClientRect();
  const dx = eski.x - son.left;
  const dy = eski.y - son.top;
  let hedef = yol.getAttribute("d")!;
  let yazilan = "";
  let t = 0;
  let kare = 0;
  const ciz = () => {
    const kalan = (1 - t) ** 3;
    yazilan = yolArasi(eski.yol, hedef, 1 - kalan);
    yol.setAttribute("d", yazilan);
    balon.style.transform = t < 1 ? `translate(${dx * kalan}px, ${dy * kalan}px)` : "";
  };
  // Kayarken sayfa kaydırılır ya da boyut değişirse driver.js ışığı son yerine yazar; yeni hedef odur
  const izle = new MutationObserver(() => {
    const simdi = yol.getAttribute("d")!;
    if (simdi === yazilan) return;
    hedef = simdi;
    ciz();
  });
  const dur = () => {
    cancelAnimationFrame(kare);
    izle.disconnect();
    balon.style.transform = "";
    balon.classList.remove("tur-kayiyor");
  };
  const bas = performance.now();
  const adim = (an: number) => {
    t = Math.min(1, Math.max(0, (an - bas) / SURE));
    ciz();
    if (t < 1) kare = requestAnimationFrame(adim);
    else {
      dur();
      bitti();
    }
  };
  balon.classList.add("tur-kayiyor");
  ciz();
  izle.observe(yol, { attributes: true, attributeFilter: ["d"] });
  kare = requestAnimationFrame(adim);
  return dur;
}

// Tab balonun düğmeleri arasında döner
function tabTut(e: KeyboardEvent) {
  if (e.key !== "Tab") return;
  const dugmeler = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>("button")].filter((b) => b.offsetParent && !b.disabled);
  e.preventDefault();
  e.stopPropagation();
  const i = dugmeler.indexOf(document.activeElement as HTMLButtonElement);
  dugmeler.at((i + (e.shiftKey ? -1 : 1)) % dugmeler.length)?.focus();
}

// Turu açar ve kapatan işlevi döndürür; gösterecek adım yoksa hiçbir şey açılmaz
export function turBaslat(o: { page: Route["page"]; cati: boolean; ilk: boolean; dugme: HTMLElement }): (() => void) | null {
  const gorunur = (h: Adim["hedef"]) => !!hedefBul(h);
  const adimlar = o.ilk ? (o.cati ? KATALOG : ILK_TUR).filter((x) => gorunur(x.hedef)) : ekranTuru(o.page, o.cati, gorunur);
  if (!adimlar.length) return null;

  let onceki: { yol: string; x: number; y: number } | null = null;
  let kaymayiKes = () => {};
  const d = driver({
    steps: adimlar.map((x, i) => ({
      element: () => hedefBul(x.hedef)!,
      popover: {
        title: x.baslik,
        description: x.metin,
        // Son adımda Bitir varken Atla gereksiz
        showButtons: i < adimlar.length - 1 ? ["previous", "next", "close"] : ["previous", "next"],
      },
    })),
    animate: false,
    overlayColor: "#000",
    overlayOpacity: 0.5,
    overlayClickBehavior: "none",
    stagePadding: 10,
    stageRadius: 10,
    popoverOffset: 14,
    popoverClass: "tur-balonu",
    disableActiveInteraction: true,
    skipMissingElement: true,
    showProgress: true,
    progressText: "{{current}} / {{total}}",
    prevBtnText: "Geri",
    nextBtnText: "İleri",
    doneBtnText: "Bitir",
    closeBtnLabel: "Turu atla",
    onPopoverRender: (p) => {
      // Kütüphanenin köşedeki kapatma düğmesi "Atla" olarak öbür düğmelerin yanına iner
      p.closeButton.textContent = "Atla";
      p.footerButtons.prepend(p.closeButton);
      p.wrapper.setAttribute("aria-describedby", p.description.id);
      p.wrapper.addEventListener("keydown", tabTut);
    },
    onHighlightStarted: () => {
      const balon = d.getState().popover?.wrapper.getBoundingClientRect();
      const yol = document.querySelector(".driver-overlay path")?.getAttribute("d");
      onceki = balon && yol ? { yol, x: balon.left, y: balon.top } : null;
      kaymayiKes();
    },
    onHighlighted: () => {
      d.getState().popover?.nextButton.focus({ preventScroll: true });
      if (onceki && !hareketAzaltilmis()) kaymayiKes = kaydir(d, onceki, () => d.refresh());
    },
    onDestroyed: (_el, _adim, { reason }) => {
      kaymayiKes();
      // "api": sayfa değişti, odak yeni sayfada kalır
      if (reason !== "api") o.dugme.focus();
    },
  });
  o.dugme.focus({ preventScroll: true });
  d.drive();
  return () => d.destroy();
}
