// 3. ünite: Kompanzasyon
import { sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 3;
const GUC = "$\\varphi_1 = \\arccos 0{,}86 = 30{,}68°$, $P = 20 \\cdot 0{,}86 = 17{,}2$ kW, $Q = 20 \\cdot \\sin\\varphi_1 = 10{,}21$ kVAr.";
const YER = "Kondansatörler yükün hemen yanına, yüke **paralel** bağlanır; böylece reaktif akım hattan akmaz.";

export const unite3: Soru[] = [
  ...sinav(U, [
    {
      id: "ed-c-komp-17", tip: "num", zorluk: 3, kavram: "u3-kondansator", sinav: sinavAdi("but17", 3),
      soru: "3 fazlı bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz, U_n = 380 V'luk bir yük var. Güç faktörünün **1** yapılması isteniyor. Gereken reaktif gücü ve **üçgen** bağlı kondansatörlerin her birinin değerini bulunuz.\n\nBoşluk 1: Q (kVAr), Boşluk 2: üçgen bağlantıda faz başına C (µF)",
      bosluklar: [["10.21±0.05"], ["75±0.6"]],
      aciklama: `${GUC}\n---\ncos φ = 1 için reaktif gücün tamamı karşılanır: $Q_C = 10{,}21$ kVAr.\n---\nÜçgende her kondansatörün üzerinde 380 V vardır: $C = \\frac{Q_C}{3 \\cdot 2\\pi f \\cdot U^2} = \\frac{10206}{3 \\cdot 314{,}16 \\cdot 380^2} = 75$ µF.\n\nYıldız bağlansaydı 3 katı, 225 µF gerekirdi. ${YER}`,
    },
    {
      id: "ed-c-komp-18", tip: "num", zorluk: 3, kavram: "u3-kondansator", sinav: sinavAdi("final18", 2),
      soru: "3 fazlı bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz, U_n = 380 V'luk bir yük var. Güç faktörünün **0,97** yapılması isteniyor. Gereken reaktif gücü ve **üçgen** bağlı kondansatörlerin her birinin değerini bulunuz.\n\nBoşluk 1: Q_C (kVAr), Boşluk 2: üçgen bağlantıda faz başına C (µF)",
      bosluklar: [["5.9±0.05"], ["43.3±0.5"]],
      aciklama: `${GUC}\n---\n$Q_C = P(\\tan\\varphi_1 - \\tan\\varphi_2) = 17{,}2 \\cdot (0{,}5934 - 0{,}2506) = 5{,}90$ kVAr.\n---\n$C = \\frac{5895}{3 \\cdot 314{,}16 \\cdot 380^2} = 43{,}3$ µF. Yıldız bağlansaydı 130 µF gerekirdi. ${YER}`,
    },
    {
      id: "ed-c-komp-21", tip: "num", zorluk: 2, kavram: "u3-kondansator", sinav: sinavAdi("but21", 2),
      soru: "**Tek fazlı** bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz'lik bir yük var; hattın nominal gerilimi 220 V. Güç faktörünün 1 yapılması için bağlanması gereken kondansatörün değeri kaç µF'dır?",
      bosluklar: [["671±4"]],
      aciklama: `${GUC}\n---\nTek fazda tek kondansatör vardır: $C = \\frac{Q}{2\\pi f U^2} = \\frac{10206}{314{,}16 \\cdot 220^2} = 6{,}71 \\cdot 10^{-4}$ F = 671 µF. ${YER}`,
    },
  ]),
  ...turet(U, "u3-reaktif", [
    {
      id: "ed-t3-neden", tip: "mcq", zorluk: 1,
      soru: "Yükün yanında kompanzasyon yapmak hattı nasıl etkiler?",
      secenekler: ["Hat akımını ve kaybı azaltır", "Yükün aktif gücünü azaltır", "Hattın direncini azaltır", "Şebeke frekansını yükseltir"],
      dogru: 0,
      aciklama: "Reaktif akım artık hattan akmaz. Yükün çektiği aktif güç aynı kalır; toplam akım, dolayısıyla $I^2R$ kaybı ve gerilim düşümü azalır.",
    },
    {
      id: "ed-t3-q", tip: "num", zorluk: 1,
      soru: "S = 50 kVA, cos φ = 0,8 olan yükün aktif ve reaktif gücünü bulunuz.\n\nBoşluk 1: P (kW), Boşluk 2: Q (kVAr)",
      bosluklar: [["40"], ["30"]],
      aciklama: "P = 50·0,8 = 40 kW; sin φ = 0,6, Q = 50·0,6 = 30 kVAr.",
    },
    {
      id: "ed-t3-akim-oran", tip: "num", zorluk: 2,
      soru: "Aktif gücü değişmeyen bir yükün güç faktörü 0,8'den 1'e çıkarılırsa hat akımı yüzde kaç azalır?",
      bosluklar: [["20±0.1"]],
      aciklama: "Akım, P sabitken cos φ ile ters orantılıdır: yeni akım eskisinin 0,8 katı olur, yani %20 azalır. Kayıp ise 0,8² = 0,64 katına iner.",
    },
    {
      id: "ed-t3-asiri", tip: "tf", zorluk: 2,
      soru: "Yükün reaktif gücünden daha büyük kondansatör bağlanırsa sistem kapasitif çalışmaya geçer.",
      dogru: true,
      aciklama: "Buna aşırı kompanzasyon denir; gerilimi yükseltebilir ve kapasitif reaktif de ücretlendirilir.",
    },
  ]),
  ...turet(U, "u3-kondansator", [
    {
      id: "ed-t3-ucgen-yildiz", tip: "mcq", zorluk: 2,
      soru: "Aynı reaktif güç için yıldız bağlı kondansatörün sığası üçgen bağlınınkinin kaç katıdır?",
      secenekler: ["3", "$\\sqrt{3}$", "1/3", "1"],
      dogru: 0,
      aciklama: "Yıldızda kondansatörün gerilimi $U/\\sqrt{3}$'tür; güç gerilimin karesiyle orantılı olduğundan 3 kat sığa gerekir. Alçak gerilimde bu yüzden üçgen bağlantı seçilir.",
    },
    {
      id: "ed-t3-qc", tip: "num", zorluk: 2,
      soru: "P = 50 kW'lık bir yükün güç faktörü 0,80'den 0,95'e çıkarılacak. Kaç kVAr'lık kondansatör gerekir?",
      bosluklar: [["21.07±0.1"]],
      aciklama: "tan φ₁ = 0,75 ve tan φ₂ = 0,3287. $Q_C = 50 \\cdot (0{,}75 - 0{,}3287) = 21{,}07$ kVAr.",
    },
    {
      id: "ed-t3-c-ucgen", tip: "num", zorluk: 2,
      soru: "400 V, 50 Hz'lik 3 fazlı şebekede 15 kVAr üretecek **üçgen** bağlı kondansatörlerin her biri kaç µF olmalıdır?",
      bosluklar: [["99.5±0.7"]],
      aciklama: "$C = \\frac{15000}{3 \\cdot 314{,}16 \\cdot 400^2} = 99{,}5$ µF.",
    },
    {
      id: "ed-t3-gerilim-kare", tip: "mcq", zorluk: 2,
      soru: "Bir kondansatörün uçlarındaki gerilim yarıya inerse ürettiği reaktif güç ne olur?",
      secenekler: ["Dörtte birine iner", "Yarıya iner", "Değişmez", "İki katına çıkar"],
      dogru: 0,
      aciklama: "$Q = 2\\pi f C U^2$; güç gerilimin karesiyle orantılıdır.",
    },
  ]),
];
