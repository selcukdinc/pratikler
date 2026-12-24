// 3. ünite (kaçak akım rölesi) ve 4. ünite (gerilim düşümü)
import { sinav, turet, type Soru } from "./yardimci.ts";

const TEK = "$\\%e = \\frac{200 \\cdot L \\cdot P}{\\kappa \\cdot S \\cdot U^2}$";
const UC = "$\\%e = \\frac{100 \\cdot L \\cdot P}{\\kappa \\cdot S \\cdot U^2}$";

export const hesapUniteleri: Soru[] = [
  ...sinav(3, [
    {
      id: "at-c-kakr", tip: "yaz", zorluk: 2, kavram: "u3-ilke",
      soru: "Kaçak akım rölesi nedir? Yapısını, çalışmasını, çeşitlerini ve kullanıldığı yerleri ayrıntılı olarak anlatınız.",
      aciklama: "**Nedir:** Devreye giden akımla devreden dönen akım arasındaki farkı izleyen ve fark, anma kaçak akımını aşınca devreyi çok kısa sürede açan koruma düzenidir (KAKR).\n\n**Yapısı:** Faz ve nötr iletkenlerinin birlikte geçtiği toroidal akım trafosu, bunun sekonder sargısı, açma bobini, kontaklar ve test düğmesi.\n\n**Çalışması:** Sağlam devrede giden ve dönen akımlar eşittir; trafonun çekirdeğinde oluşturdukları manyetik alanlar birbirini yok eder. Yalıtım hatasında ya da bir insan faza dokunduğunda akımın bir bölümü toprağa akar, nötrden dönen akım azalır. Fark, sekonder sargıda gerilim oluşturur, açma bobini kontakları açar.\n\n**Çeşitleri:** Tek fazlı (2 kutuplu) ve üç fazlı (4 kutuplu). 30 mA **hayat koruma**, 300 mA **yangın koruma** içindir.\n\n**Kullanımı:** Ana panoya ya da dağıtım tablosunun girişine 300 mA, prizlere ve ıslak yerlere (banyo, mutfak) giden devrelere 30 mA konur. Cihazların topraklanmış olması gerekir. Test düğmesine düzenli olarak basılıp çalıştığı denenir.\n\n**Sınırları:** Aşırı yük ve kısa devreye karşı korumaz, bu yüzden sigortayla birlikte kullanılır. Faz ile nötre aynı anda dokunan kişiyi de korumaz; çünkü giden ve dönen akım eşittir.",
    },
  ]),
  ...turet(3, "u3-ilke", [
    {
      id: "at-t3-fark", tip: "mcq", zorluk: 1,
      soru: "Kaçak akım rölesi neyi karşılaştırır?",
      secenekler: ["Giden ve dönen akımı", "Faz ve nötr gerilimini", "İletken ve ortam sıcaklığını", "Aktif ve reaktif gücü"],
      dogru: 0,
      aciklama: "Aradaki fark, toprağa kaçan akımdır.",
    },
    {
      id: "at-t3-ornek", tip: "num", zorluk: 2,
      soru: "Faz iletkeninden 8,000 A gidiyor, nötrden 7,960 A dönüyor. Kaçak akım kaç mA'dir?",
      bosluklar: [["40±0.1"]],
      aciklama: "8,000 − 7,960 = 0,040 A = 40 mA. 30 mA'lik röle açar, 300 mA'lik röle açmaz.",
    },
    {
      id: "at-t3-sagla", tip: "tf", zorluk: 1,
      soru: "Kaçak olmayan bir devrede akım trafosunun sekonderinde gerilim oluşmaz.",
      dogru: true,
      aciklama: "Eşit ve zıt yönlü iki akımın manyetik alanları birbirini götürür.",
    },
  ]),
  ...turet(3, "u3-secim", [
    {
      id: "at-t3-hayat", tip: "mcq", zorluk: 1,
      soru: "İnsan hayatını korumak için prizlerde kullanılan kaçak akım rölesinin anma kaçak akımı kaçtır?",
      secenekler: ["30 mA", "300 mA", "3 A", "30 A"],
      dogru: 0,
      aciklama: "300 mA'lik röle yangın koruma içindir; insan için tehlikeli olan akımların çoğunda açmaz.",
    },
    {
      id: "at-t3-notr", tip: "mcq", zorluk: 2,
      soru: "Rölenin **çıkışındaki** nötr, başka bir devrenin nötrüyle birleştirilirse ne olur?",
      secenekler: ["Röle kaçak olmadan da açabilir", "Rölenin akım sınırı yükselir", "Röle kısa devreyi de korur", "Hiçbir şey değişmez"],
      dogru: 0,
      aciklama: "Dönen akımın bir bölümü röleden geçmez, fark oluşur. Bu yüzden rölenin korunduğu devrenin nötrü ayrı tutulur.",
    },
  ]),
  ...turet(3, "u3-sinir", [
    {
      id: "at-t3-iki-iletken", tip: "mcq", zorluk: 2,
      soru: "Kaçak akım rölesi hangi durumda **açmaz**?",
      secenekler: ["Yalıtılmış zeminde faz ve nötre dokununca", "Kişi toprağa basarken faza dokununca", "Faz iletkeni topraklı gövdeye değince", "Islak prizde akım toprağa kaçınca"],
      dogru: 0,
      aciklama: "Akım kişiden geçip nötrden döndüğü için giden ve dönen akım eşittir; röle bunu bir lamba gibi görür.",
    },
    {
      id: "at-t3-asiri", tip: "tf", zorluk: 1,
      soru: "Kaçak akım rölesi takılan devrede sigortaya gerek kalmaz.",
      dogru: false,
      aciklama: "Yalnız kaçak akım koruması yapan röle aşırı yükü ve kısa devreyi algılamaz; sigorta (otomatik) ayrıca gerekir.",
    },
  ]),

  ...turet(4, "u4-hesap", [
    {
      id: "at-t4-tek-faz", tip: "num", zorluk: 2,
      soru: "230 V tek fazlı, 20 m uzunluğundaki linye 2,5 mm² bakır iletkenle çekilmiş ve 2000 W'lık yükü besliyor. κ = 56 m/Ω·mm².\n\nBoşluk 1: yüzde gerilim düşümü (%), Boşluk 2: gerilim düşümü (V)",
      bosluklar: [["1.08±0.01"], ["2.48±0.02"]],
      aciklama: `Tek fazda akım iki iletkenden geçtiği için çarpan 200'dür: ${TEK}\n---\n$\\%e = \\frac{200 \\cdot 20 \\cdot 2000}{56 \\cdot 2{,}5 \\cdot 230^2} = 1{,}08$\n---\n$\\Delta U = 230 \\cdot 0{,}0108 = 2{,}48$ V. %1,5 sınırının altındadır.`,
    },
    {
      id: "at-t4-uc-faz", tip: "num", zorluk: 2,
      soru: "400 V üç fazlı, 30 m uzunluğundaki kolon hattı 6 mm² bakır iletkenle çekilmiş ve 15 kW'lık yükü besliyor. κ = 56 m/Ω·mm². Yüzde gerilim düşümü kaçtır?",
      bosluklar: [["0.84±0.01"]],
      aciklama: `Üç fazda çarpan 100, gerilim fazlar arası gerilimdir: ${UC}\n---\n$\\%e = \\frac{100 \\cdot 30 \\cdot 15000}{56 \\cdot 6 \\cdot 400^2} = 0{,}84$`,
    },
    {
      id: "at-t4-toplam", tip: "num", zorluk: 3,
      soru: "Kolon hattı üç fazlı (400 V, 25 m, 10 mm², 12 kW), buna bağlı en uzak linye tek fazlıdır (230 V, 15 m, 2,5 mm², 1500 W). İletkenler bakır, κ = 56 m/Ω·mm². En uzak noktadaki toplam yüzde gerilim düşümü kaçtır?",
      bosluklar: [["0.94±0.01"]],
      aciklama: "Enerjinin geçtiği hatların yüzdeleri toplanır.\n---\nKolon: $\\frac{100 \\cdot 25 \\cdot 12000}{56 \\cdot 10 \\cdot 400^2} = 0{,}335$\n---\nLinye: $\\frac{200 \\cdot 15 \\cdot 1500}{56 \\cdot 2{,}5 \\cdot 230^2} = 0{,}608$\n---\nToplam %0,94; %1,5 sınırının altında.",
    },
    {
      id: "at-t4-iki-kat-boy", tip: "mcq", zorluk: 1,
      soru: "Güç ve kesit aynı kalıp hattın uzunluğu iki katına çıkarsa yüzde gerilim düşümü ne olur?",
      secenekler: ["İki katına çıkar", "Dört katına çıkar", "Yarıya iner", "Değişmez"],
      dogru: 0,
      aciklama: "Düşüm uzunluk ve güçle doğru, kesitle ters orantılıdır.",
    },
  ]),
  ...turet(4, "u4-kesit", [
    {
      id: "at-t4-sinirlar", tip: "mcq", zorluk: 1,
      soru: "İç tesislerde yapı bağlantı kutusundan sonraki gerilim düşümü sınırları hangisinde doğrudur?",
      secenekler: ["Aydınlatma ve priz %1,5, motor %3", "Aydınlatma ve priz %3, motor %1,5", "Aydınlatma ve priz %5, motor %10", "Hepsi için %10"],
      dogru: 0,
      sabit: true,
      aciklama: "Elektrik İç Tesisleri Yönetmeliği'ndeki sınırlardır. Lambalar gerilim değişiminden daha çok etkilendiği için sınırları daha dardır.",
    },
    {
      id: "at-t4-kesit-bul", tip: "num", zorluk: 3,
      soru: "230 V tek fazlı, 35 m uzunluğundaki priz linyesi 3000 W besleyecek. Gerilim düşümü %1,5'i geçmeyecek; bakır için κ = 56 m/Ω·mm².\n\n(Standart kesitler: 1,5 - 2,5 - 4 - 6 - 10 mm²)\n\nBoşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)",
      bosluklar: [["4.73±0.03"], ["6±0"]],
      aciklama: `${TEK} formülünden S çekilir:\n---\n$S = \\frac{200 \\cdot 35 \\cdot 3000}{56 \\cdot 1{,}5 \\cdot 230^2} = 4{,}73$ mm²\n---\nBir üst standart kesit 6 mm² seçilir.`,
    },
    {
      id: "at-t4-motor", tip: "num", zorluk: 2,
      soru: "400 V üç fazlı, 40 m uzunluğundaki 4 mm² bakır hat 11 kW'lık motoru besliyor (κ = 56 m/Ω·mm²). Yüzde gerilim düşümü kaçtır?",
      bosluklar: [["1.23±0.01"]],
      aciklama: "$\\%e = \\frac{100 \\cdot 40 \\cdot 11000}{56 \\cdot 4 \\cdot 400^2} = 1{,}23$. Motor sınırı olan %3'ün altındadır. Kesitin akım taşıma kapasitesi ayrıca denetlenir.",
    },
  ]),
];
