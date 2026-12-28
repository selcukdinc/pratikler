// İş İngilizcesi Pratik (isingilizcesi.selcukdinc.dev): Business English /
// Electrical-Electronics dersi. Dersin haftalık konuşma soruları ve "target words"
// listeleri ile 26.10.2026 quizi (Grup A ve B, cevaplı). Quiz soruları aynen
// "Quiz" etiketiyle, geri kalanlar quizin beş kalıbıyla türetilmiştir. 6-14. üniteler final çalışma rehberinin hedef kelimelerinden
// yazıldı (sorular/hedef.ts).
import type { PratikMeta } from "../tipler.ts";

export const isIngilizcesi: PratikMeta = {
  id: "is-ingilizcesi",
  alt: "isingilizcesi",
  yol: "isingilizcesi",
  eskiAlan: true,
  ad: "İş İngilizcesi",
  digerAdlar: ["Business English", "İngilizce", "Mesleki İngilizce"],
  renk: "#26a69a",
  alan: "Dil",
  aciklama:
    "Elektrik-elektronik için İş İngilizcesi: elektrik motorları, elektrikli araçlar, gömülü sistemler ve IoT, güneş enerjisi, iş ilanları ve final konuları (güç elektroniğinden yapay zekâya 6-14. haftalar) üzerine quiz formatında sorular.",
  kaynakAdi: "dersin haftalık soruları, target word listeleri ve geçmiş quiz",
  kaynakAciklamasi:
    "Sorular dersin haftalık konuşma sorularına, her haftanın **target words** listesine ve 26.10.2026 tarihli quize dayanır; her soru etiketlidir:\n" +
    "- **Quiz**: 26.10.2026 quizinin (Grup A ve B) soruları, quizdeki haliyle ve cevap anahtarıyla.\n" +
    "- **Türetilmiş**: aynı hedef kelimelerden quizin beş kalıbıyla (anlamını seç, boşluğu doldur, paragrafa uymayan cümle, Türkçe ve İngilizce çeviri) ve haftalık sorulardan kendi cümlelerimizle yazılan yeni sorular.\n\n" +
    "Quizde iş ilanı ve başvuru kelimeleri de (requirements, responsibilities, preferred qualifications) sorulduğu için bunlar ayrı bir ünitede toplandı. 6-14. üniteler dersin aynı numaralı haftalarıdır (final kapsamı); dersin 5. haftası (sensors & measurement) finale girmediği için ünite olarak eklenmedi.",
  tanitim: {
    baslik: "İş İngilizcesi sorularını quiz formatında çöz",
    giris:
      "İş İngilizcesi Pratik, elektrik-elektronik öğrencileri için ücretsiz ve açık kaynaklı bir soru çalışma sitesi. Her ünitenin hedef kelimeleri quizdeki beş kalıpla sorulur: kelimenin anlamı, cümleyi tamamlayan kelime, paragrafa uymayan cümle, Türkçe ve İngilizce çeviri. Sorular ve şıklar her seferinde karışık gelir.",
    kitleler: [
      { baslik: "İş İngilizcesi dersini alan öğrenciler", metin: "Vize ve finalden önce geçmiş quizin sorularını ve aynı kalıpta türetilmiş yüzlerce soruyu çöz. Yanlış yaptıkların aralıklı tekrarla yeniden karşına çıkar." },
      { baslik: "Teknik İngilizce kelime dağarcığını geliştirmek isteyenler", metin: "Torque, inverter, firmware, irradiance gibi kelimeleri cümle içinde, Türkçe karşılıklarıyla birlikte pekiştir. Terimler sayfası bütün hedef kelimeleri bir arada gösterir." },
      { baslik: "Kısa sürede çok soru görmek isteyenler", metin: "Karma testte 10, 20, 30 ya da 50 soruluk bir test kur; her soruda şıkların yeri değişir, ezber değil anlayış sınanır." },
    ],
  },
  bagimsizlikNotu: "Bu site dersi veren öğretim elemanı ya da üniversite tarafından hazırlanmamıştır; türetilmiş sorular bağımsız olarak yazılmıştır.",
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: false,
  logo: "/logolar/is-ingilizcesi.svg",
  etiketler: [
    { id: "cikmis", ad: "Quiz", renk: "cikmis", gercek: true, aciklama: "26.10.2026 quizinde (Grup A ya da B) sorulmuş soru" },
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Hedef kelimelerden ve haftalık sorulardan quiz formatında türetilmiş yeni soru" },
  ],
  uniteler: [
    { no: 1, baslik: "Electric Motors & Motor Drives" },
    { no: 2, baslik: "Electric Vehicles & Charging Systems" },
    { no: 3, baslik: "Embedded Systems & IoT" },
    { no: 4, baslik: "Solar Energy Systems" },
    { no: 5, baslik: "Job Ads & Applications" },
    { no: 6, baslik: "Power Electronics" },
    { no: 7, baslik: "Battery Technologies" },
    { no: 8, baslik: "Wireless Communication Systems" },
    { no: 9, baslik: "Smart Grids" },
    { no: 10, baslik: "Industrial Automation & PLCs" },
    { no: 11, baslik: "Robotics" },
    { no: 12, baslik: "Cybersecurity in Industrial Control Systems" },
    { no: 13, baslik: "Biomedical Instrumentation" },
    { no: 14, baslik: "Artificial Intelligence in Electrical Engineering" },
  ],
  kavramlar: {
    // 1. ünite: Electric motors & motor drives
    "u1-motor": { ad: "Electric motor ve kullanım alanları" },
    "u1-drive": { ad: "Motor drive: neden gerekir, ne kontrol eder" },
    "u1-speed": { ad: "Speed control" },
    "u1-torque": { ad: "Torque" },
    "u1-acdc": { ad: "AC motor ve DC motor" },
    "u1-inverter": { ad: "Motor sürücüsünde inverter" },
    "u1-efficiency": { ad: "Motorlarda energy efficiency" },
    "u1-rotor-stator": { ad: "Rotor ve stator" },

    // 2. ünite: Electric vehicles & charging systems
    "u2-ev": { ad: "Electric vehicle (EV) ve yaygınlaşması" },
    "u2-charging": { ad: "Charging station, slow ve fast charging" },
    "u2-time": { ad: "Charging time ve kilowatt-hour (kWh)" },
    "u2-range": { ad: "Range" },
    "u2-battery": { ad: "Battery pack" },
    "u2-regen": { ad: "Regenerative braking" },
    "u2-connector": { ad: "Connector ve şarj istasyonundaki sorunlar" },
    "u2-obc": { ad: "On-board charger" },
    "u2-proscons": { ad: "EV'lerin avantaj ve dezavantajları, şarjın geleceği" },

    // 3. ünite: Embedded systems & IoT
    "u3-embedded": { ad: "Embedded system" },
    "u3-iot": { ad: "Internet of Things (IoT) ve smart device" },
    "u3-mcu": { ad: "Microcontroller" },
    "u3-sensor-actuator": { ad: "Sensor ve actuator" },
    "u3-firmware": { ad: "Firmware" },
    "u3-wireless": { ad: "Wireless connection ve IoT iletişimi" },
    "u3-realtime": { ad: "Real-time ve data" },
    "u3-risks": { ad: "Akıllı cihazların faydaları ve riskleri" },

    // 4. ünite: Solar energy systems
    "u4-panel": { ad: "Solar panel ve photovoltaic (PV) cell" },
    "u4-inverter": { ad: "Güneş sisteminde inverter" },
    "u4-grid": { ad: "Grid connection" },
    "u4-offgrid": { ad: "Off-grid" },
    "u4-renewable": { ad: "Renewable energy ve güneşin avantajları" },
    "u4-irradiance": { ad: "Irradiance ve hava koşulları" },
    "u4-efficiency": { ad: "Panel efficiency ve güneşin sınırlılıkları" },
    "u4-storage": { ad: "Energy storage" },
    "u4-farm": { ad: "Solar farm" },

    // 5. ünite: Job ads & applications (quizde sorulan iş ilanı kelimeleri)
    "u5-ilan": { ad: "İş ilanı: position, requirements, responsibilities, preferred qualifications" },
    "u5-basvuru": { ad: "Başvuru dili: meet the requirement, good fit, experience, improve" },

    // 6. ünite: Power Electronics
    "u6-donusum": { ad: "Converter, inverter ve rectifier" },
    "u6-buyukluk": { ad: "Voltage ve current" },
    "u6-anahtar": { ad: "Semiconductor, transistor ve switching frequency" },
    "u6-verim": { ad: "Efficiency ve heat dissipation" },

    // 7. ünite: Battery Technologies
    "u7-batarya": { ad: "Battery, lithium-ion ve energy density" },
    "u7-omur": { ad: "Capacity, charge cycle, voltage ve discharge" },
    "u7-guvenlik": { ad: "BMS ve thermal safety" },

    // 8. ünite: Wireless Communication Systems
    "u8-sinyal": { ad: "Signal, frequency ve interference" },
    "u8-donanim": { ad: "Antenna, transmitter ve receiver" },
    "u8-hiz": { ad: "Bandwidth ve data rate" },
    "u8-ag": { ad: "Wireless network ve 5G" },

    // 9. ünite: Smart Grids
    "u9-sebeke": { ad: "Smart grid ve power distribution" },
    "u9-olcum": { ad: "Smart meter ve real-time data" },
    "u9-denge": { ad: "Load balancing, demand response, grid stability ve blackout" },
    "u9-enerji": { ad: "Renewable energy ve energy efficiency" },

    // 10. ünite: Industrial Automation & PLCs
    "u10-otomasyon": { ad: "Automation, production line ve efficiency" },
    "u10-plc": { ad: "PLC ve ladder logic" },
    "u10-saha": { ad: "Sensor, actuator ve safety system" },
    "u10-dongu": { ad: "Control loop ve feedback" },

    // 11. ünite: Robotics
    "u11-robot": { ad: "Robot ve automation" },
    "u11-hareket": { ad: "Actuator, degrees of freedom ve path planning" },
    "u11-uc": { ad: "End effector ve gripper" },
    "u11-algi": { ad: "Sensor, controller ve precision" },

    // 12. ünite: Cybersecurity in Industrial Control Systems
    "u12-sistem": { ad: "SCADA ve network" },
    "u12-koruma": { ad: "Firewall, encryption, access control ve intrusion detection" },
    "u12-tehdit": { ad: "Threat, vulnerability ve malware" },

    // 13. ünite: Biomedical Instrumentation
    "u13-cihaz": { ad: "Biomedical device, patient monitoring ve medical imaging" },
    "u13-sinyal": { ad: "ECG, electrode, biosensor ve signal amplifier" },
    "u13-dogruluk": { ad: "Measurement accuracy, calibration ve safety" },

    // 14. ünite: Artificial Intelligence in Electrical Engineering
    "u14-ogrenme": { ad: "AI, machine learning ve neural network" },
    "u14-veri": { ad: "Training data, algorithm, model ve prediction" },
    "u14-uygulama": { ad: "Fault detection, optimization ve automation" },
  },
  terimler: [
    // 1. ünite
    { tr: "elektrik motoru", en: "electric motor", aciklama: "Elektrik enerjisini mekanik harekete (dönmeye) çeviren makine" },
    { tr: "motor sürücüsü", en: "motor drive", aciklama: "Motora verilen gücü ayarlayarak hızı ve torku kontrol eden elektronik birim" },
    { tr: "tork, döndürme momenti", en: "torque", aciklama: "Bir şeyi döndüren kuvvetin etkisi; motorun ne kadar güçlü çevirdiği" },
    { tr: "hız kontrolü", en: "speed control", aciklama: "Motorun ne kadar hızlı döndüğünü ayarlamak" },
    { tr: "AC motor", en: "AC motor", aciklama: "Alternatif akımla çalışan motor; fabrikalarda, pompalarda, fanlarda yaygın" },
    { tr: "DC motor", en: "DC motor", aciklama: "Doğru akımla (ör. bataryayla) çalışan motor; oyuncaklarda, küçük cihazlarda yaygın" },
    { tr: "evirici", en: "inverter", aciklama: "DC gücü AC güce çeviren cihaz; motor sürücülerinde ve güneş sistemlerinde kullanılır" },
    { tr: "verim", en: "efficiency", aciklama: "Alınan enerjinin ne kadarının işe yarar çıkışa dönüştüğü" },
    { tr: "rotor (dönen parça)", en: "rotor", aciklama: "Motorun dönen parçası" },
    { tr: "stator (duran parça)", en: "stator", aciklama: "Motorun sabit kalan, rotorun etrafındaki parçası" },
    { tr: "yük", en: "load", aciklama: "Motorun çevirmek zorunda olduğu iş ya da makine" },
    // 2. ünite
    { tr: "elektrikli araç", en: "electric vehicle (EV)", aciklama: "Yakıt yerine bataryadaki elektrikle, elektrik motoruyla giden araç" },
    { tr: "şarj istasyonu", en: "charging station", aciklama: "Elektrikli araçların şarj edildiği yer" },
    { tr: "hızlı şarj", en: "fast charging", aciklama: "Yüksek güçle (genellikle DC) kısa sürede şarj" },
    { tr: "menzil", en: "range", aciklama: "Aracın tek şarjla gidebileceği mesafe" },
    { tr: "batarya paketi", en: "battery pack", aciklama: "Araçtaki birçok hücreden oluşan büyük batarya" },
    { tr: "rejeneratif (geri kazanımlı) frenleme", en: "regenerative braking", aciklama: "Araç yavaşlarken enerjiyi geri kazanıp bataryaya gönderme" },
    { tr: "konnektör, şarj fişi", en: "connector", aciklama: "Şarj kablosunu araca bağlayan fiş" },
    { tr: "şarj süresi", en: "charging time", aciklama: "Bataryanın dolması için geçen süre" },
    { tr: "araç içi şarj cihazı", en: "on-board charger", aciklama: "Araca yerleşik, şebekeden gelen AC gücü batarya için dönüştüren şarj cihazı" },
    { tr: "kilovatsaat", en: "kilowatt-hour (kWh)", aciklama: "Enerji birimi; batarya kapasitesi ve tüketilen elektrik kWh ile ölçülür" },
    // 3. ünite
    { tr: "gömülü sistem", en: "embedded system", aciklama: "Bir cihazın içine yerleştirilmiş, tek bir işi yapan küçük bilgisayar sistemi" },
    { tr: "mikrodenetleyici", en: "microcontroller", aciklama: "İşlemci, bellek ve giriş-çıkışları tek yongada toplayan küçük bilgisayar" },
    { tr: "sensör, algılayıcı", en: "sensor", aciklama: "Sıcaklık, ışık, hareket gibi bir büyüklüğü ölçen parça" },
    { tr: "aygıt yazılımı, cihaz yazılımı", en: "firmware", aciklama: "Cihazın donanımında kayıtlı, onu çalıştıran yazılım" },
    { tr: "nesnelerin interneti", en: "Internet of Things (IoT)", aciklama: "Birbirine ve internete bağlanıp veri paylaşan günlük cihazlar" },
    { tr: "kablosuz bağlantı", en: "wireless connection", aciklama: "Wi-Fi, Bluetooth gibi kablo kullanmadan iletişim" },
    { tr: "gerçek zamanlı", en: "real-time", aciklama: "Olay olurken, gecikmeden" },
    { tr: "veri", en: "data", aciklama: "Ölçülen ya da toplanan bilgi" },
    { tr: "eyleyici, aktüatör", en: "actuator", aciklama: "Fiziksel bir hareket ya da eylem yapan parça (motor, valf, röle)" },
    { tr: "akıllı cihaz", en: "smart device", aciklama: "İnternete bağlanıp uzaktan kontrol edilebilen cihaz" },
    // 4. ünite
    { tr: "güneş paneli", en: "solar panel", aciklama: "Güneş ışığından elektrik üreten panel" },
    { tr: "fotovoltaik (PV) hücre", en: "photovoltaic (PV) cell", aciklama: "Güneş ışığını doğrudan elektriğe çeviren hücre" },
    { tr: "şebeke bağlantısı", en: "grid connection", aciklama: "Sistemin genel elektrik şebekesine bağlı olması" },
    { tr: "yenilenebilir enerji", en: "renewable energy", aciklama: "Güneş, rüzgâr gibi tükenmeyen kaynaklardan gelen enerji" },
    { tr: "ışınım", en: "irradiance", aciklama: "Bir yüzeye ulaşan güneş ışığının miktarı" },
    { tr: "enerji depolama", en: "energy storage", aciklama: "Üretilen enerjiyi sonra kullanmak için (ör. bataryada) saklama" },
    { tr: "güneş enerjisi santrali (güneş tarlası)", en: "solar farm", aciklama: "Çok sayıda panelden oluşan büyük güneş santrali" },
    { tr: "şebekeden bağımsız", en: "off-grid", aciklama: "Elektrik şebekesine bağlı olmadan çalışan" },
    // 5. ünite
    { tr: "iş ilanı", en: "job ad", aciklama: "Bir pozisyon için yayımlanan ilan" },
    { tr: "gereklilikler, aranan şartlar", en: "requirements", aciklama: "Pozisyon için mutlaka istenen beceri ve deneyimler" },
    { tr: "sorumluluklar", en: "responsibilities", aciklama: "Pozisyondaki kişinin yapacağı görevler" },
    { tr: "tercih sebebi olan nitelikler", en: "preferred qualifications", aciklama: "İşverenin olmasını istediği ek beceri ya da deneyim" },
    { tr: "başvuru sahibi, aday", en: "applicant / candidate", aciklama: "İşe başvuran kişi" },
    { tr: "ekip çalışması", en: "teamwork", aciklama: "Bir ekiple birlikte çalışabilme" },
    // 6. ünite
    { tr: "dönüştürücü", en: "converter", aciklama: "Elektrik enerjisinin biçimini ya da seviyesini değiştiren devrelerin genel adı" },
    { tr: "doğrultucu", en: "rectifier", aciklama: "AC'yi DC'ye çeviren devre" },
    { tr: "gerilim", en: "voltage", aciklama: "İki nokta arasındaki elektriksel potansiyel farkı (volt)" },
    { tr: "akım", en: "current", aciklama: "Elektrik yüklerinin akışı (amper)" },
    { tr: "anahtarlama frekansı", en: "switching frequency", aciklama: "Güç anahtarının saniyede kaç kez açılıp kapandığı" },
    { tr: "yarı iletken", en: "semiconductor", aciklama: "Silisyum gibi, iletkenliği kontrol edilebilen malzeme" },
    { tr: "transistör", en: "transistor", aciklama: "Anahtarlama ya da yükseltme yapan yarı iletken eleman" },
    { tr: "ısı dağıtımı", en: "heat dissipation", aciklama: "Devrede oluşan ısının çevreye aktarılması" },
    // 7. ünite
    { tr: "lityum iyon", en: "lithium-ion", aciklama: "Telefon ve elektrikli araçlarda yaygın, şarj edilebilir batarya kimyası" },
    { tr: "şarj döngüsü", en: "charge cycle", aciklama: "Bataryanın bir tam dolum kadar kullanılıp doldurulması" },
    { tr: "kapasite", en: "capacity", aciklama: "Bataryanın depolayabildiği toplam yük ya da enerji (Ah, Wh)" },
    { tr: "batarya yönetim sistemi", en: "battery management system (BMS)", aciklama: "Hücreleri izleyip koruyan elektronik" },
    { tr: "enerji yoğunluğu", en: "energy density", aciklama: "Birim kütle ya da hacim başına depolanan enerji" },
    { tr: "şarj edilebilir", en: "rechargeable", aciklama: "Tekrar doldurulup kullanılabilen" },
    { tr: "deşarj", en: "discharge", aciklama: "Bataryanın enerji vererek boşalması" },
    { tr: "ısıl güvenlik", en: "thermal safety", aciklama: "Aşırı ısınma ve ısıl kaçak risklerini önleme" },
    // 8. ünite
    { tr: "sinyal", en: "signal", aciklama: "Bilgi taşıyan elektriksel ya da elektromanyetik işaret" },
    { tr: "bant genişliği", en: "bandwidth", aciklama: "Bir kanalın kullandığı frekans aralığı" },
    { tr: "frekans", en: "frequency", aciklama: "Saniyedeki tekrar sayısı (hertz)" },
    { tr: "anten", en: "antenna", aciklama: "Elektromanyetik dalga gönderen ya da alan eleman" },
    { tr: "kablosuz ağ", en: "wireless network", aciklama: "Cihazların kablo kullanmadan haberleştiği ağ" },
    { tr: "girişim", en: "interference", aciklama: "İstenmeyen sinyallerin iletişimi bozması" },
    { tr: "verici", en: "transmitter", aciklama: "Sinyali gönderen birim" },
    { tr: "alıcı", en: "receiver", aciklama: "Sinyali alan birim" },
    { tr: "veri hızı", en: "data rate", aciklama: "Saniyede aktarılan veri miktarı (bit/s)" },
    // 9. ünite
    { tr: "akıllı şebeke", en: "smart grid", aciklama: "Dijital ölçüm, haberleşme ve kontrolle yönetilen elektrik şebekesi" },
    { tr: "akıllı sayaç", en: "smart meter", aciklama: "Tüketimi ölçüp kendiliğinden ileten sayaç" },
    { tr: "yük dengeleme", en: "load balancing", aciklama: "Yükün kaynaklar ve hatlar arasında dengeli paylaştırılması" },
    { tr: "talep tarafı katılımı", en: "demand response", aciklama: "Tüketimin şebeke durumuna ya da fiyata göre ayarlanması" },
    { tr: "güç dağıtımı", en: "power distribution", aciklama: "Elektriğin tüketicilere ulaştırılması" },
    { tr: "enerji verimliliği", en: "energy efficiency", aciklama: "Aynı işi daha az enerjiyle yapma" },
    { tr: "şebeke kararlılığı", en: "grid stability", aciklama: "Gerilim ve frekansın sınırlar içinde kalması" },
    { tr: "geniş çaplı elektrik kesintisi", en: "blackout", aciklama: "Bir bölgenin bütünüyle elektriksiz kalması" },
    // 10. ünite
    { tr: "otomasyon", en: "automation", aciklama: "İşlerin makineler ve kontrol sistemleriyle yürütülmesi" },
    { tr: "programlanabilir lojik kontrolör", en: "PLC (programmable logic controller)", aciklama: "Girişleri okuyup programına göre çıkışları yöneten endüstriyel bilgisayar" },
    { tr: "kontrol döngüsü", en: "control loop", aciklama: "Ölçme, karar verme ve düzeltmenin sürekli tekrarı" },
    { tr: "merdiven diyagramı mantığı", en: "ladder logic", aciklama: "Röle şemasına benzeyen grafiksel PLC programlama dili" },
    { tr: "üretim hattı", en: "production line", aciklama: "Ürünün istasyon istasyon yapıldığı hat" },
    { tr: "geri besleme", en: "feedback", aciklama: "Ölçülen çıkışın kontrolöre geri iletilmesi" },
    { tr: "güvenlik sistemi", en: "safety system", aciklama: "İnsanı ve makineyi tehlikeden koruyan düzen" },
    // 11. ünite
    { tr: "serbestlik derecesi", en: "degrees of freedom", aciklama: "Robotun bağımsız hareket sayısı" },
    { tr: "uç işlev elemanı", en: "end effector", aciklama: "Robot kolunun ucuna takılan her türlü araç" },
    { tr: "yol planlama", en: "path planning", aciklama: "Hedefe engellere çarpmadan gidecek yolu bulma" },
    { tr: "kontrolör", en: "controller", aciklama: "Hareketi hesaplayıp yöneten birim" },
    { tr: "hassasiyet", en: "precision", aciklama: "Aynı işi ne kadar tutarlı tekrarladığı" },
    { tr: "tutucu", en: "gripper", aciklama: "Nesneleri kavrayan uç eleman; bir end effector türü" },
    // 12. ünite
    { tr: "siber güvenlik", en: "cybersecurity", aciklama: "Dijital sistemleri, ağları ve verileri saldırılardan koruma" },
    { tr: "güvenlik duvarı", en: "firewall", aciklama: "Ağ trafiğini kurallara göre süzen sistem" },
    { tr: "merkezi denetleme ve veri toplama", en: "SCADA", aciklama: "Endüstriyel süreçleri uzaktan izleme ve kontrol sistemi" },
    { tr: "saldırı tespiti", en: "intrusion detection", aciklama: "Şüpheli ya da yetkisiz etkinliği belirleme" },
    { tr: "kötü amaçlı yazılım", en: "malware", aciklama: "Zarar vermek ya da veri çalmak için yazılmış yazılım" },
    { tr: "güvenlik açığı", en: "vulnerability", aciklama: "Saldırganın kullanabileceği zayıflık" },
    { tr: "şifreleme", en: "encryption", aciklama: "Veriyi anahtarsız okunamaz hale getirme" },
    { tr: "erişim kontrolü", en: "access control", aciklama: "Sistemi kimin kullanabileceğini belirleme" },
    { tr: "tehdit", en: "threat", aciklama: "Sisteme zarar verebilecek kişi ya da durum" },
    // 13. ünite
    { tr: "biyomedikal cihaz", en: "biomedical device", aciklama: "Sağlıkta ölçüm, tanı ya da tedavi için kullanılan cihaz" },
    { tr: "biyosensör", en: "biosensor", aciklama: "Biyolojik bir değişkeni ölçülebilir sinyale çeviren sensör" },
    { tr: "sinyal yükselteci", en: "signal amplifier", aciklama: "Zayıf sinyalin genliğini artıran devre" },
    { tr: "hasta takibi", en: "patient monitoring", aciklama: "Hastanın durumunu cihazlarla izleme" },
    { tr: "elektrokardiyografi (EKG)", en: "ECG", aciklama: "Kalbin elektriksel aktivitesinin kaydı" },
    { tr: "elektrot", en: "electrode", aciklama: "Vücut ile ölçüm sistemini bağlayan iletken parça" },
    { tr: "ölçüm doğruluğu", en: "measurement accuracy", aciklama: "Ölçülen değerin gerçek değere yakınlığı" },
    { tr: "kalibrasyon", en: "calibration", aciklama: "Cihazı referansla karşılaştırıp ayarlama" },
    { tr: "tıbbi görüntüleme", en: "medical imaging", aciklama: "MR, röntgen gibi vücudun içini gösteren yöntemler" },
    // 14. ünite
    { tr: "yapay zekâ", en: "artificial intelligence (AI)", aciklama: "Bilgisayarların öğrenme, tahmin ve karar gibi işleri yapması" },
    { tr: "makine öğrenmesi", en: "machine learning", aciklama: "Yapay zekânın verilerden örüntü öğrenen alt alanı" },
    { tr: "yapay sinir ağı", en: "neural network", aciklama: "Katmanlar halinde bağlı yapay birimlerden oluşan model" },
    { tr: "eğitim verisi", en: "training data", aciklama: "Modelin öğrenmesi için kullanılan örnekler" },
    { tr: "tahmin", en: "prediction", aciklama: "Bilinmeyen ya da gelecekteki bir değeri kestirme" },
    { tr: "arıza tespiti", en: "fault detection", aciklama: "Makinedeki anormal durumu belirleme" },
    { tr: "algoritma", en: "algorithm", aciklama: "Bir problemi çözen adımlar" },
    { tr: "optimizasyon", en: "optimization", aciklama: "Verilen sınırlar içinde en iyi çözümü arama" },
  ],
  benzerler: [
    ["ie-u4-inverter-neden", "ie-u4-panel-dc"],
  ],
};
