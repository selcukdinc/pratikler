import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

export const UNITE_2: Ders = {
  hafta: 2,
  donem: "vize",
  baslik: "1.2 Önermeli Mantık Uygulamaları",
  ozet: "Doğal dil çevirisi, sistem tutarlılığı, Boolean aramalar, mantık bulmacaları ve temel mantık devreleri.",
  bolumler: [
    {
      baslik: "Cümle çevirisi, sistem özellikleri ve tutarlılık",
      metin: md(`
**Neden önemli?** Uzun bir metni sembole dökünce kuralların birbiriyle çelişip çelişmediği hesapla bulunur.

**Doğal dilden mantığa çeviri:** Cümleyi önce atomik önermelere ayır, sonra bağlaçlarla birleştir. Doğal dil bazen belirsiz olduğu için cümlenin anlamı üzerine makul varsayımlar yapmak gerekebilir.

- "Yönetici değilseniz güncelleyemezsiniz" → ~¬a → ¬e~ (zıt-pozitifi ~e → a~ ile denktir).
- "Mezun olmak için zorunlu dersler (~r~), borçsuzluk (~¬m~) ve kitap iadesi (~¬b~) gereklidir" → ~g → (r ∧ ¬m ∧ ¬b)~.
- "Filmi sadece 18'den büyükseniz veya izin aldıysanız izleyebilirsiniz" → ~m → (e ∨ p)~.
- "Boy kısa ve 16'dan büyük değilseniz binemezsiniz" → ~(r ∧ ¬s) → ¬q~.

**Sistem tutarlılığı:** Bir sistemin tüm özelliklerini **aynı anda doğru** yapan en az bir doğruluk ataması varsa sistem **tutarlıdır**; böyle bir atama yoksa **tutarsızdır**.

**Kontrol yöntemi:** Değeri kesin olan tekil önermeden (ör. ~¬p~) başla, diğer kurallardan zorunlu değerleri çıkar. Çelişki çıkarsa tutarsız, tüm kuralları sağlayan bir atama bulursan tutarlıdır.

> **Çözümlü örnek:** ~p ∨ q~, ~¬p~, ~p → q~ özellikleri tutarlı mıdır? Buna ~¬q~ eklenirse ne olur?
>
> 1. ~¬p~ doğru olmalı → ~p = Y~.
> 2. ~p ∨ q~ doğru olmalı → ~p = Y~ olduğu için ~q = D~ zorunlu.
> 3. ~p → q~ (~Y → D~) doğrudur. Atama ~p = Y, q = D~ hepsini sağlar → **tutarlı**.
> 4. ~¬q~ eklenirse ~q = Y~ zorunlu olur; ama o zaman ~p ∨ q = Y ∨ Y = Y~ olur → **tutarsız**.

> **Sık hata:** ~p → q~ kuralında ~p = Y~ çıkınca ~q~'nun da yanlış olması gerektiğini sanmak. Hipotez yanlışken şartlı ifade ~q~'nun iki değeri için de doğrudur; bu yüzden ~q~ serbest kalır.
`),
      dene: ["ay-u2-t-film", "ay-u2-t-tutarli-tanim"],
    },
    {
      baslik: "Boolean aramalar ve mantık bulmacaları",
      metin: md(`
**Neden önemli?** Arama bağlaçları ve doğrucu–yalancı bulmacaları, aynı bağlaçların günlük kullanımıdır.

**Boolean aramalar:** Arama motorlarında ve veritabanlarında üç bağlaç kullanılır:

- **AND:** İki terimi **birlikte** içeren kayıtları getirir (~NEW AND JERSEY AND BEACHES~).
- **OR:** Terimlerden **en az birini** içeren kayıtları getirir.
- **NOT:** İstenmeyen terimi içeren kayıtları **dışlar** — örneğin New Jersey hariç Jersey adası plajları için ~(JERSEY AND BEACHES) NOT NEW~.

**Mantık bulmacaları:** Klasik ada bulmacalarında üç tip kişi vardır:
- **Şövalye:** her zaman **doğru** söyler.
- **Sahtekar:** her zaman **yalan** söyler.
- **Casus:** doğru da yalan da söyleyebilir.

Çözümde tek tek durum dene: bir kişiyi şövalye varsay, cümlesinin doğru olmasının çelişki yaratıp yaratmadığına bak.

- Ne şövalye ne de sahtekar **"Ben sahtekarım"** diyebilir (şövalye derse yalan, sahtekar derse doğru söylemiş olur). Bunu yalnız **casus** söyleyebilir.
- İki tabeladan "biri doğru, biri yanlış" olan bulmacalarda, birinci tabelanın doğru olması ikinciyi de zorunlu olarak doğru yapıyorsa birinci tabela kesinlikle **yanlış**tır.
- Çamurlu alınlar gibi ortak bilgi bulmacalarında "ilk soruda herkesin bilmiyorum demesi" tek bir kişinin çamurlu olamayacağını gösterir; herkes ikinci turda kendi durumunu çıkarır.

> **Çözümlü örnek:** A, "En az birimiz sahtekardır" diyor; B susuyor. A ve B nedir?
>
> 1. A **sahtekar** olsaydı sözü yanlış olurdu → "ikisi de şövalye" çıkardı. Bu, A'nın sahtekar olmasıyla çelişir.
> 2. O halde A **şövalyedir** ve sözü doğrudur: en az biri sahtekar olduğuna göre B **sahtekardır**.

> **Sık hata:** "A sahtekar ise söylediği cümledeki her parça yanlıştır" sanmak. ~p ∨ q~ cümlesi yalansa ikisi birden yanlıştır; ama ~p ∧ q~ yalansa yalnız birinin yanlış olması yeterlidir.
`),
      dene: ["ay-u2-t-and", "ay-u2-k19"],
    },
    {
      baslik: "Mantık devreleri",
      metin: md(`
**Neden önemli?** Bir mantık ifadesi, kapılarla kurulan bir devre olarak da okunabilir.

Bilgisayar donanımında mantık bağlaçları üç temel kapı ile gerçekleştirilir:

| Kapı | Bağlaç | Görevi |
|---|---|---|
| **Tersleyici (DEĞİL kapısı)** | ¬p | Girdi bitini tersine çevirir (~1 → 0~, ~0 → 1~) |
| **VE kapısı (AND)** | p ∧ q | İki girdi de ~1~ ise ~1~ üretir |
| **VEYA kapısı (OR)** | p ∨ q | En az bir girdi ~1~ ise ~1~ üretir |

Bileşik bir ifade için devre kurarken **içten dışa** gidilir: önce ~¬~ olan girdiler tersleyiciden geçer, sonra parantez içindeki VE/VEYA kapıları kurulur, en son bu çıktılar dış bağlaç kapısına bağlanır.

> **Çözümlü örnek:** ~(p ∧ ¬r) ∨ (¬q ∧ r)~ devresini kur ve ~p = 1, q = 0, r = 1~ için çıktıyı hesapla.
>
> 1. **Devre:** ~r~'yi tersleyiciden geçir (~¬r~), ~p~ ile VE kapısına ver (~p ∧ ¬r~). ~q~'yu tersleyiciden geçir (~¬q~), ~r~ ile ikinci VE kapısına ver (~¬q ∧ r~). İki VE çıktısını bir VEYA kapısında birleştir. (Toplam: 2 tersleyici, 2 VE, 1 VEYA.)
> 2. **Hesap:** ~p ∧ ¬r = 1 ∧ 0 = 0~; ~¬q ∧ r = 1 ∧ 1 = 1~; çıktı ~0 ∨ 1 = 1~.

> **Sık hata:** Tersleyicinin çıkışını yanlış kapıya bağlamak veya ~(p ∧ ¬q) ∨ r~ ifadesinde VEYA'yı VE'den önce uygulamak. Parantez ve öncelik sırası (~¬~, sonra ~∧~, sonra ~∨~) devredeki kapı sırasını birebir belirler.
`),
      dene: ["ay-u2-t-tersleyici", "ay-u2-t-devre-deger"],
    },
  ],
  test: ["ay-u2-k1", "ay-u2-k9", "ay-u2-t-not", "ay-u2-k21", "ay-u2-t-devre-cikti"],
};
