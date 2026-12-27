// 5. ünite: ADALINE, delta kuralı, epok hesabı, MADALINE
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 5;

export const unite5: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-v20-5", tip: "num", zorluk: 3, kavram: "u5-epok", sinav: "2020 Vize, soru 5",
      soru: "| X1 | X2 | HEDEF |\n|---|---|---|\n| 0 | 0 | -1 |\n| 0 | 1 | 1 |\n| 1 | 0 | 1 |\n| 1 | 1 | -1 |\n\nBaşlangıç ağırlık değerleri; w1=0.2, w2=0.7, Öğrenme katsayısı: 0.1\n\nÇIKIŞ = 1 eğer NET > 0, -1 eğer NET <= 0\n\nYukarıda verilen değerleri ve adaline algoritmasını kullanarak ağı eğitiniz, ağırlık değerlerini bulunuz (2 epok yeterli) (30p).\n\nBoşluk 1: 2. epok sonunda [w1 w2]",
      bosluklar: [["[0 0.3]±0.005"]],
      aciklama: "Bias verilmediği için $NET = w_1x_1 + w_2x_2$. Sunumdaki kuralda hata çıktıdan hesaplanır: $E = B - \\text{Ç}$, $w \\leftarrow w + \\alpha E x$. Çıkış ±1 olduğundan hata 0 ya da ±2'dir.\n---\n**1. epok:** $(0,0)$: $NET = 0$, çıkış −1, doğru. $(0,1)$: $0.7$, çıkış 1, doğru. $(1,0)$: $0.2$, çıkış 1, doğru.\n---\n$(1,1)$: $NET = 0.9$, çıkış 1, hedef −1, $E = -2$. $w_1 = 0.2 - 0.2 = 0$, $w_2 = 0.7 - 0.2 = 0.5$.\n---\n**2. epok:** $(0,0)$ ve $(0,1)$ doğru. $(1,0)$: $NET = 0$, çıkış −1, hedef 1, $E = 2$. $w_1 = 0.2$.\n---\n$(1,1)$: $NET = 0.2 + 0.5 = 0.7$, çıkış 1, $E = -2$. $w_1 = 0$, $w_2 = 0.3$.\n---\nSonuç $w = (0,\\ 0.3)$. Tablo XOR olduğu için eğitim sürse de hata sıfırlanmaz; soru bu yüzden \"2 epok yeterli\" der.",
    },
  ]),

  ...sunum(U, "u5-adaline", [
    {
      id: "ys-u5-acilim", tip: "mcq", zorluk: 1,
      soru: "ADALINE adı hangi ifadenin kısaltmasıdır?",
      secenekler: ["Advanced Linear Network", "Additive Line Estimator", "Adaptive Linear Element", "Adapted Line Equation"],
      dogru: 2,
      aciklama: "**ADAptive LINear Element**, uyarlanabilir doğrusal eleman. Widrow ve Hoff, 1959.",
    },
    {
      id: "ys-u5-lms", tip: "fill", zorluk: 1,
      soru: "ADALINE, hatanın karesini en aza indirmeye dayanan en küçük ____ yöntemini kullanır.",
      bosluklar: [["kareler", "ortalama kareler", "kare"]],
      aciklama: "En küçük **kareler** (least mean square, LMS). Bu yöntemden çıkan öğrenme kuralı delta kuralıdır.",
    },
    {
      id: "ys-u5-fark", tip: "mcq", zorluk: 2,
      soru: "Perceptron ile ADALINE arasındaki kuramsal fark hangisidir?",
      secenekler: [
        "ADALINE hatanın karesini en aza indirir",
        "ADALINE danışmansız öğrenir",
        "ADALINE bias kullanamaz",
        "ADALINE birden çok ara katman üzerinden öğrenir",
      ],
      dogru: 0,
      aciklama: "İkisi de tek katmanlı ve danışmanlıdır. Perceptron yalnızca yanlış sınıflandırınca düzeltir; ADALINE'ın kuralı **kare hatayı en aza indirme** düşüncesinden türetilir.",
    },
  ]),

  ...sunum(U, "u5-delta", [
    {
      id: "ys-u5-formul", tip: "mcq", zorluk: 1,
      soru: "Delta kuralı hangisidir? ($B$ beklenen, $\\text{Ç}$ gerçekleşen çıktı)",
      secenekler: [
        "$W_{yeni} = W_{eski} + \\alpha (\\text{Ç} - B) X$",
        "$W_{yeni} = W_{eski} + \\alpha (B - \\text{Ç}) X$",
        "$W_{yeni} = \\alpha (B - \\text{Ç}) X$",
        "$W_{yeni} = W_{eski} + \\alpha (B \\, \\text{Ç}) X$",
      ],
      dogru: 1,
      aciklama: "$E = B - \\text{Ç}$ sırası önemlidir: çıktı küçük kaldıysa $E > 0$ olur ve pozitif girdinin ağırlığı artar.",
    },
    {
      id: "ys-u5-hata-degerleri", tip: "mcq", zorluk: 2,
      soru: "Hedefi ve çıktısı yalnızca 1 ya da −1 olabilen bir ADALINE'da $E = B - \\text{Ç}$ hangi değerleri alabilir?",
      secenekler: ["−1, 0, 1", "0, 1", "−2, −1, 1, 2", "−2, 0, 2"],
      dogru: 3,
      aciklama: "Doğruysa 0; hedef 1 çıktı −1 ise 2; hedef −1 çıktı 1 ise −2. Ağırlık değişimi bu yüzden perceptrondakinin (0/1) iki katıdır.",
    },
    {
      id: "ys-u5-adim", tip: "num", zorluk: 2,
      soru: "ADALINE: $NET = w_1x_1 + w_2x_2 + b$; $NET \\ge 0$ ise $\\text{Ç} = 1$, değilse $\\text{Ç} = -1$; $E = B - \\text{Ç}$. $w = (0.4, -0.3)$, $b = 0.2$, $\\alpha = 0.2$. $x = (1, 1)$, $B = -1$ örneği gösterildikten sonra değerler ne olur?\n\nBoşluk 1: NET, Boşluk 2: yeni [w1 w2 b]",
      bosluklar: [["0.3"], ["[0 -0.7 -0.2]±0.005"]],
      aciklama: "$NET = 0.4 - 0.3 + 0.2 = 0.3 \\ge 0$, çıktı $\\text{Ç} = 1$.\n---\n$E = B - \\text{Ç} = -1 - 1 = -2$. Değişim: $\\alpha E x_i = 0.2 \\cdot (-2) \\cdot 1 = -0.4$.\n---\n$w_1 = 0.4 - 0.4 = 0$, $w_2 = -0.3 - 0.4 = -0.7$, $b = 0.2 - 0.4 = -0.2$.",
    },
    {
      id: "ys-u5-dogrusal", tip: "num", zorluk: 2,
      soru: "Çıktısı doğrudan NET olan (aktivasyonu doğrusal, $\\text{Ç} = NET$) tek girişli bir ADALINE'da $w = 0.5$, $b = 0.1$, $\\alpha = 0.1$. $x = 2$, $B = 2$ için delta kuralını uygula.\n\nBoşluk 1: E, Boşluk 2: yeni w, Boşluk 3: yeni b",
      bosluklar: [["0.9"], ["0.68"], ["0.19"]],
      aciklama: "Çıktı eşiklenmediği için hata ara değerler alabilir.\n---\n$\\text{Ç} = NET = 0.5 \\cdot 2 + 0.1 = 1.1$, $E = 2 - 1.1 = 0.9$.\n---\n$w = 0.5 + 0.1 \\cdot 0.9 \\cdot 2 = 0.68$\n---\n$b = 0.1 + 0.1 \\cdot 0.9 = 0.19$. Yeni çıktı $1.55$ olur; hedefe yaklaşmıştır.",
    },
  ]),

  ...sunum(U, "u5-epok", [
    {
      id: "ys-u5-epok", tip: "num", zorluk: 3,
      soru: "ADALINE: $NET = w_1x_1 + w_2x_2 + b$; $NET \\ge 0$ ise $\\text{Ç} = 1$, değilse $-1$; $E = B - \\text{Ç}$. Örnekler sırasıyla $(-1,-1) \\to -1$, $(-1,1) \\to -1$, $(1,-1) \\to -1$, $(1,1) \\to 1$. Başlangıç: $w = (0.2, -0.4)$, $b = 0.1$, $\\alpha = 0.2$. Birinci epok sonunda değerler ne olur?\n\nBoşluk 1: [w1 w2 b]",
      bosluklar: [["[0.6 0.8 -0.3]±0.005"]],
      aciklama: "Hata olduğunda değişim $\\alpha E x_i = \\pm 0.4 \\cdot x_i$'dir. Girdi −1 ise değişimin işareti de döner.\n---\n$(-1,-1)$: $NET = -0.2 + 0.4 + 0.1 = 0.3$, $\\text{Ç} = 1$, $E = -2$. $w = (0.6,\\ 0)$, $b = -0.3$.\n---\n$(-1,1)$: $NET = -0.6 + 0 - 0.3 = -0.9$, $\\text{Ç} = -1$, doğru.\n---\n$(1,-1)$: $NET = 0.6 - 0 - 0.3 = 0.3$, $\\text{Ç} = 1$, $E = -2$. $w = (0.2,\\ 0.4)$, $b = -0.7$.\n---\n$(1,1)$: $NET = 0.2 + 0.4 - 0.7 = -0.1$, $\\text{Ç} = -1$, $E = 2$. $w = (0.6,\\ 0.8)$, $b = -0.3$. İkinci epok hatasızdır.",
    },
    {
      id: "ys-u5-isaret", tip: "mcq", zorluk: 2,
      soru: "$E = -2$ ve $x_1 = -1$ ise delta kuralına göre $w_1$ nasıl değişir? ($\\alpha > 0$)",
      secenekler: ["Artar", "Azalır", "Değişmez", "Sıfırlanır"],
      dogru: 0,
      aciklama: "$\\Delta w_1 = \\alpha E x_1 = \\alpha \\cdot (-2) \\cdot (-1) = 2\\alpha > 0$. Hatanın değil, **hata ile girdinin çarpımının** işareti belirler.",
    },
    {
      id: "ys-u5-sira", tip: "tf", zorluk: 1,
      soru: "Bir örnekte ağırlıklar güncellendiyse, aynı epoktaki sonraki örnek yeni ağırlıklarla hesaplanır.",
      dogru: true,
      aciklama: "Doğru. Vizedeki hesaplarda her örnekten sonra güncelleme yapılır; sonraki örneği eski ağırlıkla hesaplamak en sık yapılan hatadır.",
    },
  ]),

  ...sunum(U, "u5-madaline", [
    {
      id: "ys-u5-madaline", tip: "fill", zorluk: 1,
      soru: "Birden fazla ADALINE ünitesinin bir araya gelmesiyle oluşan ağa ____ denir.",
      bosluklar: [["MADALINE"]],
      aciklama: "**MADALINE**, \"çok sayıda ADALINE\" anlamındadır.",
    },
    {
      id: "ys-u5-madaline-birlestir", tip: "mcq", zorluk: 1,
      soru: "Sunumdaki MADALINE yapısında ADALINE'ların çıktıları son elemanda nasıl birleştirilir?",
      secenekler: ["Ortalaması alınarak", "En büyüğü seçilerek", "Sigmoidden geçirilerek", "AND ya da OR işlemiyle"],
      dogru: 3,
      aciklama: "Son eleman ±1 olan çıktıları **AND ya da OR** ile tek karara indirir.",
    },
    {
      id: "ys-u5-madaline-xor", tip: "num", zorluk: 3,
      soru: "İki ADALINE ve OR birleştiricisi olan bir MADALINE'da birinci hücre $NET_1 = x_1 - x_2 - 0.5$, ikinci hücre $NET_2 = -x_1 + x_2 - 0.5$ hesaplıyor. $NET \\ge 0$ ise çıktı 1, değilse −1; OR'un çıktısı da ±1. $(x_1, x_2) = (1, 0)$ için değerleri bul.\n\nBoşluk 1: birinci çıktı, Boşluk 2: ikinci çıktı, Boşluk 3: ağın çıktısı",
      bosluklar: [["1±0"], ["-1±0"], ["1±0"]],
      aciklama: "$NET_1 = 1 - 0 - 0.5 = 0.5$, çıktı 1.\n---\n$NET_2 = -1 + 0 - 0.5 = -1.5$, çıktı −1.\n---\nOR: en az biri 1 olduğu için ağın çıktısı 1.\n---\nDört girdiyi de denersen $(0,1)$ ve $(1,0)$ için 1, ötekiler için −1 bulunur: iki doğru birlikte **XOR**'u çözer.",
    },
  ]),
];
