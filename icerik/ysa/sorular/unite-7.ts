// 7. ünite: 2020 finalindeki 2-2-2 ağı, bias'lı XOR örneği, performans ve tasarım kararları
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 7;

const FINAL_AG =
  "Soru 4 ve Soru 5 için sağda gösterilen YSA yapısı ve aşağıda belirtilen ağırlık değerlerini kullanınız.\n\n[[G-S7-1]]\n\n- Wxa11= 0.5, Wxa12= 0.2, Wxa21= - 0.5, Wxa22= 0.1\n- Waç11= 0.4, Waç12= 0.7, Waç21= 0.6, Waç22= - 0.2\n\n| X1 | X2 | Y1 | Y2 |\n|---|---|---|---|\n| 4 | 2 | 0 | 1 |\n\nöğrenme katsayısı=0.9\n\ngeri yayılım algoritması, sigmoid fonksiyon ve yukarıda tabloda verilen değerleri kullanarak;";

// Finaldekiyle aynı kalıpta, sayıları başka bir ağ
const BENZER =
  "Bias'sız 2-2-2 ağı, sigmoid. Girdi → ara: $A_{11} = 0.3$, $A_{12} = -0.1$, $A_{21} = 0.2$, $A_{22} = 0.3$. Ara → çıktı: $W_{11} = 0.5$, $W_{12} = -0.3$, $W_{21} = 0.2$, $W_{22} = 0.6$ (ilk indis kaynak, ikinci indis hedef eleman). Girdi $x = (1, 2)$, beklenen $B = (1, 0)$, $\\lambda = 0.5$.";

export const unite7: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-f20-4", tip: "num", zorluk: 3, kavram: "u7-final", sinav: "2020 Final, soru 4",
      soru: `${FINAL_AG}\n\nSORU 4) Toplam Hatayı hesaplayınız (15p).\n\nBoşluk 1: toplam hata (en az üç ondalık)`,
      bosluklar: [["0.312±0.002"]],
      aciklama: "Önce ileri hesap yapılır, sonra $TH = \\frac{1}{2}\\sum E_m^2$. Bias verilmediği için yoktur. Wxa12, X1'den A2'ye giden ağırlıktır.\n---\n**Ara NET:** $A_1$: $0.5 \\cdot 4 + (-0.5) \\cdot 2 = 1$. $A_2$: $0.2 \\cdot 4 + 0.1 \\cdot 2 = 1$.\n---\n**Ara çıktı:** ikisi de $\\frac{1}{1 + e^{-1}} \\approx 0.7311$.\n---\n**Çıktı NET:** $\\text{Ç}_1$: $0.4 \\cdot 0.7311 + 0.6 \\cdot 0.7311 \\approx 0.7311$. $\\text{Ç}_2$: $0.7 \\cdot 0.7311 - 0.2 \\cdot 0.7311 \\approx 0.3655$.\n---\n**Çıktılar:** $\\text{Ç}_1 \\approx 0.6750$, $\\text{Ç}_2 \\approx 0.5904$.\n---\n**Hatalar:** $E_1 = 0 - 0.6750 = -0.6750$, $E_2 = 1 - 0.5904 = 0.4096$.\n---\n$TH = \\frac{1}{2}(0.4557 + 0.1678) \\approx 0.3117$",
    },
    {
      id: "ys-f20-5", tip: "num", zorluk: 3, kavram: "u7-final", sinav: "2020 Final, soru 5",
      soru: `${FINAL_AG}\n\nSORU 5) Ağırlık değerlerini güncelleyiniz (25p).\n\n(Köşeli parantez içinde, noktalı ondalıkla ve en az üç ondalıkla yaz.)\n\nBoşluk 1: yeni [Waç11 Waç12 Waç21 Waç22], Boşluk 2: yeni [Wxa11 Wxa12 Wxa21 Wxa22]`,
      bosluklar: [["[0.3026 0.7652 0.5026 -0.1348]±0.0015"], ["[0.5072 0.1231 -0.4964 0.0615]±0.0015"]],
      aciklama: "İleri hesap 4. sorudaki gibidir: $a_1 = a_2 \\approx 0.7311$, $\\text{Ç}_1 \\approx 0.6750$, $\\text{Ç}_2 \\approx 0.5904$, $E_1 \\approx -0.6750$, $E_2 \\approx 0.4096$. Momentum verilmediği için $\\Delta W = \\lambda \\delta \\text{Ç}$.\n---\n**Çıktı δ:** $\\delta_1 = 0.6750 \\cdot 0.3250 \\cdot (-0.6750) \\approx -0.1481$. $\\delta_2 = 0.5904 \\cdot 0.4096 \\cdot 0.4096 \\approx 0.0991$.\n---\n**Ara δ** (eski Waç ile), $a(1-a) \\approx 0.1966$:\n\n$\\delta_{A1} = 0.1966 \\cdot (-0.1481 \\cdot 0.4 + 0.0991 \\cdot 0.7) \\approx 0.0020$\n\n$\\delta_{A2} = 0.1966 \\cdot (-0.1481 \\cdot 0.6 + 0.0991 \\cdot (-0.2)) \\approx -0.0214$\n---\n**Ara → çıktı:** $\\Delta = 0.9 \\cdot \\delta \\cdot 0.7311$; birinci çıktıya gidenler $-0.0974$, ikinciye gidenler $+0.0652$ değişir.\n\nWaç11 $= 0.3026$, Waç12 $= 0.7652$, Waç21 $= 0.5026$, Waç22 $= -0.1348$\n---\n**Girdi → ara:** $\\Delta = 0.9 \\cdot \\delta_A \\cdot x$\n\nWxa11 $= 0.5 + 0.9 \\cdot 0.0020 \\cdot 4 \\approx 0.5072$, Wxa21 $= -0.5 + 0.9 \\cdot 0.0020 \\cdot 2 \\approx -0.4964$\n\nWxa12 $= 0.2 - 0.9 \\cdot 0.0214 \\cdot 4 \\approx 0.1231$, Wxa22 $= 0.1 - 0.9 \\cdot 0.0214 \\cdot 2 \\approx 0.0615$",
    },
  ]),

  ...sunum(U, "u7-final", [
    {
      id: "ys-u7-b-ileri", tip: "num", zorluk: 2,
      soru: `${BENZER}\n\nİleri hesabı yap (en az üç ondalık).\n\nBoşluk 1: ara çıktılar [a1 a2], Boşluk 2: ağ çıktıları [Ç1 Ç2]`,
      bosluklar: [["[0.668 0.622]±0.002"], ["[0.613 0.543]±0.002"]],
      aciklama: "**Ara NET:** $0.3 \\cdot 1 + 0.2 \\cdot 2 = 0.7$ ve $-0.1 \\cdot 1 + 0.3 \\cdot 2 = 0.5$.\n---\n**Ara çıktı:** $\\sigma(0.7) \\approx 0.6682$, $\\sigma(0.5) \\approx 0.6225$.\n---\n**Çıktı NET:** $0.5 \\cdot 0.6682 + 0.2 \\cdot 0.6225 \\approx 0.4586$ ve $-0.3 \\cdot 0.6682 + 0.6 \\cdot 0.6225 \\approx 0.1730$.\n---\n**Çıktılar:** $0.6127$ ve $0.5431$.",
    },
    {
      id: "ys-u7-b-th", tip: "num", zorluk: 2,
      soru: `${BENZER}\n\nİleri hesapta çıktılar $\\text{Ç} = (0.6127, 0.5431)$ bulundu. Toplam hata ve çıktı δ'ları nedir? (En az üç ondalık.)\n\nBoşluk 1: toplam hata, Boşluk 2: δ değerleri [δ1 δ2]`,
      bosluklar: [["0.2225±0.001"], ["[0.0919 -0.1348]±0.0008"]],
      aciklama: "$E_1 = 1 - 0.6127 = 0.3873$, $E_2 = 0 - 0.5431 = -0.5431$.\n---\n$TH = \\frac{1}{2}(0.1500 + 0.2950) \\approx 0.2225$\n---\n$\\delta_1 = 0.6127 \\cdot 0.3873 \\cdot 0.3873 \\approx 0.0919$\n---\n$\\delta_2 = 0.5431 \\cdot 0.4569 \\cdot (-0.5431) \\approx -0.1348$",
    },
    {
      id: "ys-u7-b-cikti-agirlik", tip: "num", zorluk: 3,
      soru: `${BENZER}\n\nAra çıktılar $(0.6682, 0.6225)$, çıktı δ'ları $(0.0919, -0.1348)$ bulundu. Ara → çıktı ağırlıklarını güncelle (en az üç ondalık).\n\nBoşluk 1: yeni [W11 W12 W21 W22]`,
      bosluklar: [["[0.5307 -0.3450 0.2286 0.5581]±0.001"]],
      aciklama: "$\\Delta W_{jm} = \\lambda \\delta_m a_j$; indisler karışmasın diye önce kaynağı, sonra hedefi belirle.\n---\n$W_{11} = 0.5 + 0.5 \\cdot 0.0919 \\cdot 0.6682 \\approx 0.5307$\n---\n$W_{12} = -0.3 + 0.5 \\cdot (-0.1348) \\cdot 0.6682 \\approx -0.3450$\n---\n$W_{21} = 0.2 + 0.5 \\cdot 0.0919 \\cdot 0.6225 \\approx 0.2286$\n---\n$W_{22} = 0.6 + 0.5 \\cdot (-0.1348) \\cdot 0.6225 \\approx 0.5581$",
    },
    {
      id: "ys-u7-b-ara-agirlik", tip: "num", zorluk: 3,
      soru: `${BENZER}\n\nAra çıktılar $(0.6682, 0.6225)$, çıktı δ'ları $(0.0919, -0.1348)$ bulundu. Ara δ'ları ve yeni girdi → ara ağırlıklarını bul (δ için dört, ağırlık için en az üç ondalık).\n\nBoşluk 1: ara δ [δa1 δa2], Boşluk 2: yeni [A11 A12 A21 A22]`,
      bosluklar: [["[0.0192 -0.0147]±0.0003"], ["[0.3096 -0.1073 0.2192 0.2853]±0.001"]],
      aciklama: "Ara δ hesaplanırken $W$'nin **güncellenmemiş** değerleri kullanılır.\n---\n$\\delta_{a1} = 0.6682 \\cdot 0.3318 \\cdot (0.0919 \\cdot 0.5 + (-0.1348)(-0.3)) \\approx 0.0192$\n---\n$\\delta_{a2} = 0.6225 \\cdot 0.3775 \\cdot (0.0919 \\cdot 0.2 + (-0.1348) \\cdot 0.6) \\approx -0.0147$\n---\n$A_{11} = 0.3 + 0.5 \\cdot 0.0192 \\cdot 1 \\approx 0.3096$, $A_{21} = 0.2 + 0.5 \\cdot 0.0192 \\cdot 2 \\approx 0.2192$\n---\n$A_{12} = -0.1 - 0.5 \\cdot 0.0147 \\cdot 1 \\approx -0.1073$, $A_{22} = 0.3 - 0.5 \\cdot 0.0147 \\cdot 2 \\approx 0.2853$",
    },
    {
      id: "ys-u7-eski-agirlik", tip: "tf", zorluk: 2,
      soru: "Aynı adımda ara elemanın δ'sı hesaplanırken ara → çıktı ağırlıklarının yeni (güncellenmiş) değerleri kullanılır.",
      dogru: false,
      aciklama: "Yanlış. Hata, o çıktıyı üreten **eski** ağırlıklarla oluşmuştur; geriye de onlarla taşınır. Güvenli yol: önce bütün δ'ları hesapla, sonra bütün ağırlıkları güncelle.",
    },
  ]),

  ...sunum(U, "u7-xor", [
    {
      id: "ys-u7-xor-bias", tip: "mcq", zorluk: 2,
      soru: "XOR ağına $(0, 0)$ örneği gösteriliyor, hata sıfırdan farklı, momentum için önceki değişim 0. Girdi katmanından ara katmana giden ağırlıklardan hangileri değişir?",
      secenekler: ["Yalnızca bias'tan gelenler", "Yalnızca iki girdiden gelenler", "Yalnızca birinci girdiden gelenler", "Girdilerden ve bias'tan gelenler"],
      dogru: 0,
      aciklama: "Değişim $\\lambda \\delta_j x_k$'dir. İki girdi de 0 olduğu için onların ağırlıkları değişmez; bias girişi 1 olduğu için **bias ağırlıkları** değişir.",
    },
    {
      id: "ys-u7-xor-ileri", tip: "num", zorluk: 2,
      soru: "Bias'lı bir XOR ağında $(0,0)$ örneği için ara çıktılar $0.5845$ ve $0.4712$. Çıktı elemanına gelen ağırlıklar: ilk aradan $0.1647$, ikinciden $0.7526$, bias'tan $-0.9934$. Çıktı elemanında sigmoid var. (En az üç ondalık.)\n\nBoşluk 1: NET, Boşluk 2: çıktı",
      bosluklar: [["-0.5425±0.002"], ["0.3676±0.002"]],
      aciklama: "Bias girişi 1 olduğundan ağırlığı doğrudan toplanır.\n---\n$NET = 0.5845 \\cdot 0.1647 + 0.4712 \\cdot 0.7526 + 1 \\cdot (-0.9934)$\n---\n$= 0.0963 + 0.3546 - 0.9934 \\approx -0.5425$\n---\n$\\text{Ç} = \\frac{1}{1 + e^{0.5425}} \\approx 0.3676$. Beklenen 0 olduğu için $E = -0.3676$.",
    },
    {
      id: "ys-u7-xor-momentum", tip: "num", zorluk: 3,
      soru: "XOR ağının ikinci adımında bir ara → çıktı ağırlığı $0.1398$; önceki adımdaki değişimi $-0.025$. Bu adımda $\\delta = 0.1481$, ara çıktı $0.3581$, $\\lambda = 0.5$, $\\alpha = 0.8$. (En az dört ondalık.)\n\nBoşluk 1: yeni değişim, Boşluk 2: yeni ağırlık",
      bosluklar: [["0.0065±0.0002"], ["0.1463±0.0003"]],
      aciklama: "Delta kısmı: $0.5 \\cdot 0.1481 \\cdot 0.3581 \\approx 0.0265$.\n---\nMomentum kısmı: $0.8 \\cdot (-0.025) = -0.02$.\n---\n$\\Delta \\approx 0.0065$. Önceki değişim ters yönde olduğu için adım küçüldü.\n---\nYeni ağırlık: $0.1398 + 0.0065 = 0.1463$.",
    },
  ]),

  ...sunum(U, "u7-performans", [
    {
      id: "ys-u7-p", tip: "num", zorluk: 1,
      soru: "Test setindeki 50 örneğin 42'sine doğru cevap veren ağın performans oranı $P$ yüzde kaçtır?",
      bosluklar: [["84"]],
      aciklama: "$P = \\frac{D}{T} \\times 100 = \\frac{42}{50} \\times 100 = 84$. $D$ ve $T$ yalnızca **test setinden** sayılır.",
    },
    {
      id: "ys-u7-ezber", tip: "mcq", zorluk: 1,
      soru: "Bir ağ eğitim örneklerinin %100'ünü, test örneklerinin %15'ini doğru biliyor. Ne söylenir?",
      secenekler: ["Ağ iyi genelliyor", "Ağ ezberlemiş", "Test seti çok büyük", "Öğrenme henüz başlamamış"],
      dogru: 1,
      aciklama: "Eğitimde çok iyi, görmediği örneklerde çok kötü: ağ öğrenmemiş, **ezberlemiştir**.",
    },
  ]),

  ...sunum(U, "u7-veri", [
    {
      id: "ys-u7-olcek", tip: "num", zorluk: 2,
      soru: "Bir girdi eğitim setinde en az 20, en çok 70 değerini alıyor. $x' = \\frac{x - x_{min}}{x_{max} - x_{min}}$ ile 0-1 aralığına ölçeklenirse 35 hangi değere dönüşür?",
      bosluklar: [["0.3"]],
      aciklama: "$\\frac{35 - 20}{70 - 20} = \\frac{15}{50} = 0.3$. Ölçekleme büyük sayıların sigmoidi doyurmasını ve bir girdinin ötekileri bastırmasını önler.",
    },
    {
      id: "ys-u7-ornek-secimi", tip: "mcq", zorluk: 1,
      soru: "ÇKA'nın eğitim örnekleri nasıl seçilmelidir?",
      secenekler: [
        "Yalnızca en kolay örneklerden",
        "Yalnızca birbirine çok benzeyenlerden",
        "Yalnızca sınıf sınırındakilerden",
        "Problem uzayının her bölgesinden",
      ],
      dogru: 3,
      aciklama: "Ağ yalnızca gördüğü bölgeleri öğrenir; örnekler problem uzayının **tamamını temsil etmelidir**.",
    },
    {
      id: "ys-u7-cikti-sayisal", tip: "tf", zorluk: 1,
      soru: "Çıktılar sayısal olarak gösterilmezse çıktı ile beklenen değer arasındaki hata hesaplanamaz.",
      dogru: true,
      aciklama: "Doğru. $E = B - \\text{Ç}$ bir çıkarma işlemidir; \"iyi/kötü\" gibi çıktılar da önce sayıya çevrilir.",
    },
  ]),

  ...sunum(U, "u7-parametre", [
    {
      id: "ys-u7-lambda-buyuk", tip: "mcq", zorluk: 2,
      soru: "Öğrenme katsayısının çok **büyük** seçilmesi neye yol açar?",
      secenekler: [
        "Ağ yerel çözümler arasında dolaşır",
        "Ağırlıklar hiç değişmez",
        "Öğrenme süresi gereksiz uzar",
        "Momentum terimi sıfırlanır",
      ],
      dogru: 0,
      aciklama: "Adımlar büyük olunca ağ çözümün üstünden atlar ve **dolaşır**. Çok küçük katsayı ise öğrenme süresini uzatır.",
    },
    {
      id: "ys-u7-momentum-kucuk", tip: "mcq", zorluk: 2,
      soru: "Momentum katsayısı çok küçük seçilirse ne zorlaşır?",
      secenekler: ["Test setini ayırmak", "Yerel çözümlerden kurtulmak", "Girdileri ölçeklemek", "Toplam hatayı hesaplamak"],
      dogru: 1,
      aciklama: "Momentum, önceki değişimin bir bölümünü ekleyerek ağın **yerel çözümden** çıkmasına yardım eder. Çok büyüğü de tek bir çözüme yerleşmeyi zorlaştırır.",
    },
    {
      id: "ys-u7-baslangic", tip: "tf", zorluk: 2,
      soru: "Aynı ağ aynı örneklerle eğitilse bile farklı başlangıç ağırlıkları farklı sonuçlara götürebilir.",
      dogru: true,
      aciklama: "Doğru. Hata eğrisinin birçok çukuru vardır; başlangıç noktası hangi çukura inileceğini belirler ve biri kabul edilebilir hatanın altına inmeyebilir.",
    },
  ]),

  ...sunum(U, "u7-sunum", [
    {
      id: "ys-u7-guncelleme-sayisi", tip: "num", zorluk: 2,
      soru: "120 örnekli eğitim seti 5 epok gösteriliyor. Ağırlıklar üç ayrı yöntemle kaç kez değişir?\n\nBoşluk 1: her örnekte (pattern based), Boşluk 2: her 30 örnekte (batch based), Boşluk 3: bütün set bitince (epoch based)",
      bosluklar: [["600±0"], ["20±0"], ["5±0"]],
      aciklama: "Her örnekte: $120 \\cdot 5 = 600$.\n---\nHer 30 örnekte: epok başına $120/30 = 4$, toplam $4 \\cdot 5 = 20$.\n---\nBütün set bitince: epok başına 1, toplam 5.",
    },
    {
      id: "ys-u7-durdurma", tip: "mcq", zorluk: 1,
      soru: "Sunumda sayılan iki durdurma kriteri hangi ikilidir?",
      secenekler: [
        "Ağırlıkların sıfırlanması ve sürenin dolması",
        "Test hatasının artması ve örneklerin bitmesi",
        "Hatanın eşiğin altına inmesi ve iterasyon sayısının dolması",
        "Momentumun sıfırlanması ve ağın budanması",
      ],
      dogru: 2,
      aciklama: "Eğitim ya **hata belirlenen değerin altına düşünce** ya da **belirlenen iterasyon sayısı tamamlanınca** durdurulur.",
    },
  ]),

  ...sunum(U, "u7-boyut", [
    {
      id: "ys-u7-budama", tip: "fill", zorluk: 1,
      soru: "Büyük bir ağdan başlayıp eğitim sırasında elemanları tek tek çıkararak ağı küçültmeye ağın ____ denir.",
      bosluklar: [["budanması", "budama"]],
      aciklama: "**Budama** büyükten küçüğe, **büyütme** küçükten büyüğe gider. İkisi de gereken eleman sayısını bulmak içindir.",
    },
    {
      id: "ys-u7-ara-katman", tip: "mcq", zorluk: 1,
      soru: "Ara katman sayısı ve eleman sayıları nasıl belirlenir?",
      secenekler: ["Örnek sayısının karekökü alınarak", "Tecrübe ve deneme yanılmayla", "Girdi sayısı ikiyle çarpılarak", "Öğrenme katsayısından hesaplanarak"],
      dogru: 1,
      aciklama: "Kesin formül yoktur; tasarımcı **tecrübesine ve denemelere** dayanır, büyütme ve budama bu aramayı düzenli hale getirir.",
    },
  ]),
];
