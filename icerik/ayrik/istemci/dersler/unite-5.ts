import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_5: Ders = {
  hafta: 5,
  donem: "vize",
  baslik: "1.5 İç İçe Niceleyiciler",
  ozet: "İç içe niceleyicilerin sırası, döngü benzetmesi, matematiksel ve günlük cümle çevirisi, iç içe niceleyicilerin değili.",
  bolumler: [
    {
      baslik: "Niceleyicilerin sırası ve iç içe döngü benzetmesi",
      metin: md(`
**Neden önemli?** Aynı ifadedeki ~∀~ ve ~∃~ yer değiştirince doğruluk değeri değişebilir.

Bir niceleyici başka bir niceleyicinin kapsamındaysa **iç içe niceleyici** vardır.

- **Aynı tür niceleyicilerde sıra önemsizdir:** ~∀x∀y P(x, y) ≡ ∀y∀x P(x, y)~ ve ~∃x∃y P(x, y) ≡ ∃y∃x P(x, y)~.
- **Farklı tür niceleyicilerde sıra önemlidir:**
  - ~∀x∃y P(x, y)~: Her ~x~ için, o ~x~'e göre **değişebilen** bir ~y~ vardır.
  - ~∃y∀x P(x, y)~: Bütün ~x~'ler için aynı anda çalışan **tek bir ortak ~y~** vardır.

Bu yüzden **~∃y∀x P(x, y) → ∀x∃y P(x, y)~** gerektirmesi her zaman doğrudur (herkes için çalışan ortak bir ~y~ varsa, her ~x~ için o ~y~ seçilebilir); ama tersi genelde yanlıştır!

**İç içe döngü benzetmesi:** Programlamadaki **iç içe döngüler** gibi düşün. Dış niceleyici dış döngü, iç niceleyici iç döngüdür:
- ~∀x∀y~: Tüm ~(x, y)~ çiftleri doğru olmalı.
- ~∀x∃y~: Dış döngüdeki her ~x~ için iç döngüde ~P(x, y)~'yi doğru yapan en az bir ~y~ bulunup çıkılabilmeli.
- ~∃x∀y~: Dış döngüde öyle bir ~x~ bulunmalı ki iç döngüdeki tüm ~y~'ler için ~P(x, y)~ doğru olsun.

> **Çözümlü örnek:** Tanım kümesi tam sayılar olsun. ~∀x∃y(x + y = 0)~, ~∃y∀x(x + y = 0)~ ve ~∃x∀y(xy = 0)~ ifadelerinin doğruluk değerlerini bul.
>
> 1. ~∀x∃y(x + y = 0)~: Her ~x~ için ~y = −x~ seçilir → **D**.
> 2. ~∃y∀x(x + y = 0)~: Tüm ~x~'lerle toplanınca ~0~ yapan tek bir ~y~ yoktur → **Y**.
> 3. ~∃x∀y(xy = 0)~: ~x = 0~ seçilirse her ~y~ için ~0 · y = 0~ olur → **D**. (Reel sayılarda ~∀x∃y(xy = 1)~ ise ~x = 0~ yüzünden **Y**'dir!)

> **Sık hata:** ~∀x∃y(x + y = 0)~ doğru diye ~∃y∀x(x + y = 0)~ ifadesini de doğru sanmak. İlkinde ~y~, ~x~'ten sonra seçildiği için ~x~'e bağlı olabilir (~y = −x~); ikincisinde ~y~ önce sabitlenir, bu yüzden ~x~'e göre değişemez.
`),
      dene: ["ay-u5-t-tamsayi-dyy", "ay-u5-t-gerektirir"],
    },
    {
      baslik: "İç içe niceleyicilerle çeviri",
      metin: md(`
**Neden önemli?** "Herkes birilerini sever" ile "Herkesin sevdiği biri vardır" farklı cümlelerdir; farkı niceleyicilerin sırası taşır.

Çeviride **soldan sağa** oku: ilk niceleyici dışarıdaki koşulu, ikinci niceleyici içerideki seçimi belirler.

~L(x, y)~: "~x~, ~y~'yi sever" olsun (tanım kümesi tüm insanlar):

| Türkçe cümle | Sembol | Açıklama |
|---|---|---|
| Herkes birilerini sever | ∀x∃y L(x, y) | Her ~x~ için sevdiği bir ~y~ var (farklı olabilir) |
| Herkesin sevdiği biri vardır | ∃y∀x L(x, y) | Herkes tarafından sevilen **tek bir** ~y~ var |
| Herkesi seven biri vardır | ∃x∀y L(x, y) | Her ~y~'yi seven **tek bir** ~x~ var |
| Hiç kimse herkesi sevmez | ¬∃x∀y L(x, y) ≡ ∀x∃y ¬L(x, y) | Herkesi seven biri yoktur |

**Matematiksel ifadelerde çeviri:**
- "Toplama değişmelidir": ~∀x∀y(x + y = y + x)~
- "Her reel sayının toplamsal tersi vardır": ~∀x∃y(x + y = 0)~
- "İki negatif reel sayının çarpımı pozitiftir": ~∀x∀y((x < 0) ∧ (y < 0) → (xy > 0))~
- Teklik niceleyicisiyle "Herkesin tam bir annesi vardır" (~M(x, y)~: ~x~, ~y~'nin annesi): ~∀y∃!x M(x, y)~

> **Çözümlü örnek:** ~Q(x, y)~: "~x~, ~y~'ye mesaj göndermiştir" olsun. ~∃x∀y Q(x, y)~ ile ~∃y∀x Q(x, y)~ farkı nedir?
>
> 1. ~∃x∀y Q(x, y)~: Sınıfta, **herkese** mesaj göndermiş bir öğrenci (~x~) vardır.
> 2. ~∃y∀x Q(x, y)~: Sınıfta, **herkesin kendisine** mesaj gönderdiği bir öğrenci (~y~) vardır.

> **Sık hata:** Değişkenin yüklem içindeki yerini (~Q(x, y)~ mi ~Q(y, x)~ mi) gözden kaçırmak. "~x~, ~y~'ye mesaj gönderdi" yükleminde ~x~ gönderen, ~y~ alıcıdır; niceleyicinin hangi harfi bağladığına bakmadan çeviri yapma.
`),
      dene: ["ay-u5-k9", "ay-u5-t-iki-negatif"],
    },
    {
      baslik: "İç içe niceleyicilerin değili",
      metin: md(`
**Neden önemli?** Değil işareti her niceleyiciyi çevirerek içeri girer; bir adımı atlamak ifadeyi bozar.

Kural mekanik ve kesindir: ~¬~ işaretini **soldan sağa** her niceleyicinin üzerinden geçirirken niceleyiciyi tersine çevir:

- ~¬∀~ → ~∃¬~
- ~¬∃~ → ~∀¬~

~¬~ işareti en içteki yükleme ulaşınca, içeride ~∧~ veya ~∨~ varsa **De Morgan** uygula (~¬(P ∧ Q) ≡ ¬P ∨ ¬Q~, ~¬(P ∨ Q) ≡ ¬P ∧ ¬Q~); karşılaştırma işareti varsa onun değilini yaz (~=~ → ~≠~, ~<~ → ~≥~, ~>~ → ~≤~).

> **Çözümlü örnek:** ~¬∃w∀a∃f(P(w, f) ∧ Q(f, a))~ ve ~¬∀x∃y(y > x)~ ifadelerinde değil işaretini en içe taşı.
>
> 1. ~¬∃w∀a∃f(P(w, f) ∧ Q(f, a))~
>    ~≡ ∀w∃a∀f ¬(P(w, f) ∧ Q(f, a))~
>    ~≡ ∀w∃a∀f(¬P(w, f) ∨ ¬Q(f, a))~
> 2. ~¬∀x∃y(y > x) ≡ ∃x∀y ¬(y > x) ≡ ∃x∀y(y ≤ x)~.
>    Reel sayılarda ~∀x∃y(y > x)~ ("her sayıdan büyük bir sayı vardır") doğru, değili ~∃x∀y(y ≤ x)~ ("en büyük reel sayı vardır") yanlıştır.

> **Sık hata:** Niceleyicileri çevirip içerideki ~∧~ bağlacını ~∨~ yapmayı unutmak (ya da tersi). Değil işareti her niceleyiciyi çevirdiği gibi en içteki paranteze de De Morgan uygular.
`),
      dene: ["ay-u5-t-degil-1", "ay-u5-t-degil-2"],
    },
  ],
  test: ["ay-u5-t-sira-onemli", "ay-u5-t-xy-carpim", "ay-u5-t-dongu", "ay-u5-t-toplamsal-ters", "ay-u5-k15"],
};
