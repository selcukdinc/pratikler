import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  baslik: "Biyosinyaller: EKG, EEG ve EMG",
  ozet: "EKG dalgaları, aralıkları, kayıt türleri ve ön işleme; EEG, 10–20 yerleşimi ve beyin dalgaları; EMG özellikleri, elektrotları ve örnekleme.",
  bolumler: [
    {
      baslik: "EKG'nin temelleri, kayıt türleri ve dalga aralıkları",
      metin: md(`
**Neden önemli?** Kalpten alınan sinyalin hangi dalgasının hangi elektriksel olaya karşılık geldiğini bilmek, hem filtre bantlarını hem de ritim analizini anlamanın temelidir.

**Yöntem ve grafik ayrımı.** Kalpteki elektriksel değişimleri kaydetme **yöntemine** *elektrokardiyografi*, yazılı ya da sayısal ortamda elde edilen **grafiğe** *elektrokardiyogram* denir.

**Uyarı ve Einthoven üçgeni.** Kalp uyarısı sağ kulakçıktaki (atriyum) doğal kalp pili olan **sinoatriyal (SA) düğümden** başlar ve kalbe yayılır. Elektrotlar **sağ kol, sol kol ve sol bacağa** bağlandığında ortasında kalbin kaldığı üçgene **Einthoven üçgeni** denir; bu üç noktadan herhangi ikisi arasındaki potansiyel farkı standart bipolar derivasyonu verir (sağ bacak referans/sürücü olarak kullanılır).

**Kayıt türleri ve klinik kullanım.** Standart klinik EKG ortalama **5–10 dakika** süren kısa bir kayıttır. Günlük yaşamda uzun süreli kayıt için taşınabilir **Holter EKG** veya kablosuz sistemler kullanılır; burada **fizyolojik kaynak değişmez**, değişen ölçüm sisteminin kullanım biçimi ve elektronik mimarisidir. EKG; ritim ve iletim bozuklukları, infarktüs tanısı, kalp pili değerlendirmesi ve elektrolit dengesizliklerinin — özellikle hücre repolarizasyonunu doğrudan etkileyen serum **potasyum** ($\\text{K}^+$) eksikliği veya fazlalığının — etkilerini görmek için kullanılır (epilepsi ise EEG ile incelenir).

**EKG dalgaları ve aralıkları.** Kalbin üst odacıkları **atriyum** (kulakçık), alt odacıkları **ventrikül** (karıncık) olarak adlandırılır. Hücrelerin elektriksel olarak uyarılmasına **depolarizasyon**, dinlenime dönmesine **repolarizasyon** denir:

| Dalga / aralık | Temsil ettiği elektriksel olay | Yaklaşık süre |
|---|---|---|
| **P dalgası** | Uyarının atriyumlara geçişi (atriyal depolarizasyon) | $\\approx 0{,}1\\text{ s}$ |
| **P–R aralığı** | Uyarının atriyum, AV düğüm ve His sisteminden geçişi | $0{,}13\\text{–}0{,}16\\text{ s}$ *(normal sınır $0{,}12\\text{–}0{,}20\\text{ s}$)* |
| **QRS kompleksi** | Ventriküllerin depolarizasyonu | $\\approx 0{,}08\\text{ s}$ |
| **T dalgası** | Ventriküllerin repolarizasyonu | QRS ile birlikte **QRST (QT)** $\\approx 0{,}4\\text{ s}$ |

Ardışık iki QRS kompleksi (R tepesi) arasındaki **RR aralığı** bir kalp atımının süresini verir; dakikadaki atım sayısı ($HR = 60 / RR$) buradan bulunur. Kalp dokusu hasarlıysa uyarının atriyum ve AV düğümden geçişi yavaşlar ve **PR aralığı uzar**; uyarı SA düğüm yerine AV kavşaktan (bağlantı dokusu) başlarsa PR kısalır.

> **Çözümlü örnek:** Bir EKG kaydında P dalgası $0{,}1\\text{ s}$, QRS kompleksi $0{,}08\\text{ s}$ ve QRST toplamı $0{,}4\\text{ s}$ ölçülüyor. Ventriküllerin depolarizasyonu ne kadar sürmüştür?
>
> Ventrikül depolarizasyonunu **QRS kompleksi** temsil eder → **$0{,}08\\text{ s}$**. ($0{,}4\\text{ s}$ olan QRST, arkasından gelen T dalgasını yani repolarizasyonu da kapsar.)

> **Dikkat:** 3. hafta ders notu P–R aralığını kısaca "His demetinin iletim zamanı" ve ortalama $0{,}13\\text{–}0{,}16\\text{ s}$ olarak özetler; fizyolojik olarak bu süre atriyal iletim ile **AV düğüm gecikmesini** de kapsar (5. ünitede ayrıntılanır) ve EKG mekanik kasılmayı değil, kasılmayı tetikleyen elektriksel depolarizasyonu gösterir.
`),
      dene: ["te-u2-einthoven", "te-u2-qrs"],
    },
    {
      baslik: "EKG ön işleme, CAD sistemleri ve açık veritabanları",
      metin: md(`
**Neden önemli?** Ham EKG kaydı şebeke paraziti ve hareketle doludur; otomatik tanı algoritmalarının doğru çalışması için önce bu bozucuları süzüp ayırt edici sayısal özellikler çıkarmak gerekir.

**EKG gürültü kaynakları.** SA düğümünden çıkan uyarı ölçülmek istenen sinyalin kendisidir; bunun dışındaki şu etkiler kaydı bozar:
- Elektrik hattı (50 Hz) paraziti ve cihaz elektroniği gürültüsü,
- Deri/elektrot empedans değişimi ve elektrot hareketinden doğan artefakt,
- Solunumun oluşturduğu yavaş taban çizgisi kayması,
- Elektrocerrahi cihazı gürültüsü.

**QRS tespiti için bant geçiren filtre.** Tanısal EKG $0{,}05\\text{–}150\\text{ Hz}$ bandına yayılsa da amaç yalnızca R tepelerini (QRS) otomatik yakalamaksa her ayrıntıyı korumak gerekmez. Ders notunda (Begg vd., 2008) verilen **10–25 Hz** geçiş bandına sahip tek bir bant geçiren filtre, düşük frekanslı taban kayması ile P/T dalgalarını ve yüksek frekanslı 50 Hz şebeke/kas gürültüsünü bastırarak QRS enerjisini öne çıkarır.

**CAD sistemleri ve HRV.** EKG tabanlı **bilgisayar destekli tanı (CAD)** sistemleri iki işlevsel bölümden oluşur:
1. **Özellik çıkarma:** Ham EKG'den RR aralığı, QRS genişliği veya spektral enerji gibi ayırt edici sayısal özetler üretir.
2. **Örüntü tanıma:** Bu özellikleri kullanarak kaydı normal ya da aritmi gibi sınıflara ayırır.

R tepeleri bulunduktan sonra ardışık RR aralıklarındaki doğal değişimden **kalp hızı değişkenliği (HRV)** özellikleri çıkarılır; IoT tabanlı izleme sistemlerinde bu özellikler sınıflandırılıp anormal durumda uyarı üretilir.

**Açık biyosinyal veritabanları.** Farklı araştırmacıların algoritmalarını aynı veri üzerinde adil biçimde kıyaslayabilmesi için uzmanlarca etiketlenmiş ortak veritabanları kullanılır. En bilineni olan **MIT-BIH Aritmi Veritabanı**, 1975–1979 arasında **47 denekten** alınmış 2 kanallı ambulatuvar EKG kayıtlarının **48 adet yarım saatlik** kesitini içerir. Benzer biçimde açık EEG veritabanları da epileptik nöbet tespiti, beyin–bilgisayar arayüzü (BCI), uyku analizi ve duygu tanıma çalışmalarında kullanılır.

> **Çözümlü örnek:** Bir otomatik aritmi tespit yazılımı önce 10–25 Hz filtreyle R tepelerini buluyor, ardından RR aralıklarından HRV hesaplayıp normal/aritmi kararı veriyor. Bu iki adım CAD mimarisinin hangi bölümlerine karşılık gelir?
>
> 1. R tepelerinden RR ve HRV hesaplamak → **özellik çıkarma**.
> 2. Bu değerlerle normal/aritmi sınıflandırması yapmak → **örüntü tanıma**.

> **Sık hata:** 10–25 Hz QRS tespit bandını tanısal EKG bandıyla ($0{,}05\\text{–}150\\text{ Hz}$) karıştırmak. 10–25 Hz dar bandı ST ve T ayrıntılarını siler; yalnız R tepesi yakalama gibi işler içindir.
`),
      dene: ["te-u2-bgf", "te-u2-mitbih"],
    },
    {
      baslik: "EEG, 10–20 elektrot yerleşimi ve beyin dalgaları",
      metin: md(`
**Neden önemli?** EEG, mikrovolt düzeyindeki en zayıf biyopotansiyeldir; elektrot malzemesi, giriş empedansı ve standart yerleşim sağlanmadan anlamlı beyin ritmi okunamaz.

**EEG nedir ve nasıl kaydedilir?** **Elektroensefalografi (EEG)**, beynin yapısal görüntüsünden çok **fonksiyonel** elektriksel durumu hakkında bilgi verir. 3. hafta notuna göre EEG dalgalanmaları **0,5–70 Hz** frekans ve **5–400 $\\mu$V** genlik aralığındadır *(1–2. hafta özet tablosunda tipik aralık $0{,}5\\text{–}100\\text{ Hz}$ ve $10\\text{–}100\\ \\mu\\text{V}$ verilmiştir)*.

- **Neden yüksek giriş empedansı?** Kafatası iyi bir iletken olmadığı için beyin potansiyelleri yüzeyde çok zayıflar ve elektrot–deri empedansı yüksektir; düşük giriş empedanslı bir yükselteç gerilim bölücü etkisiyle sinyali bastırır.
- **Elektrot malzemesi:** Düşük ve kararlı yarı hücre potansiyeli, düşük polarizasyon ve düşük gürültü nedeniyle **Ag-AgCl** (gümüş–gümüş klorür) elektrotlar tercih edilir.
- **Hacim iletkenliği:** Kafa dokuları üç boyutlu iletken bir ortam gibi davranır; bu yüzden kaydedilen EEG tek bir nöronun değil, beynin **geniş bölgelerindeki elektriksel aktivitenin toplamıdır**.

**10–20 elektrot yerleşim sistemi.** Bir beyin bölgesinin kayda katkısı elektroda olan uzaklıkla ters orantılı değişir; kayıtların karşılaştırılabilir olması için elektrot yerleri standartlaştırılmıştır. **Nasion** (burun kökü), **inion** (ense çıkıntısı) ve iki **preauricular** (kulak önü) anatomik referans noktası ölçülür; elektrotlar arası mesafeler bu uzunlukların **%10'u ya da %20'si** olacak biçimde yerleştirilir.

**Dört temel EEG dalga bandı (3. hafta notu):**

| Dalga | Frekans | Genlik (not) | Gözlendiği durum |
|---|---|---|---|
| **Delta ($\\delta$)** | $0{,}5\\text{–}4\\text{ Hz}$ | $20\\text{–}400\\ \\mu\\text{V}$ | Derin uyku, genel anestezi (en düşük beyin aktivitesi) |
| **Teta ($\\theta$)** | $4\\text{–}8\\text{ Hz}$ | $5\\text{–}100\\ \\mu\\text{V}$ | Hafif/rüyalı uyku, orta derecede anestezi, stres |
| **Alfa ($\\alpha$)** | $8\\text{–}13\\text{ Hz}$ | Orta | Uyanık, dinlenmiş, gözler kapalı (sinüsoidale benzer) |
| **Beta ($\\beta$)** | $>13\\text{ Hz}$ *(tipik $13\\text{–}30\\text{ Hz}$)* | $1\\text{–}5\\ \\mu\\text{V}$ *(literatürde $5\\text{–}30\\ \\mu\\text{V}$)* | Yoğun zihinsel aktivite, dikkat, REM uykusu (en yüksek aktivite) |

> **Çözümlü örnek:** Gözleri kapalı dinlenen bir kişiden alınan EEG kaydında $10\\text{ Hz}$ civarında düzgün sinüsoidal dalgalar baskınlaşıyor. Kişi gözlerini açıp zihinden çarpma işlemi yapmaya başlayınca frekans $18\\text{ Hz}$'e çıkıp genlik düşüyor. Hangi iki bant gözlenmiştir?
>
> 1. Gözler kapalı $10\\text{ Hz}$ ($8\\text{–}13\\text{ Hz}$ aralığı) → **Alfa** dalgası.
> 2. Yoğun zihinsel aktivitede $18\\text{ Hz}$ ($>13\\text{ Hz}$) → **Beta** dalgası.

> **Dikkat:** Frekans arttıkça EEG genliği genellikle küçülür (Delta en yavaş ve en büyük, Beta en hızlı ve en küçüktür). Rüyalı uyku (REM) sırasında hem teta hem de düşük genlikli beta aktivitesi bir arada görülebilir; 3. hafta notu rüyalı uykuyu teta, REM uykusunu ise beta altında anar.
`),
      dene: ["te-u2-1020", "te-u2-alfa"],
    },
    {
      baslik: "EMG'nin özellikleri, elektrotları ve örnekleme",
      metin: md(`
**Neden önemli?** Kas sinyali EKG gibi düzenli bir dalga biçimi değildir; geniş frekans bandı ve rastgele görünümü yüzünden filtre ve örnekleme hızı EKG'den çok farklı seçilir.

**EMG nedir?** **Elektromiyografi (EMG)**, **iskelet kaslarının** elektriksel aktivitesinin gözlenmesi ve kaydedilmesidir. Kayıt istemli kas hareketiyle ya da motor sinirin elektriksel olarak uyarılmasıyla alınabilir.

**Motor birim ve sinyal karakteri.** Bir motor nöron ve onun uyardığı kas liflerinin oluşturduğu yapıya **motor birim** denir. Yüzey elektrotlarıyla kaydedilen EMG, farklı zaman ve fazlarda asenkron çalışan çok sayıda motor birimin toplamıdır. Bu yüzden EMG ritmik değildir ve rastgele gürültüyü andırır. Ayrıca kas kasılma kuvveti ve yorgunluk anlık değiştiğinden istatistiksel özellikleri (ortalama, varyans) zamanla sabit kalmaz; yani EMG **kompleks, durağan olmayan (non-stationary) ve gürültülü** bir sinyaldir.

**Frekans ve genlik aralıkları.** 3. hafta notuna göre yüzey EMG'nin kullanılabilir enerjisi **0–500 Hz** bandındadır; ancak güç yoğunluğunun en yüksek olduğu **baskın enerji 50–150 Hz** aralığındadır. Genlik ölçüm biçimine göre tepeden tepeye **0–10 mV** (3. hafta) veya $50\\ \\mu\\text{V}\\text{–}5\\text{ mV}$ (1–2. hafta) olarak verilir. Pratik ölçüm sistemlerinde (4. ünite) hareket artefaktını bastırmak için alt kesim $20\\text{ Hz}$ seçilip $20\\text{–}500\\text{ Hz}$ bandı da kullanılır.

**Yüzey ve iğne elektrotlar.** Klinik EMG kayıtlarında iki ana elektrot tipi kullanılır:
- **Yüzey (sEMG) elektrotları:** Genellikle **Ag/AgCl** malzemeden disk ya da çubuk biçiminde yapılır; girişimsizdir, hastayı **daha az rahatsız eder** ve geniş kas aktivitesini ölçer.
- **İğne (ve tel) elektrotlar:** Kas içine batırılır; derin kasları ve tekil motor birimleri incelemeye olanak verir ancak hastaya rahatsızlık verir.

**Kullanım alanları.** EMG kasın kasılmasıyla büyüdüğü için **protez kontrolünde** ve **rehabilitasyon robotlarında** denetim sinyali olarak kullanılır.

**Örnekleme hızı.** Nyquist ölçütü gereği EMG kaydında örnekleme frekansı, kullanılan bant geçiren filtrenin üst kesim frekansının **en az iki katı** olmalıdır ($f_s \\ge 2 f_{\\text{üst}}$).

> **Çözümlü örnek:** Bir EMG kaydında $10\\text{–}350\\text{ Hz}$ bant geçiren filtre kullanılıyor. Aliasing olmadan örnekleme yapmak için en düşük örnekleme hızı kaç Hz olmalıdır?
>
> Filtrenin üst kesim frekansı $f_{\\text{üst}} = 350\\text{ Hz}$'tir. Nyquist ölçütüne göre:
>
> $$f_{s,\\min} = 2 \\times 350 = 700\\text{ Hz}$$
>
> Doğruluk ve zaman çözünürlüğü için pratikte $700\\text{ Hz}$'in üzerinde bir hız seçilir.

> **Sık hata:** EMG'nin baskın enerji bandı ($50\\text{–}150\\text{ Hz}$) ile toplam kullanılabilir bandını ($0\\text{–}500\\text{ Hz}$) karıştırmak. Örnekleme hızı baskın banda göre değil, filtrenin üst kesim frekansına göre seçilir.
`),
      dene: ["te-u2-emg-baskin", "te-u2-k-emg-ornekleme"],
    },
  ],
  test: [
    "te-u2-ekg-ad",
    "te-u2-pr",
    "te-u2-k-pr-uzun",
    "te-u2-cad",
    "te-u2-eeg-aralik",
    "te-u2-eeg-empedans",
    "te-u2-beta",
    "te-u2-emg-ozellik",
    "te-u2-f-protez",
  ],
};
