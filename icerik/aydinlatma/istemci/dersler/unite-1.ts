import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  baslik: "Tesisat Tarifleri",
  ozet: "Elektrik İç Tesisleri Yönetmeliği tanımları: kuvvetli ve zayıf akım tesisleri, yapı bağlantı ve giriş hatları, kolon, linye ve sorti.",
  bolumler: [
    {
      baslik: "Kuvvetli ve zayıf akım tesisleri, şebeke ve tüketici tesisi",
      metin: md(`
**Neden önemli?** İç tesisat yönetmeliğinin güvenlik kuralları ve sorumluluk sınırları bu temel tanımlarla ayrılır; finalde doğrudan tarif sorusu olarak çıkar.

**Akım türüne göre iki tesis:**

- **Kuvvetli akım tesisi:** İnsanlar, hayvanlar ve eşyalar için bazı durumlarda tehlikeli olabilen; elektrik enerjisinin üretimi, dönüştürülmesi, iletimi, dağıtımı ve kullanılmasını sağlayan tesistir. Aydınlatma, priz ve motor devreleri kuvvetli akım tesisidir.
- **Zayıf akım tesisi:** Normal durumda insan ve eşya için tehlikeli olmayan akımların geçtiği tesistir. Telefon, zil, anten ve yangın alarm tesisatları zayıf akım tesisidir.

**Sorumluluk sınırına göre üç tanım:**

- **Şebeke:** Akım kaynağından tüketim araçlarının bağlantı ucuna kadar olan hava hatları ve kabloların tümüdür.
- **Dağıtım şebekesi:** Akım kaynağından tüketici tesisine kadar olan bölümdür.
- **Tüketici tesisi:** **Yapı bağlantı kutusundan sonraki** bölümdür. Yapı bağlantı kutusu, dağıtım şirketi ile tüketici arasındaki sınırdır.

> **Çözümlü örnek:** Bir binadaki yangın alarm tesisatı ile priz tesisatı hangi sınıfa girer ve tüketici tesisi nereden başlar?
>
> - Yangın alarm tesisatı **zayıf akım**, priz tesisatı **kuvvetli akım** tesisidir.
> - Tüketici tesisi **yapı bağlantı kutusundan sonra** başlar.

> **Sık hata:** Yangın alarmı gibi önemli bir sistemi "kuvvetli akım" sanmak. Sınıflandırma sistemin önemine değil, taşıdığı akımın insan ve eşya için tehlikeli olup olmamasına bakar.
`),
      dene: ["at-t1-zayif", "at-t1-tuketici"],
    },
    {
      baslik: "Yapı bağlantı hattı ve yapı giriş hattı",
      metin: md(`
**Neden önemli?** Şebekeden binaya enerjinin girdiği bu iki ardışık parça sık karıştırılır; aralarındaki sınır doğrudan binanın dış yüzeyidir.

- **Yapı bağlantı hattı:** Dağıtım şebekesi ile yapı giriş hattı arasındaki bağlantıdır; dağıtım direğinden ya da yer altı şebeke kablosundan binaya kadar gelen dış bölümdür. Yönetmelikte ve sınavlarda **besleme hattı**, **irtibat hattı** ya da **rakordman hattı** adlarıyla da geçer.
- **Yapı giriş hattı:** Enerjinin binaya temas ettiği noktadan yapı bağlantı kutusuna kadar olan parçadır:
  - Havai hatla beslenen yapıda: yapının dışındaki **izolatörler** ile **yapı bağlantı kutusu** arasındaki hat.
  - Yer altından girişte: kablonun **yapıya girdiği nokta** ile **yapı bağlantı kutusu** arasındaki hat.

**Neden ayrılırlar?** İkisinin sınırı yapının kendisidir: yapı bağlantı hattı binanın **dışında** kalır, yapı giriş hattı ise yapıya giriş noktasından bağlantı kutusuna kadar uzanır.

> **Çözümlü örnek:** Havai şebeke direğinden çıkan kablo binanın dış duvarındaki izolatörlere bağlanıyor, oradan da bina girişindeki bağlantı kutusuna iniyor. Bu iki parçanın adı nedir?
>
> - Direkten izolatörlere kadar olan dış parça: **yapı bağlantı hattı** (rakordman/irtibat hattı).
> - İzolatörlerden yapı bağlantı kutusuna kadar olan parça: **yapı giriş hattı**.

> **Sık hata:** "Rakordman hattı" ya da "irtibat hattı" denince yapı giriş hattını işaretlemek. Bu iki ad her zaman **yapı bağlantı hattı**nın eş anlamlısıdır.
`),
      dene: ["at-t1-rakordman", "at-t1-giris-yeri"],
    },
    {
      baslik: "Ana kolon ve kolon hattı",
      metin: md(`
**Neden önemli?** Çok katlı binalarda enerjiyi sayaçtan daire tablolarına taşıyan bu iki ana damar, gerilim düşümü hesabında ve proje okumada temel oluşturur.

- **Ana kolon hattı:** Dağıtım şirketinin besleme noktasından (yapı bağlantı kutusundan) tüketicinin **ilk dağıtım noktasına** (ana tablo, ana pano ya da sayaç) kadar olan hattır.
- **Kolon hattı:** İlk dağıtım noktasından (ana panodan) **diğer dağıtım tablolarına** (ör. kat ve daire tablolarına) giden hatlardır.

**Neden ayrı adlandırılır?** Ana kolon tüm binanın toplam yükünü taşır; kolon hatları ise bu yükü dairelere ya da kat tablolarına böler. Bu nedenle ana kolonun kesiti ve koruması binanın tamamına, kolon hattınınki ise ilgili daire veya tabloya göre seçilir.

> **Çözümlü örnek:** 5 katlı bir apartmanda yapı bağlantı kutusundan girişteki ana panoya giden hat ile ana panodan 3. kattaki dairenin sigorta kutusuna çıkan hat hangileridir?
>
> - Bağlantı kutusu → ana pano: **ana kolon hattı**.
> - Ana pano → 3. kat daire tablosu: **kolon hattı**.

> **Sık hata:** Ana panodan daireye giden hatta "ana kolon" demek. Ana kolon her zaman yalnızca **ilk dağıtım noktasına kadar** olan bölümdür; sonrası kolon hattıdır.
`),
      dene: ["at-t1-ana-kolon"],
    },
    {
      baslik: "Linye ve sorti hattı",
      metin: md(`
**Neden önemli?** Daire içi tesisatta her devrenin sigorta koruması ve buat bağlantısı linye-sorti ayrımına göre yapılır; enerjinin tam sırasını bilmek tüm üniteyi toparlar.

**Buat**, iletkenlerin eklenip kollara ayrıldığı bağlantı kutusudur.

- **Linye hattı:** Dağıtım tablosundaki **sigortadan başlayıp son buatta biten** hattır. Her linyenin tabloda kendi sigortası vardır; aydınlatma ve priz linyeleri birbirinden ayrılır.
- **Sorti hattı:** Linye üzerindeki **buattan aydınlatma armatürüne (lambaya) ya da prize** kadar olan son parçadır.

**Enerjinin izlediği tam sıra:**

şebeke → yapı bağlantı hattı → yapı giriş hattı → yapı bağlantı kutusu → **ana kolon** → ana pano → **kolon** → dağıtım tablosu → **linye** → son buat → **sorti** → lamba ya da priz.

> **Çözümlü örnek:** Dairenin sigorta kutusundan odanın tavan buatına kadar çekilen hat ile buattan duvar prizine inen hat hangileridir?
>
> - Sigorta kutusu → buat: **linye hattı**.
> - Buat → priz: **sorti hattı**.

> **Sık hata:** Buattan lambaya ya da prize giden parçaya "linye" demek. Linye son buatta biter; buattan alıcıya (lamba veya priz) inen uç parça her zaman **sorti hattı**dır.
`),
      dene: ["at-t1-sorti", "at-t1-linye-sigorta"],
    },
  ],
  test: ["at-c-tesisler", "at-c-yapi", "at-t1-kolon", "at-t1-siralama", "at-c-hatlar"],
};
