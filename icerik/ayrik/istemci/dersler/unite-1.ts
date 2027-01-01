import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_1: Ders = {
  hafta: 1,
  donem: "vize",
  baslik: "1.1 Önermeli Mantık",
  ozet: "Önerme ve bağlaçlar; şartlı ifade, karşıt-ters-zıt-pozitif; doğruluk tablosu, işlem önceliği ve bit işlemleri.",
  bolumler: [
    {
      baslik: "Önermeler ve temel bağlaçlar",
      metin: md(`
**Neden önemli?** Bir cümlenin önerme olup olmadığını bilmeden değilini alamaz, sembole de çeviremezsin. Elimizdeki çıkmış soruların onu bağlaçlardan gelir.

**Önerme**, ya doğru (~D~ / ~1~) ya da yanlış (~Y~ / ~0~) olan, ikisi birden olmayan bildirme cümlesidir.

- "Konya Türkiye'nin en kalabalık ilidir." → yanlış olsa da bir **önermedir**.
- "3 + 2 > 4" → doğru bir **önermedir**.
- "Saat kaç?", "Git buradan." → soru ve emir cümleleri **önerme değildir**.
- "4 + x = 7" → ~x~'e değer verilmedikçe doğru ya da yanlış belli olmaz; **önerme değildir**.

Daha basit önermelerle ifade edilemeyen önermelere **atomik önerme**, mantık operatörleriyle birleştirilerek kurulanlara **bileşik önerme** denir.

| Bağlaç | Adı | Ne zaman doğru? | Türkçe karşılıkları |
|---|---|---|---|
| ¬p | Değil | p yanlışken | "p değildir", "yoktur" |
| p ∧ q | Birleşme (ve) | İkisi de doğruyken | "ve", "ama", "fakat", "hem... hem..." |
| p ∨ q | Ayrılma (veya) | En az biri doğruyken | "veya" (içleyen veya) |
| p ⊕ q | Dışlayıcı veya (XOR) | Tam olarak biri doğruyken | "ya ... ya da ..." (ikisi birden olmaz) |

Günlük dilde **"veya"** iki anlamda kullanılır: "Şifre en az 3 basamak veya 8 karakter olmalı" **içleyen veya** (~∨~, ikisi birden de olur); "Yemeğin yanında çay ya da kahve" **dışlayıcı veya** (~⊕~, ikisi birden verilmez). Ayrıca "ne p ne de q" ifadesi ~¬p ∧ ¬q~ demektir.

> **Çözümlü örnek:** ~p~: "Hız yaptınız", ~q~: "Kırmızı ışıkta geçtiniz" olsun. ~p ∧ ¬q~ ve ~¬p ∧ ¬q~ nasıl okunur?
>
> 1. ~p ∧ ¬q~: ~p~ doğru, ~q~ yanlış → "Hız yaptınız **ama** kırmızı ışıkta geçmediniz."
> 2. ~¬p ∧ ¬q~: İkisi de yanlış → "**Ne** hız yaptınız **ne de** kırmızı ışıkta geçtiniz."

> **Sık hata:** "Konya karasal iklime sahiptir" önermesinin değilini "Konya nemli iklime sahiptir" sanmak. Değil almak başka bir iddia kurmak değil, aynı iddiayı reddetmektir: "Konya karasal iklime sahip değildir." Benzer şekilde "sıcak ve güneşli"nin değili "sıcak değil **veya** güneşli değil"dir.
`),
      dene: ["ay-u1-c26", "ay-u1-c19"],
    },
    {
      baslik: "Şartlı ifade, çift şartlı ifade ve karşıt-ters-zıt-pozitif",
      metin: md(`
**Neden önemli?** Karşıt, ters ve zıt-pozitif yalnız iki harfin yerini ve işaretini değiştirir, ama yalnız biri asıl ifadeyle aynı anlama gelir.

**Şartlı ifade** ~p → q~ ("eğer ~p~ ise ~q~") içinde ~p~'ye **hipotez (öncül)**, ~q~'ya **sonuç** denir. Yalnız **hipotez doğru ve sonuç yanlış** (~p = D, q = Y~) iken yanlıştır; diğer üç durumda doğrudur. Hipotez yanlışsa sonuç ne olursa olsun ~p → q~ doğrudur ("Eğer 2 + 2 = 5 ise Ay peynirdendir" doğrudur; matematiksel şartlı ifadede anlam bağı aranmaz).

Programlamadaki ~if koşul then işlem~ yapısında ise koşul doğruysa işlem çalışır (ör. ~x = 2~ iken ~if 2 + 2 = 4 then x := x + 1~ sonrası ~x = 3~ olur).

**Türkçedeki şartlı ifade kalıpları:**

| Türkçe kalıp | Sembol |
|---|---|
| Eğer p ise q / p olduğu zaman q | p → q |
| p, q için **yeterlidir** | p → q |
| q, p için **gereklidir** | p → q |
| p **sadece** q ise | p → q |
| q için p gereklidir / q olduğu her zaman p | q → p |
| A, q için gerekli **fakat yeterli değil** | (q → A) ∧ ¬(A → q) |

**Çift şartlı ifade** ~p ↔ q~ ("~p~ ancak ve ancak ~q~") iki taraf **aynı** doğruluk değerindeyken doğrudur; ~(p → q) ∧ (q → p)~ ile aynı değeri verir.

**Karşıt, ters ve zıt-pozitif:** ~p → q~ şartlı ifadesinden üç yeni ifade türetilir:

| Ad | Formül | Asıl ifadeyle denk mi? |
|---|---|---|
| Asıl ifade | p → q | — |
| Karşıt | q → p | Hayır (tersiyle denktir) |
| Ters | ¬p → ¬q | Hayır (karşıtıyla denktir) |
| Zıt-pozitif | ¬q → ¬p | **Evet** (p → q ≡ ¬q → ¬p) |

[[G-H1-01]]

> **Çözümlü örnek:** "Ne zaman okula gitmezsem, zor bir konu işlenir" (~¬p → q~) cümlesinin karşıtı, tersi ve zıt-pozitifi nedir? (~p~: okula giderim, ~q~: zor bir konu işlenir)
>
> 1. **Karşıt** (~q → ¬p~): "Ne zaman zor bir konu işlenirse, okula gitmem."
> 2. **Ters** (~¬(¬p) → ¬q~, yani ~p → ¬q~): "Okula gittiğimde zor bir konu işlenmez."
> 3. **Zıt-pozitif** (~¬q → ¬(¬p)~, yani ~¬q → p~): "Kolay bir konu işlenirse okula giderim."

> **Sık hata:** "~p~ sadece ~q~ ise" ifadesini ~q → p~ yazmak. "~p~ sadece ~q~ ise", ~p~'nin ~q~ olmadan doğru olamayacağını söyler; yani ~p → q~'dur. Ayrıca ~p → q~'nun karşıtı olan ~q → p~'yi asıl ifadeyle denk sanmak çok yaygındır — asıl ifadeye denk olan yalnız **zıt-pozitif**tir.
`),
      dene: ["ay-u1-c3", "ay-u1-t-sadece-ise"],
    },
    {
      baslik: "Doğruluk tabloları ve işlem önceliği",
      metin: md(`
**Neden önemli?** Satır sayısını ve sonuç sütunundaki 1'leri saymak, bütün tabloyu doldurmadan da mümkündür. Elimizdeki çıkmış soruların dokuzu bu konudandır.

**Satır sayısı:** Bir bileşik önermede ~n~ tane **farklı** önerme değişkeni varsa doğruluk tablosunda ~2ⁿ~ satır vardır. Aynı değişken birden çok geçse de bir kez sayılır: ~(p ∧ r ∧ t) ↔ (q ∧ t)~ ifadesinde 4 farklı değişken (~p, q, r, t~) olduğu için ~2⁴ = 16~ satır bulunur.

**İşlem önceliği (en yüksekten en düşüğe):**

~¬~  →  ~∧~  →  ~∨~  →  ~→~  →  ~↔~

Parantez yoksa işlemler bu sırayla gruplanır. Örneğin ~p ∨ q → ¬r~ ifadesi ~(p ∨ q) → (¬r)~ demektir.

**Hızlı 1/0 sayma tekniği:** 8 satırlık tabloyu baştan sona çizmek yerine, ifadenin **yanlış (~0~)** olduğu satırları sayıp ~2ⁿ~'den çıkarmak çok daha hızlıdır.

> **Çözümlü örnek:** ~p → (q ∧ r)~ önermesinin doğruluk tablosunda kaç satır vardır ve sonuç sütununda kaç tane ~1~, kaç tane ~0~ bulunur?
>
> 1. 3 farklı değişken (~p, q, r~) → ~2³ = 8~ satır.
> 2. Şartlı ifade yalnız ~p = 1~ ve ~q ∧ r = 0~ iken ~0~ olur.
> 3. ~p = 1~ olan 4 satırın yalnız birinde (~q = 1, r = 1~) ~q ∧ r = 1~ olur; diğer **3 satırda** ~q ∧ r = 0~ olduğundan sonuç ~0~'dır.
> 4. Geriye kalan ~8 − 3 = 5~ satırda sonuç ~1~'dir.

> **Sık hata:** ~(p ∨ ¬q) → q~ gibi iki değişkenli bir ifadede ~q = 0~ iken ~¬q = 1~ olduğunu unutup ~p = 0, q = 0~ satırını ~0 → 0 = 1~ sanmak. ~q = 0~ iken ~¬q = 1~, dolayısıyla ~p ∨ ¬q = 1~ olur ve ~1 → 0 = 0~ çıkar.
`),
      dene: ["ay-u1-c7", "ay-u1-c11"],
    },
    {
      baslik: "Bit işlemleri",
      metin: md(`
**Neden önemli?** Bilgisayar mantık bağlaçlarını bit bit uygular; aynı tablo 10. ünitede küme işlemlerine de yarar.

Bilgisayarlarda ~1~ biti **doğru (D)**, ~0~ biti **yanlış (Y)** değerini gösterir. ~0~ ve ~1~'lerden oluşan sıralı yapıya **bit dizisi** denir. Aynı uzunluktaki iki bit dizisine her basamakta (sütun sütun) mantık işlemi uygulanır:

| Bit 1 | Bit 2 | VE (AND) | VEYA (OR) | XOR (⊕) |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 0 | 0 | 0 | 0 |

Kısa özet: **AND** ikisi de ~1~ ise ~1~; **OR** en az biri ~1~ ise ~1~; **XOR** bitler farklıysa ~1~, aynıysa ~0~ verir.

> **Çözümlü örnek:** ~0110~ ve ~1101~ bit dizileri için AND, OR ve XOR sonuçlarını bul.
>
> 1. **AND:** ~0110~ ve ~1101~ → yalnız 2. basamakta ikisi de ~1~ → ~0100~
> 2. **OR:** en az biri ~1~ olan basamaklar (hepsi) → ~1111~
> 3. **XOR:** 1., 3., 4. basamaklar farklı, 2. basamak aynı → ~1011~

> **Sık hata:** XOR işleminde ~1 ⊕ 1~ sonucunu ~1~ yazmak. ~1~ ile ~1~ aynı olduğu için XOR sonucu ~0~ olur; ~1~ veren işlem OR'dur.
`),
      dene: ["ay-u1-t-bit-ve", "ay-u1-t-bit-xor"],
    },
  ],
  test: ["ay-u1-c1", "ay-u1-c9", "ay-u1-c13", "ay-u1-c21", "ay-u1-c27"],
};
