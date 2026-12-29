// Tıp Elektroniği soru yardımcıları. ders(): ders notundaki bilgiden, kitaptan(): dersin
// kaynak kitaplarından türetilir (kaynak: derived). cozumlu(): sunumdaki çözümlü soru ve
// sınıf uygulaması, sunumdaki metniyle (kaynak: original).
// Konu kimliği te-u<ünite>; ünite 1 = 1-2. hafta, 2 = 3. hafta, 3 = 4. hafta, 4 = 5-7. hafta, 5 = 8-9. hafta notu.
import { tipElektronigi } from "../meta.ts";
import { yardimcilar, type Soru, type SinavGovde, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const { turet, sinavdan } = yardimcilar(tipElektronigi.kavramlar);
const HAFTA: Record<number, string> = { 1: "1-2", 2: "3", 3: "4", 4: "5-7", 5: "8-9" };
const kavramAdi = (k: string) => tipElektronigi.kavramlar[k]!.ad;

export function ders(unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] {
  return turet(unite, `te-u${unite}`, kavram, liste, `Ders notu, ${HAFTA[unite]}. hafta · ${kavramAdi(kavram)}`)
    .map((s) => ({ ...s, etiketler: ["ders"] }));
}

// Final çalışma notundaki bilgiden türetilir; bolum notun bölüm numarasıdır
export function finalNotu(unite: number, kavram: string, bolum: string, liste: TuretilmisGovde[]): Soru[] {
  return turet(unite, `te-u${unite}`, kavram, liste, `Final çalışma notu, bölüm ${bolum} · ${kavramAdi(kavram)}`)
    .map((s) => ({ ...s, etiketler: ["ders"] }));
}

// Çözümlü soru: öğrenci kendi çözümünü yazar, sunumun adım adım çözümüyle karşılaştırır
type CozumluGovde = Pick<Extract<SinavGovde, { tip: "yaz" }>, "id" | "kavram" | "zorluk" | "soru" | "aciklama">;
export function cozumlu(unite: number, yer: string, liste: CozumluGovde[]): Soru[] {
  return sinavdan(unite, `te-u${unite}`, liste.map((s, i) => ({ ...s, tip: "yaz" as const, sinav: `${yer}, ${i + 1}. soru` })))
    .map((s) => ({ ...s, etiketler: ["cozumlu"] }));
}

export const KITAPLAR = {
  semmlow: "Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm",
  subasi: "Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm",
} as const;

export function kitaptan(unite: number, kavram: string, kitap: keyof typeof KITAPLAR, liste: TuretilmisGovde[]): Soru[] {
  return turet(unite, `te-u${unite}`, kavram, liste, `${KITAPLAR[kitap]} · ${kavramAdi(kavram)}`)
    .map((s) => ({ ...s, etiketler: ["kitap"] }));
}
