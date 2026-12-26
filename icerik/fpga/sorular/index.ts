// FPGA soru havuzu: kaynak/ klasörü fpga-pratik deposundaki content/sorular'ın
// (ve shared/kavramlar.ts, shared/benzerler.ts) aynısıdır. Kimlikler ve etiketler
// burada çatının biçimine çevrilir (../kimlik.ts).
import type { Konu, Soru } from "../../tipler.ts";
import { kavramKimligi, konuKimligi, soruKimligi } from "../kimlik.ts";
import { kavramOf } from "./kaynak/kavramlar.ts";
import { konular as eskiKonular, sorular as eskiSorular } from "./kaynak/index.ts";

const ATIFLI_SIK = /^(hepsi|hepsine|hiçbiri|yukarıdakilerin hepsi|[a-e] ve [a-e])\.?$/i;

// Cevabı hesapla değil dersten öğrenilen boşluk soruları; öteki boşluk soruları verilen
// değerlerden bulunur ve "hesap" etiketi alır (src/lib/icerik.test.ts dersin metninde aramaz)
const DERSTEN = new Set([
  "h2-vivado-parca", "h3-architecture-of", "h4-std-ulogic-deger", "h4-cozumleme", "h4-to-integer", "h4-bellek-tipi",
  "t3-buyuk-esit", "t4-dokuz-deger", "t4-coz-01", "t4-coz-z1", "t4-coz-lh", "t4-coz-0l", "h11-durum-sayisi",
]);

export const konular: Konu[] = eskiKonular.map((k) => ({ ...k, id: konuKimligi(k.id) }));

export const sorular: Soru[] = eskiSorular.map(({ dogrulama: _d, ...s }) => {
  const kavram = s.kavram ?? kavramOf(s.id);
  if (!kavram) throw new Error(`${s.id}: kavramı yok`);
  const ortak = {
    ...s,
    id: soruKimligi(s.id),
    konu: konuKimligi(s.konu),
    kavram: kavramKimligi(s.hafta, kavram),
    etiketler: [s.kaynak === "original" ? "orijinal" : "turetilmis", ...(s.tip === "fill" && !DERSTEN.has(s.id) ? ["hesap"] : [])],
  };
  // Kod sorusunun referans modeli worker/modeller.ts'de eski kimlikle durur
  if (s.tip === "code") {
    const { cozum: _c, ...k } = ortak as typeof ortak & { cozum: string };
    return { ...k, model: s.id } as Soru;
  }
  // Eski site şıkları hep karıştırırdı; "Hiçbiri" gibi şıkları olan sorular çatıda sabit kalır
  if (s.tip === "mcq" && s.secenekler.some((c) => ATIFLI_SIK.test(c.trim()))) return { ...ortak, sabit: true } as Soru;
  return ortak as Soru;
});
