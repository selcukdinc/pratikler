import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  baslik: "Melodik Çizgi",
  ozet: "Söylenebilir bir melodinin özelliklerini gör: adım ve sıçrama dengesi, kaçınılan aralıklar, tek tepe noktası ve kapanış. Sonra verilen akor dizisine kendi melodini yaz.",
  bolumler: [
    {
      baslik: "Söylenebilir bir melodi nasıl ilerler?",
      metin: md(`
Dört sesli yazımın her sesi aslında bir melodidir. Bu yüzden Kostka & Payne ses yürütmeye geçmeden önce basit bir melodinin özelliklerini anlatır (5. bölüm, melodik çizgi). En önemli üçü:

- **Hareketin çoğu adımdır.** Notalar çoğunlukla 2'lilerle ilerler; bu melodiyi söylenebilir kılar.
- **Sıçramalar azdır ve dengelenir.** 3'lü ve 4'lü gibi küçük sıçramalar renk katar. Büyük bir sıçramadan (5'li, 6'lı, oktav) sonra melodi genellikle **zıt yönde bir adımla** geri döner ve açılan boşluğu doldurur.
- **Aynı yönde art arda sıçramalardan** kaçınılır; özellikle büyük aralıklar bir akorun notalarını sıralamış gibi duyulur.

Aşağıdaki melodi Sol majörde I IV V I vi ii V I dizisine yazıldı. Her akora bir nota düşer, notaların hepsi o vuruşun akorundandır. Hareketin çoğu adım; iki küçük 3'lü sıçrama (Sol'dan Si'ye ve La'dan Fa diyeze) adımlarla çevrili. Tepe noktası Si bir kez geliyor ve melodi Fa diyezden Sol'a, yani 7→1 ile bitiyor.

[[G-H2-01]]
`),
      dene: ["ta-u2-cogunluk"],
    },
    {
      baslik: "Kaçınılan aralıklar",
      metin: md(`
Bazı aralıklar basit melodilerde kullanılmaz çünkü söylemesi ve duyması zordur:

- **Artık 2'li.** Minörde 6. basamaktan yükseltilmiş 7. basamağa doğrudan gidince ortaya çıkar: La minörde Fa'dan Sol diyeze. Yazımı 2'li, ama arada üç yarım ses vardır. Bu hareket yerine Fa'dan Mi'ye inmek ya da Sol diyezden La'ya çıkmak gibi yollar seçilir.
- **Artık 4'lü (triton) ve öteki artık aralıklar.**
- **7'li sıçrama.** Söylemesi zor ve basit melodilere yabancı.
- **Oktavdan büyük sıçramalar.**

Eksik aralıklar (örneğin eksik 5'li) ardından aralığın içine doğru adımla dönülürse kullanılabilir; artık aralıklar ise bu ünitenin melodilerinde hiç kullanılmaz.

> **Dikkat:** Artık 2'li en çok minör tonda, V akorunun yedeninin hemen önünde çıkar. Melodi iv ya da VI akorunun 6. basamağından V'nin yedenine gidiyorsa yazımı kontrol et.
`),
      dene: ["ta-u2-artik-dort"],
    },
    {
      baslik: "Tepe noktası ve kapanış",
      metin: md(`
İyi bir melodinin bir yönü vardır: yükselir, bir doruğa ulaşır ve iner. En yüksek notaya **tepe noktası** denir ve bir kez gelir. Tepe iki üç kez tekrarlanırsa çizgi doruğa varamamış gibi duyulur.

Melodinin sonu da kuralına göre yazılır: kapanışta (I) son nota **tonik** olur ve ona genellikle **2→1** ya da **7→1** adımıyla gelinir. Sona doğru büyük bir sıçrama kapanışı zayıflatır.

Aşağıdaki La minör melodide bu ünitenin bütün hataları bir arada: kırmızılar kural dışı hareketleri, turuncular tekrarlanan tepe noktasını gösteriyor. Dinle ve her birinin ne olduğunu bulmaya çalış: Mi'den Fa'ya 7'li sıçrama, Fa'dan Sol diyeze artık 2'li, iki kez gelen Mi tepe noktası, oktav sıçramasının ardından gelen yeni bir sıçrama ve toniğe Mi'den 4'lü sıçramayla kapanış.

[[G-H2-02]]
`),
      dene: ["ta-u2-kapanis"],
    },
    {
      baslik: "Akor dizisine melodi yazmak",
      metin: md(`
Kitabın alıştırmalarında sık gelen bir soru türü: bir tonda roman rakamları verilir, sen her akora bir nota düşen bir melodi yazarsın. Adımlar:

1. Her akorun üyelerini çıkar. Re majörde V: La-Do diyez-Mi.
2. Melodinin nereden başlayıp nereye varacağını düşün: son nota tonik, ondan önceki nota (V üzerindeyse) çoğunlukla 2. ya da 7. basamak.
3. Tepe noktasını ortaya ya da ikinci yarıya koy.
4. Aradaki notaları akorların üyeleri arasından, mümkün olduğunca adımla bağla.
5. Bitirince kontrol et: artık aralık var mı, büyük sıçramalar dengeleniyor mu, tepe tek mi?

Bu ünitede akor dışı (süsleyici) nota yoktur: her nota vuruşunun akorundan seçilir.

Sanal Lab'daki **Akor dizisine melodi yaz** senaryosunda yazdığın melodi her notada denetlenir. Bitirince "Akorlarla dinle" düğmesi melodinin altına üç sesi kurallara uyarak yazar ve çalar.
`),
      lab: "melodi",
      dene: ["ta-u2-bir-vurus"],
    },
  ],
  test: ["ta-u2-sicrama-sonrasi", "ta-u2-yedili", "ta-u2-re-minor-artik", "ta-u2-artik-iki", "ta-u2-iki-tepe", "ta-u2-son-nota", "ta-u2-uymayan", "ta-u2-akor-notasi"],
};
