import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_7: Ders = {
  hafta: 7,
  donem: "vize",
  baslik: "1.7 İspatlara Giriş",
  ozet: "Teorem, aksiyom, lem ve sanı; doğrudan, içi boş ve aşikar ispat; zıt-pozitif ve çelişki ile ispat; çift şartlı ispatlar ve ispat hataları.",
  bolumler: [
    {
      baslik: "Temel terimler ve doğrudan ispat",
      metin: md(`
**Neden önemli?** İspat yazmadan önce hangi ifadenin kabul, hangisinin ispatlanacak iddia olduğunu ayırmak gerekir.

Matematiksel ispatlarda sık geçen beş temel terimi birbirinden ayırmak gerekir:

| Terim | Anlamı |
|---|---|
| **Teorem** | Doğru olduğu ispatlanabilen önemli ifade (daha küçük teoremlere **önerme** de denir). |
| **Aksiyom (postülat)** | İspat yapılmadan doğru kabul edilen temel ifade. |
| **Lem** | Başka teoremleri ispatlamakta kullanılan yardımcı teorem. |
| **Sonuç (corollary)** | İspatlanmış bir teoremden doğrudan çıkan ifade. |
| **Sanı (conjecture)** | Doğru olduğu düşünülen ama henüz ispatlanmamış ifade; ispatlanırsa teorem olur, çürütülürse elenir. |

Evrensel bir iddianın yanlış olduğunu göstermek için tek bir **karşı örnek** yeterlidir. Örneğin "İki irrasyonel sayının çarpımı her zaman irrasyoneldir" iddiası yanlıştır; çünkü ~√2 · √2 = 2~ rasyoneldir.

**Temel sayı tanımları:**
- ~n~ tam sayısı, ~n = 2k~ olacak şekilde bir ~k~ tam sayısı varsa **çift**, ~n = 2k + 1~ olacak şekilde bir ~k~ tam sayısı varsa **tektir**.
- ~r~ reel sayısı, ~r = a/b~ (~a, b~ tam sayı, ~b ≠ 0~) biçiminde yazılabiliyorsa **rasyonel**, yazılamıyorsa **irrasyoneldir**.

**Doğrudan ispat:** ~p → q~ şartlı ifadesini ispatlamak için ~p~'nin doğru olduğu varsayılır; tanımlar, aksiyomlar ve çıkarım kurallarıyla ~q~'nun da doğru olması gerektiği gösterilir.

İki özel kısa ispat türü daha vardır:
- **İçi boş ispat:** Hipotez ~p~'nin kendisi yanlışsa ~p → q~ otomatik olarak doğrudur. (Ör. ~P(n)~: "Eğer ~n > 1~ pozitif tam sayı ise ~n² > n~" için ~P(0)~'da hipotez ~0 > 1~ yanlıştır; içi boş ispat.)
- **Aşikar ispat:** Sonuç ~q~'nun her durumda doğru olduğu gösterilirse ~p~'ye bakılmaksızın ~p → q~ doğrudur.

> **Çözümlü örnek:** İki tek tam sayının çarpımının tek olduğunu doğrudan ispatla göster.
>
> 1. ~m~ ve ~n~ tek tam sayılar olsun. Tanım gereği ~m = 2k + 1~ ve ~n = 2l + 1~ olacak şekilde ~k, l~ tam sayıları vardır.
> 2. Çarpımı açalım: ~mn = (2k + 1)(2l + 1) = 4kl + 2k + 2l + 1 = 2(2kl + k + l) + 1~.
> 3. ~2kl + k + l~ bir tam sayı olduğundan ~mn~ de ~2t + 1~ biçimindedir; yani tektir.

> **Sık hata:** İki tek sayıyı ~m = 2k + 1~ ve ~n = 2k + 1~ diye **aynı harfle** yazmak. Aynı harf kullanırsan yalnız ~m = n~ durumunu ispatlamış olursun; farklı iki sayı için mutlaka ~k~ ve ~l~ gibi farklı tam sayılar kullan.
`),
      dene: ["ay-u7-t-teorem", "ay-u7-k19"],
    },
    {
      baslik: "Zıt-pozitif ve çelişki ile ispat",
      metin: md(`
**Neden önemli?** Hipotezden sonuca doğrudan gitmek zorsa (örneğin "~3n + 2~ çift ise ~n~ çifttir" veya "~√2~ irrasyoneldir") dolaylı yoldan gidilir.

**Zıt-pozitif ile ispat:** ~p → q ≡ ¬q → ¬p~ mantıksal denkliğine dayanır. ~¬q~ doğru varsayılır ve ~¬p~'nin doğru olduğu gösterilir. Özellikle sonucun (~q~) değili hipotezden daha kolay açılıyorsa bu yöntem çok kısadır.

Örneğin ~n = ab~ (~a, b~ pozitif tam sayı) ise ~a ≤ √n~ veya ~b ≤ √n~ olduğunu göstermek için zıt-pozitifi alırız: ~a > √n~ **ve** ~b > √n~ varsayalım (De Morgan!). İki eşitsizliği çarpınca ~ab > √n · √n = n~, yani ~ab ≠ n~ çıkar ve ispat biter.

**Çelişki ile ispat:** Bir ~p~ önermesini ispatlamak için ~¬p~'nin doğru olduğu varsayılır ve mantıksal olarak imkânsız bir duruma (~r ∧ ¬r~ biçiminde bir çelişkiye) ulaşılır. ~¬p~ çelişkiye götürdüğü için ~p~ doğru olmalıdır. ~p → q~ ifadesini çelişki ile ispatlarken ise ~p~ doğru ve ~q~ yanlış (~p ∧ ¬q~) varsayılır.

Çelişki ile ispatın üç klasik örneği vardır:
- **~√2~'nin irrasyonelliği:** ~√2 = a/b~ (~a, b~ ortak çarpanı olmayan tam sayılar, ~b ≠ 0~) varsayılır. ~a² = 2b²~'den ~a~ çift (~a = 2c~), oradan ~b² = 2c²~'den ~b~ de çift çıkar. İkisinin de 2'ye bölünmesi ortak çarpan olmamasıyla çelişir.
- **Rasyonel + irrasyonel = irrasyonel:** ~r~ rasyonel, ~i~ irrasyonel iken ~r + i~ rasyonel varsayılırsa ~i = (r + i) − r~ iki rasyonel sayının farkı olarak rasyonel çıkar; çelişki.
- **Sayma (güvercin yuvası) çelişkisi:** Sadece mavi ve siyah çorap olan çekmeceden 3 çorap seçildiğinde en az ikisi aynı renktedir (aksi hâlde en fazla 1 mavi + 1 siyah = 2 çorap olurdu). Benzer şekilde 22 gün seçilirse haftanın aynı gününe en az **4** gün düşer (her güne en fazla 3 gün düşseydi toplam en fazla ~7 · 3 = 21~ gün olurdu).

> **Çözümlü örnek:** ~n~ tam sayı ve ~3n + 2~ çift ise ~n~'nin çift olduğunu hem zıt-pozitif hem çelişki ile ispatla.
>
> 1. **Zıt-pozitif:** ~n~ tek olsun (~n = 2k + 1~). O zaman ~3n + 2 = 3(2k + 1) + 2 = 6k + 5 = 2(3k + 2) + 1~, yani tektir. Zıt-pozitif doğru olduğu için ~3n + 2~ çift ise ~n~ çifttir.
> 2. **Çelişki:** ~3n + 2~ çift ve ~n~ tek olsun. ~n = 2k + 1~ için ~3n + 2 = 2(3k + 2) + 1~ tek çıkar; bu, ~3n + 2~'nin çift olmasıyla çelişir. Demek ki ~n~ çifttir.

> **Sık hata:** Zıt-pozitif ile karşıtı karıştırmak. ~p → q~ için zıt-pozitif ~¬q → ¬p~'dir; ~q → p~ (karşıt) veya ~¬p → ¬q~ (ters) asıl ifadeye denk değildir, bunları ispatlamak ~p → q~'yu ispatlamaz.
`),
      dene: ["ay-u7-t-zp-tanim", "ay-u7-t-gun"],
    },
    {
      baslik: "Çift şartlı ifadelerin ispatı ve ispat hataları",
      metin: md(`
**Neden önemli?** "Ancak ve ancak" iki ayrı iddiadır. "1 = 2" gibi hatalı ispatlarda ise tek bir geçersiz adım saklıdır.

**Çift şartlı ifade (~p ↔ q~):** ~p ↔ q ≡ (p → q) ∧ (q → p)~ olduğu için iki yön ayrı ayrı ispatlanır:
1. ~(→)~ yönü: ~p → q~ gösterilir.
2. ~(←)~ yönü: ~q → p~ (veya denk olan zıt-pozitifi ~¬p → ¬q~) gösterilir.

**Sık görülen üç ispat hatası:**
- **Sıfıra bölme:** ~a = b~ iken ~(a − b)(a + b) = b(a − b)~ eşitliğinin iki tarafını ~(a − b)~'ye bölüp ~a + b = b~, oradan ~2 = 1~ elde etmek geçersizdir; çünkü ~a = b~ olduğundan ~a − b = 0~'dır.
- **Geri döndürülemez adımlar:** Denklem çözerken iki tarafın karesini almak yeni (sahte) kökler ekleyebilir. Örneğin ~√(x + 3) = 3 − x~ denkleminde kare alınca ~x = 1~ ve ~x = 6~ bulunur; ama ~x = 6~ için ~√9 = 3 ≠ 3 − 6 = −3~ olduğundan ~6~ çözüm değildir. Geri döndürülemez her adımdan sonra bulunan değerler başlangıç denkleminde denenmelidir.
- **Döngüsel mantık (soruyu soru ile cevaplamak):** İspatlanmak istenen ifadeyi veya ona denk bir ifadeyi ispatın bir adımında doğru kabul edip kullanmak geçersizdir.

> **Çözümlü örnek:** ~n~ pozitif tam sayı olmak üzere, ~n~'nin ancak ve ancak ~7n + 4~ çift ise çift olduğunu ispatla.
>
> 1. ~(→)~ Doğrudan ispat: ~n~ çift olsun (~n = 2k~). O hâlde ~7n + 4 = 14k + 4 = 2(7k + 2)~, çifttir.
> 2. ~(←)~ Zıt-pozitif: ~n~ tek olsun (~n = 2k + 1~). O hâlde ~7n + 4 = 14k + 11 = 2(7k + 5) + 1~, tektir. Yani ~7n + 4~ çift ise ~n~ çifttir.
> 3. İki yön de gösterildiğinden çift şartlı ifade doğrudur.

> **Sık hata:** ~p ↔ q~ ispatında yalnız ~p → q~ yönünü gösterip ispatı bitirmek. Tek yön yalnız şartlı ifadeyi kanıtlar; "ancak ve ancak" için ters yön de şarttır.
`),
      dene: ["ay-u7-t-cift-yon", "ay-u7-t-dongusel"],
    },
  ],
  test: ["ay-u7-k11", "ay-u7-t-aksiyom", "ay-u7-t-cift-tanim", "ay-u7-t-celiski-tanim", "ay-u7-k18"],
};
