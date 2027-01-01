// Soru havuzu: kaynak/ klasörü ayrik-pratik deposundaki content/sorular'ın aynısıdır.
// Soru ve konu kimlikleri burada "ay-" önekini alır (kavramlar zaten u<ünite>- biçiminde).
// Sayma üniteleri (13-20) bu depoda yazıldı: kombinatorik-*.ts, kimlikleri önekli.
import type { Konu, Soru } from "../../tipler.ts";
import { ayrik } from "../meta.ts";
import { konular as eskiKonular, sorular as eskiSorular } from "./kaynak/index.ts";
import { sayma1 } from "./kombinatorik-1.ts";
import { sayma2 } from "./kombinatorik-2.ts";
import { sayma3 } from "./kombinatorik-3.ts";

export const ONEK = "ay-";

export const konular: Konu[] = [
  ...eskiKonular.map((k) => ({ ...k, id: ONEK + k.id })),
  ...ayrik.uniteler.filter((u) => u.no > 12).map((u) => ({ id: `ay-u${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 })),
];

// Final, vize konularını da kapsar: 1-11. ünitelerin çıkmış soruları ile, çıkmışı az olan
// kavramlardan ikiye tamamlayan kapalı uçlu sorular Final Hazırlık testine girer.
const finaldeki = new Set<string>();
const vize = eskiSorular.filter((s) => s.hafta <= 11);
for (const kavram of new Set(vize.map((s) => s.kavram))) {
  const l = vize.filter((s) => s.kavram === kavram);
  const cikmis = l.filter((s) => s.etiketler.includes("cikmis"));
  const ek = l.filter((s) => !cikmis.includes(s) && s.tip !== "yaz" && !s.yedek).slice(0, Math.max(0, 2 - cikmis.length));
  for (const s of [...cikmis, ...ek]) finaldeki.add(s.id);
}

// Cevabı ders metninde geçmeyen, kural uygulanarak bulunan boşluk doldurma soruları
const HESAP = new Set(
  ("u1-k13 u1-k15e u1-k29 u1-t-oncelik-ornek u1-t-bit-ve u1-t-bit-veya u1-t-bit-xor u2-k7 u4-k9 u4-t-degil-var u5-k9 u5-k15 u5-t-degil-1 " +
    "u6-k9c u10-k3 u10-t-tumleyen u10-t-simetrik u10-t-genel-birlesim u10-t-genel-birlesim2 u11-t-ters-dogru u11-t-bileske-hesap u12-c46 u12-c48 u12-c49 u12-t-uclu u12-t-uret u12-t-carpim").split(" "),
);
const ekEtiket = (id: string) => [...(HESAP.has(id) ? ["hesap"] : []), ...(finaldeki.has(id) ? ["final"] : [])];

export const sorular: Soru[] = [
  ...eskiSorular.map((s) => ({ ...s, id: ONEK + s.id, konu: ONEK + s.konu, etiketler: [...s.etiketler, ...ekEtiket(s.id)] }) as Soru),
  ...sayma1,
  ...sayma2,
  ...sayma3,
];
