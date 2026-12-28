import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  baslik: "Fizyolojik Sinyaller ve Biyomedikal Ölçüm Sistemleri",
  ozet: "Tıp elektroniğinin kapsamı, fizyolojik sinyallerin sınıflandırılması, measurand, ölçüm zinciri, AFE, DAQ, örnekleme, gürültü/SNR ve hasta güvenliği.",
  bolumler: [
    {
      baslik: "Tıp elektroniği ve fizyolojik sinyaller",
      metin: md(`
**Neden önemli?** Bir tıbbi cihazı tasarlamadan önce hangi biyolojik işareti ölçtüğünü, genliğinin ne kadar küçük olduğunu ve hangi frekanslarda değiştiğini bilmezsen yükselteç de filtre de yanlış seçilir.

**Tıp elektroniği**, fizyolojik süreçlerin **ölçülmesi, izlenmesi, tanıya destek ve tedavi** amacıyla elektronik sistemlerin kullanıldığı **disiplinler arası** bir alandır (elektronik, sinyal işleme ve fizyoloji birlikte çalışır). Tarihsel olarak ilk ölçüm ve kayıt cihazlarından görüntüleme, tedavi ve giyilebilir sistemlerle sürekli fizyolojik izlemeye doğru gelişmiştir. Dönem boyunca her cihazda dört soruya dönülür: *ne ölçüyoruz, nasıl algılıyoruz, nasıl işliyoruz ve bunu nasıl güvenli biçimde gerçekleştiriyoruz?*

**Fizyolojik sinyal ve biosignal.** Canlı sistemdeki bir süreçten (kalp, beyin, kas vb.) doğan, zamanla ya da başka bir bağımsız değişkenle değişen ve o süreç hakkında **bilgi taşıyan** ölçülebilir büyüklüğe **fizyolojik sinyal** denir; amaç yalnızca sinyali kaydetmek değil, taşıdığı fizyolojik bilgiyi çıkarmaktır. **Biosignal** (biyosinyal) terimi canlı organizmadan elde edilen her türlü biyolojik işareti kapsayan **daha geniş** bir şemsiyedir; günlük kullanımda iki terim sıkça birbirinin yerine geçer.

**Beş sinyal türü.** Vücuttaki fizyolojik süreçler beş temel büyüklük türünde gözlenir ve sinyalin kaynağı kullanılacak sensörü doğrudan belirler:

| Sinyal türü | Dayandığı süreç / örnekler | Tipik algılayıcı |
|---|---|---|
| **Biyoelektriksel** | Uyarılabilir hücre ve dokuların aktivitesi (EKG, EEG, EMG, EOG) | Elektrot |
| **Biyomekanik** | Kan basıncı, kuvvet, hareket, solunum, kan akışı | Basınç / uzama sensörü |
| **Biyotermal** | Vücut sıcaklığı değişimleri | Termistör / RTD |
| **Biyooptik** | Işığın dokuyla etkileşimi (PPG, $\\text{SpO}_2$) | Fotodedektör |
| **Biyokimyasal** | İyon ve molekül derişimi (pH, $\\text{O}_2$, glikoz) | Elektrokimyasal sensör |

**Genlik ve frekans neden tasarım belirler?** $1\\text{ mV} = 1000\\ \\mu\\text{V}$'tur. Biyoelektriksel sinyaller milivolt ve mikrovolt düzeyinde olduğu için kuvvetlendirme ve gürültüden ayırma şarttır. Frekans bandı ise dokunun elektriksel değişim hızını yansıtır ve **yükselteç, filtre ve veri toplama sisteminin** parametrelerini belirler (1–2. hafta özet tablosu):

| Sinyal | Tipik genlik | Yaklaşık frekans aralığı | Fizyolojik neden |
|---|---|---|---|
| **EEG** (beyin) | $10\\text{–}100\\ \\mu\\text{V}$ | $0{,}5\\text{–}100\\text{ Hz}$ | En düşük genlik; kafatasından geçerken zayıflar |
| **EKG** (kalp) | $0{,}5\\text{–}4\\text{ mV}$ | $0{,}05\\text{–}150\\text{ Hz}$ | Yavaş ST değişimleri + keskin QRS tepeleri |
| **EMG** (kas) | $50\\ \\mu\\text{V}\\text{–}5\\text{ mV}$ | $10\\text{–}500\\text{ Hz}$ | Çok sayıda kas lifinin hızlı ve asenkron ateşlenmesi (en geniş bant) |

> **Çözümlü örnek:** EKG, EEG ve EMG sinyalleri için tek bir ön uç tasarlıyorsun. En yüksek kazanç hangisine, en yüksek üst kesim frekansı hangisine gerekir?
>
> 1. Genlikleri karşılaştır: EEG ($10\\text{–}100\\ \\mu\\text{V}$) en küçüktür → **en yüksek kazanç EEG** için gerekir.
> 2. Üst frekans sınırlarını karşılaştır: EMG ($500\\text{ Hz}$) en yükseğe uzanır → **en yüksek üst kesim frekansı EMG** için gerekir.

> **Sık hata:** İlaç etken maddesi sentezini tıp elektroniği saymak ya da "biosignal" terimini fizyolojik sinyalden daha dar sanmak. İlaç sentezi kimya/eczacılık işidir; biosignal ise fizyolojik sinyali de içine alan daha geniş kavramdır.
`),
      dene: ["te-u1-sinif-ppg", "te-u1-genlik-ekg-frekans"],
    },
    {
      baslik: "Measurand, insan–enstrümantasyon sistemi ve ölçüm zinciri",
      metin: md(`
**Neden önemli?** Ölçmek istediğin gerçek büyüklükle ekranda gördüğün dalgayı karıştırırsan sensör seçimini ve ön uç devresini yanlış kurarsın.

**Measurand (ölçülen büyüklük)**, ölçüm sisteminin belirlemeyi amaçladığı fiziksel, kimyasal ya da biyolojik büyüklüktür. Doğru tanımlanması sensör seçimini, ölçüm aralığını ve hassasiyeti belirler:

- **EKG'de measurand:** vücut yüzeyindeki biyopotansiyel farkıdır (ekrandaki dalga ölçüm sonucudur, measurand değildir).
- **Glikoz ölçümünde:** kimyasal derişim **elektrokimyasal sensör çıkışı** olarak alınır.
- **Sıcaklıkta:** termistörün **direnç değişimi** okunur.

**İnsan–enstrümantasyon sistemi.** Biyomedikal ölçümde insan yalnızca pasif bir kaynak değildir; deri empedansı, hareket ve biyolojik geri besleme nedeniyle **bütün sistemin aktif bir parçasıdır**. Sistemin ana bileşenleri şunlardır:

- **İnsan (hasta):** fizyolojik büyüklüğün kaynağı ve sistemin parçası.
- **Sensör / elektrot:** measurand ile elektronik sistem arasındaki arayüz.
- **Ölçüm sistemi:** sinyali koşullandırır, sayısallaştırır, işler ve çıkış üretir.
- **Çevre:** ölçümü bozabilecek **girişim ve artefaktların kaynağı** olabilir (şebeke hattı, ortam ışığı, sıcaklık).
- **Geri besleme (gerektiğinde):** hastaya veya sisteme uyarı/kontrol sağlar.

**Dönüştürücü, sensör ve elektrot.** **Dönüştürücü (transducer)** bir enerji ya da fiziksel büyüklük biçimini başka bir biçime çevirir. **Sensör** ise ölçülen büyüklüğe duyarlı olup bilgi taşıyan çıkış verir (ör. termistör sıcaklığı direnç değişimine, fotodedektör ışığı akım/gerilime çevirir). **Elektrotun** özel bir görevi vardır: vücut sıvılarında akımı $\\text{Na}^+, \\text{K}^+, \\text{Cl}^-$ iyonları, kablolarda ise elektronlar taşır; elektrot **iyonik iletim ile elektron iletimi arasında arayüz** kurar.

**Ölçüm zinciri ve AFE.** Bir EKG cihazında sinyalin izlediği yol şudur:

$$\\text{Elektrot} \\longrightarrow \\text{Analog işlemler (AFE)} \\longrightarrow \\text{ADC} \\longrightarrow \\text{Sayısal bölüm}$$

Elektrottan gelen sinyal mV/$\\mu$V düzeyinde, gürültülü ve DC ofsetli olduğu için ADC'ye doğrudan uygulanamaz. **Analog ön uç (AFE)**, bu sinyali ADC'ye uygun hale getiren bölümdür. Burada yapılan **sinyal koşullamanın** iki temel işlemi **kuvvetlendirme** ve analog **filtreleme**dir.

> **Çözümlü örnek:** Bir sıcaklık ölçümünde termistör kullanılıyor. Measurand, sensör çıktısı ve AFE'nin görevi nedir?
>
> 1. Measurand: vücut sıcaklığıdır.
> 2. Termistör çıktısı: sıcaklıkla değişen **direnç değişimi**dir.
> 3. AFE bu direnç değişimini gerilime çevirir, kuvvetlendirir ve yüksek frekanslı gürültüyü filtreleyip ADC'ye hazırlar.

> **Sık hata:** ADC'yi analog işlemlerin önüne koymak. Sinyal önce analog tarafta kuvvetlendirilip filtrelenmeden ADC'ye girerse hem çok küçük kalır hem de yüksek frekanslı gürültüler sayısallaştırmayı bozar.
`),
      dene: ["te-u1-measurand-ekg", "te-u1-elektrot"],
    },
    {
      baslik: "Veri toplama, örnekleme, filtre eğimi ve temel örnekler",
      metin: md(`
**Neden önemli?** Analog sinyal sayısala çevrilirken yanlış hız veya yetersiz bit seçilirse kaybedilen bilgi sonradan hiçbir yazılımla geri getirilemez.

**Veri toplama sistemi (DAQ)**, sensörden gelen analog sinyalin **koşullandırılması, örneklenmesi, sayısallaştırılması ve işlemciye/bilgisayara aktarılması** süreçlerinin tamamını kapsar.

**Kuantalama aralığı.** $N$ bitlik bir ADC, giriş gerilim aralığı $V$'yi $2^N$ basamağa böler. Ayırt edebileceği en küçük gerilim adımı olan **kuantalama aralığı** şudur:

$$\\delta = \\frac{V}{2^N}$$

**Nyquist ölçütü ve aliasing (örtüşme).** Bir sinyalin örneklerden bozulmadan geri elde edilebilmesi için örnekleme frekansı $f_s$, sinyalde bulunan **en yüksek frekansın en az iki katı** olmalıdır ($f_s \\ge 2 f_{\\max}$). Bu sınırın altında örnekleme yapılırsa yüksek frekanslı bileşenler daha düşük sahte frekanslar gibi görünür; buna **aliasing (örtüşme)** denir. Aliasing bir kez oluştuğunda sayısal verinin içine yerleşir ve **hiçbir sayısal işlemle düzeltilemez**. Önlem, ADC'den önce analog **alçak geçiren (anti-aliasing) filtre** kullanmak ve yeterince yüksek $f_s$ seçmektir.

**Filtre derecesi ve zayıflatma eğimi.** Frekansın 10 kat artmasına bir **dekad** denir. Alçak geçiren bir filtrenin kesim frekansının çok üzerinde sinyali ne kadar dik bastırdığını derecesi (kutup sayısı $n$) belirler: her kutup eğime **20 dB/dekad** ekler. Yani $n$. dereceden bir filtrenin eğimi $20n\\text{ dB/dekad}$ olur (ör. 2. derece = 40 dB/dekad, 4. derece = 80 dB/dekad).

**İki temel uygulama: Kalp hızı ve PPG / $\\text{SpO}_2$.**
- **Kalp hızı (HR):** EKG'de ardışık iki R tepesi arasındaki süreye **RR aralığı** (saniye) denir. Bir dakika 60 saniye olduğundan:

$$HR\\text{ (bpm)} = \\frac{60}{RR\\text{ (s)}}, \\qquad RR\\text{ (s)} = \\frac{60}{HR\\text{ (bpm)}}$$

- **Fotopletismografi (PPG):** Dokudaki **kan hacmi değişimlerine bağlı** olarak iletilen veya yansıyan ışık şiddetindeki değişimi algılayan optik yöntemdir.
- **$\\text{SpO}_2$:** Pulse oksimetre, kırmızı ve kızılötesi ışığın oksijenli ve oksijensiz hemoglobin tarafından farklı soğurulmasından yararlanarak periferik kılcal damar oksijen **satürasyonunu** (doygunluğunu) yüzde olarak kestirir.

> **Çözümlü örnek:** Ardışık R tepeleri arası $RR = 0{,}8\\text{ s}$ olan bir EKG'de kalp hızı kaç bpm'dir? Ayrıca 0–5 V aralıklı 8 bitlik bir ADC'nin kuantalama aralığı nedir?
>
> 1. $HR = 60 / 0{,}8 = 75\\text{ bpm}$.
> 2. 8 bit $2^8 = 256$ seviye verir: $\\delta = 5 / 256 \\approx 0{,}0195\\text{ V}$.

> **Sık hata:** Aliasing oluştuğunda "sayısal alçak geçiren filtreyle temizlerim" diye düşünmek. Sayısal filtre sahte frekansı gerçek sinyalden ayıramaz; koruma her zaman ADC'den önce analog tarafta yapılır.
`),
      dene: ["te-u1-k-kuantalama", "te-u1-hr-ters"],
    },
    {
      baslik: "Gürültü, artefakt, SNR ve hasta güvenliği",
      metin: md(`
**Neden önemli?** Biyosinyaller çok küçük olduğu için gürültü ve artefakt kolayca sinyali bastırır; üstelik ölçüm cihazı doğrudan insana bağlı olduğu için küçük bir kaçak akım bile hayati tehlike yaratabilir.

**Gürültü $\\ne$ artefakt.** İki terim sık karıştırılır ama farklıdır:
- **Gürültü (noise):** Ölçüm sistemine eklenen istenmeyen rastlantısal ya da elektriksel bileşendir (ör. dirençlerin ısıl gürültüsü, yükselteç gürültüsü).
- **Artefakt:** Hedef fizyolojik süreçten kaynaklanmayan ama kayıtta görülen bozucu bileşendir (ör. hastanın hareketi, elektrotun kayması, solunum).

Biyomedikal sinyaller düşük genlikli ve değişken olduğundan fizyolojik, çevresel ve elektronik bozucu etkiler altında güvenilir bilgi çıkarmak temel zorluktur.

**Sinyal-gürültü oranı (SNR).** İşaret gücünün ($P_s$) gürültü gücüne ($P_n$) oranıdır ve desibel (dB) ile verilir:

$$\\text{SNR (dB)} = 10\\log_{10}\\!\\left(\\frac{P_s}{P_n}\\right) = 20\\log_{10}\\!\\left(\\frac{V_{s,\\text{rms}}}{V_{n,\\text{rms}}}\\right)$$

Neden gerilimde katsayı 20'dir? Çünkü elektriksel güç gerilimin karesiyle orantılıdır ($P \\propto V_{\\text{rms}}^2$); logaritmadaki kare öne $2 \\times 10 = 20$ olarak iner. $0\\text{ dB}$ sinyal ile gürültünün eşit olduğu, $-20\\text{ dB}$ sinyalin gürültünün onda biri olduğu durumdur.

**Elektronik gürültü ve bant genişliği.** İki temel elektronik gürültü vardır:
- **Isıl (Johnson) gürültü:** Dirençteki elektronların rastgele termal hareketinden doğar:

$$V_J = \\sqrt{4kTRB}$$

Burada $k$ Boltzmann sabiti, $T$ mutlak sıcaklık (Kelvin), $R$ direnç ve $B$ bant genişliğidir.
- **Saçma (shot) gürültüsü:** Yük taşıyıcılarının ayrık yapısından doğar.

Her ikisi de enerjisi tüm frekanslara yayılmış **beyaz gürültü** özelliği gösterir; bu yüzden göreli olarak $\\text{V}/\\sqrt{\\text{Hz}}$ ile ifade edilir ve toplam gürültü bant genişliği $B$'nin kareköküyle ($\\sqrt{B}$) artar. Sistemi gereğinden geniş bantlı yapmak gürültüyü gereksiz yere büyütür.

**Hasta güvenliği.** Tıbbi elektronik sistemlerde elektriksel güvenlik sıradan cihazlardan çok daha kritiktir; çünkü sistem hasta ile doğrudan elektriksel temas kurar, biyopotansiyel elektrotları vücuda bağlanır ve küçük sinyaller ölçülürken güvenlikten ödün verilemez. Arıza ve **kaçak akım** durumları tasarımda mutlaka ele alınmalıdır; çok küçük akımlar bile kalp çevresinde ritim bozukluğu riski doğurur.

> **Çözümlü örnek:** Bir ölçümde $V_{s,\\text{rms}} = 10\\,V_{n,\\text{rms}}$ ise SNR kaç dB'dir? Sistemin bant genişliği $B$ 4 katına çıkarsa ısıl gürültü gerilimi nasıl değişir?
>
> 1. $\\text{SNR} = 20\\log_{10}(10) = 20\\text{ dB}$.
> 2. $V_J \\propto \\sqrt{B}$ olduğundan bant genişliği 4 katına çıkınca $V_J$ yalnızca $\\sqrt{4} = 2$ katına çıkar.

> **Dikkat:** "Tıbbi cihaz pille çalışıyorsa elektriksel güvenlik riski yoktur" varsayımı yanlıştır. Arıza, şarj bağlantısı ve kaçak akım yolları her tıbbi cihazda ayrıca değerlendirilir.
`),
      dene: ["te-u1-k-snr", "te-u1-k-johnson"],
    },
  ],
  test: [
    "te-u1-tanim",
    "te-u1-biosignal",
    "te-u1-genlik-eeg",
    "te-u1-zincir-sira",
    "te-u1-k-filtre-egim",
    "te-u1-hr",
    "te-u1-artefakt",
    "te-u1-guvenlik",
  ],
};
