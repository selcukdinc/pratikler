import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  baslik: "Biyomedikal Sensörler ve Dönüştürücüler",
  ozet: "Sensör dönüşüm ilkeleri, statik ve dinamik özellikler, hata kavramları, kalibrasyon; rezistif, sıcaklık, piezoelektrik, kapasitif ve optik sensörler.",
  bolumler: [
    {
      baslik: "Sensör, dönüştürücü ve statik özellikler",
      metin: md(`
**Neden önemli?** Sensörün fiziksel dönüşüm ilkesi, arkasından bağlayacağın elektronik devreyi ve ölçümün hasta üzerindeki risk düzeyini doğrudan belirler.

**Sensörün ölçtüğü şey, bilmek istediğimiz şeyle aynı değildir.** Örneğin bir akıllı saatin optik sensörü nabzı doğrudan ölçmez; dokudaki kan hacmi değişiminin ışıkta yarattığı değişimi algılar, fotodedektör bunu elektriksel sinyale çevirir ve nabız bu sinyalden işlenerek çıkarılır.

**Sensör, dönüştürücü ve risk.** **Sensör**, ölçülen büyüklüğe (measurand) duyarlı olup bilgi taşıyan bir çıkış üreten elemandır. **Dönüştürücü (transducer)** ise bir enerji ya da büyüklük biçimini başka bir biçime çevirir. Giriş dönüştürücüleri genellikle elektriksel olmayan enerjiyi elektriksel sinyale çevirir; tek istisna **elektrottur**, çünkü zaten elektriksel olan aktiviteyi **iyonik biçimden elektronik biçime** çevirir. Ayrıca dönüştürücü, ölçüm sisteminin girişimsellik (risk) düzeyini belirleyen en kritik elemandır (ör. kalp içi basınç kateteri sistemi girişimsel kılar).

**Beş temel dönüşüm ilkesi.** Sensörün dönüşüm ilkesi, ardından kullanılacak ölçüm devresini de belirler (direnç değişimi için **köprü devresi**, yük için **yük yükselteci** gerekir):

| Fizyolojik / fiziksel giriş | Dönüşüm ilkesi | Elektriksel çıkış |
|---|---|---|
| Sıcaklık | Termorezistif | Direnç değişimi |
| Kuvvet / basınç değişimi | Piezoelektrik | Yük / gerilim |
| **Deplasman** (yer değiştirme) | **Kapasitif** | **Kapasite** değişimi |
| Işık şiddeti | Fotoelektrik | Akım / gerilim |
| Kimyasal konsantrasyon | Elektrokimyasal | Gerilim / akım |

**Statik özellikler.** İdeal doğrusal bir sensörün giriş ($X$) – çıkış ($Y$) ilişkisi bir doğrudur:

$$Y = S X + b$$

- **Hassasiyet ($S$):** Doğrunun eğimidir; girişteki birim değişimin çıkışta yarattığı değişimi verir ($S = \\Delta Y / \\Delta X$).
- **Ofset ($b$):** Giriş sıfırken ($X = 0$) alınan çıkıştır.
- **Ölçüm aralığı (range):** Sensörün belirtilen performans sınırları içinde ölçebildiği en küçük ve en büyük giriş değerleri arasındaki bölgedir; dışına çıkıldığında doyum, doğrusal olmayan tepki veya hasar oluşur.

> **Çözümlü örnek:** Ölçüm aralığı $0\\text{–}200\\text{ mmHg}$ olan bir basınç sensörü bu aralıkta $0\\text{–}20\\text{ mV}$ çıkış veriyor. Sensörün hassasiyeti nedir?
>
> $$S = \\frac{\\Delta Y}{\\Delta X} = \\frac{20\\text{ mV}}{200\\text{ mmHg}} = 0{,}1\\text{ mV/mmHg}$$

> **Sık hata:** $Y = SX + b$ denkleminde $b$'yi hassasiyet sanmak. Hassasiyet $X$'in katsayısı olan $S$'dir; $b$ ise sıfır girişteki ofsettir.
`),
      dene: ["te-u3-donusum-kapasitif", "te-u3-hassasiyet"],
    },
    {
      baslik: "Hata kavramları, kalibrasyon ve dinamik özellikler",
      metin: md(`
**Neden önemli?** Sensörün ekranında çok basamaklı bir sayı görmek o ölçümün doğru olduğunu göstermez; hata türlerini ayırmak ve sistemi kalibre etmek şarttır.

**Altı temel hata ve performans kavramı:**
- **Doğruluk (accuracy):** Ölçülen değerin **gerçek (referans) değere** yakınlığıdır.
- **Kesinlik (precision):** Aynı büyüklüğün tekrarlanan ölçümlerinin **birbirine** yakınlığıdır. Ölçümler birbirine çok yakın ama gerçek değerden uzaksa kesinlik yüksek, doğruluk düşüktür.
- **Çözünürlük (resolution):** Sistemin ayırt edebildiği **en küçük giriş değişimidir**. Yüksek çözünürlük ölçümün doğru olduğunu garanti etmez (ör. $0{,}01\\ ^\\circ\\text{C}$ gösteren ama sürekli $2\\ ^\\circ\\text{C}$ fazla ölçen bir termometre).
- **Doğrusallık hatası:** Gerçek sensör karakteristiğinin ideal $Y = SX + b$ doğrusundan sapmasıdır.
- **Histerezis:** Mekanik esneklik, sürtünme veya malzeme belleği nedeniyle aynı giriş değerinde, girişe **artan ya da azalan yönden** ulaşılmasına göre farklı çıkış alınmasıdır.
- **Kayma (drift):** Giriş büyüklüğü **sabitken** sensör çıkışının zamanla değişmesidir. Sıcaklık, sensörün yaşlanması, elektronik bileşenler ve çevresel koşullar drift yaratır; uzun süreli hasta izleme ve giyilebilir sistemlerde gerçek fizyolojik değişimle karışabildiği için çok önemlidir.

**Gerçek sensör modeli.** İdeal doğruya bu bozucu etkiler eklenir:

$$y = Sx + b + n + \\delta_L + \\delta_T + \\delta_H + \\delta_D$$

Burada $n$ gürültü, $\\delta_L$ doğrusalsızlık hatası, $\\delta_T$ sıcaklık etkisi, $\\delta_H$ nem etkisi, $\\delta_D$ ise drifttir. Yüksek hassasiyet ($S$) bu terimleri yok etmez; bu yüzden tek başına iyi ölçüm anlamına gelmez.

**Kalibrasyon**, sistem çıkışı ile **bilinen referans değerler** arasındaki ilişkinin ($V = SP + b$) belirlenmesidir. Gerçek ölçüm yapılırken bu bağıntı ters çevrilerek bilinmeyen giriş hesaplanır:

$$P = \\frac{V - b}{S}$$

**Dinamik özellikler.** Kalp atımı, solunum ve kan basıncı zamanla hızla değişir; bu yüzden sensörün dinamik cevabı ölçülen fizyolojik olaydan yeterince hızlı olmalıdır. Temel dinamik özellikler şunlardır: **cevap süresi** (yeni kararlı değere ulaşma süresi), **zaman sabiti ($\\tau$)** (1. derece sistemde değişimin %63,2'sine ulaşma süresi), **bant genişliği** ve **geçici rejim davranışı** (aşım, salınım). *Ölçüm aralığı* dinamik değil statik bir özelliktir.

> **Çözümlü örnek:** Kalibrasyonla $V = 0{,}01 P + 0{,}20$ ($V$ volt, $P$ mmHg) bağıntısı bulunan basınç sensörü ölçüm sırasında $1{,}00\\text{ V}$ gösteriyor. Basınç kaç mmHg'dir?
>
> $$P = \\frac{V - b}{S} = \\frac{1{,}00 - 0{,}20}{0{,}01} = \\frac{0{,}80}{0{,}01} = 80\\text{ mmHg}$$

> **Sık hata:** Giriş büyüklüğünün gerçekten artmasını drift sanmak. Drift tanım gereği giriş sabitken çıkışın zamanla kaymasıdır.
`),
      dene: ["te-u3-dogruluk-kesinlik", "te-u3-kalibrasyon-egim"],
    },
    {
      baslik: "Rezistif, sıcaklık, piezoelektrik ve kapasitif sensörler",
      metin: md(`
**Neden önemli?** Kan basıncından vücut sıcaklığına, kalp sesinden solunum hareketine kadar farklı fizyolojik büyüklükler farklı fiziksel yasalarla çalışan sensörler gerektirir.

**Rezistif sensörler ve strain gauge.** Direnç değişimi veren sensör ailesi **strain gauge** (uzama ölçer), **RTD**, **termistör**, **potansiyometrik** ve **piezorezistif** sensörleri kapsar. Strain gauge, mekanik deformasyonu ($\\varepsilon = \\Delta L / L$, birimsiz uzama) bağıl direnç değişimine çevirir:

$$\\frac{\\Delta R}{R} = GF \\cdot \\varepsilon \\quad \\Longrightarrow \\quad \\Delta R = GF \\cdot \\varepsilon \\cdot R$$

Burada $GF$ ayar (ölçüm) faktörüdür. **Piezorezistif basınç sensöründe** (kan basıncı, kateter) basınç önce bir **diyaframda mekanik deformasyon** yaratır, ardından diyafram üzerindeki piezorezistif elemanların direnci değişir.

**Wheatstone köprüsü.** Strain gauge'deki $\\Delta R$ çok küçük olduğundan doğrudan ölçülemez. Dört dirençli Wheatstone köprüsünde $R_1 / R_2 = R_3 / R_4$ iken köprü **dengededir** ve çıkış sıfırdır. Sensör direnci değişince denge bozulur ve küçük direnç değişimi **diferansiyel bir gerilime** dönüşür; eşlenik kollar sayesinde **sıcaklık etkileri** de azaltılabilir (köprü sensörün ölçüm aralığını değiştirmez).

Tek kolunda sensör bulunan ve $V_{exc}$ ile beslenen köprünün çıkışı, küçük $\\Delta R$ için yaklaşık olarak şudur:

$$V_o \\approx \\frac{V_{exc}}{4} \\cdot \\frac{\\Delta R}{R}$$

**Tam köprüde** dört kol da aktif sensördür ve hassasiyet **4 katına** çıkar. Bunun için iki kol **gerilmeli**, iki kol **sıkışmalı** ve doğru yerlerde olmalıdır. Dört kol da aynı yönde değişirse etkiler birbirini götürür; yani dört sensör takmak tek başına yetmez.

**Sıcaklık sensörleri: Termistör ve RTD.**
- **Termistör:** Metal oksit yarı iletkendir; **yüksek hassasiyetlidir** ama karakteristiği doğrusal değildir. **NTC** (negatif sıcaklık katsayılı) tipte sıcaklık arttıkça direnç **azalır**; PTC'de artar.
- **RTD (Resistance Temperature Detector):** Platin gibi metallerin direnç değişimine dayanır; **kararlılık ve doğrulukta** öne çıkar. Direnci sıcaklıkla doğrusal artar: $R(T) = R_0(1 + \\alpha T)$. $R_0$, 0 °C'deki dirençtir; **Pt100** için $R_0 = 100\\ \\Omega$ ve $\\alpha \\approx 3{,}85 \\times 10^{-3}$ /°C'dir (40 °C'de $100 \\cdot 1{,}154 = 115{,}4\\ \\Omega$).

**Piezoelektrik sensörler.** Mekanik zorlanma altında elektriksel **yük** üretir (kalp sesleri, titreşim, solunum hareketleri, ultrasonik dönüştürücüler). Ancak sabit (statik) bir kuvvette oluşan yük, iç ve giriş direnci üzerinden zamanla boşaldığı için **statik büyüklüklerin uzun süreli ölçümüne uygun değildir**; yalnız dinamik olaylar içindir.

**Kapasitif sensörler.** Paralel plakalı bir kondansatörün kapasitesi:

$$C = \\frac{\\varepsilon A}{d}$$

Burada $\\varepsilon$ dielektrik geçirgenliği, $A$ plaka alanı, $d$ plakalar arası uzaklıktır. Uzaklık $d$ yarıya inerse kapasite **iki katına** çıkar; deplasman bu yolla kapasite değişimine çevrilir.

**Elektrokimyasal biyosensör: glukoz.** Glukoz sensöründe **glukoz oksidaz (GOD)** enzimi bulunur. Enzim yalnız glukozun oksidasyonunu hızlandırır; tepkime sonunda elektrotta oluşan **akım glukoz konsantrasyonuyla orantılıdır**. İmplante ve giyilebilir türleri vardır.

> **Çözümlü örnek:** $GF = 2$ olan $120\\ \\Omega$'luk bir strain gauge $\\varepsilon = 0{,}001$ uzamaya uğrarsa direnç değişimi $\\Delta R$ kaç $\\Omega$ olur?
>
> $$\\Delta R = GF \\cdot \\varepsilon \\cdot R = 2 \\cdot 0{,}001 \\cdot 120 = 0{,}24\\ \\Omega$$
>
> Bu kadar küçük bir değişim (0,24 $\\Omega$) Wheatstone köprüsüyle gerilime çevrilerek ölçülür.

> **Sık hata:** Piezoelektrik kristali rezistif sensör saymak ya da statik basınç ölçümünde kullanmak. Piezoelektrik kristal direnç değil yük üretir ve yalnız dinamik değişimleri ölçer.
`),
      dene: ["te-u3-wheatstone", "te-u3-kapasite"],
    },
    {
      baslik: "Optik sensörler (PPG, pulse oksimetre) ve sensör seçimi",
      metin: md(`
**Neden önemli?** Giyilebilir cihazların kalbi optik PPG sensörleridir; ancak sensör çıkışındaki her değişimin fizyolojik bir değişim olmadığını bilmek hata analizi için zorunludur.

**PPG sinyali: AC ve DC bileşenler.** Fotopletismografi (PPG), dokuya ışık gönderip iletilen ya da yansıyan ışığı fotodedektörle ölçer. Sinyalin iki bileşeni vardır:
- **Pulsatif (AC) bileşen:** Her kalp atımıyla damarlardaki **kan hacminin eşzamanlı değişimini** yansıtır. Bandı yaklaşık **0,5–4 Hz**'dir (dakikada 30–240 atım).
- **Yavaş (DC) taban çizgisi:** Doku, venöz kan, solunum, sempatik sinir sistemi ve ısı düzenlemesine bağlı yavaş değişimleri taşır.

Deri kan akışını izlemek için iyi bir ışık kaynağı **600–700 nm** (kırmızı ışık) aralığındadır; dokuya yeterli derinlikte nüfuz eder ve özellikle parmak ucunda güçlü bir AC sinyali verir. PPG, EKG'den farklı olarak çevresel bölgelerden alınabilir ve **iletken jel gerektirmez**; bu nedenle akıllı saatlerde yaygınlaşmıştır. Buna karşılık egzersizde **hareket artefaktı** PPG'yi ciddi biçimde bozar.

**Pulse oksimetri ($\\text{SpO}_2$).** Oksimetre kandaki oksijen moleküllerini tek tek saymaz; genellikle **kırmızı** ($\\approx 660\\text{ nm}$) ve **kızılötesi** ($\\approx 940\\text{ nm}$) olmak üzere iki dalga boyu kullanır. **Oksihemoglobin** ve **deoksihemoglobin** bu iki dalga boyunu farklı miktarda soğurur; her iki dalga boyundaki AC/DC soğurma oranları karşılaştırılarak kalibrasyon eğrisinden $\\text{SpO}_2$ tahmin edilir.

**Hata kaynakları ve sensör seçimi.** Sensör çıkışındaki değişim her zaman gerçek fizyolojik değişimden kaynaklanmaz; hareket artefaktı, temas değişimi, sıcaklık, ortam ışığı, elektromanyetik girişim, drift, histerezis, kalibrasyon hatası, elektronik gürültü ve bireyler arası fizyolojik farklar da çıkışı etkiler.

Sensör seçimi uygulamaya göre yapılır: ölçüm aralığı, hassasiyet, doğruluk, çözünürlük, doğrusallık, cevap süresi, bant genişliği, drift, boyut, güç tüketimi, **biyouyumluluk** (dokuda toksik/alerjik/iltihabi tepki oluşturmaması), sterilizasyon gereksinimi ve hasta güvenliği birlikte değerlendirilir. Giyilebilir ve implante edilebilir sistemlerde ayrıca düşük güç, küçük boyut, kablosuz iletişim ve uzun süreli kararlılık öne çıkar.

> **Çözümlü örnek:** Bir akıllı saatte koşu sırasında nabız okuması aniden $190\\text{ bpm}$'e sıçrıyor. Bunun en olası nedeni nedir ve neden PPG'de sık görülür?
>
> Koşuda bilek hareketi sensör–deri mesafesini ve ışık yolunu değiştirir; oluşan **hareket artefaktı** küçük AC pulsatif bileşeni bastırarak adım ritmini nabız gibi okutabilir.

> **Sık hata:** Pulse oksimetrenin oksijen moleküllerini doğrudan saydığını düşünmek. Oksimetre, iki dalga boyundaki (kırmızı ve kızılötesi) ışık soğurma oranından $\\text{SpO}_2$'yi dolaylı olarak tahmin eder.
`),
      dene: ["te-u3-oksimetri", "te-u3-k-ppg-acdc"],
    },
  ],
  test: [
    "te-u3-k-elektrot",
    "te-u3-dogrusal",
    "te-u3-histerezis",
    "te-u3-dinamik",
    "te-u3-piezorezistif",
    "te-u3-rtd-termistor",
    "te-u3-piezo-statik",
    "te-u3-k-ppg-dalga",
    "te-u3-f-kopru",
    "te-u3-f-pt100",
    "te-u3-f-god",
  ],
};
