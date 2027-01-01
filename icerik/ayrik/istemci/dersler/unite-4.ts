import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_4: Ders = {
  hafta: 4,
  donem: "vize",
  baslik: "1.4 Yüklemler ve Niceleyiciler",
  ozet: "Yüklem ve önerme fonksiyonu; evrensel, varoluşsal ve teklik niceleyicileri; niceleyicilerin değili ve cümle çevirisi.",
  bolumler: [
    {
      baslik: "Yüklemler ve önerme fonksiyonları",
      metin: md(`
**Neden önemli?** Yüklem tek başına doğru ya da yanlış değildir; değer verilince önermeye dönüşür. "Kaç tanesi doğrudur?" soruları bunu sınar.

"~x~, 3'ten büyüktür" cümlesinde ~x~ **özne**, "3'ten büyüktür" kısmı ise **yüklem**dir. Bu ifade ~P(x)~ **önerme fonksiyonu** olarak yazılır. ~P(x)~ tek başına önerme değildir; ~x~'e tanım kümesinden bir değer verildiğinde (~P(4)~ gibi) doğruluk değeri olan bir önermeye dönüşür.

Birden fazla değişkenli yüklemlerde **sıra önemlidir**: ~Q(x, y)~ "~y~'nin başkenti ~x~'tir" ise ~Q(Atina, Yunanistan)~ doğru, ama ~Q(Rusya, Moskova)~ ("Moskova'nın başkenti Rusya'dır") yanlıştır.

Program doğrulamada bir programın girdilerinin sağlaması gereken koşula **ön koşul**, çıktısının sağlaması gereken koşula **son koşul** denir.

> **Çözümlü örnek:** ~P(x)~: "~x + 5 < 2x~" olsun. ~P(0), P(5), P(10), P(15)~ önermelerinden kaç tanesi doğrudur?
>
> 1. Önce eşitsizliği sadeleştir: ~x + 5 < 2x~ ⇔ ~5 < x~, yani ~x > 5~.
> 2. Tek tek bak: ~P(0)~ (~0 > 5~ → ~Y~), ~P(5)~ (~5 > 5~ → ~Y~, çünkü ~10 < 10~ yanlıştır), ~P(10)~ (~10 > 5~ → ~D~), ~P(15)~ (~15 > 5~ → ~D~).
> 3. **2 tanesi** doğru, **2 tanesi** yanlıştır. (Eşitsizlik ~x − 5 < 2x~ olsaydı ~x > −5~ çıkar ve dördü de doğru olurdu!)

> **Sık hata:** ~x + 5 < 2x~ ile ~x − 5 < 2x~ arasındaki işareti gözden kaçırmak ya da ~P(5)~ için ~10 < 10~ ifadesini doğru sanmak. ~<~ kesin küçüktür, eşitliği kabul etmez; eşitlik yalnız ~≤~ işaretinde geçerlidir.
`),
      dene: ["ay-u4-c28", "ay-u4-k3"],
    },
    {
      baslik: "Evrensel, varoluşsal niceleyici ve değilleri",
      metin: md(`
**Neden önemli?** Bir "her" iddiasını tek bir karşı örnek çürütür, bir "vardır" iddiasını tek bir örnek ispatlar.

| Niceleyici | Okunuş | Ne zaman doğru? | Ne zaman yanlış? |
|---|---|---|---|
| ∀x P(x) | Evrensel ("her x için") | Tanım kümesindeki **her** x için P(x) doğruysa | P(x)'i yanlış yapan bir **karşı örnek** varsa |
| ∃x P(x) | Varoluşsal ("en az bir x için") | P(x)'i doğru yapan **en az bir** x varsa | Her x için P(x) yanlışsa |
| ∃!x P(x) | Teklik ("tam bir x için") | P(x)'i doğru yapan **tek bir** x varsa | Hiç yoksa veya birden çoksa |

**Sonlu tanım kümesi:** Tanım kümesi ~{0, 1, 2, 3, 4}~ gibi sonluysa niceleyici bağlaçlara açılır:
- ~∀x P(x) ≡ P(0) ∧ P(1) ∧ P(2) ∧ P(3) ∧ P(4)~
- ~∃x P(x) ≡ P(0) ∨ P(1) ∨ P(2) ∨ P(3) ∨ P(4)~

**Öncelik ve bağlı/serbest değişken:** Niceleyicilerin önceliği tüm mantık bağlaçlarından (~¬, ∧, ∨, →, ↔~) **yüksektir**. Bu yüzden ~∀x P(x) ∨ Q(x)~ ifadesi ~(∀x P(x)) ∨ Q(x)~ demektir, ~∀x(P(x) ∨ Q(x))~ değildir. Bir niceleyicinin kapsamındaki değişken **bağlı**, dışındaki değişken **serbest**tir: ~∃x(x + y = 1)~ ifadesinde ~x~ bağlı, ~y~ serbesttir.

**Niceleyiciler için De Morgan kuralları:**
- ~¬∀x P(x) ≡ ∃x ¬P(x)~
- ~¬∃x P(x) ≡ ∀x ¬P(x)~

[[G-H4-01]]

> **Çözümlü örnek:** Tanım kümesi tam sayılar olsun. ~∀n(3n ≤ 4n)~ doğru mudur? Ayrıca ~∀x(x² > x)~ ifadesinin değilini, değil işaretini içeri taşıyarak yaz.
>
> 1. ~∀n(3n ≤ 4n)~ için negatif tam sayı dene: ~n = −1~ → ~−3 ≤ −4~ yanlıştır! Tek bir karşı örnek yetti → ifade **yanlış**.
> 2. ~¬∀x(x² > x) ≡ ∃x ¬(x² > x) ≡ ∃x(x² ≤ x)~.

> **Sık hata:** "Sınıftaki her öğrenci kalkülüs almıştır" (~∀x P(x)~) cümlesinin değilini "Hiçbir öğrenci almamıştır" (~∀x ¬P(x)~) sanmak. "Herkes aldı" iddiasını çürütmek için almayan **en az bir** öğrenci (~∃x ¬P(x)~) yeterlidir. Ayrıca tam sayılar kümesinde yalnız pozitif sayıları deneyip negatifleri (~n = −1~) ve ~0~'ı unutmak çok sık görülür.
`),
      dene: ["ay-u4-k13", "ay-u4-t-degil-cumle"],
    },
    {
      baslik: "Cümleleri niceleyicilerle yazma",
      metin: md(`
**Neden önemli?** "Her …" ve "Bazı …" cümlelerinde bağlacı (~→~ mi ~∧~ mi) yanlış seçmek cümlenin anlamını değiştirir.

İki altın kuralı ezberle:

1. **Evrensel niceleyici ~∀~ ile şartlı ifade ~→~ kullanılır:**
   - "Bu sınıftaki her öğrenci kalkülüs çalışmıştır" → ~∀x(S(x) → C(x))~
   - "Bütün aslanlar yırtıcıdır" → ~∀x(P(x) → Q(x))~
2. **Varoluşsal niceleyici ~∃~ ile ve bağlacı ~∧~ kullanılır:**
   - "Bu sınıftaki bazı öğrenciler kalkülüs çalışmıştır" → ~∃x(S(x) ∧ C(x))~
   - "Rusça konuşabilen fakat C++ bilmeyen bir öğrenci vardır" → ~∃x(P(x) ∧ ¬Q(x))~

**"Hiçbir ... yoktur" kalıbı:** "Rusça konuşabilen ya da C++ bilen hiçbir öğrenci yoktur" cümlesi iki eşdeğer biçimde yazılır: ~¬∃x(P(x) ∨ Q(x))~ veya ~∀x ¬(P(x) ∨ Q(x))~ (De Morgan ile ~∀x(¬P(x) ∧ ¬Q(x))~).

> **Çözümlü örnek:** Tanım kümesi tüm insanlar; ~C(x)~: "~x~ komedyendir", ~F(x)~: "~x~ eğlencelidir" olsun. ~∀x(C(x) → F(x))~, ~∀x(C(x) ∧ F(x))~ ve ~∃x(C(x) ∧ F(x))~ ne anlama gelir?
>
> 1. ~∀x(C(x) → F(x))~: "Her komedyen eğlencelidir."
> 2. ~∀x(C(x) ∧ F(x))~: "Herkes eğlenceli bir komedyendir." (Çok daha güçlü ve yanlış bir çeviri!)
> 3. ~∃x(C(x) ∧ F(x))~: "Bazı komedyenler eğlencelidir."

> **Sık hata:** "Bazı komedyenler eğlencelidir" cümlesini ~∃x(C(x) → F(x))~ yazmak. Bu ifade komedyen **olmayan** herhangi bir insan için hipotez ~C(x)~ yanlış olacağından otomatik doğru çıkar; yani hiç komedyen olmasa bile sağlanır! ~∃~ ile her zaman ~∧~, ~∀~ ile her zaman ~→~ eşleşir.
`),
      dene: ["ay-u4-t-her-ogrenci", "ay-u4-t-bazi"],
    },
  ],
  test: ["ay-u4-c37", "ay-u4-c29", "ay-u4-k11", "ay-u4-t-degil-evrensel", "ay-u4-k9"],
};
