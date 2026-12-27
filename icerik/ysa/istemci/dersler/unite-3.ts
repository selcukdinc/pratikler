import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  donem: "vize",
  baslik: "Ağ Yapısı, Öğrenme ve Eğitim",
  ozet: "Giriş, ara ve çıkış katmanı; ileri ve geri beslemeli ağlar; danışmanlı, danışmansız ve destekleyici öğrenme; eğitim ve test; bilginin saklanması; öğrenme kuralları.",
  bolumler: [
    {
      baslik: "Üç katman",
      metin: md(`
**Neden önemli?** Ağ sorularının çoğu şekilden başlar. Kaç eleman, kaç bağlantı olduğunu hemen okuyabilmek hesabı kolaylaştırır.

[[G-H3-01]]

- **Giriş katmanı:** dış dünyadan gelen giriş sayısı kadar eleman bulunur; bilgi çoğunlukla **işlenmeden** iletilir.
- **Ara (gizli) katman:** hesabın yapıldığı yer. Hiç olmayabilir ya da birden fazla olabilir; eleman sayıları farklı olabilir.
- **Çıkış katmanı:** ara katmandan geleni işleyip ağın çıktısını üretir.

> **Örnek: 3 giriş, 4 ara, 2 çıkış, tam bağlı.** Bağlantı sayısı $3 \\cdot 4 + 4 \\cdot 2 = 20$. Ara ve çıkış elemanlarının her birinin bias ağırlığı da varsa eğitilecek ağırlık $20 + 4 + 2 = 26$'dır.

> **Sık hata:** Giriş elemanlarına bias saymak. Bias yalnızca **hesap yapan** elemanlarda bulunur.
`),
      dene: ["ys-u3-baglanti-sayisi"],
    },
    {
      baslik: "Yapısına göre: ileri ve geri beslemeli",
      metin: md(`
**Neden önemli?** YSA üç ölçüte göre sınıflandırılır: **yapısına**, **öğrenme algoritmasına** ve **öğrenme zamanına** göre. Bu bölüm ilk ölçüttür.

[[G-H3-02]]

- **İleri beslemeli** ağ: her katman yalnızca kendinden sonrakine bağlıdır; bilgi girişten çıkışa akar. Perceptron, ADALINE, çok katmanlı algılayıcı.
- **Geri beslemeli** ağ: bir hücrenin çıktısı kendi katmanına ya da önceki bir katmana da girdi olur. Hopfield, Elman.

> **Sık hata:** Geri yayılımla eğitilen ağı geri beslemeli sanmak. Çok katmanlı algılayıcı **ileri beslemelidir**; geriye giden yalnızca eğitimdeki hata hesabıdır.
`),
      dene: ["ys-d1-5", "ys-d1-6"],
    },
    {
      baslik: "Öğrenme algoritmasına göre",
      metin: md(`
**Neden önemli?** 2020 vizesinde 15 puanlık soruydu. Üç türü ayıran tek soru şudur: **ağa ne söyleniyor?**

| Tür | Ağa verilen | Örnek ağ |
|---|---|---|
| Danışmanlı | girdi ve **beklenen çıktı** | Perceptron, ADALINE, ÇKA |
| Danışmansız | yalnızca **girdi** | SOM, ART |
| Destekleyici | girdi ve sonucun **iyi ya da kötü** olduğu | LVQ'ya yakın |

- **Danışmanlı öğrenme:** beklenen ile üretilen çıktı arasındaki hata hesaplanır, ağırlıklar bu hataya göre düzeltilir.
- **Danışmansız öğrenme:** ağ benzer örnekleri kendi gruplar; beklenen çıktı yoktur.
- **Destekleyici öğrenme:** doğru çıktı verilmez, yalnızca değerlendirme yapılır. Doğru cevap yerine bir puan verilmesine **skor ile eğitme** denir; kontrol uygulamalarında kullanılır.

> **Dikkat:** "Çıkışlar bilinmiyor, ağ girişleri grupluyor" tanımı danışmanlı değil **danışmansız** öğrenmedir.
`),
      dene: ["ys-u3-destekleyici", "ys-d1-8"],
    },
    {
      baslik: "Öğrenme zamanına göre",
      metin: md(`
**Neden önemli?** Statik ve dinamik ayrımı, ART gibi kullanım sırasında da öğrenen ağları anlamanın ilk adımıdır.

- **Statik öğrenme:** ağ önce eğitilir, sonra kullanılır. Kullanım sırasında ağırlıklar **değişmez**.
- **Dinamik öğrenme:** ağ çalıştığı süre boyunca öğrenmeyi sürdürür; çıktıların onaylanmasına göre ağırlıklarını **değiştirmeye devam eder**.

> **Örnek:** Fabrikada bir kez eğitilip cihaza yüklenen karakter okuyucu statik; kullanıcının düzeltmelerinden öğrenmeye devam eden klavye tahmini dinamik öğrenmedir.
`),
      dene: ["ys-u3-statik"],
    },
    {
      baslik: "Eğitim, test ve genelleme",
      metin: md(`
**Neden önemli?** "Eğitim", "öğrenme" ve "test" günlük dilde karışır; derste üçünün de ayrı anlamı vardır.

- **Eğitim:** bağlantı ağırlıklarının belirlenmesi. Başlangıçta ağırlıklar rastgeledir, örnek gösterildikçe değişir.
- **Öğrenme:** doğru ağırlıklara ulaşıp **genelleme** yapabilir hale gelme.
- **Genelleme:** öğrendiği örneklerden yola çıkıp görmediği örnekler hakkında doğru yorum yapabilme. Sunum buna adaptif öğrenme de der.
- **Test:** ağın eğitimde **görmediği** örneklerle denenmesi. Testte ağırlıklar **değiştirilmez**.

Eğitimin dokuz aşaması:

1. Örneklerin toplanması (eğitim ve test seti)
2. Topolojik yapının belirlenmesi (kaç katman, kaç eleman)
3. Öğrenme parametrelerinin belirlenmesi
4. Başlangıç ağırlıklarının atanması
5. Örneğin seçilip ağa gösterilmesi
6. İleri hesaplama
7. Beklenen çıktıyla karşılaştırma
8. Ağırlıkların değiştirilmesi
9. Hata kabul edilir düzeye inince öğrenmenin tamamlanması

[[G-H3-03]]

> **Sık hata:** Ezberlemeyi yalnızca "örnek sayısı fazla" diye açıklamak. Sunumdaki cümle böyle okunabilir; asıl neden, ağın örneklere göre **fazla büyük** olması ya da eğitimin **gereğinden uzun** sürmesidir. Çeşitli ve çok sayıda örnek ezberlemeyi azaltır.
`),
      dene: ["ys-u3-genelleme", "ys-u3-test-agirlik"],
    },
    {
      baslik: "Bilgi nerede saklanır?",
      metin: md(`
**Neden önemli?** "YSA'nın zekâsı nerededir?" sorusunun tek cümlelik cevabı: **bağlantı ağırlıklarında**.

Bilgi tek bir ağırlıkta değil, bütün ağa yayılmış halde durur; bellek **dağıtıktır**. Tek bir ağırlık bir anlam taşımaz. Bu yüzden birkaç ağırlık kaybolsa da ağ çalışmayı sürdürür.

Her işlem biriminin yerel (lokal) belleği, kendisine gelen bağların **son ağırlıklarını** tutar. İki katman arasındaki bağların tümüne **bağlantı demeti** denir; bir demetteki bağlar aynı kaynak katmandan çıkar, aynı hedef katmana gider ve aynı öğrenme kuralıyla güncellenir. Demetin matrisi kare olmak zorunda değildir.

Bir YSA modelini tanımlayan beş bilgi:

1. Topoloji
2. Toplama fonksiyonu
3. Aktivasyon fonksiyonu
4. Öğrenme stratejisi
5. Öğrenme kuralı

> **Dikkat:** Eğitim örnekleri ağın içinde saklanmaz. Eğitim bittikten sonra örnekler silinse de ağ çalışır.
`),
      dene: ["ys-u3-bilgi-nerede", "ys-d2-18"],
    },
    {
      baslik: "Öğrenme kuralları",
      metin: md(`
**Neden önemli?** Bu sınıflandırma sunumlarda yer almaz ama soru derlemelerinde birkaç kez sorulmuştur. Adları ve sahiplerini eşleştirmek yeter.

| Kural | Düşünce | Kim |
|---|---|---|
| Rastlantısal (Hebb) | Birlikte etkin olan iki hücrenin bağı güçlenir | Hebb |
| Performans (delta) | Beklenen ile gerçek çıktı farkı azaltılır | Widrow ve Hoff |
| Rekabetçi (yarışmacı) | Elemanlar yarışır, kazanan güncellenir | Kohonen |
| Filtreleme | Hebb kuralına girişin ve unutmanın ölçülmesi eklenir | Grossberg |
| Uzay-zaman (spatiotemporal) | Girişin zaman içindeki **türevi** de öğrenmede kullanılır | Kosko ve Klopf |

Kosko ve Klopf kuralı çoğunlukla çıktıları birbirine girdi olan iki elemanla, yani **resiprok** (karşılıklı) işlem elemanlarıyla gösterilir. Hopfield ve ART ağları da bu düşünceyi, elemanlar arasındaki geri beslemeyi, kullanır.

Derste hesabı yapılacak olanlar: delta kuralı ([5. ünite](/ysa/ders/5)), onun genelleştirilmişi ([6. ünite](/ysa/ders/6)) ve Kohonen kuralı ([8. ünite](/ysa/ders/8)).

> **Sık hata:** Sigmoidi öğrenme kuralı sanmak. Sigmoid, tanh ve adım **aktivasyon fonksiyonlarıdır**; ağırlıkların nasıl değişeceğini söylemezler.
`),
      dene: ["ys-d1-28", "ys-d2-11"],
    },
  ],
  test: ["ys-d2-37", "ys-u3-giris-islem", "ys-d2-12", "ys-u3-danismanli-veri", "ys-d2-10", "ys-u3-asama-sira", "ys-u3-topoloji-asama", "ys-u3-karakterize", "ys-u3-hebb", "ys-d2-43"],
};
