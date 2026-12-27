// 4. ünite: tek katmanlı algılayıcı, perceptron öğrenme kuralı, epok hesabı, XOR
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 4;

const KURAL = "Ağın çıktısı $NET = w_1x_1 + w_2x_2 + b$ için $NET > 0$ ise 1, değilse 0'dır; bias ağırlığı da güncellenir.";

export const unite4: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-v20-4", tip: "num", zorluk: 3, kavram: "u4-epok", sinav: "2020 Vize, soru 4",
      soru: "| X1 | X2 | HEDEF |\n|---|---|---|\n| 0 | 0 | 0 |\n| 0 | 1 | 1 |\n| 1 | 0 | 1 |\n| 1 | 1 | 1 |\n\nBaşlangıç ağırlık değerleri; w1=0.5, w2=0.5, bias_w=-0.5, Öğrenme katsayısı: 0,5\n\nÇIKIŞ = 1 eğer NET > 1, 0 eğer NET <= 1\n\nYukarıda verilen değerleri ve perceptron algoritmasını kullanarak ağı eğitiniz, ağırlık değerlerini bulunuz (30p).\n\nBoşluk 1: eğitim sonunda [w1 w2 bias_w]",
      bosluklar: [["[1 1 0.5]±0.005"]],
      aciklama: "$NET = w_1x_1 + w_2x_2 + b$ (bias girişi 1). Hata varsa $w \\leftarrow w + \\eta E x$ ve $b \\leftarrow b + \\eta E$, $E = \\text{hedef} - \\text{çıkış}$. Eşik $NET > 1$'dir.\n---\n**1. epok, (0, 0):** $NET = -0.5$, çıkış 0, hedef 0. Değişmez.\n---\n**(0, 1):** $NET = 0.5 - 0.5 = 0$, çıkış 0, hedef 1, $E = 1$. $w_2 = 1$, $b = 0$ ($x_1 = 0$ olduğu için $w_1$ değişmez).\n---\n**(1, 0):** $NET = 0.5$, eşiği geçmez, çıkış 0, $E = 1$. $w_1 = 1$, $b = 0.5$.\n---\n**(1, 1):** $NET = 1 + 1 + 0.5 = 2.5$, çıkış 1. Değişmez.\n---\n**2. epok:** NET değerleri $0.5,\\ 1.5,\\ 1.5,\\ 2.5$; çıkışlar 0, 1, 1, 1. Hata kalmadı, eğitim biter: $w_1 = 1$, $w_2 = 1$, $b = 0.5$.",
    },
    {
      id: "ys-d1-1", tip: "mcq", zorluk: 1, kavram: "u4-tek", sinav: "Soru derlemesi 1, soru 1",
      soru: "Perceptron model kaç katmanlıdır?",
      secenekler: ["bir katmanlı", "iki katmanlı", "üç katmanlı", "katmansız", "dört katmanlı"],
      dogru: 0,
      aciklama: "Perceptron **tek katmanlı** ağdır. Girdi katmanı hesap yapmadığı için bu adlandırmada sayılmaz; hesap yapan tek katman çıktıdır.",
    },
    {
      id: "ys-d1-11", tip: "tf", zorluk: 1, kavram: "u4-sinir", sinav: "Soru derlemesi 1, soru 11",
      soru: "Perceptron XOR işlemini gerçekleştirebilmektedir.",
      dogru: false,
      aciklama: "Yanlış. XOR'un iki sınıfı tek bir doğruyla ayrılamaz; tek katmanlı perceptron ise yalnızca doğrusal sınır çizebilir.",
    },
  ]),

  ...sunum(U, "u4-tek", [
    {
      id: "ys-u4-bias-giris", tip: "mcq", zorluk: 1,
      soru: "Tek katmanlı algılayıcıda bias'ın girişi hangi değerdedir?",
      secenekler: ["Her zaman 0", "Her zaman 1", "Öğrenme katsayısı kadar", "Beklenen çıktı kadar"],
      dogru: 1,
      aciklama: "Bias girişi **sabit 1**'dir; değişen, onun ağırlığıdır. Bias, bütün girdiler 0 olduğunda da net girdinin sıfırdan farklı olabilmesini sağlar.",
    },
    {
      id: "ys-u4-rosenblatt", tip: "mcq", zorluk: 1,
      soru: "Perceptron kim tarafından, hangi amaçla geliştirildi?",
      secenekler: ["Hopfield, eniyileme için", "Kohonen, kümeleme için", "Rosenblatt, şekil sınıflandırma için", "Widrow, gürültü süzme için"],
      dogru: 2,
      aciklama: "Perceptron 1958'de **Rosenblatt** tarafından şekil sınıflandırma amacıyla geliştirildi.",
    },
    {
      id: "ys-u4-katmanlar", tip: "tf", zorluk: 1,
      soru: "Tek katmanlı algılayıcıda her çıktı elemanı bütün girdi elemanlarına bağlıdır.",
      dogru: true,
      aciklama: "Doğru. Ara katman yoktur; her girdi-çıktı bağının kendi ağırlığı vardır.",
    },
  ]),

  ...sunum(U, "u4-kural", [
    {
      id: "ys-u4-yon", tip: "mcq", zorluk: 1,
      soru: "Hedef 0 iken perceptron 1 ürettiyse ağırlıklar nasıl değişir?",
      secenekler: ["$w_i + \\eta x_i$", "$w_i - \\eta x_i$", "$w_i \\cdot \\eta x_i$", "Değişmez"],
      dogru: 1,
      aciklama: "Çıktı fazla büyük çıkmıştır, NET azalmalıdır: $w_i \\leftarrow w_i - \\eta x_i$. Tek formülle $E = B - \\text{Ç} = -1$ alınır ve $w_i + \\eta E x_i$ yazılır.",
    },
    {
      id: "ys-u4-adim", tip: "num", zorluk: 2,
      soru: `${KURAL}\n\n$w = (0.4, -0.2)$, $b = 0.1$, $\\eta = 0.3$. Ağa $x = (1, 2)$ örneği gösteriliyor, hedef 0. Bu adımdan sonraki değerleri bul.\n\nBoşluk 1: NET, Boşluk 2: yeni [w1 w2 b]`,
      bosluklar: [["0.1"], ["[0.1 -0.8 -0.2]±0.005"]],
      aciklama: "Önce çıktı bulunur, hata varsa her ağırlık kendi girdisiyle orantılı değiştirilir.\n---\n$NET = 0.4 \\cdot 1 + (-0.2) \\cdot 2 + 0.1 = 0.1$. $NET > 0$ olduğu için çıktı 1.\n---\n$E = 0 - 1 = -1$.\n---\n$w_1 = 0.4 - 0.3 \\cdot 1 = 0.1$, $w_2 = -0.2 - 0.3 \\cdot 2 = -0.8$, $b = 0.1 - 0.3 = -0.2$.",
    },
    {
      id: "ys-u4-sifir-girdi", tip: "mcq", zorluk: 2,
      soru: "$x = (0, 1)$ örneğinde perceptron yanlış sonuç verdi. Hangi değerler güncellenir?",
      secenekler: ["Yalnızca $w_1$", "$w_1$ ve $w_2$", "$w_1$ ve bias", "$w_2$ ve bias"],
      dogru: 3,
      aciklama: "Değişim $\\eta E x_i$'dir. $x_1 = 0$ olduğu için $w_1$ değişmez; bias girişi 1 olduğu için bias değişir.",
    },
    {
      id: "ys-u4-dogru-cikti", tip: "tf", zorluk: 1,
      soru: "Perceptron bir örnekte hedefle aynı çıktıyı üretirse ağırlıklar yine de küçük bir miktar değiştirilir.",
      dogru: false,
      aciklama: "Yanlış. $E = 0$ olduğu için değişim de 0'dır; sınıf ayracı o örnek için doğru yerdedir.",
    },
  ]),

  ...sunum(U, "u4-epok", [
    {
      id: "ys-u4-esik-sabit", tip: "num", zorluk: 2,
      soru: "Bias'sız bir perceptronda $w = (1, 2)$, eşik $\\phi = -1$ (sabit, güncellenmiyor), $\\eta = 0.5$. $NET > \\phi$ ise çıktı 1, değilse 0. Örnekler: $(1, 0) \\to 1$ ve $(0, 1) \\to 0$. Eğitim bitene kadar sırayla gösteriliyor.\n\nBoşluk 1: son w2, Boşluk 2: yapılan toplam güncelleme sayısı",
      bosluklar: [["-1"], ["6±0"]],
      aciklama: "İlk örnekte $NET = w_1 = 1 > -1$, çıktı 1, doğru. $w_1$ hiç değişmez.\n---\nİkinci örnekte $NET = w_2$'dir. Hedef 0 olduğu için $w_2 \\le -1$ olmalıdır; yanlış oldukça $w_2$ her seferinde $0.5$ azalır.\n---\n$2 \\to 1.5 \\to 1 \\to 0.5 \\to 0 \\to -0.5 \\to -1$: **6 güncelleme**.\n---\n$w_2 = -1$ iken $NET = -1 > -1$ sağlanmaz, çıktı 0 olur ve eğitim biter.",
    },
    {
      id: "ys-u4-and", tip: "num", zorluk: 3,
      soru: `${KURAL}\n\nAND işlemi öğretiliyor: örnekler sırasıyla $(0,0) \\to 0$, $(0,1) \\to 0$, $(1,0) \\to 0$, $(1,1) \\to 1$. Başlangıç: $w = (0.4, 0.3)$, $b = -0.2$, $\\eta = 0.2$. **Birinci epok** sonunda değerler ne olur?\n\nBoşluk 1: [w1 w2 b]`,
      bosluklar: [["[0.4 0.1 -0.4]±0.005"]],
      aciklama: "Dört örnek sırayla gösterilir; ağırlık değiştiyse sonraki örnek **yeni** ağırlıklarla hesaplanır.\n---\n$(0,0)$: $NET = -0.2$, çıktı 0, doğru.\n---\n$(0,1)$: $NET = 0.3 - 0.2 = 0.1$, çıktı 1, hedef 0, $E = -1$. $w_2 = 0.1$, $b = -0.4$.\n---\n$(1,0)$: $NET = 0.4 - 0.4 = 0$; $0 > 0$ sağlanmaz, çıktı 0, doğru.\n---\n$(1,1)$: $NET = 0.4 + 0.1 - 0.4 = 0.1$, çıktı 1, doğru. Sonuç $[0.4\\ 0.1\\ {-0.4}]$; ikinci epok hatasız geçer.",
    },
    {
      id: "ys-u4-and-iki-hata", tip: "num", zorluk: 3,
      soru: `${KURAL}\n\nAND işlemi öğretiliyor: örnekler sırasıyla $(0,0) \\to 0$, $(0,1) \\to 0$, $(1,0) \\to 0$, $(1,1) \\to 1$. Başlangıç: $w = (0.5, 0.5)$, $b = 0$, $\\eta = 0.5$. Birinci epoku yap.\n\nBoşluk 1: epok sonunda [w1 w2 b], Boşluk 2: epoktaki hatalı örnek sayısı`,
      bosluklar: [["[1 0.5 0]±0.005"], ["2±0"]],
      aciklama: "$(0,0)$: $NET = 0$, çıktı 0, doğru.\n---\n$(0,1)$: $NET = 0.5$, çıktı 1, $E = -1$. $w_2 = 0$, $b = -0.5$.\n---\n$(1,0)$: $NET = 0.5 - 0.5 = 0$, çıktı 0, doğru.\n---\n$(1,1)$: $NET = 0.5 + 0 - 0.5 = 0$, çıktı 0, hedef 1, $E = 1$. $w_1 = 1$, $w_2 = 0.5$, $b = 0$. İki örnekte hata oldu.",
    },
    {
      id: "ys-u4-dur", tip: "mcq", zorluk: 1,
      soru: "Perceptron eğitimi ne zaman tamamlanmış sayılır?",
      secenekler: [
        "İlk epok bittiğinde",
        "Bir örnek doğru bilindiğinde",
        "Bütün ağırlıklar pozitif olduğunda",
        "Bir epok boyunca hiç hata olmadığında",
      ],
      dogru: 3,
      aciklama: "Bir örneği düzeltmek ötekini bozabilir. Bu yüzden **bütün** örneklerin aynı ağırlıklarla doğru çıktığı bir epok gerekir.",
    },
  ]),

  ...sunum(U, "u4-sinir", [
    {
      id: "ys-u4-kesim", tip: "num", zorluk: 2,
      soru: "$w = (2, 4)$, $b = -4$ olan perceptronun karar doğrusu $NET = 0$'dır. Doğru eksenleri nerede keser?\n\nBoşluk 1: x2 = 0 iken x1, Boşluk 2: x1 = 0 iken x2",
      bosluklar: [["2"], ["1"]],
      aciklama: "Karar doğrusu: $2x_1 + 4x_2 - 4 = 0$.\n---\n$x_2 = 0$: $2x_1 = 4$, $x_1 = 2$.\n---\n$x_1 = 0$: $4x_2 = 4$, $x_2 = 1$. Doğrunun bir yanında çıktı 1, öteki yanında 0'dır.",
    },
    {
      id: "ys-u4-hangi-kapi", tip: "mcq", zorluk: 2,
      soru: "$w = (1, 1)$, $b = -1.5$ ve $NET > 0 \\Rightarrow 1$ kuralıyla çalışan perceptron hangi mantık işlemini yapar?",
      secenekler: ["OR", "AND", "XOR", "NAND"],
      dogru: 1,
      aciklama: "NET değerleri: $(0,0)$ için $-1.5$, tek 1 için $-0.5$, $(1,1)$ için $0.5$. Yalnızca $(1,1)$ çıktı 1 verir: **AND**. $b = -0.5$ olsaydı OR olurdu.",
    },
    {
      id: "ys-u4-ayrilabilir", tip: "mcq", zorluk: 1,
      soru: "Bir veri kümesinin **doğrusal ayrılabilir** olması ne demektir?",
      secenekler: [
        "Bütün noktalar bir doğru üzerindedir",
        "Sınıflar eşit sayıda örnek içerir",
        "Sınıfları bir doğru ya da düzlem ayırabilir",
        "Girdiler yalnızca 0 ve 1 değerini alır",
      ],
      dogru: 2,
      aciklama: "İki sınıf bir doğrunun (çok girdide bir düzlemin) iki yanında kalabiliyorsa küme doğrusal ayrılabilirdir; perceptron yalnızca böyle kümeleri öğrenir.",
    },
  ]),
];
