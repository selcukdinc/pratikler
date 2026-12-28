// Sayfa başına dön düğmesi (Back-to-Top): uzun ders anlatımları ve terim
// listelerinde aşağı inince görünür; en az 44x44 px dokunma hedefi ve
// prefers-reduced-motion uyumlu yumuşak kaydırma sağlar.

import { useEffect, useState, type RefObject } from "react";
import { hareketAzaltilmis } from "./Daktilo";

export function YukariCik({ kap }: { kap: RefObject<HTMLDivElement | null> }) {
  const [gorunur, setGorunur] = useState(false);

  useEffect(() => {
    const el = kap.current;
    if (!el) return;
    const guncelle = () => setGorunur(el.scrollTop > 400);
    guncelle();
    el.addEventListener("scroll", guncelle, { passive: true });
    return () => el.removeEventListener("scroll", guncelle);
  }, [kap]);

  if (!gorunur) return null;

  const yukari = () => {
    kap.current?.scrollTo({ top: 0, behavior: hareketAzaltilmis() ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className="yukari-cik"
      onClick={yukari}
      aria-label="Sayfa başına dön"
      title="Sayfa başına dön"
    >
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
