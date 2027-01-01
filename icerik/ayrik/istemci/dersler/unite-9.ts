import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_9: Ders = {
  hafta: 9,
  donem: "vize",
  baslik: "2.1 Kümeler",
  ozet: "Küme gösterimi, eleman olma, alt küme ve eşitlik; kümenin niceliği ve kuvvet kümesi; sıralı ikililer ve kartezyen çarpım.",
  bolumler: [
    {
      baslik: "Küme gösterimi, eleman olma ve alt kümeler",
      metin: md(`
**Neden önemli?** ~∈~ ile ~⊆~ ve ~∅~ ile ~{∅}~ çok benzer görünür ama farklı şeyler söyler.

**Küme**, sırasız nesneler topluluğudur; bu nesnelere kümenin **elemanları (üyeleri)** denir. ~a~ nesnesi ~A~ kümesindeyse ~a ∈ A~, değilse ~a ∉ A~ yazılır. Kümeler iki yolla yazılır:
- **Liste yöntemi:** Elemanlar süslü parantezde sıralanır: ~{1, 3, 5, 7, 9}~.
- **Küme kurma gösterimi:** Elemanların sağladığı özellik yazılır: ~{x | x, 10'dan küçük pozitif tek tam sayıdır}~. Bir ~P(x)~ yüklemini doğru yapan elemanların kümesine **doğruluk kümesi** denir; örneğin tam sayılarda ~P(x)~: "~x² = 1~" için doğruluk kümesi ~{−1, 1}~'dir.

**Standart sayı kümeleri ve aralıklar:**
- ~N = {0, 1, 2, ...}~ (doğal sayılar), ~Z~ (tam sayılar), ~Z⁺~ (pozitif tam sayılar), ~Q~ (rasyonel sayılar), ~R~ (reel sayılar), ~C~ (karmaşık sayılar).
- Reel aralıklarda köşeli parantez uç noktayı **dahil eder**, yuvarlak parantez **dahil etmez**: ~[a, b) = {x | a ≤ x < b}~, ~(a, b] = {x | a < x ≤ b}~.

**Boş küme (~∅~ veya ~{}~):** Hiç elemanı olmayan kümedir. ~∅~ ile ~{∅}~ **aynı değildir**: ~∅~'nin hiç elemanı yoktur, ~{∅}~'nin ise tek bir elemanı (~∅~) vardır.

**Küme eşitliği ve alt küme:**
- Kümede elemanların **sırası ve tekrarı önemsizdir**: ~{1, 3, 3, 5} = {5, 3, 1}~.
- **Alt küme (~A ⊆ B~):** ~∀x(x ∈ A → x ∈ B)~, yani ~A~'nın her elemanı ~B~'dedir.
- **Öz alt küme (~A ⊂ B~):** ~A ⊆ B~ ve ~A ≠ B~ (yani ~B~'de ~A~'da olmayan en az bir eleman vardır).
- **Eşitlik (~A = B~):** Ancak ve ancak ~A ⊆ B~ ve ~B ⊆ A~ ise.
- Her ~S~ kümesi için ~∅ ⊆ S~ (içi boş ispatla doğrudur) ve ~S ⊆ S~ doğrudur.

> **Çözümlü örnek:** ~A = {2, 4, 6}~, ~B = {2, 6}~, ~C = {4, 6}~ olsun. ~A ⊆ B~, ~B ⊆ A~, ~C ⊆ A~, ~C ⊆ B~ ifadelerinden kaçı doğrudur?
>
> 1. ~A ⊆ B~: Yanlış (~4 ∈ A~ ama ~4 ∉ B~).
> 2. ~B ⊆ A~: Doğru (~2~ ve ~6~, ~A~'dadır).
> 3. ~C ⊆ A~: Doğru (~4~ ve ~6~, ~A~'dadır).
> 4. ~C ⊆ B~: Yanlış (~4 ∈ C~ ama ~4 ∉ B~).
> Toplam **2** tanesi doğrudur.

> **Sık hata:** ~∈~ (eleman olma) ile ~⊆~ (alt küme) sembollerini karıştırmak. ~{x}~ kümesinin tek elemanı ~x~'tir; bu yüzden ~x ∈ {x}~ ve ~{x} ⊆ {x}~ doğru, ama ~{x} ∈ {x}~ ve ~∅ ∈ {x}~ yanlıştır. Buna karşılık ~{{x}}~ kümesinin tek elemanı ~{x}~ olduğu için ~{x} ∈ {{x}}~ doğrudur.
`),
      dene: ["ay-u9-k6", "ay-u9-t-bos-kume"],
    },
    {
      baslik: "Kümenin niceliği ve kuvvet kümesi",
      metin: md(`
**Neden önemli?** İç içe parantezli kümelerde elemanları doğru saymak, kuvvet kümesinin eleman sayısını da belirler.

Sonlu bir ~S~ kümesindeki **farklı** elemanların sayısına ~S~'nin **niceliği (kardinalitesi)** denir ve ~|S|~ ile gösterilir. Sonlu olmayan kümelere **sonsuz küme** denir (ör. ~Z⁺~ sonsuzdur).
- İngiliz alfabesindeki harflerin kümesi için ~|A| = 26~.
- ~|{a}| = 1~, ~|{{a}}| = 1~ (tek elemanı ~{a}~), ~|{a, {a}}| = 2~ (elemanları ~a~ ve ~{a}~).

**Kuvvet kümesi (~P(S)~):** ~S~ kümesinin tüm alt kümelerinin oluşturduğu kümedir. ~|S| = n~ ise her eleman bir alt kümede ya vardır ya yoktur; dolayısıyla:

~|P(S)| = 2ⁿ~

**Özel durumlar:**
- ~P(∅) = {∅}~ → ~|P(∅)| = 2⁰ = 1~
- ~P(P(∅)) = P({∅}) = {∅, {∅}}~ → ~|P(P(∅))| = 2¹ = 2~
- ~P({a, b}) = {∅, {a}, {b}, {a, b}}~ → ~|P({a, b})| = 2² = 4~

> **Çözümlü örnek:** ~a ≠ b~ iken ~P({a, b, {a, b}})~ ve ~P(P(∅))~ kümelerinin kaç elemanı vardır?
>
> 1. ~{a, b, {a, b}}~ kümesinin 3 farklı elemanı vardır: ~a~, ~b~ ve ~{a, b}~. O hâlde ~|P({a, b, {a, b}})| = 2³ = 8~.
> 2. ~P(∅) = {∅}~ tek elemanlıdır (~|P(∅)| = 1~). Bunun kuvvet kümesi ~2¹ = 2~ elemanlıdır: ~{∅, {∅}}~.

> **Sık hata:** ~P(∅)~'yi ~∅~ sanmak. Boş kümenin kendisi bir alt kümedir; bu yüzden ~P(∅)~ boş değil, tek elemanlı ~{∅}~ kümesidir. Ayrıca kuvvet kümesini yazarken ~∅~ ile kümenin kendisini eklemeyi unutma.
`),
      dene: ["ay-u9-k19", "ay-u9-t-kuvvet-bos"],
    },
    {
      baslik: "Sıralı ikililer ve kartezyen çarpım",
      metin: md(`
**Neden önemli?** Bağıntı ve fonksiyon, kartezyen çarpımın alt kümeleridir; eleman sayısı da çarpma kuralının ilk örneğidir.

**Sıralı ikili ~(a, b)~:** İlk bileşeni ~a~, ikinci bileşeni ~b~ olan ikilidir. ~(a, b) = (c, d)~ olması için ~a = c~ ve ~b = d~ gerekir; bu yüzden ~a ≠ b~ ise ~(a, b) ≠ (b, a)~'dır. Benzer şekilde ~n~ bileşenli yapıya **sıralı ~n~-li** ~(a₁, a₂, ..., aₙ)~ denir.

**Kartezyen çarpım:**
- ~A × B = {(a, b) | a ∈ A ∧ b ∈ B}~
- ~A × B × C = {(a, b, c) | a ∈ A ∧ b ∈ B ∧ c ∈ C}~

**Eleman sayısı:** ~|A| = m~, ~|B| = n~, ~|C| = p~ ise:
- ~|A × B| = m · n~
- ~|A × B × C| = m · n · p~

Kartezyen çarpım **değişmeli değildir**: ~A~ ve ~B~ boş olmayan farklı kümelerse ~A × B ≠ B × A~'dır. Ayrıca ~A × B~ kartezyen çarpımının herhangi bir ~R~ alt kümesine **~A~'dan ~B~'ye bir bağıntı** denir.

> **Çözümlü örnek:** ~A = {1, 2}~ ve ~B = {a, b, c}~ ise ~A × B~'yi yaz ve ~(a, 1) ∈ A × B~ midir?
>
> 1. İlk bileşen ~A~'dan, ikinci bileşen ~B~'den seçilir:
>    ~A × B = {(1, a), (1, b), (1, c), (2, a), (2, b), (2, c)}~ (~2 · 3 = 6~ eleman).
> 2. ~(a, 1)~ ikilisinde ilk bileşen ~a ∉ A~ olduğu için ~(a, 1) ∉ A × B~'dir (~(a, 1) ∈ B × A~'dır).

> **Sık hata:** ~|A × B × C|~ için eleman sayılarını toplamak (~m + n + p~). Her bileşen bağımsız seçildiği için eleman sayıları çarpılır: ~m · n · p~.
`),
      dene: ["ay-u9-c36", "ay-u9-t-bagint"],
    },
  ],
  test: ["ay-u9-t-sayi-kumeleri", "ay-u9-t-aralik", "ay-u9-t-esit", "ay-u9-k23", "ay-u9-k27"],
};
