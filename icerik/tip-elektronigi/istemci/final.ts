// Final sayfasının konu listesi: içerik tekrarlanmaz, derslere ve sorulara yönlendirir.
// hafta: ünite, bolum: dersteki bölümün sırası (0'dan)
export const FINAL = {
  giris:
    "Konular final çalışma notunun 11 bölümünden gelir. Elimizde çıkmış sınav olmadığı için sıralama bizimdir: önce notta çözümlü örneği bulunan hesap konuları, sonra bilgi konuları. Sınavda ne çıkacağını göstermez.",
  konular: [
    { baslik: "CMRR ve DRL", neden: "Ortak mod hatası, gereken CMRR ve desibel dönüşümü aynı soruda birleşebilir.", hafta: 4, bolum: 1, kavramlar: ["u4-cmrr"] },
    { baslik: "INA kazancı, RG seçimi ve DC ofset", neden: "Kazancı bulmak yetmez; seçilen dirençle çıkışın sınırı aşıp aşmadığına da bakılır.", hafta: 4, bolum: 2, kavramlar: ["u4-ina", "u4-ofset"] },
    { baslik: "Elektrot yüklemesi ve empedans dengesizliği", neden: "Gerilim bölücüyle hata yüzdesi ve gereken giriş empedansı hesaplanır.", hafta: 4, bolum: 0, kavramlar: ["u4-yukleme", "u4-dengesizlik"] },
    { baslik: "Örnekleme, Nyquist ve aliasing", neden: "Yanlış hızda örneklenen işaretin hangi frekansta görüneceği elle bulunur.", hafta: 4, bolum: 4, kavramlar: ["u4-ornekleme", "u4-adc"] },
    { baslik: "ADC adımı, kazanç ve ENOB", neden: "1 mV'luk EKG'nin kaç adım ettiği bit sayısına ve kazanca bağlıdır.", hafta: 5, bolum: 3, kavramlar: ["u5-adc"] },
    { baslik: "Derivasyonlar, WCT ve kalp vektörü", neden: "Elektrot gerilimlerinden DI, DII ve DIII hesaplanırken işaret hatası kolay yapılır.", hafta: 5, bolum: 2, kavramlar: ["u5-derivasyon", "u5-vektor"] },
    { baslik: "EKG kağıdı, kalibrasyon ve kalp hızı", neden: "Milimetreyi süreye ve gerilime çevirmek kısa bir hesaptır.", hafta: 5, bolum: 1, kavramlar: ["u5-kalibrasyon"] },
    { baslik: "Filtreler: LPF, HPF, BPF ve çentik", neden: "Kesim frekansı hesabı ile hangi filtrenin neyi giderdiği birlikte bilinmelidir.", hafta: 4, bolum: 3, kavramlar: ["u4-filtre"] },
    { baslik: "Köprü, strain gauge ve Pt100", neden: "Küçük direnç değişiminden gerilimi ya da sıcaklığı bulmak formülle çözülür.", hafta: 3, bolum: 2, kavramlar: ["u3-rezistif", "u3-sicaklik"] },
    { baslik: "Kalp hızı, HRV ve QRS tespiti", neden: "Örnek numaralarından kalp hızı bulunur; Pan–Tompkins adımlarının sırası bilinmelidir.", hafta: 5, bolum: 4, kavramlar: ["u5-isleme"] },
    { baslik: "EKG dalgaları ve normal süreler", neden: "PR, QRS, QT ve ST sınırları birbirine karışır; hangi dalganın neyi gösterdiğiyle birlikte öğren.", hafta: 5, bolum: 0, kavramlar: ["u5-dalga", "u2-ekg-dalga"] },
    { baslik: "Aksiyon potansiyeli ve iletim sistemi", neden: "SA düğümü ile ventrikül hücresinin farkı ve uyarının yolu EKG'nin temelidir.", hafta: 5, bolum: 0, kavramlar: ["u5-hucre"] },
    { baslik: "EKG için örnekleme hızı seçimi", neden: "Hızın QRS'i nasıl etkilediği ve filtreye kalan geçiş payı birlikte düşünülür.", hafta: 5, bolum: 3, kavramlar: ["u5-ornekleme"] },
    { baslik: "Ön uç, ADS1298 ve hasta güvenliği", neden: "ADS1298'in neyi içerdiği, izolasyonun ise neden dışarıda kaldığı sık karıştırılır.", hafta: 5, bolum: 3, kavramlar: ["u5-onuc", "u4-izolasyon"] },
    { baslik: "Sensörün hassasiyeti ve hataları", neden: "Doğruluk, kesinlik, çözünürlük ve drift benzer görünür ama farklı şeylerdir.", hafta: 3, bolum: 1, kavramlar: ["u3-statik", "u3-hata", "u3-kalibrasyon"] },
    { baslik: "Piezoelektrik, kapasitif ve glukoz sensörleri", neden: "Her sensörün neyi hangi büyüklüğe çevirdiği ayrı ayrı bilinmelidir.", hafta: 3, bolum: 2, kavramlar: ["u3-piezo", "u3-kapasitif", "u3-kimyasal"] },
    { baslik: "PPG ve pulse oksimetre", neden: "İki dalga boyunun nedeni ve AC ile DC bileşenin kaynağı bu konunun özüdür.", hafta: 3, bolum: 3, kavramlar: ["u3-optik"] },
    { baslik: "EEG dalgaları ve kaydı", neden: "Dalgaların bantları ve hangi durumda görüldükleri birlikte öğrenilir.", hafta: 2, bolum: 2, kavramlar: ["u2-eeg-dalga", "u2-eeg-temel"] },
    { baslik: "EMG'nin özellikleri ve kullanımı", neden: "EKG ve EEG'den daha geniş bandı, örnekleme hızını da etkiler.", hafta: 2, bolum: 3, kavramlar: ["u2-emg"] },
    { baslik: "EKG sistemlerinin karşılaştırması", neden: "Klinik EKG, Holter, yama ve akıllı saat hastanın durumuna göre seçilir.", hafta: 5, bolum: 4, kavramlar: ["u5-sistem"] },
    { baslik: "Measurand ve ölçüm zinciri", neden: "Zincirin blokları öteki bütün konuların çerçevesidir; hızlı bir tekrar yeter.", hafta: 1, bolum: 1, kavramlar: ["u1-measurand", "u1-zincir", "u1-genlik", "u1-sinif"] },
  ],
};
