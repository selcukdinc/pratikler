// 4. ünite (5-7. hafta notu): Biyopotansiyel ölçümü, filtreleme ve sayısallaştırma.
// cozumlu(): "TE_Hafta567 Örnek Çözümü" sunumundaki sorular, sunumdaki metniyle ve
// çözümüyle; ders(): aynı soruların başka değerlerle türetilmişleri ve nottaki bilgiler.

import { cozumlu, ders, type Soru } from "./yardimci.ts";

const U = 4;

export const unite4: Soru[] = [
  // ---------------------------------------------------------------- Elektrot yüklemesi
  ...cozumlu(U, "Örnek Çözümü sunumu, 1. Elektrot Yüklemesi", [
    {
      id: "te-u4-c-yukleme-1", kavram: "u4-yukleme", zorluk: 1,
      soru: "Bir EKG ölçüm düzeneğinde, elektrot-deri arayüzü Ze = 20 kΩ kaynak empedansı oluştururken kuvvetlendirici giriş empedansı Rin = 100 kΩ olarak belirlenmiştir. Sistem bu iki değer nedeniyle bir gerilim bölücü oluşturmaktadır.\n\n**(a)** Gerilim bölücü etkisinden kaynaklanan ölçüm hatası ε değerini hesaplayınız ve yüzde olarak ifade ediniz.\n\n**(b)** Kuvvetlendirici giriş empedansı Rin = 1 MΩ'a yükseltilseydi, hata oranı ne kadar olurdu? İki durumu karşılaştırarak Rin'i artırmanın sağladığı iyileşmeyi açıklayınız.",
      aciklama: "Bağıntı: $\\varepsilon = \\dfrac{Z_e}{Z_e + R_{in}}$\n\n---\n\n**(a)** ε = 20 / (20 + 100) = 20/120 = 0,167 → **%16,7**. Kabul edilemeyecek kadar büyük bir hata.\n\n---\n\n**(b)** Rin = 1 MΩ = 1000 kΩ. ε = 20 / (20 + 1000) = 20/1020 = 0,0196 → **%1,96**.\n\n---\n\n**Karşılaştırma:** Rin 10 kat arttı, hata yaklaşık 8 kat azaldı (16,7 / 1,96 ≈ 8,5). Tam 10 kat olmaması, paydada Ze'nin de bulunmasındandır. Ana mesaj: Rin, Ze'den çok büyük olmalıdır.",
    },
    {
      id: "te-u4-c-yukleme-2", kavram: "u4-yukleme", zorluk: 2,
      soru: "Bir EEG kayıt sisteminde elektrot empedansı Ze = 50 kΩ olarak ölçülmüştür. Sistem tasarımcısı, ölçüm hatasının her koşulda %0,5'i geçmemesini öngörmektedir.\n\n**(a)** Bu toleransı sağlamak için kuvvetlendirici giriş empedansı Rin en az kaç Ω olmalıdır? ε < 0,005 koşulunu Rin için düzenleyerek çözüm adımlarını gösteriniz.\n\n**(b)** Pratikte Rin = 10 MΩ seçilirse gerçek hata oranı nedir? Hesaplanan değer tasarım hedefini karşılıyor mu ve bu Rin değeri EEG için yeterli sayılabilir mi?",
      aciklama: "**(a)** Koşulu yaz: 50 / (50 + Rin) < 0,005 (kΩ cinsinden)\n\n---\n\n50 < 0,005 · (50 + Rin) → 0,005 · Rin > 49,75 → Rin > 9950 kΩ. Yani **Rin en az yaklaşık 10 MΩ**.\n\n---\n\n**(b)** Rin = 10 000 kΩ: ε = 50 / 10 050 = 0,00498 → **%0,498**. Hedef karşılanıyor ama sınırda.\n\n---\n\nEEG işareti çok küçük olduğundan pratik hedef **Rin ≥ 100 MΩ**'dur. Bu değerlere JFET/CMOS girişli op-amp ya da bootstrap devresiyle ulaşılır.",
    },
    {
      id: "te-u4-c-yukleme-3", kavram: "u4-dengesizlik", zorluk: 3,
      soru: "Bir diferansiyel EKG kayıt devresi, empedansları farklı iki elektrota bağlıdır: birinci elektrotta Ze1 = 10 kΩ, ikincisinde Ze2 = 30 kΩ'dur. Şebeke kaynaklı ortak mod akımı her elektrottan Icm = 8 nA akmaktadır. Kuvvetlendirici parametreleri: Rin = 1 MΩ, Ad = 1000.\n\n**(a)** Ortak mod akımı her elektrotta hangi parazit gerilimi oluşturur? V1 ve V2'yi bulunuz.\n\n**(b)** Diferansiyel kanalda oluşan hata gerilimini hesaplayınız ve bu hatanın CMRR tarafından bastırılıp bastırılamayacağını tartışınız.\n\n**(c)** Kuvvetlendirici çıkışında 1 mV EKG sinyalinin büyütülmüş karşılığına göre hata payının yüzdesini bulunuz.\n\n**(d)** Ze1 = Ze2 = 20 kΩ eşit olsaydı sorun çözülür müydü? Pratikte neden gerçekleştirilemeyeceğini açıklayınız.",
      aciklama: "**(a)** Rin ≫ Ze varsayımıyla V = Icm · Ze:\n\nV1 = 8 nA · 10 kΩ = **80 μV**, V2 = 8 nA · 30 kΩ = **240 μV**\n\n---\n\n**(b)** Vd,hata = V1 − V2 = **−160 μV**. Bu gerilim iki girişin **farkında** görünür; kuvvetlendirici onu gerçek işaret gibi büyütür. CMRR yalnız ortak bileşeni bastırdığı için bu hatayı **bastıramaz**.\n\n---\n\n**(c)** EKG çıkışı: 1000 · 1 mV = 1000 mV. Hata çıkışı: 1000 · 160 μV = 160 mV → **%16**, kabul edilemez.\n\n---\n\n**(d)** V1 = V2 olur ve Vd,hata = 0 çıkar. Ancak elektrot empedansı jel, ter, temas ve hareketle sürekli değişir; eşit tutmak zordur. Gerçek çözüm **yüksek Rin ve DRL devresidir**.",
    },
  ]),

  ...ders(U, "u4-yukleme", [
    {
      id: "te-u4-yukleme-9", tip: "num", zorluk: 1,
      soru: "Elektrot direnci Re = 10 kΩ, kuvvetlendirici giriş direnci Rin = 100 kΩ. Yükleme hatası yüzde kaçtır?",
      bosluklar: [["9.09±0.05"]],
      aciklama: "ε = 10 / (10 + 100) = 0,0909 → %9,09. Aynı elektrotta Rin = 10 MΩ olsaydı hata %0,0999'a inerdi.\n\n[[G-S4-10]]",
    },
    {
      id: "te-u4-yukleme-gerilim", tip: "num", zorluk: 2,
      soru: "Kaynağı 2 mV olan bir EKG işareti Ze = 25 kΩ elektrotla, Rin = 475 kΩ girişli bir kuvvetlendiriciye bağlanıyor. Kuvvetlendiricinin girişinde kaç mV ölçülür?",
      bosluklar: [["1.9±0.005"]],
      aciklama: "Vout = Vs · Rin / (Ze + Rin) = 2 · 475/500 = 1,9 mV. Kaybolan 0,1 mV elektrot üzerinde düşer: hata %5.",
    },
    {
      id: "te-u4-yukleme-rin", tip: "num", zorluk: 2,
      soru: "Ze = 30 kΩ olan bir elektrotta yükleme hatasının en fazla %1 olması isteniyor. Rin en az kaç **MΩ** olmalıdır?",
      bosluklar: [["2.97±0.035"]],
      aciklama: "30 / (30 + Rin) ≤ 0,01 → Rin ≥ 30/0,01 − 30 = 2970 kΩ = 2,97 MΩ. Kısa yol: Rin ≥ 99 · Ze.",
    },
    {
      id: "te-u4-yukleme-ze-artar", tip: "num", zorluk: 2,
      soru: "Rin = 1 MΩ sabitken jel kuruyor ve elektrot empedansı 20 kΩ'dan 250 kΩ'a çıkıyor. Yeni yükleme hatası yüzde kaçtır?",
      bosluklar: [["20±0.1"]],
      aciklama: "ε = 250 / (250 + 1000) = 0,20 → %20. Başta %1,96 olan hata, elektrot kuruyunca 10 kat büyür. Yüksek Rin bu değişime karşı da pay bırakır.",
    },
    {
      id: "te-u4-yukleme-hedef", tip: "mcq", zorluk: 1,
      soru: "Ders notuna göre kuvvetlendirici giriş empedansı için tipik hedefler hangisidir?",
      secenekler: ["EKG ≥ 10 MΩ, EEG ≥ 100 MΩ", "EKG ≥ 100 MΩ, EEG ≥ 10 MΩ", "EKG ≥ 10 kΩ, EEG ≥ 100 kΩ", "EKG ≥ 1 MΩ, EEG ≥ 1 MΩ"], dogru: 0,
      aciklama: "EEG işareti EKG'den çok daha küçüktür ve elektrot empedansı yüksek olabilir; bu yüzden hedef 10 kat daha yüksektir. Bu, genel tasarım hedefidir; Ze = 50 kΩ ve %0,5 hata gibi sayılar verildiğinde hesaplanan alt sınır yaklaşık 10 MΩ çıkar.",
    },
    {
      id: "te-u4-yukleme-ters", tip: "tf", zorluk: 2,
      soru: "Rin 10 katına çıkarıldığında yükleme hatası her zaman tam olarak 10 kat azalır.",
      dogru: false,
      aciklama: "Yanlış. ε = Ze/(Ze + Rin)'de payda Ze'yi de içerir. Ze = 20 kΩ'da Rin 100 kΩ'dan 1 MΩ'a çıkınca hata yaklaşık 8,5 kat azalır. Rin ≫ Ze oldukça oran 10'a yaklaşır.",
    },
    {
      id: "te-u4-yukleme-frekans", tip: "mcq", zorluk: 2,
      soru: "Elektrot–deri arayüzünün eşdeğer devresinde frekans yükseldikçe empedans nasıl değişir?",
      secenekler: ["Azalır ve seri direnç değerine yaklaşır.", "Artar ve sonsuza doğru gider.", "Frekanstan bağımsız, sabit kalır.", "Önce sıfıra iner, sonra hızla artar."], dogru: 0,
      aciklama: "Arayüzdeki Cd ve Csc kapasitelerinin reaktansı yüksek frekansta küçülür ve paralel dirençleri kısa devre eder. Geriye seri Rjel + Rdoku kalır.",
    },
    {
      id: "te-u4-yukleme-ehc", tip: "mcq", zorluk: 1,
      soru: "Elektrot–elektrolit arayüzünde oluşan ve ölçüm sisteminde DC ofsete yol açabilen potansiyelin simgesi hangisidir?",
      secenekler: ["Ehc", "Cd", "Rsc", "Vcm", "Rjel"], dogru: 0,
      aciklama: "Ehc yarı hücre potansiyelidir. İki elektrotun Ehc değerleri farklıysa aradaki fark diferansiyel DC ofset olarak kuvvetlendiriciye girer.",
    },
  ]),

  ...ders(U, "u4-dengesizlik", [
    {
      id: "te-u4-denge-200", tip: "num", zorluk: 1,
      soru: "İki elektrotun empedansları arasında 20 kΩ fark var ve her ikisinden 10 nA ortak mod akımı akıyor. Diferansiyel hata kaç μV'tur?",
      bosluklar: [["200"]],
      aciklama: "Vd,hata = Icm · (Ze1 − Ze2) = 10 nA · 20 kΩ = 200 μV. 1 mV'luk EKG'ye göre %20 eder.",
    },
    {
      id: "te-u4-denge-v1v2", tip: "num", zorluk: 2,
      soru: "Ze1 = 15 kΩ, Ze2 = 40 kΩ, Icm = 6 nA. Parazit gerilimler V1 = ____ μV ve V2 = ____ μV, aralarındaki farkın büyüklüğü ____ μV olur.",
      bosluklar: [["90"], ["240"], ["150"]],
      aciklama: "V1 = 6 nA · 15 kΩ = 90 μV; V2 = 6 nA · 40 kΩ = 240 μV; |V1 − V2| = 150 μV. nA · kΩ = μV olduğunu bilmek hesabı hızlandırır.",
    },
    {
      id: "te-u4-denge-yuzde", tip: "num", zorluk: 2,
      soru: "Icm = 5 nA ve empedans farkı 12 kΩ. Oluşan hata, 0,5 mV'luk bir EKG işaretinin yüzde kaçıdır?",
      bosluklar: [["12"]],
      aciklama: "5 nA · 12 kΩ = 60 μV; 60 / 500 = 0,12 → %12. Kazanç ikisini de aynı oranda büyüttüğü için sonuç kazanca bağlı değildir.",
    },
    {
      id: "te-u4-denge-izin", tip: "num", zorluk: 3,
      soru: "Icm = 10 nA iken 1 mV'luk EKG'de dengesizlik hatasının en fazla %1 olması isteniyor. İki elektrotun empedansları arasında en fazla kaç kΩ fark olabilir?",
      bosluklar: [["1"]],
      aciklama: "İzin verilen hata 10 μV. ΔZ = 10 μV / 10 nA = 1 kΩ. Pratikte tutturması zor bir sınırdır; bu yüzden Icm'yi azaltan DRL kullanılır.",
    },
    {
      id: "te-u4-denge-cmrr", tip: "tf", zorluk: 2,
      soru: "Elektrot empedans dengesizliğinden doğan hata gerilimi, CMRR'si çok yüksek bir kuvvetlendirici seçilerek yok edilebilir.",
      dogru: false,
      aciklama: "Yanlış. Dengesizlik, ortak mod akımını iki giriş arasında bir **farka** çevirir. Kuvvetlendirici bunu işaretten ayıramaz ve Ad ile büyütür.",
    },
    {
      id: "te-u4-denge-cozum", tip: "mcq", zorluk: 2,
      soru: "Dengesizlik kaynaklı 50 Hz girişimini azaltmak için ders notunun önerdiği çözüm hangisidir?",
      secenekler: ["Yüksek Rin ve DRL devresi", "Yalnızca daha yüksek kazanç", "ADC'nin bit sayısını artırmak", "Örnekleme hızını düşürmek"], dogru: 0,
      aciklama: "Yüksek Rin elektrotlardan akan akımın etkisini, DRL ise ortak mod gerilimini kaynağında azaltır. Kazanç hatayı da işaret kadar büyütür.",
    },
  ]),

  // ---------------------------------------------------------------- CMRR
  ...cozumlu(U, "Örnek Çözümü sunumu, 2. CMRR", [
    {
      id: "te-u4-c-cmrr-1", kavram: "u4-cmrr", zorluk: 1,
      soru: "Bir enstrümantasyon kuvvetlendiricisinin (INA) diferansiyel kazancı Ad = 1000 ve CMRR = 80 dB olarak verilmiştir.\n\n**(a)** CMRR tanımından hareketle ortak mod kazancı Acm'yi hesaplayınız.\n\n**(b)** Vcm = 20 mV büyüklüğünde bir 50 Hz ortak mod gürültüsü uygulandığında, kuvvetlendirici çıkışında oluşan hata gerilimi kaç mV'tur? Bu değer klinik EKG kaydı için kabul edilebilir mi? (Vd = 1 mV)",
      aciklama: "Tanım: $\\text{CMRR(dB)} = 20 \\log_{10}(A_d / A_{cm})$\n\n---\n\n**(a)** 80 = 20 · log₁₀(1000/Acm) → log₁₀(1000/Acm) = 4 → 1000/Acm = 10 000 → **Acm = 0,1**\n\n---\n\n**(b)** Vout,hata = Acm · Vcm = 0,1 · 20 mV = **2 mV**\n\n---\n\nEKG çıkışı 1000 · 1 mV = 1 V. Hata, bunun **%0,2**'sidir. Soruda bir kabul sınırı verilmediği için karar toleransa bağlıdır; %0,2 küçük bir hatadır.",
    },
    {
      id: "te-u4-c-cmrr-2", kavram: "u4-cmrr", zorluk: 2,
      soru: "Bir EKG sisteminde diferansiyel kazanç Ad = 500, 50 Hz şebeke kökenli ortak mod girişi Vcm = 50 mV'tur. Vd = 1 mV EKG sinyali için izin verilen maksimum ortak mod hatası, sinyal genliğinin en fazla %1'i olabilir.\n\n**(a)** Bu toleransı sağlamak için kuvvetlendiricide izin verilen maksimum ortak mod kazancı Acm nedir?\n\n**(b)** Bu Acm değerine karşılık gelen minimum CMRR değeri kaç dB'dir? Hesaplanan değeri standart EKG gereksinimi (≥ 80 dB) ile karşılaştırınız.",
      aciklama: "**(a)** EKG çıkışı: 500 · 1 mV = 500 mV. İzin verilen hata: 500 · 0,01 = 5 mV.\n\n---\n\n5 mV = Acm · 50 mV → **Acm,max = 0,1**\n\n---\n\n**(b)** CMRR = 20 · log₁₀(500/0,1) = 20 · log₁₀(5000) = 20 · 3,699 = **73,98 dB**, yani en az yaklaşık 74 dB.\n\n---\n\nStandart hedef olan 80 dB bunun üzerindedir ve pay bırakır. EEG'de Vd = 50 μV olduğu için gereksinim çok daha sıkıdır.",
    },
    {
      id: "te-u4-c-cmrr-3", kavram: "u4-cmrr", zorluk: 3,
      soru: "Bir EEG sistemi şu parametrelere sahiptir: diferansiyel kazanç Ad = 1000, CMRR = 100 dB, EEG sinyal genliği Vd = 50 μV, 50 Hz ortak mod paraziti Vcm = 100 mV.\n\n**(a)** Kuvvetlendirici çıkışındaki EEG sinyali ve ortak mod hatasını bulunuz. Hata kabul edilebilir düzeyde midir?\n\n**(b)** CMRR frekansla bozunarak 60 dB'e düşerse çıkıştaki hata ne olur? Bu durum EEG sinyali için ne anlam ifade eder?\n\n**(c)** Girişe bağlı empedans dengesizliği Ze1 − Ze2 = 15 kΩ ve Icm = 10 nA ise ek diferansiyel hata kaç μV olur? Sistemin efektif CMRR'si nasıl değişir?",
      aciklama: "**(a)** CMRR = 100 dB → oran 10⁵ → Acm = 1000/10⁵ = 0,01.\n\nEEG çıkışı: 1000 · 50 μV = **50 mV**. Hata: 0,01 · 100 mV = **1 mV** → %2. Kabulü toleransa bağlıdır.\n\n---\n\n**(b)** CMRR = 60 dB → Acm = 1. Hata: 1 · 100 mV = **100 mV**. 50 mV'luk EEG'nin iki katı: işaret gürültüye gömülür.\n\n---\n\n**(c)** Vd,hata = 10 nA · 15 kΩ = **150 μV**: 50 μV'luk EEG'nin 3 katı.\n\n---\n\nDengesizliğin sınırladığı efektif CMRR: 20 · log₁₀(100 mV / 150 μV) = 20 · log₁₀(667) ≈ **56 dB**. Kuvvetlendirici 100 dB olsa da sistem 56 dB gibi davranır. Yüksek Rin, dengeli elektrotlar ve ortak mod kontrolü bu yüzden önemlidir.",
    },
  ]),

  ...ders(U, "u4-cmrr", [
    {
      id: "te-u4-cmrr-acm", tip: "num", zorluk: 1,
      soru: "Ad = 1000 ve CMRR = 100 dB olan bir INA'nın ortak mod kazancı Acm kaçtır?",
      bosluklar: [["0.01"]],
      aciklama: "100 dB → 10⁵. Acm = 1000 / 100 000 = 0,01. Kısa yol: her 20 dB, oranda 10 kat demektir.\n\n[[G-S4-11]]",
    },
    {
      id: "te-u4-cmrr-hata", tip: "num", zorluk: 2,
      soru: "Ad = 200, CMRR = 80 dB, Vcm = 50 mV. Çıkıştaki ortak mod hatası kaç mV'tur?",
      bosluklar: [["1"]],
      aciklama: "Acm = 200 / 10⁴ = 0,02. Hata = 0,02 · 50 = 1 mV.",
    },
    {
      id: "te-u4-cmrr-min", tip: "num", zorluk: 3,
      soru: "Ad = 1000, Vd = 1 mV, Vcm = 100 mV. Ortak mod hatası çıkıştaki işaretin en fazla %1'i olsun. En az kaç dB CMRR gerekir?",
      bosluklar: [["80±0.1"]],
      aciklama: "İşaret çıkışı 1000 mV, izin verilen hata 10 mV → Acm = 10/100 = 0,1. CMRR = 20 log₁₀(1000/0,1) = 20 · 4 = 80 dB.",
    },
    {
      id: "te-u4-cmrr-eeg-min", tip: "num", zorluk: 3,
      soru: "Bir öncekine benzer bir tasarımda işaret **EEG**: Vd = 50 μV, Vcm = 50 mV, izin verilen hata işaretin %1'i. En az kaç dB CMRR gerekir?",
      bosluklar: [["100±0.1"]],
      aciklama: "Girişe indirgenmiş izin: 50 μV · 0,01 = 0,5 μV. CMRR oranı = 50 mV / 0,5 μV = 10⁵ → 100 dB. Kazanç işin içine girmez; notta EEG için verilen ≥ 100 dB hedefi buradan anlaşılır.",
    },
    {
      id: "te-u4-cmrr-girise", tip: "num", zorluk: 2,
      soru: "CMRR = 100 dB ve Vcm = 10 mV iken girişe indirgenmiş ortak mod hatası kaç μV'tur?",
      bosluklar: [["0.1"]],
      aciklama: "10 mV / 10⁵ = 0,1 μV. Ad = 1000 ise çıkışta 100 μV görünür.",
    },
    {
      id: "te-u4-cmrr-vd-vcm", tip: "num", zorluk: 1,
      soru: "V₁ = 101 mV ve V₂ = 99 mV için diferansiyel gerilim Vd = ____ mV, ortak mod gerilimi Vcm = ____ mV olur.",
      bosluklar: [["2"], ["100"]],
      aciklama: "Vd = V₁ − V₂ = 2 mV; Vcm = (V₁ + V₂)/2 = 100 mV.",
    },
    {
      id: "te-u4-cmrr-dusus", tip: "num", zorluk: 2,
      soru: "CMRR frekansla 100 dB'den 80 dB'e düşerse çıkıştaki ortak mod hatası kaç katına çıkar?",
      bosluklar: [["10"]],
      aciklama: "20 dB fark, oranda 10¹ = 10 kat demektir. Veri sayfasında CMRR'nin hangi frekansta verildiğine bu yüzden bakılır.",
    },
    {
      id: "te-u4-cmrr-efektif", tip: "num", zorluk: 3,
      soru: "Vcm = 100 mV iken empedans dengesizliği girişte 100 μV fark oluşturuyor. Dengesizliğin sınırladığı efektif CMRR kaç dB'dir?",
      bosluklar: [["60±0.1"]],
      aciklama: "20 log₁₀(100 mV / 0,1 mV) = 20 · 3 = 60 dB. INA'nın kendi CMRR'si 120 dB olsa bile sistem bunu aşamaz.",
    },
    {
      id: "te-u4-drl", tip: "mcq", zorluk: 1,
      soru: "DRL (sağ bacak sürücü) devresinin görevi nedir?",
      secenekler: ["Ortak mod gerilimini geri beslemeyle azaltmak", "EKG işaretinin genliğini iki katına çıkarmak", "ADC'nin örnekleme hızını artırmak", "Hastayı şebekeden galvanik olarak ayırmak"], dogru: 0,
      aciklama: "DRL, (V₁ + V₂)/2'yi algılar, tersleyip akım sınırlamasından geçirerek vücuda geri verir. Hasta akımı ve çevrim kararlılığı birlikte denetlenmelidir.",
    },
    {
      id: "te-u4-notch-doyum", tip: "tf", zorluk: 2,
      soru: "Kuvvetlendirici 50 Hz girişimi yüzünden doyuma girdiyse, sonradan uygulanan bir çentik filtre kaybolan işareti geri getirir.",
      dogru: false,
      aciklama: "Yanlış. Doyumda tepeler kırpılır ve bilgi kaybolur. Çentik filtre bunu geri alamaz, üstelik yararlı EKG bileşenlerini de etkileyebilir.",
    },
  ]),

  // ---------------------------------------------------------------- INA
  ...cozumlu(U, "Örnek Çözümü sunumu, 3. INA Kazancı", [
    {
      id: "te-u4-c-ina-1", kavram: "u4-ina", zorluk: 1,
      soru: "Üç op-amp enstrümantasyon kuvvetlendiricisi devresinde direnç değerleri şu şekilde seçilmiştir: R = 10 kΩ, RG = 4 kΩ, R4 = R3 = 10 kΩ.\n\n**(a)** Bu değerlerle devrenin toplam diferansiyel kazancı G nedir? R4 = R3 koşulunun kazanca nasıl yansıdığını açıklayınız.\n\n**(b)** Giriş gerilim farkı V1 − V2 = 2,5 mV ise çıkış gerilimi Vout kaç mV'tur?",
      aciklama: "Bağıntı: $G = \\left(1 + \\dfrac{2R}{R_G}\\right) \\dfrac{R_4}{R_3}$\n\n---\n\n**(a)** R4 = R3 olduğundan ikinci kademenin kazancı 1'dir; fark alır ama büyütmez.\n\nG = 1 + (2 · 10)/4 = 1 + 5 = **6**\n\n---\n\n**(b)** Vout = G · (V1 − V2) = 6 · 2,5 mV = **15 mV**",
    },
    {
      id: "te-u4-c-ina-2", kavram: "u4-ina", zorluk: 2,
      soru: "INA128 entegresi kullanılmaktadır (G = 1 + 50 kΩ/RG). EKG sinyali Vd = 1 mV olup kullanılan ADC'nin giriş aralığı ±2 V'tur.\n\n**(a)** ADC girişini neredeyse tam doldurmak (±2 V) için gereken ideal kazanç G nedir?\n\n**(b)** Bu kazancı sağlayan teorik RG değerini hesaplayınız.\n\n**(c)** E24 standart direnç dizisinden 100 Ω seçilirse gerçek kazanç nedir ve hedeften sapma yüzde kaçtır?",
      aciklama: "**(a)** G = 2000 mV / 1 mV = **2000**. Bu ideal tam ölçek hedefidir; pratikte ofset ve doyum için pay bırakılır.\n\n---\n\n**(b)** 2000 = 1 + 50 000/RG → RG = 50 000/1999 ≈ **25,01 Ω**\n\n---\n\n**(c)** G = 1 + 50 000/100 = **501**\n\n---\n\nSapma = (501 − 2000)/2000 = **−%74,95**. 100 Ω hedef kazancı karşılamaz. Ders: seçilen standart direncin verdiği **gerçek** kazancı her zaman yeniden hesapla.",
    },
  ]),

  ...ders(U, "u4-ina", [
    {
      id: "te-u4-ina-11", tip: "num", zorluk: 1,
      soru: "Üç op-amplı INA'da R = 10 kΩ, RG = 2 kΩ, R4/R3 = 1. Giriş farkı 2 mV ise çıkış (VREF'e göre) kaç mV'tur?",
      bosluklar: [["22"]],
      aciklama: "G = 1 + 20/2 = 11; 11 · 2 = 22 mV.",
    },
    {
      id: "te-u4-ina-r4r3", tip: "num", zorluk: 2,
      soru: "R = 25 kΩ, RG = 1 kΩ, R4 = 20 kΩ, R3 = 10 kΩ olan üç op-amplı INA'nın toplam kazancı kaçtır?",
      bosluklar: [["102"]],
      aciklama: "(1 + 50/1) · (20/10) = 51 · 2 = 102. R4 ≠ R3 olunca ikinci kademe de büyütür.",
    },
    {
      id: "te-u4-ina-rg", tip: "num", zorluk: 2,
      soru: "INA128 (G = 1 + 50 kΩ/RG) ile G = 101 elde etmek için RG kaç Ω olmalıdır?",
      bosluklar: [["500"]],
      aciklama: "RG = 50 000 / (101 − 1) = 500 Ω. Formülde G'den 1 çıkarmayı unutma.",
    },
    {
      id: "te-u4-ina-gercek", tip: "num", zorluk: 2,
      soru: "INA128 ile G = 500 hedefleniyor ama RG = 120 Ω takılıyor. Gerçek kazanç yaklaşık kaçtır?",
      bosluklar: [["417.7±1"]],
      aciklama: "G = 1 + 50 000/120 ≈ 417,7. Hedeften yaklaşık %16,5 düşüktür; hedef için RG ≈ 100,2 Ω gerekir.",
    },
    {
      id: "te-u4-ina-ad620", tip: "mcq", zorluk: 2,
      soru: "AD620'de kazanç formülünün katsayısı 50 kΩ değil 49,4 kΩ'dur. RG aynıyken AD620'nin kazancı INA128'e göre nasıldır?",
      secenekler: ["Biraz daha küçüktür", "Biraz daha büyüktür", "Tam olarak aynıdır", "Yaklaşık iki katıdır"], dogru: 0,
      aciklama: "G = 1 + 49,4 kΩ/RG. Pay küçüldüğü için kazanç yaklaşık %1 düşer. Entegre değiştirilirse RG yeniden hesaplanır.",
    },
    {
      id: "te-u4-ina-tek-direnc", tip: "tf", zorluk: 1,
      soru: "RG küçültüldüğünde üç op-amplı INA'nın kazancı artar.",
      dogru: true,
      aciklama: "Doğru. G = 1 + 2R/RG; RG paydadadır. RG hiç takılmazsa (açık devre) kazanç 1 olur.",
    },
  ]),

  ...ders(U, "u4-ofset", [
    {
      id: "te-u4-ofset-101", tip: "num", zorluk: 1,
      soru: "1 mV EKG tepesi 100 mV diferansiyel DC ofsetin üstünde. Kazanç G = 1000 doğrudan uygulansa ideal doğrusal çıkış kaç volt olurdu?",
      bosluklar: [["101"]],
      aciklama: "(100 + 1) mV · 1000 = 101 V. Besleme birkaç volt olduğundan kuvvetlendirici doyuma girer ve EKG görünmez.\n\n[[G-S4-13]]",
    },
    {
      id: "te-u4-ofset-gmax", tip: "num", zorluk: 2,
      soru: "Çıkışı en fazla ±4 V olabilen bir ilk kademede giriş 1 mV EKG + 199 mV ofset. Doyuma girmeden kullanılabilecek en büyük kazanç kaçtır?",
      bosluklar: [["20"]],
      aciklama: "G · 200 mV ≤ 4 V → G ≤ 20. Kalan kazanç, DC ofset yüksek geçiren filtreyle kesildikten **sonra** verilir.",
    },
    {
      id: "te-u4-ofset-sira", tip: "mcq", zorluk: 2,
      soru: "Biyopotansiyel ön uçta doğru kademe sırası hangisidir?",
      secenekler: ["Düşük kazançlı INA → HPF → yüksek kazanç", "Yüksek kazançlı INA → HPF → düşük kazanç", "HPF → ADC → düşük kazançlı INA", "Yüksek kazanç → ADC → HPF"], dogru: 0,
      aciklama: "Önce ofsetin doyurmayacağı küçük bir kazanç, sonra DC'yi kesen HPF, en son asıl kazanç. Buna kazanç yerleşimi denir.",
    },
    {
      id: "te-u4-ofset-toplam", tip: "num", zorluk: 1,
      soru: "İlk kademe G1 = 10, HPF'den sonraki kademe G2 = 100 ise toplam kazanç kaçtır?",
      bosluklar: [["1000"]],
      aciklama: "G = G1 · G2 = 1000. Toplam kazanç aynıdır; fark, ofsetin yalnız ilk 10 kat büyütülmesidir.",
    },
  ]),

  // ---------------------------------------------------------------- Gürültü ve filtreler
  ...ders(U, "u4-gurultu", [
    {
      id: "te-u4-gurultu-isil", tip: "num", zorluk: 3,
      soru: "300 K'de 10 kΩ'luk bir direncin 100 Hz gürültü bant genişliğindeki (ENBW) ısıl gürültüsü kaç μV RMS'tir? ($k = 1{,}38 \\times 10^{-23}$ J/K)",
      bosluklar: [["0.129±0.003"]],
      aciklama: "√(4kTRB) = √(4 · 1,38×10⁻²³ · 300 · 10⁴ · 100) = √(1,656×10⁻¹⁴) ≈ 1,29×10⁻⁷ V = 0,129 μV.",
    },
    {
      id: "te-u4-gurultu-r4", tip: "num", zorluk: 2,
      soru: "Aynı sıcaklık ve bantta kaynak direnci 10 kΩ'dan 40 kΩ'a çıkarsa ısıl gürültü gerilimi kaç katına çıkar?",
      bosluklar: [["2"]],
      aciklama: "Gürültü √R ile orantılıdır: √4 = 2.",
    },
    {
      id: "te-u4-artefakt", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi elektronik gürültü değil **artefakttır**?",
      secenekler: ["Elektrotun hareketle kayması", "Direncin ısıl gürültüsü", "Kuvvetlendiricinin 1/f gürültüsü", "Op-amp'ın giriş gürültüsü"], dogru: 0,
      aciklama: "Artefakt hedef dışı hareket ya da temas etkisidir. Diğerleri devrenin kendi gürültüsüdür.",
    },
  ]),

  ...ders(U, "u4-filtre", [
    {
      id: "te-u4-rc-fc", tip: "num", zorluk: 1,
      soru: "R = 10 kΩ, C = 100 nF olan RC alçak geçiren filtrenin kesim frekansı kaç Hz'dir?",
      bosluklar: [["159.15±1"]],
      aciklama: "τ = RC = 1 ms; fc = 1/(2πRC) = 159,15 Hz. EKG'nin 150 Hz üst sınırına yakın bir seçimdir.",
    },
    {
      id: "te-u4-rc-c", tip: "num", zorluk: 2,
      soru: "R = 10 kΩ ile fc = 40 Hz olan bir RC alçak geçiren filtre için C kaç nF olmalıdır?",
      bosluklar: [["397.9±3"]],
      aciklama: "C = 1/(2π · 10⁴ · 40) = 3,98×10⁻⁷ F ≈ 398 nF. fc, 159 Hz'den yaklaşık 4 kat düşük; C de yaklaşık 4 kat büyüktür.",
    },
    {
      id: "te-u4-rc-kesim", tip: "mcq", zorluk: 1,
      soru: "Birinci dereceden RC alçak geçiren filtrede tam kesim frekansında kazanç ve faz nedir?",
      secenekler: ["−3 dB ve −45°", "0 dB ve 0°", "−20 dB ve −90°", "−6 dB ve −45°", "−3 dB ve −90°"], dogru: 0,
      aciklama: "fc'de |H| = 1/√2 ≈ 0,707 → −3,01 dB; faz −45°. Yüksek frekansta eğim −20 dB/dekad, faz −90°'ye yaklaşır.",
    },
    {
      id: "te-u4-rc-dekad", tip: "num", zorluk: 2,
      soru: "fc = 159 Hz olan birinci dereceden alçak geçiren filtrede 15,9 kHz'deki zayıflatma yaklaşık kaç dB'dir? (pozitif sayı yaz)",
      bosluklar: [["40±0.5"]],
      aciklama: "15,9 kHz, fc'nin 100 katı: iki dekad. 2 · 20 dB = 40 dB.",
    },
    {
      id: "te-u4-hpf-fc", tip: "num", zorluk: 2,
      soru: "EKG taban kayması için C = 1 μF ve R = 3,3 MΩ ile yüksek geçiren filtre kuruluyor. fc kaç Hz'dir?",
      bosluklar: [["0.0482±0.001"]],
      aciklama: "τ = 3,3 s; fc = 1/(2π · 3,3) = 0,0482 Hz: tanısal EKG'nin 0,05 Hz alt sınırına uygundur.",
    },
    {
      id: "te-u4-hpf-solunum", tip: "tf", zorluk: 2,
      soru: "0,048 Hz kesimli yüksek geçiren filtre, 0,2 Hz'lik solunum artefaktını bütünüyle giderir.",
      dogru: false,
      aciklama: "Yanlış. 0,2 Hz'de |H| ≈ 0,972: artefaktın %97'si geçer. Kesimi yükseltmek ise ST bölümünü bozabilir.",
    },
    {
      id: "te-u4-notch-q", tip: "num", zorluk: 2,
      soru: "f₀ = 50 Hz, Q = 25 olan çentik filtrenin −3 dB bant genişliği kaç Hz'dir?",
      bosluklar: [["2"]],
      aciklama: "BW = f₀/Q = 2 Hz; sınırlar yaklaşık 49 ve 51 Hz.",
    },
    {
      id: "te-u4-notch-dar", tip: "mcq", zorluk: 2,
      soru: "Çentik filtrenin Q değeri çok büyütülürse ne olur?",
      secenekler: ["Çentik daralır, çınlama artar.", "Çentik genişler, çınlama azalır.", "Merkez frekansı 100 Hz'e kayar.", "Filtre alçak geçirene dönüşür."], dogru: 0,
      aciklama: "Dar çentik EKG'ye az dokunur ama şebeke frekansı biraz kayarsa ıskalar ve geçici olaylardan sonra çınlar.",
    },
    {
      id: "te-u4-bant-emg", tip: "mcq", zorluk: 1,
      soru: "5-7. hafta notundaki tabloya göre yüzey EMG için örnek ölçüm bandı hangisidir?",
      secenekler: ["20–500 Hz", "0,05–150 Hz", "0,5–100 Hz", "0,1–100 Hz", "20–2000 Hz"], dogru: 0,
      aciklama: "Sırasıyla: EMG 20–500, EKG 0,05–150, EEG 0,5–100, EOG 0,1–100, PCG 20–2000 Hz. Alt sınırın 20 Hz olması hareket artefaktını azaltır.",
    },
    {
      id: "te-u4-analog-dijital", tip: "tf", zorluk: 1,
      soru: "Sayısal filtre, örnekleme sırasında oluşan aliasing'i ve analog kırpılmayı geri alamaz.",
      dogru: true,
      aciklama: "Doğru. Bu yüzden bant sınırlama ve doyumdan korunma ADC'den **önce**, analog tarafta yapılır.",
    },
  ]),

  // ---------------------------------------------------------------- Örnekleme ve ADC
  ...cozumlu(U, "Ders notu, 5-7. hafta · Örnek: Aliasing Hesabı", [
    {
      id: "te-u4-c-alias", kavram: "u4-ornekleme", zorluk: 2,
      soru: "xₐ(t) = 3 cos(100πt) analog sinyali verilmiştir.\n\n**a)** Örtüşmeyi engelleyecek en düşük örnekleme frekansı nedir?\n\n**b)** Fₛ = 200 Hz ile örneklenirse elde edilecek ayrık sinyal nedir?\n\n**c)** Fₛ = 75 Hz ile örneklenirse elde edilecek ayrık sinyal nedir?\n\n**d)** Fₛ = 75 Hz'de elde edilen ayrık sinyal analoğa dönüştürülürse hangi sinyal elde edilir?",
      aciklama: "**a)** 2πF = 100π → F = 50 Hz → Fₛ,min = 2 · 50 = **100 Hz**\n\n---\n\n**b)** f = F/Fₛ = 50/200 = 1/4 → **x(n) = 3 cos(πn/2)**\n\n---\n\n**c)** f = 50/75 = 2/3 → x(n) = 3 cos(4πn/3) = 3 cos(2πn − 2πn/3) = **3 cos(2πn/3)**\n\n---\n\n**d)** f = 1/3 → F = 75/3 = 25 Hz → **yₐ(t) = 3 cos(50πt)**\n\nFₛ = 75 Hz, 100 Hz'in altında olduğu için 50 Hz'lik işaret kaybolmuş, yerine 25 Hz'lik sahte bir işaret gelmiştir.",
    },
  ]),

  ...ders(U, "u4-ornekleme", [
    {
      id: "te-u4-alias-f", tip: "num", zorluk: 1,
      soru: "xₐ(t) = 5 cos(240πt) işareti için Nyquist hızı kaç Hz'dir?",
      bosluklar: [["240"]],
      aciklama: "2πF = 240π → F = 120 Hz; Nyquist hızı 2F = 240 Hz.",
    },
    {
      id: "te-u4-alias-100", tip: "num", zorluk: 2,
      soru: "100 Hz'lik bir işaret 150 örnek/s ile örnekleniyor. Kayıtta kaç Hz'lik bir işaret gibi görünür?",
      bosluklar: [["50"]],
      aciklama: "|100 − 150| = 50 Hz. Nyquist frekansı 75 Hz olduğu için 100 Hz sığmaz ve katlanır; üstelik şebeke girişimiyle karışır.\n\n[[G-S4-12]]",
    },
    {
      id: "te-u4-alias-80", tip: "num", zorluk: 2,
      soru: "xₐ(t) = 2 cos(160πt) işareti Fₛ = 100 Hz ile örneklenip yeniden analoğa çevriliyor. Elde edilen işaretin frekansı kaç Hz'dir?",
      bosluklar: [["20"]],
      aciklama: "F = 80 Hz > 50 Hz: örtüşme var. |80 − 100| = 20 Hz → 2 cos(40πt).",
    },
    {
      id: "te-u4-alias-ayrik", tip: "mcq", zorluk: 2,
      soru: "xₐ(t) = 3 cos(100πt), Fₛ = 400 Hz ile örneklenirse ayrık işaret hangisidir?",
      secenekler: ["3 cos(πn/4)", "3 cos(πn/2)", "3 cos(πn/8)", "3 cos(4πn)", "3 cos(2πn/3)"], dogru: 0,
      aciklama: "f = 50/400 = 1/8 → 3 cos(2πn/8) = 3 cos(πn/4).",
    },
    {
      id: "te-u4-alias-geri", tip: "mcq", zorluk: 1,
      soru: "Aliasing'e karşı doğru önlem hangisidir?",
      secenekler: ["ADC'den önce analog alçak geçiren filtre", "ADC'den sonra sayısal alçak geçiren filtre", "ADC'nin bit sayısını artırmak", "Kayıttan sonra örnek sayısını çoğaltmak"], dogru: 0,
      aciklama: "Katlanan bileşen gerçek işaretle aynı örnekleri verir; ayırt etmek artık mümkün değildir. Önlem örneklemeden önce alınır.",
    },
    {
      id: "te-u4-nyquist-eeg", tip: "tf", zorluk: 2,
      soru: "Üst sınırı 150 Hz olan bir EEG içeriği için 256 örnek/s yeterlidir.",
      dogru: false,
      aciklama: "Yanlış. 256/2 = 128 Hz < 150 Hz. Nottaki örnek 512 örnek/s kullanır (Nyquist frekansı 256 Hz).",
    },
  ]),

  ...ders(U, "u4-adc", [
    {
      id: "te-u4-adc-adim", tip: "num", zorluk: 1,
      soru: "Giriş aralığı −2 V ile +2 V olan 12 bitlik ADC'nin adım büyüklüğü (a = (Vmax − Vmin)/2ⁿ) kaç mV'tur?",
      bosluklar: [["0.977±0.002"]],
      aciklama: "4 V / 4096 = 0,977 mV. Bipolar aralıkta açıklığın 2 V değil 4 V olduğuna dikkat et.",
    },
    {
      id: "te-u4-adc-bit", tip: "num", zorluk: 2,
      soru: "5 V açıklıklı bir ADC'de adımın 1 mV'tan küçük olması için en az kaç bit gerekir?",
      bosluklar: [["13"]],
      aciklama: "2ⁿ > 5000. 2¹² = 4096 yetmez, 2¹³ = 8192 yeter: 13 bit (adım ≈ 0,61 mV).",
    },
    {
      id: "te-u4-adc-kisim", tip: "mcq", zorluk: 1,
      soru: "Ders notuna göre ADC'nin üç ana kısmı hangi sırayla çalışır?",
      secenekler: ["Örnekleme, nicemleme, kodlama", "Nicemleme, örnekleme, kodlama", "Kodlama, örnekleme, nicemleme", "Örnekleme, kodlama, nicemleme"], dogru: 0,
      aciklama: "Önce zaman ayrıklaştırılır, sonra genlik basamaklara yuvarlanır, en son her basamağa ikili kod verilir.",
    },
  ]),

  ...ders(U, "u4-izolasyon", [
    {
      id: "te-u4-izolasyon", tip: "tf", zorluk: 2,
      soru: "Veri hattına dijital izolatör koymak, hasta güvenliği için tek başına yeterlidir.",
      dogru: false,
      aciklama: "Yanlış. Güç beslemesi, referans (toprak) ve kaçak yollar da ayrılmalıdır; hepsi birlikte değerlendirilir.",
    },
    {
      id: "te-u4-izolasyon-ref", tip: "mcq", zorluk: 2,
      soru: "Nottaki blok şemada galvanik izolasyon sınırının hasta tarafında hangisi **bulunmaz**?",
      secenekler: ["Harici MCU ve ekran", "INA", "Analog filtre", "ADC", "Giriş koruma"], dogru: 0,
      aciklama: "Hasta tarafı: elektrot, koruma, INA, filtre, ADC ve izolatörün bir yüzü. MCU ve ekran harici taraftadır; iki tarafın toprakları (GNDhasta, GNDharici) ayrıdır.",
    },
  ]),
];
