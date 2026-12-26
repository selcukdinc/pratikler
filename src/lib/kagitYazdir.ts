// Kağıt önizlemesini yazdırma (sınav kağıdı, bilgi notu): .kagit-sayfa kutuları ayrı bir
// çerçevede, sitenin stilleriyle ve gerçek kağıt boyunda basılır.

// Yazdırma çerçevesinin stili. Sayfa sonu yalnızca sayfaların ARASINA konur (sonuncusundan
// sonra konunca tarayıcı boş bir sayfa daha basıyordu); sayfa kutusu kağıttan bir tık kısa
// tutulur, yuvarlamadan doğan taşma yeni sayfa açamaz. Cevap anahtarı kendi boyunda kalır.
const YAZDIRMA_STILI = (mm: { en: number; boy: number }) => `@page { size: ${mm.en}mm ${mm.boy}mm; margin: 0 }
html, body { margin: 0; padding: 0; background: #fff; height: auto; overflow: visible }
.kagit-sayfalar { zoom: 1 !important; gap: 0 !important; padding: 0 !important; display: block !important; width: auto !important; min-width: 0 !important }
.kagit-sayfa { box-shadow: none !important; margin: 0 !important; break-after: auto; break-inside: avoid; height: calc(${mm.boy}mm - 0.5mm) !important }
.kagit-anahtar { height: auto !important; min-height: 0 !important; max-height: calc(${mm.boy}mm - 0.5mm) }
.kagit-sayfa + .kagit-sayfa { break-before: page }
.kagit-bos { display: none }`;

// Kağıdı ayrı bir çerçevede yazdırır: yalnızca sayfalar ve sitenin stilleri. hazirla, basılacak
// kopyayı yazdırmadan önce değiştirir.
export function kagitYazdir(kok: HTMLElement | null, mm: { en: number; boy: number }, ad: string, hazirla?: (kopya: HTMLElement) => void) {
  if (!kok) return;
  const cerceve = document.createElement("iframe");
  cerceve.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  document.body.append(cerceve);
  const d = cerceve.contentDocument!;
  const stiller = [...document.querySelectorAll('style, link[rel="stylesheet"]')].map((e) => e.outerHTML).join("\n");
  const kopya = document.createElement("div");
  kopya.className = "kagit-sayfalar";
  kok.querySelectorAll(".kagit-sayfalar .kagit-sayfa").forEach((e) => kopya.append(e.cloneNode(true)));
  kopya.querySelectorAll(".kagit-arac, .kagit-ipucu").forEach((e) => e.remove());
  hazirla?.(kopya);
  d.open();
  d.write(`<!doctype html><html lang="tr" data-theme="light"><head><meta charset="utf-8"><title>${ad.replace(/</g, "")}</title>${stiller}
<style>${YAZDIRMA_STILI(mm)}</style>
</head><body>${kopya.outerHTML}</body></html>`);
  d.close();
  const bas = () => {
    cerceve.contentWindow!.focus();
    cerceve.contentWindow!.print();
    setTimeout(() => cerceve.remove(), 1000);
  };
  // Stil ve yazı tipleri yüklensin
  void Promise.all([...d.querySelectorAll("link")].map((l) => new Promise((r) => { l.addEventListener("load", r); l.addEventListener("error", r); }))).then(() =>
    (d.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(bas, 200)),
  );
}
