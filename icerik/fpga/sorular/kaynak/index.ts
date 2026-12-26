import { kodSorulari } from "./kod.ts";
import type { Konu, Soru } from "./tipler.ts";
import { hafta12 } from "./hafta-1-2.ts";
import { hafta3 } from "./hafta-3.ts";
import { hafta4 } from "./hafta-4.ts";
import { hafta5 } from "./hafta-5.ts";
import { hafta6 } from "./hafta-6.ts";
import { hafta7 } from "./hafta-7.ts";
import { hafta8 } from "./hafta-8.ts";
import { hafta10 } from "./hafta-10.ts";
import { hafta11 } from "./hafta-11.ts";
import { ekHafta12 } from "./ek-hafta-1-2.ts";
import { ekHafta3 } from "./ek-hafta-3.ts";
import { ekHafta4 } from "./ek-hafta-4.ts";
import { ekHafta5 } from "./ek-hafta-5.ts";
import { ekHafta6 } from "./ek-hafta-6.ts";

// vhdl-temel ve veri-tipleri, 0002'deki örnek konuların kimlikleridir;
// o konulardaki denemeler kaybolmasın diye aynı kimlikler kullanılır.
export const konular: Konu[] = [
  { id: "fpga-giris", baslik: "FPGA'ya giriş: FPGA, ASIC, CPU", hafta: 1, sira: 1 },
  { id: "pld", baslik: "PROM, PAL, PLA ve FPGA yapısı", hafta: 2, sira: 1 },
  { id: "tasarim-akisi", baslik: "Tasarım akışı, modelleme ve Vivado", hafta: 2, sira: 2 },
  { id: "vhdl-temel", baslik: "VHDL yapısı: library, entity, architecture", hafta: 3, sira: 1 },
  { id: "operatorler", baslik: "VHDL operatörleri", hafta: 3, sira: 2 },
  { id: "nitelikler", baslik: "Öznitelikler, operatör aşırı yükleme ve GENERIC", hafta: 3, sira: 3 },
  { id: "veri-nesneleri", baslik: "Veri nesneleri: constant, signal, variable", hafta: 4, sira: 1 },
  { id: "veri-tipleri", baslik: "Veri tipleri, dönüşümler ve diziler", hafta: 4, sira: 2 },
  { id: "esz-atamalar", baslik: "Eşzamanlı atamalar: when/else, with/select", hafta: 5, sira: 1 },
  { id: "sirali-kod", baslik: "Sıralı kod: process, if, case, loop", hafta: 5, sira: 2 },
  { id: "saat-kenar", baslik: "Saat darbesi ve kenar tetikleme", hafta: 6, sira: 1 },
  { id: "sayicilar", baslik: "Sayıcılar, saat bölme ve üçgen dalga", hafta: 6, sira: 2 },
  { id: "uygulamalar", baslik: "Uygulamalar: tek/çift, işaretli karşılaştırma, ödül kodu", hafta: 6, sira: 3 },
  { id: "bilesen", baslik: "Component ve port map", hafta: 7, sira: 1 },
  { id: "saat-bolucu", baslik: "Saat bölücü", hafta: 7, sira: 2 },
  { id: "sinus-rom", baslik: "Sinüs üreteci ve IP core ile ROM", hafta: 7, sira: 3 },
  { id: "kart-xdc", baslik: "Nexys 4 kartı ve kısıt dosyası", hafta: 8, sira: 1 },
  { id: "testbench", baslik: "Testbench'in yapısı ve otomatik sınama", hafta: 8, sira: 2 },
  { id: "tb-zaman", baslik: "Testbench'te zaman: after ve wait", hafta: 8, sira: 3 },
  { id: "generate", baslik: "for generate ve generic tasarım", hafta: 10, sira: 1 },
  { id: "function", baslik: "function ve record", hafta: 10, sira: 2 },
  { id: "fsm-temel", baslik: "Moore ve Mealy makineleri", hafta: 11, sira: 1 },
  { id: "fsm-uygulama", baslik: "Uygulamalar: kenar, 1101, çamaşır makinesi", hafta: 11, sira: 2 },
];

// ek-* dosyaları B6'da türetilen sorulardır; yedek olanlar havuzda görünmez, tekrarda gelir
export const sorular: Soru[] = [
  ...hafta12, ...hafta3, ...hafta4, ...hafta5, ...hafta6, ...hafta7, ...hafta8, ...hafta10, ...hafta11, ...kodSorulari,
  ...ekHafta12, ...ekHafta3, ...ekHafta4, ...ekHafta5, ...ekHafta6,
];
