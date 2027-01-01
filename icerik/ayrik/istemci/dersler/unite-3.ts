import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_3: Ders = {
  hafta: 3,
  donem: "vize",
  baslik: "1.3 Önerme Denklikleri",
  ozet: "Totoloji, çelişki, olumsallık, sağlanabilirlik; De Morgan kuralları ve mantıksal denkliklerle sadeleştirme.",
  bolumler: [
    {
      baslik: "Totoloji, çelişki, olumsallık ve sağlanabilirlik",
      metin: md(`
**Neden önemli?** Bir ifadenin her zaman doğru mu, her zaman yanlış mı, yoksa sağlanabilir mi olduğunu hızlıca ayırt etmek hem bu ünitenin hem de çıkarım kurallarının temelidir.

Bir bileşik önerme, doğruluk tablosunun sonuç sütununa göre üçe ayrılır:

- **Totoloji:** Değişkenlerin tüm değer atamalarında **her zaman doğru (~D~)** olan önerme. Örnek: ~p ∨ ¬p~, ~(p ∧ q) → p~, ~(¬q ∧ (p → q)) → ¬p~.
- **Çelişki:** Tüm değer atamalarında **her zaman yanlış (~Y~)** olan önerme. Örnek: ~p ∧ ¬p~.
- **Olumsallık:** Ne totoloji ne de çelişki olan (bazı satırlarda ~D~, bazılarında ~Y~ olan) önerme. Örnek: ~p → q~.

**Sağlanabilirlik (SAT):** Bir bileşik önermeyi doğru yapan **en az bir** değer ataması varsa önerme **sağlanabilirdir** (totolojiler ve olumsallıklar sağlanabilirdir). Hiçbir atamada doğru değilse **sağlanamaz** (çelişkidir) ve değili bir **totolojidir**. Sudoku gibi bulmacaların kuralları tek bir bileşik önerme olarak yazılır; bulmacanın çözümü bu önermenin sağlanabilirlik problemidir.

> **Çözümlü örnek:** ~(p ∨ ¬q) ∧ (q ∨ ¬r) ∧ (r ∨ ¬p)~ önermesi sağlanabilir midir? ~(¬p ∧ (p → q)) → ¬q~ bir totoloji midir?
>
> 1. İlk ifadede ~p = D, q = D, r = D~ seçersen üç parantez de ~D~ olur → **sağlanabilir**.
> 2. İkinci ifadede ~p = Y, q = D~ dene: ~¬p = D~, ~p → q = D~, yani hipotez ~D~; ama sonuç ~¬q = Y~. ~D → Y = Y~ olduğu için **totoloji değildir** (olumsallıktır).

> **Sık hata:** "Sağlanabilir" ile "totoloji"yi karıştırmak. Totoloji **tüm** satırlarda doğru ister; sağlanabilirlik için **tek bir** doğru satır yeterlidir.
`),
      dene: ["ay-u3-t-tur-sec", "ay-u3-t-sat-tanim"],
    },
    {
      baslik: "De Morgan kuralları",
      metin: md(`
**Neden önemli?** Parantez önündeki değil (~¬~) işaretini içeri dağıtmak hem cebirsel sadeleştirmede hem de günlük Türkçe cümlelerin değilini almada sürekli kullanılır.

İki temel **De Morgan kuralı** şudur:

- ~¬(p ∧ q) ≡ ¬p ∨ ¬q~ ("ve"nin değili, değillerin "veya"sıdır)
- ~¬(p ∨ q) ≡ ¬p ∧ ¬q~ ("veya"nın değili, değillerin "ve"sidir)

Kısaca: değil işareti içeri girerken her önermenin değilini alır, ~∧~ ile ~∨~ yer değiştirir.

Kurallar ~n~ tane önermeye de genişler:
- ~¬(p₁ ∨ p₂ ∨ ... ∨ pₙ) ≡ ¬p₁ ∧ ¬p₂ ∧ ... ∧ ¬pₙ~
- ~¬(p₁ ∧ p₂ ∧ ... ∧ pₙ) ≡ ¬p₁ ∨ ¬p₂ ∨ ... ∨ ¬pₙ~

> **Çözümlü örnek:** "Mehmet'in cep telefonu **ve** dizüstü bilgisayarı var" ile "Kemal bisiklete binecek **veya** koşacak" cümlelerinin değilini al.
>
> 1. İlk cümle ~p ∧ q~ biçiminde → değili ~¬p ∨ ¬q~: "Mehmet'in cep telefonu yok **veya** dizüstü bilgisayarı yok."
> 2. İkinci cümle ~p ∨ q~ biçiminde → değili ~¬p ∧ ¬q~: "Kemal bisiklete binmeyecek **ve** koşmayacak."

> **Sık hata:** "~p~ ve ~q~" cümlesinin değilini "ne ~p~ ne de ~q~" (~¬p ∧ ¬q~) sanmak. İki şeyin birlikte olmasının bozulması için birinin olmaması yeterlidir; bu yüzden doğru değil ~¬p ∨ ¬q~'dur.
`),
      dene: ["ay-u3-t-dm1", "ay-u3-t-dm-cumle"],
    },
    {
      baslik: "Mantıksal denklikler ve cebirsel sadeleştirme",
      metin: md(`
**Neden önemli?** "Doğruluk tablosu kullanmadan gösteriniz" ve tek ifadeye indirgeme sorularını çözmek için bu denklik tablosu elinin altında olmalıdır.

~p ↔ q~ bir totoloji ise ~p~ ve ~q~ **mantıksal olarak denktir** ve ~p ≡ q~ yazılır. İki ifadenin denk **olmadığını** göstermek için farklı değer aldıkları tek bir satır (**karşı örnek**) yeterlidir — örneğin ~(p → q) → r~ ile ~p → (q → r)~ ifadeleri ~p = Y, q = Y, r = Y~ satırında sırasıyla ~Y~ ve ~D~ verir, yani denk değildir.

| Kural adı | Denklikler |
|---|---|
| Etkisizlik | p ∧ D ≡ p , p ∨ Y ≡ p |
| Baskınlık | p ∨ D ≡ D , p ∧ Y ≡ Y |
| Tek kuvvet | p ∨ p ≡ p , p ∧ p ≡ p |
| Çift değil | ¬(¬p) ≡ p |
| Değişme | p ∨ q ≡ q ∨ p , p ∧ q ≡ q ∧ p |
| Birleşme | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) , (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) |
| Dağılma | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) , p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) |
| Yutma | p ∨ (p ∧ q) ≡ p , p ∧ (p ∨ q) ≡ p |
| Değilleme | p ∨ ¬p ≡ D , p ∧ ¬p ≡ Y |

**Şartlı ve çift şartlı ifadelerin denklikleri:**
- ~p → q ≡ ¬p ∨ q~ (en sık kullanılan adım: önce okları kaldır!)
- ~(p → r) ∧ (q → r) ≡ (p ∨ q) → r~
- ~p ↔ q ≡ (p → q) ∧ (q → p)~
- ~¬(p ↔ q) ≡ p ↔ ¬q~ (ikisi de ~p~ ile ~q~ farklıyken doğrudur)

> **Çözümlü örnek:** ~¬p → (p → q)~ ifadesinin totoloji olduğunu doğruluk tablosu kullanmadan göster.
>
> 1. ~¬p → (p → q) ≡ ¬(¬p) ∨ (p → q)~ (şartlı ifade denkliği)
> 2. ~≡ p ∨ (¬p ∨ q)~ (çift değil ve şartlı ifade)
> 3. ~≡ (p ∨ ¬p) ∨ q~ (birleşme)
> 4. ~≡ D ∨ q~ (değilleme)
> 5. ~≡ D~ (baskınlık) → her zaman doğru, yani **totoloji**.

> **Sık hata:** Baskınlık (~p ∨ D ≡ D~) ile etkisizliği (~p ∧ D ≡ p~) karıştırmak. Kendine kısa kural koy: ~∨~ için ~D~ baskındır (bir taraf doğruysa sonuç hep doğru); ~∧~ için ~Y~ baskındır (bir taraf yanlışsa sonuç hep yanlış).
`),
      dene: ["ay-u3-t-sartli-denk", "ay-u3-t-yutma"],
    },
  ],
  test: ["ay-u3-k14", "ay-u3-k15", "ay-u3-k23", "ay-u3-t-dm2", "ay-u3-t-sat-ornek"],
};
