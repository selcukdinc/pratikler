import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_8: Ders = {
  hafta: 8,
  donem: "vize",
  baslik: "1.8 İspat Yöntemleri ve Stratejisi",
  ozet: "Durumlara göre ve tükenmeli ispat; yapıcı ve yapıcı olmayan varlık ispatları, teklik ispatı; karşı örnek ve geriye doğru akıl yürütme.",
  bolumler: [
    {
      baslik: "Durumlara göre ispat ve tükenmeli ispat",
      metin: md(`
**Neden önemli?** Mutlak değer, ~max/min~ ve tek/çift içeren iddialar çoğu zaman durumlara ayrılarak ispatlanır.

**Durumlara göre ispat**, hipotezi birbirini tamamlayan ~p₁, p₂, ..., pₙ~ durumlarına bölüp her durumu ayrı ayrı ispatlamaktır. Dayandığı mantıksal denklik şudur:

~(p₁ ∨ p₂ ∨ ... ∨ pₙ) → q ≡ (p₁ → q) ∧ (p₂ → q) ∧ ... ∧ (pₙ → q)~

**Tükenmeli ispat**, durumlara göre ispatın özel bir hâlidir: olası durumların sayısı azsa her bir örnek tek tek denenip doğrulanır. Örneğin ~1 ≤ n ≤ 4~ tam sayıları için ~n² + 1 ≥ 2ⁿ~ eşitsizliği ~n = 1, 2, 3, 4~ değerleri tek tek hesaplanarak ispatlanır. Bir tam sayının karesinin son basamağının ~{0, 1, 4, 5, 6, 9}~ içinde olduğunu göstermek için de ~0~'dan ~9~'a kadar 10 rakamın karesinin son basamağına bakılır.

**Genelliği bozmadan (WLOG):** İki durum tamamen simetrikse (örneğin değişkenlerin yer değiştirmesiyle birbirine dönüşüyorsa) yalnız birini ispatlayıp "genelliği bozmadan" diyerek diğerini kapsayabiliriz. Örneğin ~x~ ve ~y~'den biri çift, biri tekse "genelliği bozmadan ~x~ çift, ~y~ tek olsun" demek yeterlidir.

> **Çözümlü örnek:** ~x~ ve ~y~ reel sayılar için ~max(x, y) + min(x, y) = x + y~ eşitliğini ve ~|x| + |y| ≥ |x + y|~ üçgen eşitsizliğini nasıl durumlara ayırırsın?
>
> 1. ~max/min~ için iki durum vardır: ~x ≥ y~ iken ~x + y = x + y~; ~x < y~ iken ~y + x = x + y~. İki durumda da eşitlik sağlanır.
> 2. Üçgen eşitsizliği için işaret durumları: (~x ≥ 0, y ≥ 0~), (~x < 0, y < 0~) ve genelliği bozmadan (~x ≥ 0, y < 0~). İlk ikisinde eşitlik çıkar; üçüncüde ~|x| + |y| = x − y~ iken hem ~x + y < x ≤ x − y~ hem de ~−(x + y) = −x − y ≤ −y ≤ x − y~ olduğundan ~|x + y| ≤ x − y~ elde edilir.

> **Sık hata:** Durumları ayırırken tüm olasılıkları kapsamamak. Örneğin tam sayıları yalnız "pozitif" ve "negatif" diye ikiye bölmek ~0~ durumunu dışarıda bırakır; eksik tek bir durum tüm ispatı geçersiz kılar.
`),
      dene: ["ay-u8-t-tukenmeli", "ay-u8-t-durum-mantik"],
    },
    {
      baslik: "Varlık ve teklik ispatları",
      metin: md(`
**Neden önemli?** "Böyle bir sayı vardır" (~∃x P(x)~) ve "tam olarak bir çözüm vardır" (~∃!x P(x)~) soruları ayrı ispat şablonları gerektirir.

**Varlık ispatı (~∃x P(x)~)** iki biçimde yapılır:
- **Yapıcı varlık ispatı:** ~P(a)~'yı doğru yapan somut bir ~a~ elemanı (tanık) doğrudan gösterilir. Örneğin iki farklı biçimde iki pozitif küpün toplamı olarak yazılabilen bir tam sayı vardır: ~1729 = 10³ + 9³ = 12³ + 1³~. Benzer şekilde "kendisini geçmeyen pozitif tam sayıların toplamına eşit bir pozitif tam sayı vardır" iddiası ~n = 1~ örneğiyle yapıcı olarak ispatlanır.
- **Yapıcı olmayan varlık ispatı:** Somut elemanı bulmadan, var olması gerektiğini gösterir (genellikle çelişki veya durum ayrımıyla). Klasik örnek: ~x~ ve ~y~ irrasyonel iken ~xʸ~ rasyonel olabilir. ~√2^(√2)~ sayısına bakalım: rasyonelse ~x = y = √2~ iş görür; irrasyonelse ~x = √2^(√2)~ ve ~y = √2~ alınca ~(√2^(√2))^(√2) = √2² = 2~ rasyonel çıkar. İki durumdan biri mutlaka doğrudur ama hangisi olduğunu bilmeyiz.

**Teklik ispatı (~∃!x P(x)~):** Mantıksal karşılığı ~∃x(P(x) ∧ ∀y(y ≠ x → ¬P(y)))~ ifadesidir. İki parçadan oluşur:
1. **Varlık:** Koşulu sağlayan bir ~x~ elemanı bulunduğu gösterilir.
2. **Teklik:** ~y~ de aynı koşulu sağlıyorsa ~y = x~ olduğu (yani ~y ≠ x~ için ~¬P(y)~ olduğu) gösterilir.

> **Çözümlü örnek:** ~a, b, c~ reel sayılar ve ~a ≠ 0~ ise ~ax + b = c~ denkleminin tek bir çözümü olduğunu göster.
>
> 1. **Varlık:** ~x = (c − b)/a~ alalım (~a ≠ 0~ olduğundan tanımlıdır). Yerine koyunca ~a · ((c − b)/a) + b = c − b + b = c~ sağlanır.
> 2. **Teklik:** ~x~ ve ~y~ iki çözüm olsun: ~ax + b = c~ ve ~ay + b = c~. Çıkarırsak ~a(x − y) = 0~ olur. ~a ≠ 0~ olduğundan ~x − y = 0~, yani ~x = y~. Çözüm tektir.

> **Sık hata:** Teklik ispatında yalnız bir çözüm bulup (~x = (c − b)/a~) teklik adımını atlamak ya da yalnız "iki çözüm varsa eşittir" deyip çözümün gerçekten var olduğunu göstermemek. İki parça da zorunludur.
`),
      dene: ["ay-u8-k8", "ay-u8-t-teklik-iki"],
    },
    {
      baslik: "Karşı örnek ve ispat stratejisi",
      metin: md(`
**Neden önemli?** "İspatlayınız ya da aksini gösteriniz" sorularında önce iddianın doğru mu yanlış mı olduğunu sezmek, doğruysa hangi yönden yaklaşacağını bilmek zaman kazandırır.

**Karşı örnek:** ~∀x P(x)~ biçimindeki bir iddiayı çürütmek için ~P(a)~'yı yanlış yapan **tek bir** ~a~ örneği yeterlidir.
- "Her pozitif tam sayı iki tam karenin toplamıdır" → Yanlış; ~3~'ten küçük kareler ~0~ ve ~1~'dir, toplamları ~3~ etmez. Karşı örnek: ~3~.
- "~x~ rasyonel, ~y~ irrasyonel ise ~xy~ irrasyoneldir" → Yanlış; karşı örnek ~x = 0~ ve ~y = √2~ için ~xy = 0~ rasyoneldir. (~x ≠ 0~ koşulu eklenirse doğru olur.)

**İleri ve geriye doğru akıl yürütme:**
- **İleri doğru akıl yürütme:** Öncül ~p~'den başlayıp adım adım sonuç ~q~'ya ulaşmaya çalışılır.
- **Geriye doğru akıl yürütme:** İspatlanacak ~q~ ifadesinden başlanır ve "~q~'yu elde etmek için hangi ~p~ ifadesi yeterli olur?" diye geri gidilir. Doğru olduğu bilinen bir ifadeye ulaşıldığında **ispat kâğıda ileri yönde** (bilinenden ~q~'ya doğru) yazılır.

**Sanıdan teoreme:** Matematikte birçok teorem önce sanı olarak ortaya atılır. Örneğin **Fermat'ın son teoremi** (~n > 2~ için ~xⁿ + yⁿ = zⁿ~ denkleminin pozitif tam sayı çözümü yoktur) yüzyıllarca sanı olarak kaldıktan sonra 1990'larda Andrew Wiles tarafından ispatlanmıştır.

> **Çözümlü örnek:** ~x~ ve ~y~ farklı pozitif reel sayılar ise ~(x + y)/2 > √(xy)~ olduğunu geriye doğru akıl yürütme ile kurup ileri yönde ispatla.
>
> 1. **Taslak (geriye):** ~(x + y)/2 > √(xy)~ ← ~x + y > 2√(xy)~ ← ~(x + y)² > 4xy~ ← ~x² − 2xy + y² > 0~ ← ~(x − y)² > 0~ (doğru, çünkü ~x ≠ y~).
> 2. **İspat (ileri):** ~x ≠ y~ olduğundan ~(x − y)² > 0~, yani ~x² − 2xy + y² > 0~. İki tarafa ~4xy~ eklersek ~(x + y)² > 4xy~. İki taraf da pozitif olduğundan karekök alınır: ~x + y > 2√(xy)~. İkiye bölünce ~(x + y)/2 > √(xy)~ elde edilir.

> **Sık hata:** Geriye doğru taslağı olduğu gibi ispat diye bırakmak. Sonuçtan (~q~) başlayıp doğru bir ifadeye (~(x − y)² > 0~) varmak ~q~'yu ispatlamaz; adımların tersine çevrilebilir olduğunu gösterip bilinenden sonuca doğru yazmalısın.
`),
      dene: ["ay-u8-t-karsi-ornek", "ay-u8-t-ileri-geri"],
    },
  ],
  test: ["ay-u8-t-genellik", "ay-u8-t-yapici", "ay-u8-t-teklik-mantik", "ay-u8-t-sani", "ay-u8-k16"],
};
