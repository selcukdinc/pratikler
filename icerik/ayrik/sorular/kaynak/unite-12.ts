// 12. ünite: Diller, liste fonksiyonları ve tümevarımlı tanım. 2024-2025 finalinin
// elle yazılmış notlarından. Notlardaki elle çözümler seq(n)'i 1'den başlatıyordu;
// sorudaki ⟨0, 2, 4, ..., 2n⟩ listesi seq(n) = ⟨0, 1, ..., n⟩ olduğunu gösterir.

import { cikmis, turet, type Soru } from "./tipler.ts";

const U = 12;
const K = "u12";
const FINAL = "2024-2025 finali";
const TANIM = "\n\n(seq(n) = ⟨0, 1, ..., n⟩; dist(a, L), a'yı L'nin her elemanıyla eşler; pairs iki listeyi karşılıklı eşler; map(*, L) her ikiliyi çarpar.)";

export const unite12: Soru[] = [
  ...cikmis(U, K, [
    {
      id: "u12-c43", no: 43, sinav: FINAL, tip: "mcq", kavram: "u12-liste", zorluk: 2,
      soru: "f(n) = ⟨0, 2, 4, 6, ..., 2n⟩ fonksiyonu hangisidir?",
      secenekler: ["map(*, dist(2, seq(n)))", "map(/, dist(2, seq(2n)))", "map(*, pairs(2, seq(n)))", "map(/, pairs(2, seq(2n)))"], dogru: 0,
      aciklama: "seq(n) = ⟨0, 1, ..., n⟩. dist(2, seq(n)) = ⟨(2, 0), (2, 1), ..., (2, n)⟩; çarpınca ⟨0, 2, ..., 2n⟩ olur. pairs iki **liste** ister; 2 bir liste olmadığı için pairs'li şıklar geçersizdir.",
    },
    {
      id: "u12-c44", no: 44, sinav: FINAL, tip: "mcq", kavram: "u12-liste", zorluk: 2,
      soru: "f(n) = ⟨0, 1, 4, 9, ..., n²⟩ fonksiyonu hangisidir?",
      secenekler: ["map(+, pairs(seq(n), seq(n)))", "map(+, dist(n, seq(n)))", "map(*, pairs(seq(n), seq(n)))", "map(*, dist(seq(n), seq(n)))"], dogru: 2,
      aciklama: "pairs(seq(n), seq(n)) = ⟨(0, 0), (1, 1), ..., (n, n)⟩; ikilileri çarpınca kareler çıkar. + ile ⟨0, 2, 4, ..., 2n⟩ olurdu.",
    },
    {
      id: "u12-c45", no: 45, sinav: FINAL, tip: "mcq", kavram: "u12-liste",
      soru: "dist(3, seq(3)) listesi nedir?",
      secenekler: ["⟨(3, 0), (3, 1), (3, 2), (3, 3)⟩", "⟨(3, 1), (3, 2), (3, 3)⟩", "⟨3, 6, 9⟩", "⟨(0, 3), (1, 3), (2, 3), (3, 3)⟩"], dogru: 0,
      aciklama: "seq(3) = ⟨0, 1, 2, 3⟩. dist, 3'ü her elemanla ikili yapar; çarpma yapmaz. Çarpmak için map(*, ...) gerekir.",
    },
    {
      id: "u12-c46", no: 46, sinav: FINAL, tip: "fill", kavram: "u12-liste",
      soru: "map(*, pairs(seq(3), seq(3))) listesinin elemanlarını sırayla, virgülle ayırarak yazınız: ____",
      bosluklar: [["0, 1, 4, 9", "⟨0, 1, 4, 9⟩", "<0, 1, 4, 9>"]],
      aciklama: "pairs = ⟨(0, 0), (1, 1), (2, 2), (3, 3)⟩, çarpımlar 0, 1, 4, 9.",
    },
    {
      id: "u12-c47", no: 47, sinav: FINAL, tip: "yaz", kavram: "u12-tumevarim", zorluk: 2,
      soru: "{1, 8, 27, 64, 125, 216, ...} kümesi için tümevarım tanımlaması yapınız.",
      aciklama: "Elemanlar pozitif tam sayıların küpleridir. S kümesinin tümevarımlı tanımı:\n\n- **Temel:** 1 ∈ S.\n- **Tümevarım:** x ∈ S ise (∛x + 1)³ ∈ S.\n\nx = k³ ise kural (k + 1)³ verir: 1 → 8 → 27 → 64 → ...\n\nDizi olarak da yazılabilir: a₁ = 1, aₙ₊₁ = aₙ + 3n² + 3n + 1; çünkü (n + 1)³ − n³ = 3n² + 3n + 1. Yalnızca aₙ = n³ yazmak açık formüldür, tümevarımlı tanım değildir.",
    },
    {
      id: "u12-c48", no: 48, sinav: `${FINAL} notları`, tip: "fill", kavram: "u12-dil", zorluk: 3,
      soru: "{a, b}L = {a, b, aba, bba} eşitliğini sağlayan L dilini bulunuz (boş dizgi için Λ yazınız).\n\nL = ____",
      bosluklar: [["{Λ, ba}"]], semboller: true,
      aciklama: "a ve b, L'de Λ varsa oluşur (aΛ = a, bΛ = b). aba = a·ba ve bba = b·ba olduğundan ba da L'dedir. L = {Λ, ba}.",
    },
    {
      id: "u12-c49", no: 49, sinav: `${FINAL} notları`, tip: "fill", kavram: "u12-dil", zorluk: 3,
      soru: "L{Λ, a} = {Λ, a, b, ab, ba, aba} eşitliğini sağlayan L dilini bulunuz (boş dizgi için Λ yazınız).\n\nL = ____",
      bosluklar: [["{Λ, b, ab}"]], semboller: true,
      aciklama: "Sağdan Λ eklenince L'nin kendisi, a eklenince her elemanın sonuna a gelmişi çıkar. L = {Λ, b, ab} alınırsa: {Λ, b, ab} ∪ {a, ba, aba}, tam istenen küme.\n\nNotlardaki {Λ, b, ba} cevabı yanlıştır: baa kümede yoktur, ab ise elde edilemez.",
    },
  ]),
  ...turet(U, K, "u12-liste", [
    {
      id: "u12-t-toplam", zorluk: 2, tip: "mcq",
      soru: `map(+, dist(5, seq(3))) hangi listedir?${TANIM.replace("map(*, L) her ikiliyi çarpar", "map(+, L) her ikiliyi toplar")}`,
      secenekler: ["⟨5, 6, 7, 8⟩", "⟨6, 7, 8⟩", "⟨0, 5, 10, 15⟩", "⟨5, 5, 5, 5⟩"], dogru: 0,
      aciklama: "dist(5, seq(3)) = ⟨(5, 0), (5, 1), (5, 2), (5, 3)⟩; toplamlar 5, 6, 7, 8.",
    },
    {
      id: "u12-t-uclu", zorluk: 1, tip: "fill",
      soru: `map(*, dist(3, seq(4))) listesinin elemanlarını sırayla, virgülle ayırarak yazınız: ____${TANIM}`,
      bosluklar: [["0, 3, 6, 9, 12", "⟨0, 3, 6, 9, 12⟩", "<0, 3, 6, 9, 12>"]],
      aciklama: "seq(4) = ⟨0, 1, 2, 3, 4⟩; her eleman 3 ile çarpılır.",
    },
  ]),
  ...turet(U, K, "u12-tumevarim", [
    {
      id: "u12-t-tek", zorluk: 1, tip: "mcq",
      soru: "{1, 3, 5, 7, ...} kümesinin tümevarımlı tanımı hangisidir?",
      secenekler: ["1 ∈ S; x ∈ S ise x + 2 ∈ S", "1 ∈ S; x ∈ S ise 2x + 1 ∈ S", "0 ∈ S; x ∈ S ise x + 2 ∈ S", "1 ∈ S; x ∈ S ise 3x ∈ S"], dogru: 0,
      aciklama: "2x + 1 kuralı 1, 3, 7, 15, ... üretir ve 5'i atlar.",
    },
    {
      id: "u12-t-uret", zorluk: 2, tip: "fill",
      soru: "S kümesi 2 ∈ S ve \"x ∈ S ise 3x − 1 ∈ S\" kurallarıyla tanımlanıyor. En küçük dört elemanını küme olarak yazınız: ____",
      bosluklar: [["{2, 5, 14, 41}"]],
      aciklama: "2 → 5 → 14 → 41. Her adımda 3 ile çarpılıp 1 çıkarılır.",
    },
  ]),
  ...turet(U, K, "u12-dil", [
    {
      id: "u12-t-carpim", zorluk: 2, tip: "fill",
      soru: "L = {a, ab} ve M = {Λ, b} ise LM dilini yazınız (boş dizgi için Λ).\n\nLM = ____",
      bosluklar: [["{a, ab, abb}"]], semboller: true,
      aciklama: "aΛ = a, ab, abΛ = ab, abb. ab iki yoldan oluşur ama kümede bir kez yazılır.",
    },
    {
      id: "u12-t-bos-dil", zorluk: 2, tip: "mcq",
      soru: "L herhangi bir dil olsun. L∅ ve L{Λ} neye eşittir?",
      secenekler: ["L∅ = ∅, L{Λ} = L", "L∅ = L, L{Λ} = L", "L∅ = L, L{Λ} = ∅", "L∅ = ∅, L{Λ} = {Λ}"], dogru: 0,
      aciklama: "∅'de birleştirilecek eleman olmadığı için çarpım da boştur. Λ ise birleştirmede hiçbir şeyi değiştirmez.",
    },
  ]),
];
