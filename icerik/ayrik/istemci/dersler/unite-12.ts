import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_12: Ders = {
  hafta: 12,
  donem: "final",
  baslik: "Diller, Liste Fonksiyonları ve Tümevarımlı Tanım",
  ozet: "2024-2025 finalinde sorulan üç kısa konu. Bu yıl için bize aktarılan kapsamda yok; kapsamı hocandan doğrula.",
  bolumler: [
    {
      baslik: "Liste fonksiyonları: seq, dist, pairs, map",
      metin: md(`
**Liste**, sıralı bir dizidir ve ~⟨ ⟩~ ile yazılır. Kümeden farkı: sıra da tekrar da önemlidir.

| Fonksiyon | Ne verir? | Örnek |
|---|---|---|
| ~seq(n)~ | 0'dan n'ye kadar sayılar, **0 dahil** | ~seq(2) = ⟨0, 1, 2⟩~ |
| ~dist(a, L)~ | a'yı L'nin her elemanıyla ikili yapar | ~dist(7, ⟨1, 2⟩) = ⟨(7, 1), (7, 2)⟩~ |
| ~pairs(L, M)~ | İki **listeyi** sırayla eşler | ~pairs(⟨1, 2⟩, ⟨5, 6⟩) = ⟨(1, 5), (2, 6)⟩~ |
| ~map(f, L)~ | f işlemini L'nin her elemanına uygular | ~map(+, ⟨(1, 5), (2, 6)⟩) = ⟨6, 8⟩~ |

İç içe yazılan ifade **içten dışa** çözülür.

> **Çözümlü örnek:** ~map(*, dist(4, seq(2)))~ nedir?
>
> 1. ~seq(2) = ⟨0, 1, 2⟩~
> 2. ~dist(4, seq(2)) = ⟨(4, 0), (4, 1), (4, 2)⟩~
> 3. ~map(*, …)~ her ikiliyi çarpar: ~⟨0, 4, 8⟩~

Bir sayının katları için sayı sabittir, ~dist~ kullanılır. Kareler için iki çarpan da değişir; ~pairs(seq(n), seq(n))~ her sayıyı kendisiyle eşler.

> **Sık hata:** ~dist~'in çarptığını sanmak. ~dist~ yalnız ikili kurar; çarpan ~map(*, …)~'tır. ~pairs~'e liste yerine tek sayı vermek de geçersizdir.
`),
      dene: ["ay-u12-c45", "ay-u12-t-toplam"],
    },
    {
      baslik: "Diller ve dillerin çarpımı",
      metin: md(`
**Dil**, dizgilerden oluşan bir kümedir. **Boş dizgi** ~Λ~ hiç harfi olmayan dizgidir; bir dizgiye eklenince onu değiştirmez: ~Λab = ab~.

**Çarpım ~LM~:** önce ~L~'den, sonra ~M~'den bir dizgi alıp yan yana yazarak elde edilen bütün dizgiler. Aynı dizgi iki yoldan çıkarsa kümeye bir kez yazılır.

> **Çözümlü örnek:** ~L = {a, b}~, ~M = {Λ, c}~ ise ~LM = {a, ac, b, bc}~.

İki özel durum:

- ~L{Λ} = L~: boş dizgi hiçbir şeyi değiştirmez.
- ~L∅ = ∅~: ikinci dilden alınacak dizgi yoktur, çarpım da boştur.

**Bilinmeyen dili bulma.** ~{a}L = {a, ab}~ ise her dizginin başındaki ~a~'yı sil: ~a~'dan ~Λ~, ~ab~'den ~b~ kalır. ~L = {Λ, b}~. Bulduğun dili yerine yazıp çarpımı baştan hesaplayarak doğrula; fazladan ya da eksik dizgi kalmamalıdır.

> **Sık hata:** ~∅~ ile ~{Λ}~'yı karıştırmak. İlkinde hiç dizgi yoktur, ikincisinde bir dizgi vardır.
`),
      dene: ["ay-u12-t-carpim", "ay-u12-t-bos-dil"],
    },
    {
      baslik: "Tümevarımlı tanım",
      metin: md(`
Sonsuz bir kümeyi iki kuralla tanımlayabilirsin:

- **Temel:** kümenin ilk elemanı.
- **Tümevarım:** eldeki elemandan yenisini üreten kural.

> **Çözümlü örnek 1:** ~{4, 7, 10, 13, …}~: **Temel** ~4 ∈ S~. **Tümevarım** ~x ∈ S~ ise ~x + 3 ∈ S~.

> **Çözümlü örnek 2:** ~{1, 4, 9, 16, …}~: ~x = k²~ ise sonraki eleman ~(k + 1)²~'dir ve ~k = √x~. **Temel** ~1 ∈ S~. **Tümevarım** ~x ∈ S~ ise ~(√x + 1)² ∈ S~. Küplerde aynı yol küp kökle izlenir.

Verilen kuraldan kümeyi yazmak için temelden başlayıp kuralı art arda uygula. ~1 ∈ S~ ve "~x ∈ S~ ise ~2x + 3 ∈ S~" kuralı 1, 5, 13, 29, … üretir.

> **Sık hata:** Açık formül yazıp bırakmak. ~aₙ = n²~ doğrudur ama tümevarımlı tanım değildir, çünkü yeni elemanı **öncekinden** üretmez.
`),
      dene: ["ay-u12-t-tek", "ay-u12-t-uret"],
    },
  ],
  test: ["ay-u12-c43", "ay-u12-c44", "ay-u12-c46", "ay-u12-c47", "ay-u12-c48", "ay-u12-c49", "ay-u12-t-uclu"],
};
