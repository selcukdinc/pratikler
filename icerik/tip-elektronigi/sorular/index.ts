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

// Final Hazırlık testi: final notundan yazılan sorular, sunumlardaki çözümlü örnekler ve notun
// 11 bölümünü karşılayan bu sorular. Etiket burada eklenir, soru ikinci kez yazılmaz.
export const FINAL_SECIMI = new Set([
  ...["measurand-ekg", "zincir-sira", "elektrot", "sinif-ppg", "genlik-eeg"].map((k) => `te-u1-${k}`),
  ...["p", "pr", "qrs", "alfa", "delta", "teta", "eeg-empedans", "emg-baskin", "emg-ozellik"].map((k) => `te-u2-${k}`),
  ...["hassasiyet", "dogruluk-kesinlik", "cozunurluk", "histerezis", "drift", "kalibrasyon-egim", "kalibrasyon-ters", "strain-hesap", "rtd-termistor", "piezo-statik", "kapasite", "oksimetri", "iki-dalga"].map((k) => `te-u3-${k}`),
  ...["yukleme-9", "yukleme-rin", "yukleme-hedef", "denge-200", "denge-cmrr", "cmrr-acm", "cmrr-min", "cmrr-vd-vcm", "drl", "ina-11", "ina-rg", "ofset-101", "ofset-gmax", "ofset-sira", "rc-fc", "rc-kesim", "hpf-fc", "notch-q", "alias-f", "alias-100", "alias-geri", "adc-adim", "adc-bit", "izolasyon"].map((k) => `te-u4-${k}`),
  ...["hucre-sa", "iletim", "av-gecikme", "dalga-qt", "dalga-st", "dalga-bant", "kal-100", "kal-qrs", "der-hesap", "der-eksik", "der-wct", "vek-60", "vek-sifir", "orn-gecis", "adc-16", "adc-enob", "onuc-kademe", "onuc-ofset-ortak", "onuc-ads", "hiz-ornek", "rmssd", "pan", "artefakt-kaynak", "sis-holter", "sis-saat"].map((k) => `te-u5-${k}`),
]);
const finalde = (s: Soru) => FINAL_SECIMI.has(s.id) || s.etiketler.includes("cozumlu") || finalNotuSorulari.includes(s);

export const sorular: Soru[] = [...unite1, ...unite2, ...unite3, ...unite4, ...unite5, ...finalNotuSorulari]
  .map((s) => (finalde(s) ? { ...s, etiketler: [...s.etiketler, "final"] } : s));
