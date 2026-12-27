import type { Konu, Soru } from "../../tipler.ts";
import { vlsi } from "../meta.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";
import { unite5 } from "./unite-5.ts";
import { unite6 } from "./unite-6.ts";
import { unite7 } from "./unite-7.ts";
import { unite8 } from "./unite-8.ts";

// Her ünite tek konu; konu kimliği vl-u<ünite>
export const konular: Konu[] = vlsi.uniteler.map((u) => ({ id: `vl-u${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 }));

// Final Hazırlık etiketini alan kavramlar; istemci/final.ts'teki konularla aynı kalır (vlsi.test.ts denetler)
export const finalKavramlari = new Set([
  "u6-diyagram", "u6-yazim", "u6-tanim", "u6-zaman", "u6-kodlama", "u6-dizi", "u6-kilit",
  "u2-yapisal", "u3-toplayici", "u4-sayici", "u4-aralik", "u2-sabit", "u4-dizi", "u5-gecikme",
  "u7-fifo", "u7-bayrak", "u7-es",
]);

export const sorular: Soru[] = [...unite1, ...unite2, ...unite3, ...unite4, ...unite5, ...unite6, ...unite7, ...unite8].map((s) =>
  finalKavramlari.has(s.kavram) ? { ...s, etiketler: [...s.etiketler, "final"] } : s,
);
