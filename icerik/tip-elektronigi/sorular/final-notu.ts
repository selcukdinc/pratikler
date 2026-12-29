// "Final Sınavı Çalışma Notları"nda (11 bölüm) olup haftalık notlardan yazılan sorularda
// bulunmayan bilgiler. Bütün ünitelere dağılır; hepsi türetilmiştir.
import { finalNotu, type Soru } from "./yardimci.ts";

export const finalNotuSorulari: Soru[] = [
  ...finalNotu(2, "u2-emg", "1.4", [
    {
      id: "te-u2-f-protez", tip: "mcq", zorluk: 1,
      soru: "Kol protezinin, kullanıcının kasını kasmasıyla açılıp kapanması isteniyor. Denetim sinyali olarak hangisi kullanılır?",
      secenekler: ["EMG", "EEG", "EKG", "PPG", "EOG"], dogru: 0,
      aciklama: "**EMG** iskelet kasının elektriksel aktivitesidir; kas kasılınca büyür. Bu yüzden protez kontrolünde ve rehabilitasyon robotlarında kullanılır.",
    },
  ]),
  ...finalNotu(3, "u3-optik", "1.2", [
    {
      id: "te-u3-f-ppg-bant", tip: "mcq", zorluk: 2,
      soru: "PPG sinyalinin nabızla değişen (AC) bileşeni yaklaşık hangi frekans bandındadır?",
      secenekler: ["0,5–4 Hz", "0,05–150 Hz", "20–500 Hz", "50–150 Hz", "0,5–70 Hz"], dogru: 0,
      aciklama: "Bu bileşen kalp atımıyla aynı hızda değişir. 0,5 Hz dakikada 30, 4 Hz dakikada 240 atımdır; nabız bu aralığa sığar. DC bileşen ise doku, kemik ve venöz kandan gelir.",
    },
  ]),
  ...finalNotu(3, "u3-hata", "3.1", [
    {
      id: "te-u3-f-model", tip: "mcq", zorluk: 2,
      soru: "Gerçek bir sensörün çıkışı $y = Sx + b + n + \\delta_L + \\delta_T + \\delta_H + \\delta_D$ ile modelleniyor. $\\delta_D$ neyi gösterir?",
      secenekler: ["Kaymayı", "Hassasiyeti", "Nem etkisini", "Sıcaklık etkisini", "Doğrusalsızlığı"], dogru: 0,
      aciklama: "$\\delta_D$ **drift**, yani giriş sabitken çıkışın zamanla kaymasıdır. $S$ hassasiyet, $b$ sıfır noktası kayması, $n$ gürültü, $\\delta_L$ doğrusalsızlık, $\\delta_T$ sıcaklık, $\\delta_H$ nem etkisidir.",
    },
  ]),
  ...finalNotu(3, "u3-sicaklik", "3.3", [
    {
      id: "te-u3-f-pt100", tip: "num", zorluk: 2,
      soru: "Pt100 sensöründe 0 °C'deki direnç $R_0 = 100\\ \\Omega$, sıcaklık katsayısı $\\alpha = 3{,}85 \\times 10^{-3}$ /°C'dir. Sensör 40 °C'de kaç Ω gösterir?",
      bosluklar: [["115.4±0.1"]],
      aciklama: "$R(T) = R_0(1 + \\alpha T)$\n\n---\n\n$R = 100 \\cdot (1 + 0{,}00385 \\cdot 40) = 100 \\cdot 1{,}154 =$ **115,4 Ω**",
    },
    {
      id: "te-u3-f-pt100-ters", tip: "num", zorluk: 3,
      soru: "$R_0 = 100\\ \\Omega$ ve $\\alpha = 3{,}85 \\times 10^{-3}$ /°C olan bir Pt100'ün direnci 107,7 Ω ölçülüyor. Sıcaklık kaç °C'dir?",
      bosluklar: [["20±0.1"]],
      aciklama: "$R(T) = R_0(1 + \\alpha T)$ bağıntısından $T = \\dfrac{R/R_0 - 1}{\\alpha}$\n\n---\n\n$T = 0{,}077 / 0{,}00385 =$ **20 °C**",
    },
  ]),
  ...finalNotu(3, "u3-rezistif", "3.4", [
    {
      id: "te-u3-f-kopru", tip: "num", zorluk: 2,
      soru: "Tek kolunda strain gauge bulunan bir Wheatstone köprüsü 5 V ile besleniyor. $\\Delta R/R = 0{,}002$ olduğunda çıkış yaklaşık kaç mV olur?",
      bosluklar: [["2.5±0.01"]],
      aciklama: "$V_o \\approx \\dfrac{V_{exc}}{4} \\cdot \\dfrac{\\Delta R}{R}$\n\n---\n\n$V_o = 1{,}25 \\cdot 0{,}002 = 0{,}0025$ V = **2,5 mV**",
    },
    {
      id: "te-u3-f-kopru-tam", tip: "num", zorluk: 3,
      soru: "5 V ile beslenen bir Wheatstone köprüsünün dört kolu da aktif: ikisi gerilmeye, ikisi sıkışmaya doğru yerleştirilmiş. Her kolda $\\Delta R/R$ büyüklüğü 0,002 ise çıkış kaç mV olur?",
      bosluklar: [["10±0.05"]],
      aciklama: "Tek aktif kolda çıkış $\\dfrac{5}{4} \\cdot 0{,}002 = 2{,}5$ mV olurdu. Doğru yerleştirilmiş dört aktif kol hassasiyeti **4 katına** çıkarır: $4 \\cdot 2{,}5 =$ **10 mV**.",
    },
    {
      id: "te-u3-f-kopru-yon", tip: "tf", zorluk: 2,
      soru: "Wheatstone köprüsünün dört koluna da aktif strain gauge takmak, gauge'ler hangi yönde zorlanırsa zorlansın hassasiyeti dört katına çıkarır.",
      dogru: false,
      aciklama: "Yanlış. İki kol **gerilmeli**, iki kol **sıkışmalı** ve karşılıklı doğru yerlerde olmalıdır. Dördü de aynı yönde aynı miktarda değişirse etkiler birbirini götürür ve köprü dengede kalır.",
    },
  ]),
  ...finalNotu(3, "u3-kimyasal", "3.8", [
    {
      id: "te-u3-f-god", tip: "mcq", zorluk: 1,
      soru: "Elektrokimyasal glukoz sensöründe glukozu seçici olarak tepkimeye sokan enzim hangisidir?",
      secenekler: ["Glukoz oksidaz", "Hemoglobin", "Amilaz", "Lipaz", "Pepsin"], dogru: 0,
      aciklama: "**Glukoz oksidaz (GOD)** glukozun oksidasyonunu hızlandırır. Oluşan ürünlerin elektrottaki tepkimesi bir akım üretir.",
    },
    {
      id: "te-u3-f-god-akim", tip: "tf", zorluk: 1,
      soru: "Elektrokimyasal glukoz sensöründe ölçülen akım, glukoz konsantrasyonuyla orantılıdır.",
      dogru: true,
      aciklama: "Doğru. Glukoz arttıkça enzim tepkimesi ve onunla birlikte akım artar; konsantrasyon bu akımdan bulunur.",
    },
  ]),
  ...finalNotu(4, "u4-cmrr", "5.2", [
    {
      id: "te-u4-f-cmrr-eeg", tip: "num", zorluk: 3,
      soru: "50 µV'luk bir EEG ölçülürken elektrotlarda $V_{cm} = 1{,}5$ V, 50 Hz ortak mod gerilimi var. Çıkıştaki 50 Hz bileşeninin EEG'nin %1'ini geçmemesi için CMRR en az yaklaşık kaç dB olmalıdır?",
      bosluklar: [["130±1"]],
      aciklama: "Girişe indirgenmiş izin verilen hata: 50 µV'un %1'i = 0,5 µV\n\n---\n\nGereken oran: $1{,}5\\ \\text{V} / 0{,}5\\ \\mu\\text{V} = 3 \\times 10^6$\n\n---\n\n$20\\log_{10}(3 \\times 10^6) \\approx 129{,}5$, yani yaklaşık **130 dB**. Kazanç hem sinyali hem hatayı büyüttüğü için sonucu değiştirmez.",
    },
    {
      id: "te-u4-f-cmrr-acm", tip: "tf", zorluk: 2,
      soru: "Bir kuvvetlendiricinin yalnızca CMRR değeri (dB) biliniyorsa ortak mod kazancı $A_{cm}$ hesaplanabilir.",
      dogru: false,
      aciklama: "Yanlış. $A_{cm} = A_d / \\text{CMRR}$ olduğundan diferansiyel kazanç $A_d$ de bilinmelidir. CMRR yalnızca iki kazancın **oranıdır**.",
    },
  ]),
  ...finalNotu(4, "u4-ina", "6.2", [
    {
      id: "te-u4-f-ina-e24", tip: "mcq", zorluk: 3,
      soru: "INA128 ($G = 1 + 50\\ \\text{k}\\Omega / R_G$) ile 1 mV tepe sinyal, giriş aralığı ±2 V olan ADC'ye verilecek. Teorik $R_G$ 25,01 Ω çıkıyor. E24 dizisindeki 24 Ω ve 27 Ω'dan hangisi, neden seçilir?",
      secenekler: [
        "27 Ω; çıkış yaklaşık 1,85 V olur, sınır aşılmaz",
        "24 Ω; çıkış yaklaşık 1,85 V olur, sınır aşılmaz",
        "24 Ω; kazanç 2000'e daha yakın, sınır aşılmaz",
        "27 Ω; kazanç 2000'den büyük olur, sinyal güçlenir",
      ], dogru: 0,
      aciklama: "24 Ω ile $G \\approx 2084$ olur ve 1 mV tepe yaklaşık 2,084 V'a çıkar: ±2 V **aşılır**, tepe kırpılır.\n\n---\n\n27 Ω ile $G \\approx 1853$ ve çıkış yaklaşık **1,853 V** olur. 24 Ω hedefe daha yakındır (+%4,2'ye karşı −%7,4) ama önemli olan sınırı aşmamaktır.",
    },
  ]),
  ...finalNotu(4, "u4-filtre", "7", [
    {
      id: "te-u4-f-bpf", tip: "mcq", zorluk: 1,
      soru: "Tanısal EKG için 0,05–150 Hz bant geçiren filtre RC devrelerle nasıl kurulur?",
      secenekler: [
        "0,05 Hz HPF ile 150 Hz LPF seri bağlanır",
        "0,05 Hz LPF ile 150 Hz HPF seri bağlanır",
        "0,05 Hz ve 150 Hz iki LPF seri bağlanır",
        "150 Hz merkezli bir çentik filtre kullanılır",
      ], dogru: 0,
      aciklama: "HPF 0,05 Hz'in **altını**, LPF 150 Hz'in **üstünü** zayıflatır; arada kalan bant geçer. Yerleri değişirse iki filtre birlikte neredeyse her şeyi keser.",
    },
    {
      id: "te-u4-f-lpf50", tip: "mcq", zorluk: 2,
      soru: "Kesim frekansı 150 Hz olan birinci dereceden bir LPF, 50 Hz şebeke girişimini nasıl etkiler?",
      secenekler: ["Yaklaşık %95'ini geçirir", "Yaklaşık %70'ini geçirir", "Yaklaşık %33'ünü geçirir", "Tamamen bastırır"], dogru: 0,
      aciklama: "$|H| = \\dfrac{1}{\\sqrt{1 + (50/150)^2}} \\approx 0{,}949$. 50 Hz geçirme bandının **içindedir**, yani neredeyse olduğu gibi geçer. Şebeke girişimi çentik filtre ve DRL ile azaltılır.",
    },
    {
      id: "te-u4-f-fir", tip: "mcq", zorluk: 2,
      soru: "Hangisi dijital filtrenin analog filtreye göre üstünlüğüdür?",
      secenekler: [
        "FIR yapısıyla tam doğrusal faz elde edilebilmesi",
        "ADC'den önce aliasing'i önleyebilmesi",
        "Kırpılmış sinyali geri getirebilmesi",
        "İşlemci gücü gerektirmemesi",
      ], dogru: 0,
      aciklama: "Doğrusal fazda bütün frekanslar aynı süre gecikir, dalga biçimi bozulmaz; **FIR** filtre bunu sağlayabilir. Ayrıca katsayılar yazılımla değişir. Aliasing'i önlemek ise ADC'den önceki **analog** filtrenin işidir.",
    },
  ]),
  ...finalNotu(5, "u5-hucre", "2.1–2.2", [
    {
      id: "te-u5-f-sa60", tip: "mcq", zorluk: 2,
      soru: "SA düğüm hücresinin gerilimi yaklaşık hangi değerden kendiliğinden yükselmeye başlar?",
      secenekler: ["−60 mV", "−90 mV", "0 mV", "+30 mV", "−120 mV"], dogru: 0,
      aciklama: "SA düğümü yaklaşık **−60 mV**'tan yavaşça eşiğe yükselir. −90 mV, ventrikül hücresinin dinlenim gerilimidir.",
    },
    {
      id: "te-u5-f-plato", tip: "mcq", zorluk: 2,
      soru: "Ventrikül hücresinin aksiyon potansiyelindeki uzun platoda hangi iyonun akımı rol oynar?",
      secenekler: ["Ca²⁺", "Cl⁻", "Mg²⁺", "H⁺"], dogru: 0,
      aciklama: "Hızlı yükselişi Na⁺ girişi, platoyu **Ca²⁺ akımları**, repolarizasyonu K⁺ çıkışı oluşturur.",
    },
  ]),
  ...finalNotu(5, "u5-dalga", "2.5", [
    {
      id: "te-u5-f-qrs-sinir", tip: "mcq", zorluk: 1,
      soru: "Normal bir EKG'de QRS süresi hangi sınırın altındadır?",
      secenekler: ["120 ms", "40 ms", "200 ms", "350 ms", "440 ms"], dogru: 0,
      aciklama: "Normal QRS **120 ms'den kısadır**. 200 ms PR aralığının, 440 ms QT aralığının üst sınırıdır.",
    },
    {
      id: "te-u5-f-qt-sinir", tip: "mcq", zorluk: 1,
      soru: "Final çalışma notuna göre 350–440 ms hangi EKG süresinin normal aralığıdır?",
      secenekler: ["QT aralığı", "PR aralığı", "QRS süresi", "ST segmenti", "RR aralığı"], dogru: 0,
      aciklama: "**QT**, ventrikülün depolarizasyonunu ve repolarizasyonunu birlikte kapsadığı için uzundur. PR 120–200 ms, QRS < 120 ms, ST 80–120 ms, RR 600–1000 ms'dir.",
    },
    {
      id: "te-u5-f-rr-sinir", tip: "num", zorluk: 2,
      soru: "Normal RR aralığı 600–1000 ms'dir. Bu sınırlar hangi kalp hızlarına karşılık gelir?\n\n1. boşluk: 1000 ms için atım/dk\n\n2. boşluk: 600 ms için atım/dk",
      bosluklar: [["60"], ["100"]],
      aciklama: "$HR = 60/RR$ (RR saniye): $60/1 =$ **60** ve $60/0{,}6 =$ **100** atım/dk. RR uzadıkça kalp yavaşlar.",
    },
    {
      id: "te-u5-f-anormal", tip: "mcq", zorluk: 2,
      soru: "Bir kayıtta şu süreler ölçülüyor. Hangisi normal sınırların **dışındadır**?",
      secenekler: ["QRS = 150 ms", "PR = 160 ms", "QT = 400 ms", "ST = 100 ms", "RR = 800 ms"], dogru: 0,
      aciklama: "QRS 120 ms'den kısa olmalıdır; **150 ms** ventrikül aktivasyonunun geciktiğini gösterir. Öteki değerler sınırların içindedir: PR 120–200, QT 350–440, ST 80–120, RR 600–1000 ms.",
    },
  ]),
  ...finalNotu(5, "u5-ornekleme", "8.4", [
    {
      id: "te-u5-f-qrs50", tip: "mcq", zorluk: 2,
      soru: "EKG 50 örnek/s ile kaydedilirse QRS kompleksi neden kötü temsil edilir?",
      secenekler: [
        "Keskin kenarlarındaki yüksek frekanslar kaybolur",
        "Genliği ADC'nin giriş aralığını aşar",
        "Elektrot empedansı bu hızda yükselir",
        "Kuantalama adımı bu hızda büyür",
      ], dogru: 0,
      aciklama: "50 örnek/s ile yalnızca 25 Hz'in altı temsil edilir ve örnekler 20 ms arayla alınır; 80–120 ms süren QRS'e **4–6 örnek** düşer. Örnekleme hızı genliği ya da kuantalama adımını değiştirmez.",
    },
    {
      id: "te-u5-f-hiz-sec", tip: "mcq", zorluk: 1,
      soru: "Final çalışma notunda tanısal kayıt örneği olarak verilen örnekleme hızı hangisidir?",
      secenekler: ["500 örnek/s", "250 örnek/s", "100 örnek/s", "50 örnek/s"], dogru: 0,
      aciklama: "50 yetersiz, 100 sınırlı ritim izleme, 250 genel izleme için kabul edilebilir, **500** ise ayrıntılı morfoloji için verilir. 150 Hz bant için Nyquist sınırı 300'dür; 500, filtreye geçiş payı bırakır.",
    },
  ]),
  ...finalNotu(5, "u5-adc", "9.3", [
    {
      id: "te-u5-f-adim16", tip: "num", zorluk: 2,
      soru: "1 mV'luk EKG, **kazanç uygulanmadan** 0–3,3 V aralıklı 16 bit ADC'ye verilirse yaklaşık kaç adımla temsil edilir?",
      bosluklar: [["19.9±0.2"]],
      aciklama: "$q = 3{,}3 / 2^{16} \\approx 50{,}4\\ \\mu\\text{V}$\n\n---\n\n$1000 / 50{,}4 \\approx$ **19,9 adım**. Aynı koşulda 12 bitte 1,24, 24 bitte yaklaşık 5084 adım olur.",
    },
    {
      id: "te-u5-f-adim8", tip: "tf", zorluk: 2,
      soru: "3,3 V aralıklı 8 bit ADC, kazanç uygulanmamış 1 mV'luk EKG'yi en az bir adımla gösterebilir.",
      dogru: false,
      aciklama: "Yanlış. $q = 3{,}3/256 \\approx 12{,}9$ mV'tur; 1 mV yalnızca **0,078 adım** eder, yani kaybolur. Bu yüzden ADC'den önce kazanç gerekir.",
    },
  ]),
  ...finalNotu(5, "u5-onuc", "10.2", [
    {
      id: "te-u5-f-ads-izolasyon", tip: "tf", zorluk: 2,
      soru: "ADS1298 kullanılan bir EKG cihazında galvanik izolasyon yonganın içinde bulunduğu için ayrıca sağlanmasına gerek yoktur.",
      dogru: false,
      aciklama: "Yanlış. ADS1298 galvanik izolasyon **içermez**. Veri için izolasyon bariyeri, besleme için izole DC/DC dönüştürücü dışarıdan eklenir.",
    },
    {
      id: "te-u5-f-ads-mux", tip: "mcq", zorluk: 3,
      soru: "ADS1298'de sekiz kanalın **aynı anda** örneklenebilmesini sağlayan nedir?",
      secenekler: ["Her kanalın kendi ADC'sinin olması", "MUX'un kanalları hızla taraması", "SPI hattının hızlı olması", "Kazancın programlanabilmesi"], dogru: 0,
      aciklama: "Her kanalda **ayrı bir 24 bit ΔΣ ADC** vardır. Buradaki MUX yalnızca kanalın giriş kaynağını seçer; kanalları sırayla tek bir ADC'ye bağlamaz.",
    },
    {
      id: "te-u5-f-ads-spi", tip: "mcq", zorluk: 1,
      soru: "ADS1298'den veri okumak ve ayarlarını yazmak için hangi arayüz kullanılır?",
      secenekler: ["SPI", "HDMI", "USB", "Bluetooth", "Ethernet"], dogru: 0,
      aciklama: "ADS1298 mikrodenetleyiciyle **SPI** üzerinden haberleşir: hem örnekler okunur hem de kazanç gibi ayarlar yazılır.",
    },
  ]),
  ...finalNotu(5, "u5-isleme", "11.4", [
    {
      id: "te-u5-f-derin", tip: "mcq", zorluk: 1,
      soru: "EKG'den otomatik aritmi tespitinde kullanılan derin öğrenme yöntemi hangisidir?",
      secenekler: ["CNN", "SDNN", "RMSSD", "SINAD", "CMRR"], dogru: 0,
      aciklama: "**CNN**, RNN ve Transformer derin öğrenme mimarileridir; genellikle MIT-BIH veri setiyle karşılaştırılır. SDNN ve RMSSD kalp hızı değişkenliği ölçüsüdür; adları benzer ama sinir ağı değildir.",
    },
  ]),
  ...finalNotu(5, "u5-sistem", "2.10", [
    {
      id: "te-u5-f-yama", tip: "mcq", zorluk: 2,
      soru: "Hastanın ritmi, az kanallı bir cihazla **günler ya da haftalar** boyunca kesintisiz izlenecek. En uygun sistem hangisidir?",
      secenekler: ["Yama EKG", "Klinik EKG", "Akıllı saat", "Pulse oksimetre"], dogru: 0,
      aciklama: "**Yama (patch) EKG** göğse yapışır ve günler, haftalar boyunca kaydeder; bu yüzden enerji tüketimi ve temasın sürekliliği kritiktir. Klinik EKG kısa sürer, akıllı saat yaklaşık 30 saniye kaydeder.",
    },
    {
      id: "te-u5-f-saat30", tip: "mcq", zorluk: 1,
      soru: "Akıllı saatle alınan tek derivasyonlu EKG kaydı yaklaşık ne kadar sürer?",
      secenekler: ["30 saniye", "1 saniye", "30 dakika", "24 saat"], dogru: 0,
      aciklama: "Kişi iki temas noktasına dokunduğu sürece, yaklaşık **30 saniye** kayıt alınır. Hızlı tarama içindir; seyrek ritim bozukluklarını kaçırabilir.",
    },
  ]),
];
