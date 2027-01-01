import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_11: Ders = {
  hafta: 11,
  donem: "vize",
  baslik: "2.3 Fonksiyonlar",
  ozet: "Fonksiyon tanımı, tanım-değer-görüntü kümesi; bire-bir, örten ve bire-bir eşleşme; ters fonksiyon, bileşke; taban ve tavan fonksiyonları.",
  bolumler: [
    {
      baslik: "Fonksiyon, tanım kümesi, değer kümesi ve görüntü",
      metin: md(`
**Neden önemli?** Bir kuralın fonksiyon olup olmadığını ayırt etmek ve değer kümesiyle görüntü kümesini karıştırmamak, bire-bir/örten ve ters fonksiyon sorularının temelidir.

**Fonksiyon (~f: A → B~):** ~A~ kümesinin **her** elemanına ~B~ kümesinden **tam olarak bir** eleman atayan kuraldır.
- ~A~: **tanım kümesi (domain)**
- ~B~: **değer kümesi (codomain)**
- ~f(a) = b~ ise ~b~'ye ~a~'nın **görüntüsü**, ~a~'ya ~b~'nin **ön görüntüsü** denir.
- ~f~'nin aldığı tüm değerlerin kümesine **görüntü kümesi (range)** denir. Görüntü kümesi her zaman değer kümesinin bir alt kümesidir; her zaman değer kümesine eşit olmak zorunda değildir.
- Bir ~S ⊆ A~ alt kümesinin görüntüsü: ~f(S) = {f(s) | s ∈ S}~.

**Ne zaman fonksiyon olmaz?** İki koşuldan biri bozulursa kural ~A~'dan ~B~'ye fonksiyon değildir:
1. Tanım kümesindeki bir elemana hiç değer atanmıyorsa (ör. ~R → R~ için ~f(x) = 1/x~'te ~f(0)~ tanımsız; ~f(x) = √x~'te ~x < 0~ tanımsız).
2. Bir elemana birden fazla değer atanıyorsa (ör. ~f(x) = ±√(x² + 1)~ her ~x~'e iki değer verir).

> **Çözümlü örnek:** ~f: R → R~, ~f(x) = ⌊x²/3⌋~ olsun. ~S = {−2, −1, 0, 1, 2, 3}~ için ~f(S)~ görüntüsünü bul.
>
> 1. ~x²~ değerleri: ~4, 1, 0, 1, 4, 9~.
> 2. Üçe bölüp aşağı yuvarlarsak (~⌊x²/3⌋~): ~1, 0, 0, 0, 1, 3~.
> 3. Kümede tekrar eden elemanlar bir kez yazılır: ~f(S) = {0, 1, 3}~.

> **Sık hata:** Değer kümesi ile görüntü kümesini aynı sanmak. Örneğin ~f: Z → Z~, ~f(x) = x²~ fonksiyonunun değer kümesi ~Z~'dir, ama görüntü kümesi yalnız ~{0, 1, 4, 9, ...}~ kare sayılarıdır.
`),
      dene: ["ay-u11-t-tanim", "ay-u11-t-deger-goruntu"],
    },
    {
      baslik: "Bire-bir, örten ve bire-bir eşleşme",
      metin: md(`
**Neden önemli?** Aynı formül, tanım ve değer kümesi değişince bire-bir ya da örten olmaktan çıkabilir.

| Özellik | Tanım | Nasıl gösterilir / çürütülür? |
|---|---|---|
| **Bire-bir (injektif)** | ∀a∀b(f(a) = f(b) → a = b) (denk: a ≠ b → f(a) ≠ f(b)) | **İspat:** f(x) = f(y) varsayıp x = y çıkar. **Çürüt:** f(x) = f(y) olan x ≠ y bul. |
| **Örten (sürjektif)** | ∀y ∈ B ∃x ∈ A (f(x) = y) (görüntü = değer kümesi) | **İspat:** Keyfi y ∈ B için f(x) = y veren x ∈ A bul. **Çürüt:** Ulaşılamayan bir y ∈ B bul. |
| **Bire-bir eşleşme (bijeksiyon)** | Hem bire-bir hem örten | İki koşulu ayrı ayrı göster. |

[[G-H11-01]]

**İşe yarayan dört kural:**
- **Kesin artan** (~x < y → f(x) < f(y)~) veya kesin azalan bir fonksiyon her zaman **bire-birdir** (ama örten olmayabilir; ör. ~eˣ~).
- **Birim fonksiyon** ~ι_A(x) = x~ her zaman bir bire-bir eşleşmedir.
- **Sonlu küme kuralı:** ~A~ sonlu bir kümeyse ~f: A → A~ fonksiyonu **ancak ve ancak örten ise bire-birdir**. (Sonsuz kümelerde bu geçerli değildir; ör. ~f: Z → Z, f(x) = 2x~ bire-birdir ama örten değildir.)
- **Çok değişkenli örtenlik:** ~f: Z × Z → Z~ için ~f(m, n) = m + n~ örtendir (~n = 0~ seç), ama ~f(m, n) = m² + n²~ veya ~|n|~ negatif değer alamadığı için örten değildir.

> **Çözümlü örnek:** ~f(x) = |5 + x|~ kuralını önce ~Z → Z~, sonra ~Z⁺ → Z~ olarak incele.
>
> 1. **~Z → Z~:** ~f(5) = 10~ ve ~f(−15) = 10~ olduğundan bire-bir **değildir**. Mutlak değer negatif olamayacağı için ~−1~'in ön görüntüsü yoktur; örten **değildir**.
> 2. **~Z⁺ → Z~:** ~x ≥ 1~ iken ~5 + x > 0~, yani ~f(x) = x + 5~ olur. ~a + 5 = b + 5 → a = b~ olduğundan **bire-birdir**. En küçük değer ~f(1) = 6~ olduğundan ~5~ ve küçük tam sayılara ulaşılamaz; örten **değildir**.

> **Sık hata:** Tanım ve değer kümesine bakmadan yalnız formüle göre karar vermek. ~f(x) = x²~ fonksiyonu ~Z → Z~'de bire-bir değildir (~f(1) = f(−1)~), ama ~Z⁺ → Z~'de bire-birdir. Benzer şekilde ~f(x) = 3x + 5~ fonksiyonu ~R → R~'de örtendir ama ~Z → Z~'de örten değildir (~3x + 5 = 6~ için ~x = 1/3 ∉ Z~).
`),
      dene: ["ay-u11-c41", "ay-u11-c42"],
    },
    {
      baslik: "Ters fonksiyon ve bileşke",
      metin: md(`
**Neden önemli?** Her fonksiyonun tersi yoktur; bileşkede ise sıra sonucu değiştirir.

**Ters fonksiyon (~f⁻¹~):** Bir ~f: A → B~ fonksiyonunun tersinin tanımlanabilmesi için ~f~'nin **bire-bir eşleşme** (hem bire-bir hem örten) olması gerekir. Bu durumda ~f⁻¹: B → A~ kuralı:

~f⁻¹(b) = a ⇔ f(a) = b~

- ~f~ bire-bir değilse bir ~b~'nin birden fazla ön görüntüsü olur; örten değilse bazı ~b~'lerin ön görüntüsü olmaz. İki durumda da ~f⁻¹~ tanımlanamaz (ör. ~Z → Z~'de ~f(x) = x²~'nin tersi yoktur).
- Doğrusal fonksiyon ~f: R → R, f(x) = ax + b~ (~a ≠ 0~) bire-bir eşleşmedir ve tersi ~f⁻¹(y) = (y − b)/a~'dır.

**Bileşke (~f ∘ g~):** ~(f ∘ g)(a) = f(g(a))~ biçiminde tanımlanır; **önce içteki ~g~, sonra dıştaki ~f~** uygulanır.
- Tanımlı olması için ~g~'nin görüntü kümesi ~f~'nin tanım kümesinin alt kümesi olmalıdır.
- Bileşke **değişmeli değildir**: genelde ~f ∘ g ≠ g ∘ f~.
- ~f: A → B~ bire-bir eşleşme ise ~f⁻¹ ∘ f = ι_A~ ve ~f ∘ f⁻¹ = ι_B~ birim fonksiyonlarını verir.
- ~g: A → B~ ve ~f: B → C~ bire-bir ise ~f ∘ g~ de bire-birdir (~f(g(x)) = f(g(y)) → g(x) = g(y) → x = y~).

> **Çözümlü örnek:** ~f(x) = x³~ ve ~g(x, y) = xy~ olsun. (a) ~x³y³~, (b) ~x³y~, (c) ~y³x~ ifadelerini ~f~ ve ~g~'nin bileşkesi olarak yaz. Ayrıca ~h(x) = 3x~ ve ~k(x) = ⌊x/2⌋~ için ~h(k(5))~ kaçtır?
>
> 1. (a) ~x³y³ = (xy)³ = f(g(x, y))~ (veya ~g(f(x), f(y))~).
> 2. (b) ~x³y = g(f(x), y)~; (c) ~y³x = g(x, f(y))~ (çarpma değişmeli olduğundan ~g(f(y), x)~ de olur).
> 3. ~h(k(5))~: Önce içteki ~k(5) = ⌊5/2⌋ = ⌊2,5⌋ = 2~, sonra ~h(2) = 3 · 2 = 6~.

> **Sık hata:** ~f⁻¹~ ters fonksiyonu ile ~1/f~ (çarpmaya göre ters) ifadesini karıştırmak ve ~(f ∘ g)(x)~ hesabında önce ~f~'yi uygulamak. ~f⁻¹~ görüntüleri geri çevirir; ~(f ∘ g)(x)~'te ise her zaman **sağdan sola** (önce ~g~, sonra ~f~) gidilir.
`),
      dene: ["ay-u11-t-ters-kosul", "ay-u11-c39"],
    },
    {
      baslik: "Taban ve tavan fonksiyonları",
      metin: md(`
**Neden önemli?** Negatif sayılarda aşağı ve yukarı yuvarlama kolay karışır; aynı işaretler güvercin yuvası ve içerme–dışlamada yeniden kullanılır.

| Fonksiyon | Sembol | Tanım |
|---|---|---|
| **Taban (floor)** | ⌊x⌋ | x'ten küçük ya da eşit **en büyük** tam sayı (aşağı/sola yuvarlar) |
| **Tavan (ceiling)** | ⌈x⌉ | x'ten büyük ya da eşit **en küçük** tam sayı (yukarı/sağa yuvarlar) |

**Temel örnekler:**
- Pozitif sayılar: ~⌊3,1⌋ = 3~, ~⌈3,1⌉ = 4~, ~⌊7/8⌋ = 0~, ~⌈3/4⌉ = 1~.
- Negatif sayılar: ~⌊−0,5⌋ = −1~, ~⌈−0,5⌉ = 0~, ~⌊−7/8⌋ = −1~, ~⌈−3/4⌉ = 0~.
- Tam sayı kaydırma kuralı: Her reel ~x~ ve tam sayı ~n~ için ~⌊x + n⌋ = ⌊x⌋ + n~ ve ~⌈x + n⌉ = ⌈x⌉ + n~ doğrudur. (Ancak ~⌊x + y⌋ = ⌊x⌋ + ⌊y⌋~ genelde **yanlıştır**; ör. ~x = y = 0,5~ için ~⌊1⌋ = 1 ≠ 0 + 0~.)

**Bilgisayar bilimi uygulaması:** ~b~ bitlik veriyi 8 bitlik baytlara sığdırmak için gereken en az bayt sayısı ~⌈b / 8⌉~'dir (ör. 100 bit için ~⌈100/8⌉ = ⌈12,5⌉ = 13~ bayt).

> **Çözümlü örnek:** ~⌊log₄(25)⌋~, ~⌈log₄(25)⌉~ ve ~⌊1/2 + ⌈3/2⌉⌋~ değerlerini bul.
>
> 1. ~4² = 16~ ve ~4³ = 64~ olduğundan ~16 < 25 < 64~, yani ~2 < log₄(25) < 3~.
> 2. O hâlde ~⌊log₄(25)⌋ = 2~ ve ~⌈log₄(25)⌉ = 3~.
> 3. İç içe ifadede önce içten başlanır: ~⌈3/2⌉ = 2~, sonra ~⌊1/2 + 2⌋ = ⌊2,5⌋ = 2~.

> **Sık hata:** Negatif sayılarda taban/tavanı sıfıra doğru yuvarlamak. ~−0,5~ sayısı sayı doğrusunda ~−1~ ile ~0~ arasındadır: solundaki (küçük) tam sayı ~−1~ (~⌊−0,5⌋ = −1~), sağındaki (büyük) tam sayı ~0~ (~⌈−0,5⌉ = 0~) olur.
`),
      dene: ["ay-u11-c38", "ay-u11-t-bayt"],
    },
  ],
  test: ["ay-u11-t-birebir-tanim", "ay-u11-t-eslesme-tanim", "ay-u11-t-ters-dogru", "ay-u11-t-bileske-hesap", "ay-u11-t-taban-deger"],
};
