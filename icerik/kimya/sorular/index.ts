import type { Konu, Soru } from "../../tipler.ts";
import { vize2024 } from "./cikmis-vize-2024.ts";
import { vizeDerleme } from "./cikmis-vize-derleme.ts";
import { final2025 } from "./cikmis-final-2025.ts";
import { final2025Turetilmis } from "./final-2025-turetilmis.ts";
import { benzer } from "./benzer.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";

// Ünitelerin konuları (1-9 vize, 10-18 final). Orijinal çıkmış sorular
// cikmis-*.ts, türetilmiş sorular unite-N.ts dosyalarındadır.
export const konular: Konu[] = [
  { id: "km-madde-karisim", baslik: "Madde, karışımlar, fiziksel ve kimyasal olaylar", hafta: 1, sira: 1 },
  { id: "km-ayirma", baslik: "Karışımları ayırma yöntemleri", hafta: 1, sira: 2 },
  { id: "km-olcme-birim", baslik: "Ölçme, birimler ve sıcaklık ölçekleri", hafta: 2, sira: 1 },
  { id: "km-kimya-kanunlari", baslik: "Kimya kanunları", hafta: 2, sira: 2 },
  { id: "km-atom-modelleri", baslik: "Atom modelleri", hafta: 3, sira: 1 },
  { id: "km-kuantum", baslik: "Işık, De Broglie ve kuantum sayıları", hafta: 4, sira: 1 },
  { id: "km-elektron-dizilimi", baslik: "Elektron dizilimi kuralları", hafta: 4, sira: 2 },
  { id: "km-periyodik-tablo", baslik: "Periyodik tabloda yer bulma", hafta: 5, sira: 1 },
  { id: "km-periyodik-ozellikler", baslik: "Periyodik özellikler", hafta: 5, sira: 2 },
  { id: "km-mol", baslik: "Mol kavramı ve Avogadro sayısı", hafta: 6, sira: 1 },
  { id: "km-kimyasal-bag", baslik: "Kimyasal bağ türleri", hafta: 7, sira: 1 },
  { id: "km-molekul-geometrisi", baslik: "Hibritleşme ve molekül geometrisi", hafta: 7, sira: 2 },
  { id: "km-molekuller-arasi", baslik: "Moleküller arası etkileşimler", hafta: 8, sira: 1 },
  { id: "km-katilar", baslik: "Katılar ve kristal yapı", hafta: 8, sira: 2 },
  { id: "km-metal-ametal", baslik: "Metaller, ametaller ve yarı iletkenler", hafta: 9, sira: 1 },
  { id: "km-korozyon", baslik: "Korozyon ve korunma yöntemleri", hafta: 9, sira: 2 },
  { id: "km-asit-baz", baslik: "Asit-baz tanımları, sert ve yumuşak asitler", hafta: 11, sira: 1 },
  { id: "km-derisim", baslik: "Molarite ve seyreltme", hafta: 14, sira: 1 },
  { id: "km-kompleks", baslik: "Koordinasyon bileşikleri", hafta: 17, sira: 1 },
  { id: "km-hidrokarbon", baslik: "Hidrokarbonlar ve adlandırma", hafta: 18, sira: 1 },
  { id: "km-organik-grup", baslik: "Fonksiyonel gruplar ve aromatiklik", hafta: 18, sira: 2 },
];

// Final Hazırlık etiketini alan kavramlar; istemci/final.ts'teki konularla aynı kalır (kimya.test.ts denetler)
export const finalKavramlari = new Set([
  "u4-kuantum-sayilari", "u7-sigma-pi", "u7-hibritlesme", "u7-vsepr", "u8-etkilesim-turu", "u8-hidrojen-bagi",
  "u11-asit-baz-tanim", "u11-sert-yumusak", "u14-molarite", "u17-yapi", "u17-adlandirma", "u17-geometri",
  "u18-hidrokarbon", "u18-adlandirma", "u18-fonksiyonel", "u18-aromatik",
]);

// Türetilmiş soruların yedek olanları havuzda görünmez, tekrarda gelir
export const sorular: Soru[] = [...vize2024, ...vizeDerleme, ...final2025, ...unite1, ...unite2, ...unite3, ...unite4, ...final2025Turetilmis, ...benzer].map((s) =>
  finalKavramlari.has(s.kavram) ? { ...s, etiketler: [...s.etiketler, "final"] } : s,
);
