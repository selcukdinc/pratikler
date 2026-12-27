import type { Konu, Soru } from "../../tipler.ts";
import { biyomedikal } from "../meta.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";
import { unite5 } from "./unite-5.ts";
import { unite6 } from "./unite-6.ts";
import { unite7 } from "./unite-7.ts";
import { unite8 } from "./unite-8.ts";

// Her ünite tek konu; konu kimliği bm-u<ünite>
export const konular: Konu[] = biyomedikal.uniteler.map((u) => ({ id: `bm-u${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 }));

// Final Hazırlık testi: çıkmış sınav olmadığı için seçim, sunumlarda tutulan yere ve
// hesap gerektiren konulara göredir. Etiket burada eklenir, soru ikinci kez yazılmaz.
export const FINAL = new Set([
  ...["ileti-sira", "dii", "dii-hesap", "v1", "qrs-anlam", "pr", "hiz-hesap", "r-genlik", "av-hiz", "fibrilasyon", "ekg-frekans", "bant-sondur"].map((k) => `bm-u1-${k}`),
  ...["aralik", "tepe-say", "1020-ad", "alfa", "teta", "aktivite", "onislem", "evre4", "paradoks"].map((k) => `bm-u2-${k}`),
  ...["kasilma-miktar", "mup-param", "farksal", "hiz-hesap", "genlik-ayir", "miyastenia"].map((k) => `bm-u3-${k}`),
  ...["radyasyonsuz", "kemik-beyaz", "bt-calisma", "mr-proton", "fdg", "petct", "spect"].map((k) => `bm-u4-${k}`),
  ...["medyan-cift", "pozitif-carpik", "leptokurtik", "ust-sinir", "alt-sinir-hesap", "zskor", "z-ters", "minmax", "medyan-doldur", "interp", "sma", "medyan-filtre", "notch", "3db", "bpf-kurulus"].map((k) => `bm-u5-${k}`),
  ...["restorasyon", "luminosity-hesap", "ortalama-hesap", "esitleme-dogrusal", "esitleme-hesap", "normalize", "otsu", "esik-say", "donme-nokta"].map((k) => `bm-u6-${k}`),
  ...["dirichlet", "harmonik-genlik", "genlik-hesap", "faz", "enerji-yog", "dft-hesap", "tek-taraf", "tepe", "bin-frekans", "ofset", "dikey-cizgi"].map((k) => `bm-u7-${k}`),
  ...["duragan", "stft-pencere", "dalgacik-ozellik", "sin4t", "cwt-dezavantaj", "yaklasim", "sonraki", "n-3", "bant-hesap", "lh", "denoise"].map((k) => `bm-u8-${k}`),
]);

export const sorular: Soru[] = [...unite1, ...unite2, ...unite3, ...unite4, ...unite5, ...unite6, ...unite7, ...unite8]
  .map((s) => (FINAL.has(s.id) ? { ...s, etiketler: [...s.etiketler, "final"] } : s));
