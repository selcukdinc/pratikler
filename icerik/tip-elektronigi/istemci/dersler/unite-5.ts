import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  baslik: "Kalbin Elektriksel Davranışı ve EKG Ölçüm Sistemleri",
  ozet: "Kardiyak aksiyon potansiyeli ve iletim sistemi; EKG kağıdı ve kalibrasyon; derivasyonlar, WCT ve kalp vektörü; örnekleme, ADC/ENOB ve ön uç; Pan–Tompkins, HRV ve EKG sistem mimarileri.",
  bolumler: [
    {
      baslik: "Kardiyak aksiyon potansiyeli, iletim sistemi ve EKG aralıkları",
      metin: md(`
**Neden önemli?** EKG'deki her dalga ve düz çizgi kalp hücrelerinin aksiyon potansiyeli ve iletim yolundan doğar; bu bağı kurmadan tanısal bant ile ritim izleme bandı arasındaki fark anlaşılmaz.

**Elektriksel uyarıdan kasılmaya.** Kalp kasında olaylar kesin bir sırayla ilerler: **elektriksel uyarı → hücre içi $\\text{Ca}^{2+}$ artışı → mekanik kasılma**. Kasılma her zaman elektriksel olayın ardından gelir; EKG kasılmayı değil, onu tetikleyen elektriksel aktiviteyi kaydeder.

**Membran gerilimi ve iki hücre tipi.** Hücre zarı gerilimi $V_m = V_{\\text{iç}} - V_{\\text{dış}}$ olarak tanımlanır. Ventrikül hücresi dinlenimde yaklaşık $-90\\text{ mV}$'tur; hızlı $\\text{Na}^+$ girişiyle depolarize olur, $\\text{Ca}^{2+}$ akımlarıyla uzun bir **plato** evresinde kalır ve $\\text{K}^+$ çıkışıyla repolarize olur. **SA düğüm hücresinin** ise sabit dinlenim gerilimi yoktur; yaklaşık $-60\\text{ mV}$'tan kendiliğinden yavaşça eşiğe yükselip ($\\text{Ca}^{2+}$ girişiyle) ateşlenir ve kalbin doğal ritmini belirler.

**İletim sistemi sırası.** Elektriksel uyarı kalpte beş aşamada yayılır:

**SA düğüm → AV düğüm → His demeti → Sağ ve sol dallar → Purkinje lifleri**

[[G-S5-10]]

**AV düğüm gecikmesi** hayati bir amaç taşır: atriyumların kasılıp kanı ventriküllere doldurması için zaman kazandırır (bu gecikme EKG'de PR aralığının içindedir).

**QT aralığı, ST bölümü ve ölçüm bantları.**
- **QT aralığı:** QRS başlangıcından T dalgasının sonuna kadar ölçülür; ventrikülün aktivasyonunu ve repolarizasyonunu birlikte kapsar.
- **ST bölümü:** QRS'nin bittiği **J noktasından** T başlangıcına kadar uzanır. Bu sırada ventrikül hücreleri **bütünüyle depolarizedir** (aksiyon potansiyeli platosunda); hücreler arası potansiyel farkı çok az olduğundan iz neredeyse düzdür.
- **Normal süreler (final çalışma notu):**

| Süre | Normal sınır | Neyi gösterir? |
|---|---|---|
| PR aralığı | 120–200 ms | Atriyal depolarizasyon ve ventriküle iletim |
| QRS süresi | < 120 ms | Ventrikülün aktivasyonu |
| ST segmenti | 80–120 ms | Miyokard iskemisi (kalp kasının kansız kalması) izlenir |
| QT aralığı | 350–440 ms | Ventrikülün depolarizasyonu ve repolarizasyonu |
| RR aralığı | 600–1000 ms | Kalp hızı: 100–60 atım/dk |

- **Örnek ölçüm bantları (8–9. hafta notu):** Erişkin **tanısal EKG** için **$0{,}05\\text{–}150\\text{ Hz}$** (yavaş ST ayrıntısı ve keskin QRS korunur); **ritim izleme** için **$0{,}5\\text{–}40\\text{ Hz}$** (R tepelerini görmek yeter, artefakt azalır).

> **Çözümlü örnek:** Bir hastanın ritim monitöründe $0{,}5\\text{–}40\\text{ Hz}$ bandı kullanılıyor. Bu kayıtla ST yükselmesi/çökmesi güvenle değerlendirilebilir mi?
>
> Hayır. ST bölümü çok yavaş değişen düşük frekans bileşenleri içerir; $0{,}5\\text{ Hz}$ alt kesim ST'yi bozabilir. Tanısal değerlendirme için **$0{,}05\\text{–}150\\text{ Hz}$** gerekir.

> **Sık hata:** ST bölümünün düz olmasını "ventriküllerin dinlenimde olması" sanmak. Tam tersine, ST boyunca ventriküller bütünüyle depolarize (plato) durumdadır.
`),
      dene: ["te-u5-hucre-sa", "te-u5-dalga-bant"],
    },
    {
      baslik: "EKG kağıdı, kalibrasyon darbesi ve kalp hızı",
      metin: md(`
**Neden önemli?** EKG kağıdından süre ve genlik okurken hız veya duyarlık ayarını kontrol etmezsen kalp hızını da R tepesini de iki kat yanlış hesaplarsın.

**Standart EKG kağıt ölçeği.** Milimetrik EKG kağıdında 1 küçük kare $1\\text{ mm}$, 1 büyük kare $5\\text{ mm}$'dir:
- **Yatay eksen (zaman):** Standart hız **$25\\text{ mm/s}$**'dir. Bu hızda $1\\text{ mm} = 1/25 = 0{,}04\\text{ s} = 40\\text{ ms}$, $1\\text{ büyük kare (5 mm)} = 0{,}20\\text{ s} = 200\\text{ ms}$ eder.
- **Düşey eksen (genlik):** Standart duyarlık **$10\\text{ mm/mV}$**'tur. Bu ayarda $1\\text{ mm} = 0{,}10\\text{ mV}$, $5\\text{ mm} = 0{,}50\\text{ mV}$ eder.

[[G-S5-1]]

**Kalibrasyon darbesi.** Her EKG kaydının başında $1\\text{ mV}$'luk bir referans darbesi bulunur. Standart ayarda bu darbe $10\\text{ mm}$ yüksekliğindedir; ancak darbe $5\\text{ mm}$ çizilmişse o kaydın duyarlığı **$5\\text{ mm/mV}$** demektir. Genlik okumadan önce her zaman kalibrasyon darbesine bakılır.

**Kalp hızı kuralları.** Genel bağıntı her hızda geçerlidir: $RR = \\text{mesafe (mm)} / \\text{hız (mm/s)}$ ve $HR = 60 / RR$. Yalnızca standart **$25\\text{ mm/s}$** hızında, bir dakikada $60 / 0{,}04 = 1500$ küçük kare (veya $60 / 0{,}20 = 300$ büyük kare) geçtiği için iki kısa yol kullanılır:

$$HR = \\frac{1500}{N_{\\text{küçük}}} = \\frac{300}{N_{\\text{büyük}}} \\qquad (\\text{yalnız } 25\\text{ mm/s için!})$$

> **Çözümlü örnek:** Kağıt hızı yanlışlıkla $50\\text{ mm/s}$'ye alınmış bir kayıtta ardışık R tepeleri arası $40\\text{ mm}$ ölçülüyor. Gerçek kalp hızı nedir?
>
> 1. Hız $25\\text{ mm/s}$ olmadığı için $1500/40$ formülü kullanılamaz!
> 2. Genel yolla: $RR = 40\\text{ mm} / (50\\text{ mm/s}) = 0{,}8\\text{ s}$.
> 3. $HR = 60 / 0{,}8 = 75\\text{ atım/dk}$.

> **Sık hata:** $50\\text{ mm/s}$ hızındaki bir kayıtta $1500/N$ kuralını uygulayıp kalp hızını gerçek değerinin yarısı ($37{,}5\\text{ atım/dk}$) bulmak.
`),
      dene: ["te-u5-kal-qrs", "te-u5-kal-darbe"],
    },
    {
      baslik: "Derivasyonlar, Einthoven üçgeni, WCT ve kalp vektörü",
      metin: md(`
**Neden önemli?** Tek bir elektrot çifti kalbe yalnız bir açıdan bakar; kalbin farklı duvarlarını görebilmek için 10 fiziksel elektrottan 12 farklı bakış açısı (derivasyon) üretilir.

**Elektrot vs derivasyon.** **Elektrot**, vücut yüzeyindeki fiziksel temas noktasıdır. **Derivasyon (lead)** ise tanımlı polarite ve yönde ölçülen potansiyel farkıdır ($v = \\phi_+ - \\phi_-$). Standart **12 derivasyonlu EKG** için **10 fiziksel elektrot** yeterlidir: 3 ekstremite (**RA** sağ kol, **LA** sol kol, **LL** sol bacak), 6 göğüs ($V_1\\text{–}V_6$) ve 1 sağ bacak (**RL**, referans/DRL).

**Einthoven üçgeni ve bipolar derivasyonlar.** Frontal düzlemde $0^\\circ$ sağ koldan sol kola yatay yön, saat yönü pozitif kabul edilir (oklar eksi uçtan artı uca gider):

$$D_I = LA - RA \\ (0^\\circ), \\qquad D_{II} = LL - RA \\ (+60^\\circ), \\qquad D_{III} = LL - LA \\ (+120^\\circ)$$

[[G-S5-11]]

Kirchhoff gerilim yasası gereği $(LA - RA) + (LL - LA) = LL - RA$ olduğundan **Einthoven yasası** her an geçerlidir:

$$D_{II} = D_I + D_{III}$$

Negatif bir derivasyon değeri hata değildir; kalp vektörünün o eksen üzerindeki izdüşümünün ters yönlü olduğunu gösterir.

**Wilson merkezi terminali (WCT) ve 8 bağımsız kanal.** Göğüs derivasyonları ($V_1\\text{–}V_6$), göğüs elektrotunun potansiyelini kalbin merkezine yakın sanal bir referans olan **WCT**'ye göre ölçer:

$$\\text{WCT} = \\frac{RA + LA + LL}{3}, \\qquad V_k = \\phi_{V_k} - \\text{WCT}$$

12 derivasyonun yalnızca **8 tanesi** ($D_I, D_{II}, V_1\\text{–}V_6$) bağımsızdır; kalan 4'ü ($D_{III}$ ile artırılmış ekstremite derivasyonları **aVR, aVL, aVF**) bunlardan cebirle türetilir. Bu nedenle 8 kanallı bir AFE (ör. ADS1298) 12 derivasyonun tamamını verebilir.

**Kalbin elektriksel vektörü.** Kalbin anlık toplam elektriksel etkinliği bir $\\vec{M}$ vektörüyle temsil edilir. Bir derivasyon ekseninde görülen gerilim, vektörün o eksene izdüşümüdür:

$$V \\approx |M| \\cos\\theta$$

Vektör eksene paralel ($\\theta = 0^\\circ$) ise en büyük pozitif tepe, eksene **dik ($\\theta = 90^\\circ$)** ise $\\cos 90^\\circ = 0$ olduğundan **yaklaşık sıfır** gerilim görülür.

> **Çözümlü örnek:** $RA = -0{,}3\\text{ mV}$, $LA = +0{,}2\\text{ mV}$, $LL = +0{,}9\\text{ mV}$ ve göğüs elektrotu $\\phi_{V_4} = +1{,}0\\text{ mV}$ ise $D_I, D_{II}, D_{III}$, WCT ve $V_4$ nedir?
>
> 1. $D_I = 0{,}2 - (-0{,}3) = +0{,}5\\text{ mV}$, $D_{II} = 0{,}9 - (-0{,}3) = +1{,}2\\text{ mV}$, $D_{III} = 0{,}9 - 0{,}2 = +0{,}7\\text{ mV}$ (sınama: $0{,}5 + 0{,}7 = 1{,}2\\text{ mV}$).
> 2. $\\text{WCT} = (-0{,}3 + 0{,}2 + 0{,}9)/3 \\approx 0{,}267\\text{ mV} \\Rightarrow V_4 = 1{,}0 - 0{,}267 = 0{,}733\\text{ mV}$.

> **Sık hata:** 12 derivasyon için 12 fiziksel elektrot gerektiğini sanmak ya da $V_1 - V_2$ çıkarırken eksi işaretli potansiyeli paranteze almayı unutmak ($0{,}55 - (-0{,}25) = 0{,}80\\text{ mV}$).
`),
      dene: ["te-u5-der-eksik", "te-u5-vek-60"],
    },
    {
      baslik: "EKG'de örnekleme, ADC çözünürlüğü, ENOB ve ön uç",
      metin: md(`
**Neden önemli?** Teorik Nyquist sınırında örnekleme yapmak pratikte yetmez ve nominal "24 bit" yazan bir ADC gerçekte 24 bit çözünürlük vermez; gerçek donanım sınırlarını bilmek gerekir.

**İki ayrıklaştırma ekseni ve geçiş alanı.** **Örnekleme** ($f_s$, örnekleme periyodu $T_s = 1/f_s$) **zamanı**, **kuantalama** ($N$ bit) **genliği** ayrıklaştırır; biri yetersizken diğerini artırmak sorunu çözmez. Ayrıca düşük hızla alınmış bir EKG'yi sonradan yüksek hıza **interpole etmek** eğriyi pürüzsüzleştirir ama **yeni fizyolojik bilgi eklemez**.

Gerçek analog alçak geçiren filtreler kesim frekansında aniden sıfıra düşemez; durdurma bandına inmek için sonlu bir **geçiş alanına** ihtiyaç duyar:

$$\\text{Geçiş alanı} = \\frac{f_s}{2} - f_{\\text{üst}}$$

Örneğin $0{,}05\\text{–}150\\text{ Hz}$ tanısal bantta $f_s = 300\\text{ örnek/s}$ seçilirse $f_s/2 = 150\\text{ Hz}$ olur ve geçiş alanı **sıfır** kalır (fiziksel olarak kurulamayan sonsuz dik filtre gerekir); bu yüzden $500$ veya $1000\\text{ örnek/s}$ seçilir. Benzer biçimde $0{,}5\\text{–}40\\text{ Hz}$ ritim bandında $80\\text{ örnek/s}$ sınırda kalır.

**Hız QRS'i nasıl değiştirir?** QRS'in keskin kenarları yüksek frekans içerir; hız düşükse kenarlar kaybolur:

| Örnekleme hızı | QRS'in görünüşü | Kullanım |
|---|---|---|
| 50 örnek/s | Çok kötü, kenarlar kaybolur | Yetersiz |
| 100 örnek/s | Ritim görülür | Sınırlı |
| 250 örnek/s | İyi | Genel izleme |
| 500 örnek/s | Ayrıntılı | Tanısal kayıt örneği |

**ADC adımı, kodlama, RMS hata ve ENOB.** Tam ölçek aralığı $V_{FS}$ olan $N$ bitlik ADC'de adım büyüklüğü $q = V_{FS} / 2^N$ (ör. $12\\text{ bit}, 3{,}3\\text{ V} \\Rightarrow q = 3{,}3/4096 = 0{,}806\\text{ mV}$; $10\\text{ bit} \\Rightarrow 2^{10} = 1024$). Her seviye $N$ bitlik ikili koda çevrilir (ör. $V_{FS} = 8\\text{ V}, 3\\text{ bit} \\Rightarrow q = 1\\text{ V}$; $5{,}3\\text{ V}$ seviye 5'e düşer $\\to 101_2$). Kazanç $G$ olduğunda **girişe indirgenmiş adım** $q_{\\text{in}} = q / G$ olur.

Kazanç hiç verilmezse 1 mV'luk EKG, 3,3 V aralıklı ADC'de şu kadar adımla görünür:

| Bit | Adım $q$ | 1 mV kaç adım? |
|---|---|---|
| 8 | 12,9 mV | 0,078 (kaybolur) |
| 12 | 806 µV | 1,24 |
| 16 | 50,4 µV | 19,9 |
| 24 | 0,197 µV | 5084 |

İdeal ADC'de yuvarlama hatası $\\pm q/2$ aralığında düzgün dağıldığından **kuantalama hatasının RMS değeri**:

$$e_{\\text{rms}} = \\frac{q}{\\sqrt{12}} \\approx 0{,}289\\,q$$

Gerçek ADC'de devre gürültüsü ve bozunum **SINAD** (dB) ile ölçülür ve **etkin bit sayısı (ENOB)** şudur:

$$\\text{ENOB} = \\frac{\\text{SINAD} - 1{,}76}{6{,}02}$$

**EKG ön ucu, bütünleşik AFE ve güvenlik.** Bütünleşik EKG ölçüm zinciri: **elektrot → koruma → INA/PGA → analog filtre → ADC → sayısal işleme → kayıt** (PGA: programlanabilir kazançlı yükselteç). **Diferansiyel DC ofset** ortak mod gibi değil iki girişin farkına eklendiğinden **CMRR ile bastırılamaz**; düşük ilk kazanç + HPF + ikinci kazanç gerekir. Modern **ADS1298** yongası **8 eşzamanlı kanal**, PGA, **24 bit $\\Delta\\Sigma$ ADC**, WCT ve RLD'yi tek pakette birleştirir; mikrodenetleyiciyle **SPI** üzerinden haberleşir. Her kanalın **kendi ADC'si** vardır: içindeki MUX yalnızca kanalın giriş kaynağını seçer, kanalları sırayla tek ADC'ye bağlamaz. Yonga **galvanik izolasyon içermez**; veri izolatörü ve izole DC/DC dışarıdan eklenir. Son olarak, cihazın **pille çalışması hasta güvenliğini tek başına garanti etmez**; şarj, USB bağlantısı ve izolasyon bariyerinin kapasitansı kaçak akım yolu oluşturabilir.

> **Çözümlü örnek:** $1\\text{ mV}$ EKG tepesi $G = 100$ kazançtan geçip $12\\text{ bit}$, $0\\text{–}3{,}3\\text{ V}$ ADC'ye giriyor. ADC adımı $q$, çıkış tepesinin adım sayısı ve girişe indirgenmiş adım nedir?
>
> 1. $q = 3300\\text{ mV} / 4096 = 0{,}806\\text{ mV}$.
> 2. Çıkış tepesi $1 \\cdot 100 = 100\\text{ mV} \\Rightarrow 100 / 0{,}806 \\approx 124\\text{ adım}$.
> 3. Girişe indirgenmiş adım: $q_{\\text{in}} = 0{,}806\\text{ mV} / 100 = 8{,}06\\ \\mu\\text{V}$.

> **Sık hata:** "24 bit ADC" ifadesini gerçek etkin çözünürlük sanmak. 24 bit yalnız kod genişliğidir; gerçek gürültüsüz çözünürlüğü SINAD üzerinden hesaplanan **ENOB** belirler.
`),
      dene: ["te-u5-orn-gecis", "te-u5-adc-enob"],
    },
    {
      baslik: "Sayısal EKG işleme, HRV ve EKG sistem mimarileri",
      metin: md(`
**Neden önemli?** Sayısallaştırılmış EKG'den kalp hızı ve HRV çıkarmak için doğru QRS tespit adımlarını ve örnekleme hızını kullanmak, klinik ihtiyaca göre de doğru cihaz mimarisini seçmek gerekir.

**Örnek indeksinden kalp hızı.** Ayrık EKG kaydında ardışık R tepeleri $n_1$ ve $n_2$. örneklerde bulunmuşsa RR aralığı ve kalp hızı:

$$RR = \\frac{n_2 - n_1}{f_s}, \\qquad HR = \\frac{60}{RR}$$

Örnekleme hızı veri setine göre değişir (ör. **MIT-BIH kaydında $f_s = 360\\text{ örnek/s}$**).

**Pan–Tompkins QRS tespit zinciri.** En yaygın R tepesi bulma algoritması beş sırayla çalışır:

**Bant geçiren filtre → Türev → Kare alma → Pencere integrasyonu → Uyarlamalı eşik**

Bant geçiren filtre QRS'i öne çıkarır, türev dik eğimleri yakalar, kare alma tüm tepeleri pozitif yapıp büyükleri vurgular, pencere integrasyonu enerjiyi toplar ve uyarlamalı eşik R tepesi kararını verir.

**Artefaktlar ve HPF seçimi.** Kayıtta görülen $0{,}3\\text{ Hz}$'lik yavaş bir dalgalanma dakikada $18$ soluğa karşılık gelen **solunuma bağlı taban kaymasıdır** (şebeke $50\\text{ Hz}$, kas aktivitesi ise daha yüksek ve geniş banttadır). Taban kaymasını silmek için yüksek geçiren filtrenin kesimi $0{,}05\\text{ Hz}$'den $1\\text{ Hz}$'e çıkarılırsa yavaş değişen **ST bölümü bozulabilir**.

**HRV metrikleri (NN, SDNN, RMSSD).** Artefakt ve anormal atımlar ayıklandıktan sonra kalan normal atımlar arası sürelere **NN aralığı** denir:
- **SDNN:** Tüm kayıt boyunca NN aralıklarının **standart sapmasıdır** (toplam değişkenlik).
- **RMSSD:** Ardışık NN farklarının karekök ortalamasıdır (atımdan atıma kısa dönem değişkenlik):

$$\\text{RMSSD} = \\sqrt{\\frac{1}{N - 1}\\sum_{i=1}^{N-1}(NN_{i+1} - NN_i)^2}$$

**Makine öğrenmesi.** Aritmileri otomatik sınıflandırmak için **CNN, RNN ve Transformer** gibi derin öğrenme mimarileri kullanılır; yöntemler çoğunlukla MIT-BIH veri setinde karşılaştırılır.

**EKG sistem mimarileri.**
- **Klinik 12 derivasyonlu EKG:** Çok yönlü uzamsal bilgi verir ama birkaç saniyeliktir; günde bir iki kez olan seyrek çarpıntıları kaçırabilir.
- **Holter:** Saatler/günler boyunca kaydeder; seyrek çarpıntı ve ritim bozukluklarını yakalamaya uygundur.
- **Yama (patch) EKG:** Göğse yapışan az kanallı kayıt cihazıdır; **günler ya da haftalar** boyunca kaydeder. Temasın, enerjinin ve kaydın sürekliliği kritiktir.
- **Akıllı saat:** Yaklaşık **30 saniyelik** kayıt alır. Arka elektrot bir bilekte, karşı elin parmağı kurma koluna konduğunda **iki kol arasındaki farkı** ($D_I$ benzeri tek derivasyon) ölçer. Tek eksen ritim hakkında bilgi verir ama **12 derivasyonun uzamsal bilgisinin yerini tutmaz**. Ayrıca saatin **PPG sensörü** ışıkla periferik kan hacmini, EKG ise elektriksel gerilim farkını ölçer — ikisi farklı fiziksel büyüklüklerdir.

> **Çözümlü örnek:** Ardışık NN aralıkları $800, 830, 790\\text{ ms}$ ise RMSSD kaç ms'dir?
>
> 1. Ardışık farklar: $830 - 800 = +30\\text{ ms}$ ve $790 - 830 = -40\\text{ ms}$.
> 2. Kareleri: $30^2 = 900$, $(-40)^2 = 1600$; ortalaması $(900 + 1600)/2 = 1250$.
> 3. $\\text{RMSSD} = \\sqrt{1250} \\approx 35{,}4\\text{ ms}$.

> **Sık hata:** MIT-BIH kaydında $f_s$'yi alışkanlıkla $500\\text{ Hz}$ almak ya da akıllı saatteki PPG nabız ölçümünü EKG ile aynı fiziksel büyüklük sanmak.
`),
      dene: ["te-u5-hiz-ornek", "te-u5-pan"],
    },
  ],
  test: [
    "te-u5-iletim",
    "te-u5-dalga-st",
    "te-u5-kal-50",
    "te-u5-der-wct",
    "te-u5-vek-sifir",
    "te-u5-orn-ts",
    "te-u5-adc-rms",
    "te-u5-onuc-ads",
    "te-u5-rmssd",
    "te-u5-sis-saat",
    "te-u5-f-anormal",
    "te-u5-f-adim16",
    "te-u5-f-ads-izolasyon",
  ],
};
