import { useEffect, useRef } from "react";
import { aktifHavuz } from "../lib/havuz";
import { useOturum } from "../lib/oturum";
import { PRATIK_YA_DA_KATALOG } from "../lib/pratik";
import type { Route } from "../lib/router";
import { ILK_ZIYARET, kendiligindenAcilir, turGoruldu, turGorulduYaz } from "./kural";

// Üst çubuğun sağındaki soru işareti: bulunulan ekranın turunu başlatır. Siteyi ilk kez açana
// sitenin kısa turunu kendisi açar.
export function TurDugmesi({ route }: { route: Route }) {
  const { me, yuklendi } = useOturum();
  const dugme = useRef<HTMLButtonElement>(null);
  const kapat = useRef<(() => void) | null>(null);
  const istek = useRef(0);

  const baslat = async (ilk: boolean) => {
    const no = ++istek.current;
    const m = await import("./calistir").catch(() => null);
    // Yüklenirken sayfa değiştiyse açılmaz
    if (!m || no !== istek.current || !dugme.current) return;
    kapat.current = m.turBaslat({ page: route.page, cati: !PRATIK_YA_DA_KATALOG, ilk, dugme: dugme.current });
    if (ilk && kapat.current) turGorulduYaz();
  };

  // Sayfa değişince açık tur kapanır, yüklenmekte olan açılmaz
  useEffect(
    () => () => {
      istek.current++;
      kapat.current?.();
      kapat.current = null;
    },
    [route],
  );

  useEffect(() => {
    const durum = { ilkZiyaret: ILK_ZIYARET, goruldu: turGoruldu(), me, page: route.page, havuzda: !!aktifHavuz() };
    if (!yuklendi || !kendiligindenAcilir(durum)) return;
    if ((window as { __pratikAcilisAcik?: boolean }).__pratikAcilisAcik) {
      const bitti = () => void baslat(true);
      window.addEventListener("pratik:acilis-bitti", bitti, { once: true });
      return () => window.removeEventListener("pratik:acilis-bitti", bitti);
    }
    void baslat(true);
  }, [route, yuklendi]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <button ref={dugme} type="button" className="tur-dugmesi" data-tur="yardim" aria-label="Bu ekranın turunu başlat" title="Bu ekranda ne var?" onClick={() => void baslat(false)}>
      ?
    </button>
  );
}
