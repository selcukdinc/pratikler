import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_10: Ders = {
  hafta: 10,
  donem: "vize",
  baslik: "2.2 Küme İşlemleri",
  ozet: "Birleşim, kesişim, fark, tümleyen ve simetrik fark; küme özdeşlikleri ve üyelik tablosu; genelleştirilmiş işlemler ve bit dizisi gösterimi.",
  bolumler: [
    {
      baslik: "Birleşim, kesişim, fark ve tümleyen",
      metin: md(`
**Neden önemli?** Küme işlemleri mantık bağlaçlarının karşılığıdır: birleşim "veya", kesişim "ve", tümleyen "değil".

Ele alınan tüm nesneleri içeren kümeye **evrensel küme (~U~)** denir. İki ~A, B ⊆ U~ kümesi için temel işlemler şunlardır:

| İşlem | Sembol | Tanım |
|---|---|---|
| Birleşim | A ∪ B | {x \\| x ∈ A ∨ x ∈ B} (en az birinde olanlar) |
| Kesişim | A ∩ B | {x \\| x ∈ A ∧ x ∈ B} (ortak olanlar) |
| Fark | A − B | {x \\| x ∈ A ∧ x ∉ B} = A ∩ B̄ (yalnız A'da olanlar) |
| Tümleyen | Ā (veya Aᶜ) | U − A = {x ∈ U \\| x ∉ A} (A'da olmayanlar) |
| Simetrik fark | A ⊕ B | (A − B) ∪ (B − A) (tam olarak birinde olanlar) |

[[G-H10-01]]

- **Ayrık kümeler:** Kesişimleri boş olan (~A ∩ B = ∅~) kümelerdir.
- **İçerme–dışlama (Rosen çevirisinde içerme-dışarma) ilkesi:** Birleşimin eleman sayısında ortak elemanlar iki kez sayılmasın diye bir kez çıkarılır:

~|A ∪ B| = |A| + |B| − |A ∩ B|~

> **Çözümlü örnek:** ~A = {1, 2, 3, 4, 5}~ ve ~B = {2, 4}~ olsun. ~A ∪ B~, ~A ∩ B~ ve ~A − B~ kümelerini bul. Ayrıca ~|X| = 10~, ~|Y| = 7~, ~|X ∩ Y| = 3~ ise ~|X ∪ Y|~ kaçtır?
>
> 1. ~B ⊆ A~ olduğundan ~A ∪ B = {1, 2, 3, 4, 5}~ ve ~A ∩ B = {2, 4}~.
> 2. ~A − B~, ~A~'da olup ~B~'de olmayanlardır: ~{1, 3, 5}~.
> 3. İçerme–dışlama: ~|X ∪ Y| = 10 + 7 − 3 = 14~.

> **Sık hata:** ~A − B~ ile ~B − A~'yı aynı sanmak veya ~A − B~'yi ~A ∪ B̄~ diye yazmak. Fark işlemi değişmeli değildir (~{1, 2, 3} − {3, 6} = {1, 2}~ ama ~{3, 6} − {1, 2, 3} = {6}~) ve tümleyenle ifadesi ~A − B = A ∩ B̄~'dir.
`),
      dene: ["ay-u10-c33", "ay-u10-t-ic-dis"],
    },
    {
      baslik: "Küme özdeşlikleri ve üyelik tablosu",
      metin: md(`
**Neden önemli?** De Morgan, dağılma ve yutma özdeşlikleri 3. ünitedeki denkliklerin birebir karşılığıdır; yeniden ezberlemen gerekmez.

**Başlıca küme özdeşlikleri:**

| Kural | Özdeşlik |
|---|---|
| De Morgan (1. ve 2.) | (A ∩ B)ᶜ = Ā ∪ B̄  ve  (A ∪ B)ᶜ = Ā ∩ B̄ |
| Dağılma | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)  ve  A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) |
| Yutma | A ∪ (A ∩ B) = A  ve  A ∩ (A ∪ B) = A |
| Etkisiz / Yutan | A ∪ ∅ = A, A ∩ U = A  ve  A ∪ U = U, A ∩ ∅ = ∅ |
| Tekkuvvet / Çift tümleyen | A ∪ A = A, A ∩ A = A  ve  (Aᶜ)ᶜ = A |
| Değişme / Birleşme | A ∪ B = B ∪ A, A ∩ B = B ∩ A (ve parantez kaydırma) |

Bir küme özdeşliğini göstermenin **üç yolu** vardır:
1. **Çift alt küme (mantıkla çeviri):** ~x ∈ Sol ⇔ ... ⇔ x ∈ Sağ~ zinciri kurarak iki kümenin birbirinin alt kümesi olduğunu göstermek.
2. **Üyelik tablosu:** Bir elemanın bir kümede olduğu ~1~, olmadığı ~0~ ile gösterilir (doğruluk tablosunun kümelerdeki karşılığı). İki ifadenin sütunları tüm satırlarda aynıysa kümeler eşittir.
3. **Özdeşlik zinciri:** Bilinen özdeşlikleri (De Morgan, dağılma, değişme vb.) adım adım uygulamak.

> **Çözümlü örnek:** ~(A ∪ (B ∩ C))ᶜ = (Cᶜ ∪ Bᶜ) ∩ Aᶜ~ eşitliğini özdeşliklerle göster.
>
> 1. ~(A ∪ (B ∩ C))ᶜ = Aᶜ ∩ (B ∩ C)ᶜ~  (2. De Morgan kuralı)
> 2. ~= Aᶜ ∩ (Bᶜ ∪ Cᶜ)~  (1. De Morgan kuralı)
> 3. ~= (Bᶜ ∪ Cᶜ) ∩ Aᶜ~  (kesişimin değişme özelliği)
> 4. ~= (Cᶜ ∪ Bᶜ) ∩ Aᶜ~  (birleşimin değişme özelliği)

> **Sık hata:** De Morgan uygularken parantez içindeki işlemi çevirmeyi unutmak: ~(A ∩ B)ᶜ~ ifadesini ~Ā ∩ B̄~ yazmak yanlıştır; tümleyen içeri girince ~∩~ → ~∪~, ~∪~ → ~∩~ olur.
`),
      dene: ["ay-u10-t-demorgan", "ay-u10-t-uyelik"],
    },
    {
      baslik: "Genelleştirilmiş işlemler ve bit dizisiyle gösterim",
      metin: md(`
**Neden önemli?** Bilgisayar sonlu bir kümeyi bit dizisi olarak tutar; küme işlemi bit işlemine dönüşür.

**Genelleştirilmiş birleşim ve kesişim:** İkiden fazla (hatta sonsuz sayıda) ~A₁, A₂, ...~ kümesi için:
- ~⋃ Aᵢ~: En az bir ~Aᵢ~ kümesinde bulunan tüm elemanların kümesi.
- ~⋂ Aᵢ~: **Tüm** ~Aᵢ~ kümelerinde ortak olan elemanların kümesi.

Örneğin ~i = 1, 2, 3, ...~ için ~Aᵢ = {1, 2, ..., i}~ olsun:
- Her pozitif tam sayı en az bir ~Aᵢ~'de yer aldığı için ~⋃ Aᵢ = Z⁺~.
- Tüm ~Aᵢ~'lerde ortak olan tek eleman ~1~ olduğundan ~⋂ Aᵢ = {1}~.

**Bit dizisiyle küme gösterimi:** Sonlu bir evrensel küme ~U = {a₁, a₂, ..., aₙ}~ sabit bir sırayla dizilir. Bir ~A ⊆ U~ alt kümesi uzunluğu ~n~ olan bir bit dizisiyle gösterilir: ~aᵢ ∈ A~ ise ~i.~ bit ~1~, değilse ~0~ olur.
- **Birleşim (~A ∪ B~):** Bit düzeyinde **VEYA (OR)**
- **Kesişim (~A ∩ B~):** Bit düzeyinde **VE (AND)**
- **Tümleyen (~Ā~):** Her bitin **tersi** (~0 ↔ 1~)

> **Çözümlü örnek:** ~U = {1, 2, 3, ..., 10}~ artan sırada olsun. ~A = {1, 2, 3, 4, 5}~ ve ~B = {1, 3, 5, 7, 9}~ kümelerinin bit dizilerini ve ~A ∩ B~'nin bit dizisini bul.
>
> 1. ~A~ için ilk 5 bit ~1~, son 5 bit ~0~: ~1111100000~.
> 2. ~B~ için tek konumlar ~1~, çift konumlar ~0~: ~1010101010~.
> 3. ~A ∩ B~ için bit düzeyinde VE (AND) alınır: ~1010100000~ (yani ~{1, 3, 5}~).

> **Sık hata:** Bit dizisiyle birleşim bulurken bit düzeyinde VE almak. Birleşim "veya" (~∨~) demek olduğu için **OR**, kesişim "ve" (~∧~) demek olduğu için **AND** kullanılır.
`),
      dene: ["ay-u10-t-ai", "ay-u10-t-bit-birlesim"],
    },
  ],
  test: ["ay-u10-c32", "ay-u10-c34", "ay-u10-t-fark-tumleyen", "ay-u10-t-yutma", "ay-u10-t-bit-kesisim"],
};
