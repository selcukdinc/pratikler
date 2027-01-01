import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_6: Ders = {
  hafta: 6,
  donem: "vize",
  baslik: "1.6 Çıkarım Kuralları",
  ozet: "Geçerli argüman, önermeli mantık çıkarım kuralları, safsatalar ve niceleyicili ifadeler için çıkarım kuralları.",
  bolumler: [
    {
      baslik: "Geçerli argüman ve çıkarım kuralları",
      metin: md(`
**Neden önemli?** Çıkarım kuralları, doğru bilinenlerden yeni doğrulara geçmenin izinli adımlarıdır.

Bir **argüman**, **ön koşullar** (~p₁, p₂, ..., pₙ~, diğer adıyla öncüller/hipotezler) ve ~∴~ ("bundan dolayı") sembolünden sonra gelen **sonuç** (~q~) önermesinden oluşur.

**Geçerlilik:** ~(p₁ ∧ p₂ ∧ ... ∧ pₙ) → q~ bir **totoloji** ise argüman **geçerlidir** (yani ön koşulların hepsi doğruyken sonucun da doğru olması zorunludur). Dikkat: geçerli bir argümanın sonucu **yanlış olabilir** — bu, ön koşullardan en az biri yanlışsa gerçekleşir!

**Önermeli mantıkta 8 temel çıkarım kuralı:**

| Kural adı | Biçim | Totoloji |
|---|---|---|
| **Modus ponens** | ~p~, ~p → q ∴ q~ | ~(p ∧ (p → q)) → q~ |
| **Modus tollens** | ~¬q~, ~p → q ∴ ¬p~ | ~(¬q ∧ (p → q)) → ¬p~ |
| **Varsayıma dayalı kıyas** | ~p → q~, ~q → r ∴ p → r~ | ~((p → q) ∧ (q → r)) → (p → r)~ |
| **Ayırıcı kıyas** | ~p ∨ q~, ~¬p ∴ q~ | ~((p ∨ q) ∧ ¬p) → q~ |
| **Toplama** | ~p ∴ p ∨ q~ | ~p → (p ∨ q)~ |
| **Sadeleştirme** | ~p ∧ q ∴ p~ | ~(p ∧ q) → p~ |
| **Birleştirme** | ~p~, ~q ∴ p ∧ q~ | ~((p) ∧ (q)) → (p ∧ q)~ |
| **Çözünürlük (resolution)** | ~p ∨ q~, ~¬p ∨ r ∴ q ∨ r~ | ~((p ∨ q) ∧ (¬p ∨ r)) → (q ∨ r)~ |

> **Çözümlü örnek:** "Remzi çok çalışır (~w~)", "Remzi çok çalışırsa yorgun düşer (~w → d~)", "Yorgun düşerse toplantıya gelmez (~d → ¬j~)" ön koşullarından "Toplantıya gelmez (~¬j~)" sonucunu çıkar.
>
> 1. ~w~ (ön koşul)
> 2. ~w → d~ (ön koşul)
> 3. ~d~ (1 ve 2'den **modus ponens**)
> 4. ~d → ¬j~ (ön koşul)
> 5. ~¬j~ (3 ve 4'ten **modus ponens**)

> **Sık hata:** "Geçerli argüman = sonucu kesin doğru argüman" sanmak. Geçerlilik, ön koşullardan sonuca giden **mantık yapısının** sağlamlığıdır; ön koşul yanlışsa geçerli argüman da yanlış sonuç verebilir.
`),
      dene: ["ay-u6-t-gecerli-tanim", "ay-u6-k3d"],
    },
    {
      baslik: "Safsatalar (yanıltmacalar)",
      metin: md(`
**Neden önemli?** İki geçersiz kalıp, geçerli kurallara çok benzer: ~sonucu teyit~ ve ~hipotezi inkar~.

**Safsata (yanıltmaca)**, geçerli görünen ama totolojiye dayanmayan geçersiz akıl yürütmedir. En sık karşılaşılan ikisi ~p → q~ üzerinden yapılır:

| Biçim | Durum | Adı |
|---|---|---|
| ~p → q~, ~p ∴ q~ | **Geçerli** | Modus ponens |
| ~p → q~, ~¬q ∴ ¬p~ | **Geçerli** | Modus tollens |
| ~p → q~, ~q ∴ p~ | **Geçersiz** | **Sonucu teyit eden yanıltmaca** |
| ~p → q~, ~¬p ∴ ¬q~ | **Geçersiz** | **Hipotezi inkar eden yanıltmaca** |

İki yanıltmacanın da neden geçersiz olduğunu tek satırla görürsün: ~p = Y, q = D~ al. Bu durumda ~p → q~ doğrudur, ~q~ ve ~¬p~ de doğrudur; ama ~p~ ve ~¬q~ yanlıştır!

> **Çözümlü örnek:** "Her bilgisayar bilimi öğrencisi ayrık matematik alır (~p → q~). Ayşe ayrık matematik alıyor (~q~). Öyleyse Ayşe bilgisayar bilimi öğrencisidir (~p~)." Geçerli mi?
>
> 1. Biçim: ~p → q~ ve ~q ∴ p~.
> 2. Bu **sonucu teyit eden yanıltmaca**dır → **geçersiz**. Ayşe başka bir bölümden olup ayrık matematik alıyor olabilir.
> 3. Sayısal örnek: ~n > 1 → n² > 1~ ve ~n² > 1~ verilince ~n > 1~ çıkmaz (~n = −2~ karşı örnektir).

> **Sık hata:** "~p → q~ ve ~¬p~ varsa ~¬q~ çıkar" diye düşünmek. Örneğin ~n > 2 → n² > 4~ doğrudur ama ~n ≤ 2~ iken ~n² ≤ 4~ olmak zorunda değildir (~n = −3~ için ~n² = 9 > 4~).
`),
      dene: ["ay-u6-t-teyit", "ay-u6-k15c"],
    },
    {
      baslik: "Niceleyicili ifadeler için çıkarım kuralları",
      metin: md(`
**Neden önemli?** "Bütün insanlar ölümlüdür, Sokrates insandır" gibi niceleyicili çıkarımlarda hangi kuralın kullanıldığını ve varoluşsal özellemedeki tuzağı bilmen gerekir.

| Kural adı | Biçim | Koşul |
|---|---|---|
| **Evrensel özelleme** | ~∀x P(x) ∴ P(c)~ | ~c~ tanım kümesinden belirli herhangi bir eleman |
| **Evrensel genelleme** | ~P(c) ∴ ∀x P(x)~ | ~c~ **keyfi (rastgele)** seçilmiş bir eleman olmalı |
| **Varoluşsal özelleme** | ~∃x P(x) ∴ P(c)~ | Böyle bir ~c~ vardır ama **kim olduğu bilinmez** |
| **Varoluşsal genelleme** | ~P(c) ∴ ∃x P(x)~ | Belirli tek bir ~c~ örneği yeterlidir |

Günlük çıkarımlarda evrensel özelleme sıkça modus ponens veya modus tollens ile birleştirilir:
- **Evrensel modus ponens:** ~∀x(P(x) → Q(x))~ ve ~P(a)~ ∴ ~Q(a)~.
- **Evrensel modus tollens:** ~∀x(P(x) → Q(x))~ ve ~¬Q(a)~ ∴ ~¬P(a)~.

> **Çözümlü örnek:** "Her gün granola yiyen kişi sağlıklıdır. Lara sağlıksızdır. Bundan dolayı, Lara her gün granola yemez." çıkarımı geçerli midir, hangi kurallar kullanılır?
>
> 1. ~∀x(G(x) → S(x))~ ön koşulundan **evrensel özelleme** ile ~G(Lara) → S(Lara)~ elde edilir.
> 2. ~¬S(Lara)~ ile **modus tollens** uygulanır → ~¬G(Lara)~.
> 3. İkisi birlikte **evrensel modus tollens** oluşturur; çıkarım **geçerlidir**.

> **Sık hata:** ~∃x H(x)~ ("Mutlu olan biri vardır") ön koşulundan "Ferda mutludur" (~H(Ferda)~) sonucunu çıkarmak. **Varoluşsal özelleme** yalnız adı bilinmeyen bir ~c~ verir; ~c~ yerine belirli bir kişi (Ferda) seçilemez. Aynı şekilde **evrensel genelleme** için özel bir örnek yetmez, ~c~ keyfi olmalıdır.
`),
      dene: ["ay-u6-t-evrensel-ozelleme", "ay-u6-k15d"],
    },
  ],
  test: ["ay-u6-k1", "ay-u6-k3a", "ay-u6-k3e", "ay-u6-t-inkar", "ay-u6-t-varolussal-genelleme"],
};
