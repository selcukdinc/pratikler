// 5. ünite (8-9. hafta notu): Kalbin elektriksel davranışı ve EKG ölçüm sistemleri.
// Sınıf uygulamalarının çözümü notta yoktur; çözümler bizimdir ve açıklamada belirtilir.

import { cozumlu, ders, type Soru } from "./yardimci.ts";

const U = 5;
const BIZIM = "\n\n> **Not:** Sunumda bu sorunun çözümü verilmemiştir; çözüm bizimdir.";

export const unite5: Soru[] = [
  ...cozumlu(U, "Ders notu, 8-9. hafta · Sınıf uygulaması", [
    {
      id: "te-u5-c-kalibrasyon", kavram: "u5-kalibrasyon", zorluk: 1,
      soru: "[[G-S5-1]]\n\n25 mm/s → 1 mm = 40 ms, 5 mm = 200 ms. 10 mm/mV → 1 mm = 0,10 mV, 5 mm = 0,50 mV.\n\nRR uzaklığı 20 mm, R yüksekliği 8 mm. RR, kalp hızı ve R genliği nedir?",
      aciklama: "**RR:** 20 mm · 40 ms = **800 ms = 0,8 s**\n\n---\n\n**Kalp hızı:** HR = 1500/Nküçük = 1500/20 = **75 atım/dk**. Aynı sonuç 300/Nbüyük = 300/4 = 75 ya da 60/0,8 = 75 ile de bulunur.\n\n---\n\n**R genliği:** 8 mm · 0,10 mV = **0,8 mV**" + BIZIM,
    },
    {
      id: "te-u5-c-derivasyon", kavram: "u5-derivasyon", zorluk: 1,
      soru: "RA = −0,3 mV, LA = +0,2 mV, LL = +0,9 mV.\n\nAynı ölçüm anında DI, DII ve DIII değerlerini hesaplayın. DII = DI + DIII bağıntısını sayısal olarak sınayın.",
      aciklama: "DI = LA − RA = 0,2 − (−0,3) = **+0,5 mV**\n\n---\n\nDII = LL − RA = 0,9 − (−0,3) = **+1,2 mV**\n\n---\n\nDIII = LL − LA = 0,9 − 0,2 = **+0,7 mV**\n\n---\n\nSınama: DI + DIII = 0,5 + 0,7 = 1,2 mV = DII ✓" + BIZIM,
    },
    {
      id: "te-u5-c-ornekleme", kavram: "u5-ornekleme", zorluk: 2,
      soru: "Korunacak bant 0,05–150 Hz. Seçenekler 200, 300, 500 ve 1000 örnek/s.\n\nHangi seçeneklerde gerçek analog filtreye geçiş alanı kalır?",
      aciklama: "Ölçüt: Nyquist frekansı fₛ/2, 150 Hz'den **belirgin biçimde** büyük olmalı.\n\n---\n\n- 200 → 100 Hz: 150 Hz'in altında, aliasing olur ✗\n- 300 → 150 Hz: tam sınırda, geçiş alanı sıfır; sonsuz dik bir filtre gerekirdi ✗\n- 500 → 250 Hz: 150–250 Hz arası geçiş alanı ✓\n- 1000 → 500 Hz: 150–500 Hz arası, daha rahat ✓\n\n---\n\nCevap: **500 ve 1000 örnek/s**. 500'de filtre daha dik olmalı, 1000'de veri iki katına çıkar." + BIZIM,
    },
    {
      id: "te-u5-c-adc", kavram: "u5-adc", zorluk: 2,
      soru: "EKG 1 mV tepe. ADC 12 bit, 0–3,3 V. Toplam analog kazanç 100. Diferansiyel DC ofset yönetilmiş, çıkış uygun referans çevresinde merkezlenmiştir.\n\nADC adımını, çıkış tepesini, tepeye karşılık gelen adımı ve girişe indirgenmiş adımı bulun.",
      aciklama: "**ADC adımı:** q = 3,3 V / 4096 = **0,806 mV**\n\n---\n\n**Çıkış tepesi:** 1 mV · 100 = **100 mV**\n\n---\n\n**Tepeye karşılık gelen adım:** 100 / 0,806 ≈ **124 adım**. Kazanç olmasaydı yalnız 1,24 adım olurdu.\n\n---\n\n**Girişe indirgenmiş adım:** 0,806 mV / 100 = **8,06 μV**" + BIZIM,
    },
  ]),

  ...ders(U, "u5-kalibrasyon", [
    {
      id: "te-u5-kal-100", tip: "num", zorluk: 1,
      soru: "[[G-S5-2]]\n\nKağıt hızı 25 mm/s, duyarlık 10 mm/mV. RR uzaklığı 15 mm, R yüksekliği 12 mm. Kalp hızı ____ atım/dk, R genliği ____ mV'tur.",
      bosluklar: [["100"], ["1.2"]],
      aciklama: "HR = 1500/15 = 100 atım/dk (RR = 15 · 40 ms = 0,6 s). R = 12 · 0,1 = 1,2 mV.",
    },
    {
      id: "te-u5-kal-buyuk", tip: "num", zorluk: 1,
      soru: "25 mm/s hızında iki R tepesi arasında 5 büyük kare var. Kalp hızı kaç atım/dk'dır?",
      bosluklar: [["60"]],
      aciklama: "300/5 = 60. Bir büyük kare 0,2 s'dir: 5 · 0,2 = 1 s.",
    },
    {
      id: "te-u5-kal-50", tip: "num", zorluk: 3,
      soru: "Kağıt hızı yanlışlıkla **50 mm/s**'ye alınmış. RR uzaklığı 40 mm ölçülüyor. Gerçek kalp hızı kaç atım/dk'dır?",
      bosluklar: [["75"]],
      aciklama: "RR = 40/50 = 0,8 s → 60/0,8 = 75. 1500/N formülü yalnız 25 mm/s içindir; burada kullanılsa 37,5 çıkardı.",
    },
    {
      id: "te-u5-kal-qrs", tip: "num", zorluk: 1,
      soru: "25 mm/s hızında QRS genişliği 2,5 mm ölçülüyor. QRS süresi kaç ms'dir?",
      bosluklar: [["100"]],
      aciklama: "2,5 · 40 ms = 100 ms.",
    },
    {
      id: "te-u5-kal-darbe", tip: "mcq", zorluk: 2,
      soru: "Kayıttaki 1 mV'luk kalibrasyon darbesi 5 mm yüksekliğinde. R tepesi 6 mm ise R genliği kaç mV'tur?",
      secenekler: ["1,2 mV", "0,6 mV", "0,3 mV", "6 mV", "3 mV"], dogru: 0,
      aciklama: "Duyarlık bu kayıtta 5 mm/mV: 6/5 = 1,2 mV. Genlik okumadan önce kalibrasyon darbesine bakılır.",
    },
  ]),

  ...ders(U, "u5-derivasyon", [
    {
      id: "te-u5-der-hesap", tip: "num", zorluk: 1,
      soru: "RA = −0,2 mV, LA = +0,1 mV, LL = +0,6 mV. DI = ____ mV, DII = ____ mV, DIII = ____ mV.",
      bosluklar: [["0.3"], ["0.8"], ["0.5"]],
      aciklama: "DI = LA − RA = 0,3; DII = LL − RA = 0,8; DIII = LL − LA = 0,5. Sınama: 0,3 + 0,5 = 0,8.\n\n[[G-S5-11]]",
    },
    {
      id: "te-u5-der-eksik", tip: "num", zorluk: 2,
      soru: "Aynı anda DI = +0,4 mV ve DII = +0,9 mV ölçülüyor. DIII kaç mV'tur?",
      bosluklar: [["0.5"]],
      aciklama: "DII = DI + DIII → DIII = 0,9 − 0,4 = 0,5 mV. Cihaz bu yüzden bazı derivasyonları ölçmez, hesaplar.",
    },
    {
      id: "te-u5-der-negatif", tip: "num", zorluk: 2,
      soru: "RA = +0,1 mV, LA = +0,5 mV, LL = +0,2 mV ise DIII kaç mV'tur?",
      bosluklar: [["-0.3"]],
      aciklama: "DIII = LL − LA = 0,2 − 0,5 = −0,3 mV. Negatif sonuç hata değildir: vektörün DIII yönündeki izdüşümü negatiftir. Kontrol: DI = 0,4, DII = 0,1 = 0,4 + (−0,3).",
    },
    {
      id: "te-u5-der-wct", tip: "num", zorluk: 2,
      soru: "RA = −0,3 mV, LA = +0,2 mV, LL = +0,9 mV ve V4 göğüs elektrotu +1,0 mV. Wilson merkezi terminali ____ mV, V4 derivasyonu yaklaşık ____ mV olur.",
      bosluklar: [["0.267±0.004"], ["0.733±0.005"]],
      aciklama: "WCT = (−0,3 + 0,2 + 0,9)/3 = 0,267 mV. V4 = 1,0 − 0,267 = 0,733 mV.",
    },
    {
      id: "te-u5-der-on", tip: "mcq", zorluk: 1,
      soru: "12 derivasyonlu EKG'de kaç fiziksel elektrot kullanılır?",
      secenekler: ["10", "12", "6", "8", "9"], dogru: 0,
      aciklama: "3 ekstremite + 6 göğüs + 1 sağ bacak = 10. Derivasyon bir elektrot değil, tanımlı yönde bir potansiyel **farkıdır**; bu yüzden 10 temastan 12 iz çıkar.",
    },
    {
      id: "te-u5-der-bagimsiz", tip: "num", zorluk: 3,
      soru: "İdeal modelde 12 derivasyonun kaç tanesi birbirinden bağımsız farktır?",
      bosluklar: [["8"]],
      aciklama: "DI, DII ve V1–V6. DIII, aVR, aVL ve aVF bunlardan cebirle türetilir. 8 kanallı AFE'lerin (ADS1298) 12 iz verebilmesinin nedeni budur.",
    },
    {
      id: "te-u5-der-aci", tip: "mcq", zorluk: 1,
      soru: "Frontal düzlemde DI, DII ve DIII eksenlerinin açıları sırasıyla nedir?",
      secenekler: ["0°, +60°, +120°", "0°, +120°, +60°", "+60°, 0°, +120°", "−30°, +60°, +90°", "0°, +90°, +180°"], dogru: 0,
      aciklama: "DI yatay (sağ koldan sol kola), DII +60°, DIII +120° yönündedir. Oklar eksi uçtan artı uca gider.",
    },
  ]),

  ...ders(U, "u5-vektor", [
    {
      id: "te-u5-vek-60", tip: "num", zorluk: 2,
      soru: "Kalp vektörünün büyüklüğü 1,6 mV ve DI eksenine göre açısı 60°. DI'de görülen gerilim (V ≈ |M| cos θ) kaç mV'tur?",
      bosluklar: [["0.8"]],
      aciklama: "1,6 · cos 60° = 1,6 · 0,5 = 0,8 mV. Bu vektör DII eksenine (60°) paraleldir ve DII'de tam 1,6 mV görünür.",
    },
    {
      id: "te-u5-vek-sifir", tip: "mcq", zorluk: 1,
      soru: "Kalp vektörü bir derivasyon eksenine dik ise o derivasyonda ne görülür?",
      secenekler: ["Yaklaşık sıfır gerilim", "En büyük pozitif tepe", "En büyük negatif tepe", "İki katına çıkmış genlik"], dogru: 0,
      aciklama: "cos 90° = 0. Aynı kalp aktivitesi bir derivasyonda büyük, başka birinde neredeyse düz görünebilir; çok derivasyon bu yüzden kullanılır.",
    },
    {
      id: "te-u5-vek-fark", tip: "num", zorluk: 1,
      soru: "Pozitif elektrot +0,55 mV, negatif elektrot −0,25 mV'ta. Diferansiyel ölçüm v = φ₊ − φ₋ kaç mV verir?",
      bosluklar: [["0.8"]],
      aciklama: "0,55 − (−0,25) = 0,80 mV. Eksi işaretin çıkarılmasıyla toplama dönüştüğüne dikkat et.",
    },
  ]),

  ...ders(U, "u5-hucre", [
    {
      id: "te-u5-hucre-sira", tip: "mcq", zorluk: 1,
      soru: "Kalp kasında olayların doğru sırası hangisidir?",
      secenekler: ["Elektriksel uyarı, Ca²⁺ artışı, kasılma", "Kasılma, Ca²⁺ artışı, elektriksel uyarı", "Ca²⁺ artışı, kasılma, elektriksel uyarı", "Elektriksel uyarı, kasılma, Ca²⁺ artışı"], dogru: 0,
      aciklama: "Kasılma elektriksel olayın **ardından** gelir. EKG kasılmayı değil, onu tetikleyen elektriksel aktiviteyi gösterir.",
    },
    {
      id: "te-u5-hucre-vm", tip: "tf", zorluk: 1,
      soru: "Membran gerilimi Vₘ = Viç − Vdış olarak tanımlanır ve depolarizasyonda yükselir.",
      dogru: true,
      aciklama: "Doğru. Dinlenimde içerisi dışarıya göre eksidir (yaklaşık −90 mV); depolarizasyonda Na⁺ (SA düğümde Ca²⁺) girişiyle Vₘ yükselir, repolarizasyonda K⁺ çıkışıyla geri döner.",
    },
    {
      id: "te-u5-hucre-sa", tip: "mcq", zorluk: 2,
      soru: "SA düğüm hücresinin aksiyon potansiyelini ventrikül hücresininkinden ayıran özellik hangisidir?",
      secenekler: ["Kendiliğinden, yavaşça eşiğe yükselmesi", "Daha uzun ve belirgin bir platosu olması", "Dinlenim geriliminin daha negatif olması", "Hızlı Na⁺ yükselişiyle başlaması"], dogru: 0,
      aciklama: "SA düğümün sabit bir dinlenim gerilimi yoktur; spontan yükselip kendi kendini uyarır ve kalbin ritmini belirler. Plato ve hızlı Na⁺ yükselişi ventrikül hücresine özgüdür.",
    },
    {
      id: "te-u5-iletim", tip: "mcq", zorluk: 1,
      soru: "Kalbin elektriksel iletim sırası hangisidir?",
      secenekler: ["SA düğüm, AV düğüm, His demeti, dallar, Purkinje", "AV düğüm, SA düğüm, His demeti, Purkinje, dallar", "SA düğüm, His demeti, AV düğüm, dallar, Purkinje", "Purkinje, dallar, His demeti, AV düğüm, SA düğüm"], dogru: 0,
      aciklama: "Uyarı SA düğümde başlar, atriyumlara yayılır, AV düğümde gecikir, sonra ventriküllere hızla dağılır.\n\n[[G-S5-10]]",
    },
    {
      id: "te-u5-av-gecikme", tip: "mcq", zorluk: 2,
      soru: "AV düğümün iletimi geciktirmesi ne işe yarar?",
      secenekler: ["Atriyal kasılmanın ventrikül dolumuna katkı vermesine", "Ventriküllerin atriyumlardan önce kasılmasına", "QRS kompleksinin daha geniş görünmesine", "T dalgasının P dalgasıyla örtüşmesine"], dogru: 0,
      aciklama: "Atriyumlar kasılıp kanı ventriküllere göndermek için zaman bulur. Bu gecikme EKG'de PR aralığının içindedir.",
    },
  ]),

  ...ders(U, "u5-dalga", [
    {
      id: "te-u5-dalga-qt", tip: "mcq", zorluk: 1,
      soru: "8-9. hafta notuna göre QT aralığı nereden nereye ölçülür?",
      secenekler: ["QRS başlangıcından T sonuna", "QRS başlangıcından T tepesine", "J noktasından T başlangıcına", "P başlangıcından T sonuna", "R tepesinden T tepesine"], dogru: 0,
      aciklama: "QT, ventrikülün aktivasyonunu ve repolarizasyonunu kapsar.",
    },
    {
      id: "te-u5-dalga-st", tip: "mcq", zorluk: 2,
      soru: "ST bölümü boyunca ventriküllerin durumu nedir?",
      secenekler: ["Bütünüyle depolarizedir", "Bütünüyle dinlenimdedir", "Depolarizasyon yeni başlar", "Atriyumlar uyarılmaktadır"], dogru: 0,
      aciklama: "J noktasından T başlangıcına kadar ventrikül hücreleri aksiyon potansiyelinin platosundadır; aralarında gerilim farkı az olduğundan iz neredeyse düzdür.",
    },
    {
      id: "te-u5-dalga-bant", tip: "mcq", zorluk: 1,
      soru: "8-9. hafta notunda erişkin **tanısal** EKG ve **ritim izleme** için verilen örnek bantlar hangisidir?",
      secenekler: ["0,05–150 Hz ve 0,5–40 Hz", "0,5–40 Hz ve 0,05–150 Hz", "0,05–40 Hz ve 0,5–150 Hz", "20–500 Hz ve 0,5–100 Hz"], dogru: 0,
      aciklama: "Tanıda ST gibi yavaş ve QRS gibi hızlı ayrıntılar korunur: geniş bant. Ritimde R tepelerini görmek yeter: dar bant, daha az artefakt.",
    },
  ]),

  ...ders(U, "u5-ornekleme", [
    {
      id: "te-u5-orn-gecis", tip: "num", zorluk: 2,
      soru: "Korunacak bandın üst sınırı 150 Hz, örnekleme hızı 800 örnek/s. Nyquist frekansına kadar analog filtreye kaç Hz'lik geçiş alanı kalır?",
      bosluklar: [["250"]],
      aciklama: "fₛ/2 = 400 Hz; 400 − 150 = 250 Hz.",
    },
    {
      id: "te-u5-orn-ritim", tip: "mcq", zorluk: 2,
      soru: "Ritim izlemede korunacak bant 0,5–40 Hz. Aşağıdaki hızlardan hangisinde analog filtreye geçiş alanı **kalmaz**?",
      secenekler: ["80 örnek/s", "125 örnek/s", "250 örnek/s", "500 örnek/s"], dogru: 0,
      aciklama: "80/2 = 40 Hz: tam sınırda, geçiş alanı sıfır. 125 örnek/s'de 62,5 − 40 = 22,5 Hz kalır.",
    },
    {
      id: "te-u5-orn-qrs", tip: "tf", zorluk: 2,
      soru: "360 örnek/s ile alınmış bir EKG'yi sonradan 500 örnek/s'ye interpole etmek yeni fizyolojik bilgi ekler.",
      dogru: false,
      aciklama: "Yanlış. Eğri daha pürüzsüz görünür ama ara değerler eldeki örneklerden hesaplanır; kaybolan yüksek frekanslar geri gelmez.",
    },
    {
      id: "te-u5-orn-ts", tip: "num", zorluk: 1,
      soru: "250 örnek/s ile kaydedilen bir EKG'de 100 ms süren QRS boyunca kaç örnek aralığı bulunur?",
      bosluklar: [["25"]],
      aciklama: "Tₛ = 1/250 = 4 ms; 100/4 = 25. 50 örnek/s olsaydı yalnız 5 aralık olurdu ve R tepesi kaçabilirdi.",
    },
  ]),

  ...ders(U, "u5-adc", [
    {
      id: "te-u5-adc-16", tip: "num", zorluk: 2,
      soru: "EKG 2 mV tepe, kazanç 200, ADC 10 bit ve 0–3,3 V. ADC adımı ____ mV, çıkış tepesi ____ mV, tepe yaklaşık ____ adıma karşılık gelir.",
      bosluklar: [["3.22±0.01"], ["400"], ["124±0.6"]],
      aciklama: "q = 3300/1024 = 3,22 mV; 2 · 200 = 400 mV; 400/3,22 ≈ 124 adım.",
    },
    {
      id: "te-u5-adc-girise", tip: "num", zorluk: 2,
      soru: "12 bit, 0–3,3 V ADC'de kazanç 500 ise girişe indirgenmiş adım kaç μV'tur?",
      bosluklar: [["1.61±0.01"]],
      aciklama: "0,806 mV / 500 = 1,61 μV. Kazanç arttıkça girişte ayırt edilen adım küçülür, ama ofset ve doyum payı da azalır.",
    },
    {
      id: "te-u5-adc-kod", tip: "mcq", zorluk: 2,
      soru: "VFS = 8 V ve N = 3 bit olan ideal ADC'ye 5,3 V uygulanıyor. Çıkış kodu nedir?",
      secenekler: ["101", "100", "110", "011", "111"], dogru: 0,
      aciklama: "q = 8/8 = 1 V. 5,3 V, 5–6 V aralığındadır: seviye 5 → 101. Temsil değeri aralığın ortası 5,5 V'tur.",
    },
    {
      id: "te-u5-adc-8bit", tip: "num", zorluk: 2,
      soru: "1 mV'luk EKG, kazanç olmadan 0–3,3 V aralıklı 8 bitlik ADC'ye verilirse kaç adıma karşılık gelir?",
      bosluklar: [["0.0776±0.001"]],
      aciklama: "q = 3300/256 = 12,89 mV; 1/12,89 ≈ 0,078 adım. İşaret bir adımı bile doldurmaz, kayıtta hiç görünmez.",
    },
    {
      id: "te-u5-adc-enob", tip: "num", zorluk: 2,
      soru: "SINAD = 74 dB ölçülen bir ADC'nin etkin bit sayısı (ENOB) kaçtır?",
      bosluklar: [["12±0.02"]],
      aciklama: "ENOB = (74 − 1,76)/6,02 = 12,0. Nottaki örnekte 86 dB → yaklaşık 14 bit. Nominal \"24 bit\" yalnız kod genişliğidir.",
    },
    {
      id: "te-u5-adc-rms", tip: "num", zorluk: 3,
      soru: "Adımı q = 0,806 mV olan ideal ADC'de kuantalama hatasının RMS değeri kaç mV'tur?",
      bosluklar: [["0.233±0.003"]],
      aciklama: "q/√12 = 0,806/3,464 = 0,233 mV. En büyük hata ise ±q/2 = ±0,403 mV'tur.",
    },
    {
      id: "te-u5-adc-iki-eksen", tip: "mcq", zorluk: 1,
      soru: "Örnekleme ve kuantalama sırasıyla neyi ayrıklaştırır?",
      secenekler: ["Zamanı ve genliği", "Genliği ve zamanı", "Frekansı ve fazı", "Zamanı ve frekansı"], dogru: 0,
      aciklama: "fₛ zaman adımını, bit sayısı N genlik adımını belirler. Biri yetersizken diğerini artırmak sorunu çözmez.",
    },
  ]),

  ...ders(U, "u5-onuc", [
    {
      id: "te-u5-onuc-kademe", tip: "num", zorluk: 2,
      soru: "1 mV EKG + 100 mV diferansiyel DC ofset önce ×10 kazançtan geçiyor; ofset giderildikten sonra ×100 uygulanıyor. İlk kademe çıkışında tepe ____ V, son çıkışta EKG tepesi ____ V olur.",
      bosluklar: [["1.01"], ["1"]],
      aciklama: "101 mV · 10 = 1,01 V (doyum yok). Ofset gidince 10 mV'luk EKG kalır; · 100 = 1 V.",
    },
    {
      id: "te-u5-onuc-kademe2", tip: "num", zorluk: 2,
      soru: "0,5 mV EKG + 150 mV diferansiyel DC ofset, ×12 kazançlı bir ilk kademeye giriyor. Çıkış tepesi kaç V'tur?",
      bosluklar: [["1.806±0.006"]],
      aciklama: "150,5 mV · 12 = 1,806 V. Bunun yalnız 6 mV'u EKG'dir; geri kalanı ofsettir.",
    },
    {
      id: "te-u5-onuc-ofset-ortak", tip: "tf", zorluk: 2,
      soru: "Diferansiyel DC ofset, ortak mod gerilimi gibi iki girişte birlikte değiştiği için yüksek CMRR ile bastırılır.",
      dogru: false,
      aciklama: "Yanlış. Diferansiyel ofset iki girişin **farkına** eklenir ve işaretle birlikte büyütülür. Çare düşük ilk kazanç ve yüksek geçiren filtredir.",
    },
    {
      id: "te-u5-onuc-zincir", tip: "mcq", zorluk: 1,
      soru: "Bütünleşik EKG ölçüm zincirinde analog filtrenin yeri neresidir?",
      secenekler: ["INA/PGA ile ADC arasında", "ADC ile işlemci arasında", "Elektrot ile koruma arasında", "İşlemci ile kayıt arasında"], dogru: 0,
      aciklama: "Bant dışı girişim örneklemeden önce bastırılmalıdır. Sıra: elektrot, koruma, INA/PGA, analog filtre, ADC, sayısal işleme, kayıt.",
    },
    {
      id: "te-u5-onuc-batarya", tip: "tf", zorluk: 2,
      soru: "Cihazın pille çalışması hasta güvenliğini tek başına garanti etmez.",
      dogru: true,
      aciklama: "Doğru. Şarj, USB bağlantısı ve izolasyon bariyerinin kapasitansı kaçak akım yolu oluşturabilir.",
    },
    {
      id: "te-u5-onuc-ads", tip: "mcq", zorluk: 2,
      soru: "Notta örnek verilen ADS1298 için hangisi doğrudur?",
      secenekler: ["8 eşzamanlı kanallı, 24 bit ΔΣ ADC'li EKG ön ucudur.", "Tek kanallı, 8 bitlik genel amaçlı bir ADC'dir.", "Yalnız optik nabız ölçen bir PPG sensörüdür.", "Şebeke geriliminden hasta tarafını besleyen DC/DC'dir."], dogru: 0,
      aciklama: "PGA, ADC, Wilson terminali ve RLD sürücüsü tek yongadadır. 8 kanal, 8 bağımsız derivasyon farkına yeter.",
    },
  ]),

  ...ders(U, "u5-isleme", [
    {
      id: "te-u5-hiz-ornek", tip: "num", zorluk: 1,
      soru: "fₛ = 500 Hz. Ardışık R tepeleri n₁ = 120 ve n₂ = 520. örneklerde. RR = ____ s, kalp hızı = ____ atım/dk.",
      bosluklar: [["0.8"], ["75"]],
      aciklama: "RR = (520 − 120)/500 = 0,8 s; HR = 60/0,8 = 75.",
    },
    {
      id: "te-u5-hiz-360", tip: "num", zorluk: 2,
      soru: "MIT-BIH kaydında (360 örnek/s) ardışık R tepeleri 77. ve 370. örneklerde. Kalp hızı yaklaşık kaç atım/dk'dır?",
      bosluklar: [["73.7±0.5"]],
      aciklama: "RR = 293/360 = 0,814 s; 60/0,814 ≈ 73,7. Örnekleme hızını 500 almak sık yapılan hatadır.",
    },
    {
      id: "te-u5-rmssd", tip: "num", zorluk: 3,
      soru: "Ardışık NN aralıkları 800, 830, 790 ms. RMSSD kaç ms'dir?",
      bosluklar: [["35.4±0.2"]],
      aciklama: "Farklar +30 ve −40. Kareleri 900 ve 1600, ortalaması 1250, karekökü ≈ 35,4 ms.",
    },
    {
      id: "te-u5-hrv", tip: "mcq", zorluk: 2,
      soru: "SDNN neyi ölçer?",
      secenekler: ["NN aralıklarının standart sapmasını", "Ardışık NN farklarının RMS değerini", "R tepelerinin ortalama genliğini", "QRS sürelerinin toplamını"], dogru: 0,
      aciklama: "SDNN toplam değişkenliği, RMSSD ise atımdan atıma olan değişkenliği anlatır.",
    },
    {
      id: "te-u5-pan", tip: "mcq", zorluk: 2,
      soru: "Pan–Tompkins QRS tespit zincirinin doğru sırası hangisidir?",
      secenekler: ["Bant geçiren, türev, kare alma, integrasyon, eşik", "Türev, eşik, bant geçiren, kare alma, integrasyon", "Kare alma, bant geçiren, eşik, türev, integrasyon", "Eşik, integrasyon, kare alma, türev, bant geçiren"], dogru: 0,
      aciklama: "Bant QRS'i öne çıkarır, türev dik eğimi bulur, kare alma hepsini pozitif yapar, pencere integrasyonu enerjiyi toplar, uyarlamalı eşik karar verir.",
    },
    {
      id: "te-u5-st-hpf", tip: "mcq", zorluk: 2,
      soru: "Taban kaymasını azaltmak için yüksek geçiren filtrenin kesimi 0,05 Hz'den 1 Hz'e çıkarılırsa ne riski doğar?",
      secenekler: ["ST bölümü bozulabilir.", "QRS tamamen silinir.", "50 Hz girişimi artar.", "Aliasing ortaya çıkar."], dogru: 0,
      aciklama: "ST yavaş değişir, yani düşük frekans içerir. Yüksek kesim onu kaydırır ve yanlış yorum doğurabilir; tanısal EKG'de 0,05 Hz bu yüzden kullanılır.",
    },
    {
      id: "te-u5-artefakt-kaynak", tip: "mcq", zorluk: 1,
      soru: "Kayıtta 0,3 Hz'lik yavaş bir dalgalanma görülüyor. En olası kaynak hangisidir?",
      secenekler: ["Solunuma bağlı taban kayması", "Şebeke girişimi", "Kas aktivitesi", "Kuantalama hatası"], dogru: 0,
      aciklama: "0,3 Hz dakikada 18 soluğa karşılık gelir. Şebeke 50 Hz'de, kas geniş bantta ve daha yüksek frekanslardadır.",
    },
  ]),

  ...ders(U, "u5-sistem", [
    {
      id: "te-u5-sis-holter", tip: "mcq", zorluk: 1,
      soru: "Günde bir iki kez, kısa süreli çarpıntı yaşayan bir hastada hangi sistem daha uygundur?",
      secenekler: ["Holter", "Klinik 12 derivasyonlu EKG", "Yalnız nabız sayan PPG bileklik", "Tek atımlık kalibrasyon kaydı"], dogru: 0,
      aciklama: "Klinik EKG çok yönlü ama birkaç saniyeliktir; seyrek olayı kaçırır. Holter saatler, günler boyunca kaydeder.",
    },
    {
      id: "te-u5-sis-saat", tip: "mcq", zorluk: 2,
      soru: "Akıllı saatte EKG almak için neden karşı elin parmağı kurma koluna konur?",
      secenekler: ["İki kol arasındaki farkı ölçmek için", "Optik sensörü karartmak için", "Saatin pilini şarj etmek için", "Wilson terminalini kurmak için"], dogru: 0,
      aciklama: "Arka elektrot bir bilekte, kurma kolu karşı elde: iki temas arasında DI benzeri tek bir iz oluşur.",
    },
    {
      id: "te-u5-sis-ppg", tip: "tf", zorluk: 1,
      soru: "Akıllı saatin PPG sensörü ile EKG uygulaması aynı fiziksel büyüklüğü ölçer.",
      dogru: false,
      aciklama: "Yanlış. PPG ışıkla periferik kan hacmi değişimini, EKG ise elektriksel gerilim farkını ölçer.",
    },
    {
      id: "te-u5-sis-tek", tip: "tf", zorluk: 2,
      soru: "Akıllı saatin tek derivasyonlu kaydı, 12 derivasyonlu EKG'nin uzamsal bilgisinin yerini tutmaz.",
      dogru: true,
      aciklama: "Doğru. Tek eksen ritim hakkında bilgi verir; kalbin farklı bölgelerini görmek için farklı yönlerden bakan derivasyonlar gerekir.",
    },
  ]),
];
