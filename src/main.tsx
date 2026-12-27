// İlk sırada: eski alan adından yönlendirme ve taşınan tercihler (src/lib/eskiAdres.ts)
import { YONLENIYOR } from "./lib/eskiAdres";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { icerikYukle } from "./lib/icerik";
import { LOGO, PRATIK_YA_DA_KATALOG } from "./lib/pratik";
import { parsePath, tabandanCikar } from "./lib/router";
import "@fontsource-variable/literata";
import "./styles.css";

// Sekme simgesi pratiğin logosu olur
document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute("href", LOGO);

// Açılış ekranı: yalnızca 8 saat geçtiyse, hareket azaltma kapalıysa ve uygun bir sayfadaysa
// dinamik olarak yüklenir; dönen ziyaretçide parça hiç inmez.
function acilisGerekliMi(): boolean {
  if (YONLENIYOR) return false;
  if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const sayfa = parsePath(tabandanCikar(location.pathname), location.search).page;
  if (["giris", "kayit", "sifre-sifirla", "havuz", "yonetim", "sinavlar"].includes(sayfa)) return false;
  const sp = new URLSearchParams(location.search);
  sp.delete("pratik");
  if (location.hash || [...sp.keys()].length > 0) return false;
  try {
    const son = localStorage.getItem("pratik:acilis");
    if (son !== null) {
      const t = Number(son);
      if (Number.isFinite(t) && Date.now() - t < 8 * 3600 * 1000) return false;
    }
    // Depolama yazılabilir mi denetle (gizli/kapalı depolamada açılmasın)
    localStorage.setItem("pratik:acilis", son ?? "0");
    if (son === null) localStorage.removeItem("pratik:acilis");
    return true;
  } catch {
    return false;
  }
}

// Pratiğin ders, lab ve çıkmış sınav içeriği sayfa çizilmeden önce yüklenir;
// yüklenemezse site bu sayfalar olmadan açılır
// Eski alan adında sayfa çizilmez; tarayıcı yeni adrese gidiyor
if (!YONLENIYOR) {
  if (acilisGerekliMi()) {
    (window as { __pratikAcilisAcik?: boolean }).__pratikAcilisAcik = true;
    if (PRATIK_YA_DA_KATALOG) {
      try {
        sessionStorage.setItem(`pratik:selam:${PRATIK_YA_DA_KATALOG.id}`, "1");
      } catch {
        // depolama kapalı
      }
    }
    void import("./acilis")
      .then((m) =>
        m.acilisBaslat({
          pratikId: PRATIK_YA_DA_KATALOG?.id ?? null,
          pratikAd: PRATIK_YA_DA_KATALOG?.ad ?? null,
          logo: LOGO,
        }),
      )
      .catch(() => {
        (window as { __pratikAcilisAcik?: boolean }).__pratikAcilisAcik = false;
        window.dispatchEvent(new CustomEvent("pratik:acilis-bitti"));
      });
  }

  const kok = createRoot(document.getElementById("root")!);
  icerikYukle(PRATIK_YA_DA_KATALOG?.id ?? null)
    .catch(() => undefined)
    .then(() =>
      kok.render(
        <StrictMode>
          <App />
        </StrictMode>,
      ),
    );
}
