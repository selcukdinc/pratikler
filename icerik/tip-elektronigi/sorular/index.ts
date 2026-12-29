import type { Konu, Soru } from "../../tipler.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";
import { unite5 } from "./unite-5.ts";
import { finalNotuSorulari } from "./final-notu.ts";

// Her ünite tek konu; konu kimliği te-u<ünite>
export const konular: Konu[] = [
  { id: "te-u1", baslik: "Fizyolojik Sinyaller ve Biyomedikal Ölçüm Sistemleri", hafta: 1, sira: 1 },
  { id: "te-u2", baslik: "Biyosinyaller: EKG, EEG ve EMG", hafta: 2, sira: 1 },
  { id: "te-u3", baslik: "Biyomedikal Sensörler ve Dönüştürücüler", hafta: 3, sira: 1 },
  { id: "te-u4", baslik: "Biyopotansiyel Ölçümü, Filtreleme ve Sayısallaştırma", hafta: 4, sira: 1 },
  { id: "te-u5", baslik: "Kalbin Elektriksel Davranışı ve EKG Ölçüm Sistemleri", hafta: 5, sira: 1 },
];

export const sorular: Soru[] = [...unite1, ...unite2, ...unite3, ...unite4, ...unite5, ...finalNotuSorulari];
