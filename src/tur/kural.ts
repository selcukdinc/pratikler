// Site turu yalnızca siteyi ilk kez açan ziyaretçiye, bir kez kendiliğinden açılır.
// Kayıt bu tarayıcıdadır; sunucuya istek atılmaz.
import type { Me } from "../../shared/api";
import type { Route } from "../lib/router";

const GORULDU = "pratik:tur-goruldu";
// Her açılışta kendiliğinden yazılanlar siteyi daha önce kullanmış olmayı göstermez
const IZ_SAYILMAZ = ["tema", "pratikler:yerel-pratik", "pratikler:tasindi", "pratik:duyuru-dur", "pratik:acilis"];

export const ilkZiyaretMi = (anahtarlar: string[], cerezler: string) =>
  !/(?:^|;\s*)pratikler_yenilik=/.test(cerezler) && anahtarlar.every((a) => IZ_SAYILMAZ.includes(a));

// Yüklenirken bir kez bakılır: kabuk ilk çiziminde kendi kayıtlarını (yenilik) yazar
export const ILK_ZIYARET = (() => {
  try {
    return ilkZiyaretMi(Object.keys(localStorage), document.cookie);
  } catch {
    return false; // depolama kapalı: gösterildiği de kaydedilemez
  }
})();

// Kişinin başka bir işle geldiği ekranlar
const ACILMAZ: Route["page"][] = ["giris", "kayit", "sifre-sifirla", "havuz"];

export function kendiligindenAcilir(d: { ilkZiyaret: boolean; goruldu: boolean; me: Me | null; page: Route["page"]; havuzda: boolean }): boolean {
  return d.ilkZiyaret && !d.goruldu && !d.me && !d.havuzda && !ACILMAZ.includes(d.page);
}

export function turGoruldu(): boolean {
  try {
    return localStorage.getItem(GORULDU) === "1";
  } catch {
    return true;
  }
}
export function turGorulduYaz() {
  try {
    localStorage.setItem(GORULDU, "1");
  } catch {
    // depolama kapalı
  }
}
