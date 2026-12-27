// 2. ünite: biyolojik hücre, yapay hücrenin elemanları, toplama ve aktivasyon fonksiyonları
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 2;

export const unite2: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-v20-2", tip: "yaz", zorluk: 1, kavram: "u2-yapi", sinav: "2020 Vize, soru 2",
      soru: "Bir yapay sinir hücresinin yapısını çiziniz, hangi bileşenlerden oluşur belirtiniz (15 p)",
      aciklama: "**Çizim:** solda $x_1, x_2, \\dots, x_n$ girişleri; her birinden hücreye giden okun üstünde $w_1, w_2, \\dots, w_n$; ortada toplama ($\\Sigma$) ve aktivasyon ($f$) bölümleri; sağda $y$ çıkışı.\n\n**Beş bileşen:**\n\n1. **Girişler:** dış dünyadan ya da başka hücrelerden gelen bilgiler.\n2. **Ağırlıklar:** her girişin çıkışa etkisi; işareti etkinin yönünü gösterir.\n3. **Toplama fonksiyonu:** net girdiyi hesaplar, çoğunlukla $NET = \\sum x_i w_i$.\n4. **Aktivasyon (transfer) fonksiyonu:** net girdiyi çıktıya çevirir, $y = f(NET)$.\n5. **Çıkış:** başka hücreye, dış dünyaya ya da geri beslemeyle hücrenin kendisine gider.",
    },
    {
      id: "ys-f20-1", tip: "yaz", zorluk: 2, kavram: "u2-aktivasyon", sinav: "2020 Final, soru 1",
      soru: "Tanjant Hiperbolik, Sigmoid, Eşik Değer ve Adım (step) aktivasyon fonksiyonları hakkında bilgi veriniz. (20 p)",
      aciklama: "Her biri için formül, çıkış aralığı ve bir cümle açıklama yaz; küçük bir grafik eklemek iyi olur.\n\n**Tanjant hiperbolik:** $f(NET) = \\frac{e^{NET} - e^{-NET}}{e^{NET} + e^{-NET}}$. Sigmoide benzer, çıkışı **−1 ile 1** arasındadır. Sürekli ve türevlenebilir.\n\n**Sigmoid:** $f(NET) = \\frac{1}{1 + e^{-NET}}$. Çıkışı **0 ile 1** arasındadır. Sürekli, türevi kolay ($f(1-f)$) ve doğrusal olmadığı için ÇKA'da en çok kullanılan fonksiyondur.\n\n**Eşik değer:** $NET \\le 0$ ise 0, $0 < NET < 1$ ise $NET$, $NET \\ge 1$ ise 1. Arada doğrusaldır, uçlarda sınırlanır (rampa).\n\n**Adım (step):** $NET$ belirlenen eşikten büyükse 1, değilse 0. Yalnızca iki değer üretir; türevi işe yaramadığı için geri yayılımda kullanılmaz, perceptronda kullanılır.",
    },
    {
      id: "ys-d1-2", tip: "mcq", zorluk: 1, kavram: "u2-biyolojik", sinav: "Soru derlemesi 1, soru 2",
      soru: "Aşağıdakilerden hangisi biyolojik nöronun şematik yapısında bulunmaz",
      secenekler: ["Dentritler", "Aksonlar", "Soma", "Yerel bellek", "Sinapslar"],
      dogru: 3,
      aciklama: "**Yerel bellek** yapay işlem elemanına ait bir kavramdır. Biyolojik hücrede dentrit, soma (hücre gövdesi), akson ve sinaps vardır.",
    },
    {
      id: "ys-d1-7", tip: "mcq", zorluk: 2, kavram: "u2-aktivasyon", sinav: "Soru derlemesi 1, soru 7",
      soru: "Aşağıdakilerden hangisi ysa'da eşik fonksiyon olarak kullanılmaz?",
      secenekler: ["Rampa", "Sigmoid", "Sinh(x)", "Tanh(x)", "Liner"],
      dogru: 2,
      aciklama: "Derlemede \"eşik fonksiyon\" aktivasyon fonksiyonu anlamındadır. **sinh(x)** sınırsız ve üstel büyür, aktivasyon fonksiyonu olarak kullanılmaz; karıştırılan tanh(x) ise −1 ile 1 arasında kalır.",
    },
    {
      id: "ys-d1-20", tip: "mcq", zorluk: 1, kavram: "u2-yapi", sinav: "Soru derlemesi 1, soru 20",
      soru: "Aşağıdakilerden hangisi yapay nöron yapısında bulunmaz.",
      secenekler: ["Trans fonk.", "Akson", "İşlem elemanı", "Local bellek", "Yerel bellek"],
      dogru: 1,
      aciklama: "**Akson** biyolojik hücrenin parçasıdır; yapay hücredeki karşılığı çıkıştır. (Asıl soruda \"local bellek\" ile \"yerel bellek\" aynı şeyi iki kez yazar; ikisi de doğru cevap değildir.)",
    },
    {
      id: "ys-d2-1", tip: "mcq", zorluk: 1, kavram: "u2-yapi", sinav: "Soru derlemesi 2, soru 1",
      soru: "Bir ………… kendine gelen girişleri toplayan ve sadece girişlerin toplamı iç eşik değerini aştığında bir çıkış üreten elemandır.\n\nYukarıdaki boşluğa aşağıdakilerden hangisi gelmelidir?",
      secenekler: ["dentrit", "soma", "akson", "snaps", "nöron(işlem elemanı)"],
      dogru: 4,
      aciklama: "Toplama ve eşikle karşılaştırma işinin bütününü yapan eleman **nörondur**. Soma yalnızca toplama kısmıdır.",
    },
    {
      id: "ys-d2-20", tip: "mcq", zorluk: 2, kavram: "u2-biyolojik", sinav: "Soru derlemesi 2, soru 20",
      soru: "Biyolojik nöron yapısında bulunan birimlerden hangisi yeni üretilen sinyalleri diğer sinir hücrelerine iletir?",
      secenekler: ["Akson", "Dentrit", "Sinaps", "Çekirdek", "Soma"],
      dogru: 2,
      aciklama: "İki hücre arasındaki geçiş noktası **sinapstır**. Akson sinyali hücre gövdesinden sinapslara kadar taşır; \"diğer hücrelere\" ifadesi iki hücre arasındaki aktarımı sorduğu için cevap sinapstır.",
    },
    {
      id: "ys-d2-27", tip: "fill", zorluk: 1, kavram: "u2-biyolojik", sinav: "Soru derlemesi 2, soru 27",
      soru: "____ kendisine gelen elektrik sinyallerini toplayarak aksona aktarırlar",
      bosluklar: [["soma", "somalar", "hücre gövdesi", "çekirdek (soma)"]],
      aciklama: "**Soma** (hücre gövdesi) dentritlerden gelen sinyalleri toplar; yapay hücrede bu işi toplama ve aktivasyon fonksiyonları yapar.",
    },
    {
      id: "ys-d2-31", tip: "mcq", zorluk: 2, kavram: "u2-yapi", sinav: "Soru derlemesi 2, soru 31", sabit: true,
      soru: "I- Nöron – Eleman Çıkışı\nII- Sinaps – Ağırlık\nIII- Hücre Gövdesi – Transfer Fonksiyonu\nIV- Aksonlar – İşlem Birimi\n\nBiyolojik ve yapay sinir sistemlerindeki benzer görevlerden sorumlu bileşenler eşleştirildiğinde hangi eşleşme/eşleşmeler yanlış olur?",
      secenekler: ["I ve IV", "III ve IV", "II ve IV", "I, II ve IV", "I, III ve IV"],
      dogru: 0,
      aciklama: "I ile IV'ün karşılıkları yer değiştirmiştir: **nöron – işlem birimi**, **akson – eleman çıkışı** olmalıdır. II ve III doğrudur.",
    },
    {
      id: "ys-d2-34", tip: "mcq", zorluk: 1, kavram: "u2-yapi", sinav: "Soru derlemesi 2, soru 34",
      soru: "Hangisi yapay hücre modelini oluşturan bileşenlerden değildir?",
      secenekler: ["Birleştirme Fonksiyonu", "Aktivasyon Fonksiyonu", "Ağırlıklar", "Girdiler", "Veri Yolu"],
      dogru: 4,
      aciklama: "**Veri yolu** bilgisayar donanımına ait bir terimdir. Birleştirme fonksiyonu, toplama fonksiyonunun öbür adıdır.",
    },
  ]),

  ...sunum(U, "u2-biyolojik", [
    {
      id: "ys-u2-sinir-sistemi", tip: "mcq", zorluk: 1,
      soru: "Merkezi sinir sistemini hangi ikili oluşturur?",
      secenekler: ["Beyin ve duyu organları", "Beyin ve omurilik", "Omurilik ve kaslar", "Kaslar ve salgı bezleri"],
      dogru: 1,
      aciklama: "Merkezi sinir sistemi **beyin ve omuriliktir**. Çevresel sinir sistemi algılayıcılardan bilgiyi merkeze, emirleri kas ve bezlere taşır.",
    },
  ]),

  ...sunum(U, "u2-yapi", [
    {
      id: "ys-u2-dentrit", tip: "mcq", zorluk: 1,
      soru: "Biyolojik hücredeki dentritlerin yapay sinir hücresindeki karşılığı hangisidir?",
      secenekler: ["Ağırlıklar", "Aktivasyon fonksiyonu", "Çıkış", "Girdiler"],
      dogru: 3,
      aciklama: "Dentrit sinyali hücreye getirir: **girdiler**. Sinaps ağırlığa, gövde transfer fonksiyonuna, akson çıkışa karşılık gelir.",
    },
    {
      id: "ys-u2-eksi-agirlik", tip: "tf", zorluk: 2,
      soru: "Ağırlığı −2 olan bir giriş, ağırlığı 0.1 olan bir girişten daha az önemlidir.",
      dogru: false,
      aciklama: "Yanlış. Eksi işaret önemsizlik değil **etkinin yönünü** gösterir. Aynı büyüklükteki girişlerde −2'lik ağırlık net girdiyi 0.1'den yirmi kat fazla değiştirir.",
    },
  ]),

  ...sunum(U, "u2-toplama", [
    {
      id: "ys-u2-net", tip: "num", zorluk: 1,
      soru: "Girişleri $x = (2, -1, 3)$, ağırlıkları $w = (0.5, 0.4, 0.1)$ olan hücrede ağırlıklı toplam kullanılıyor (bias yok). NET kaçtır?",
      bosluklar: [["0.9"]],
      aciklama: "$NET = \\sum x_i w_i$\n---\nÇarpımlar: $2 \\cdot 0.5 = 1$, $-1 \\cdot 0.4 = -0.4$, $3 \\cdot 0.1 = 0.3$.\n---\nToplam: $1 - 0.4 + 0.3 = 0.9$.",
    },
    {
      id: "ys-u2-diger-toplama", tip: "num", zorluk: 2,
      soru: "$x = (2, -1, 3)$ ve $w = (0.5, 0.4, 0.1)$ için NET'i üç ayrı toplama fonksiyonuyla bul.\n\nBoşluk 1: maksimum, Boşluk 2: minimum, Boşluk 3: çarpım",
      bosluklar: [["1"], ["-0.4"], ["-0.12"]],
      aciklama: "Üçü de önce $x_i w_i$ çarpımlarını hesaplar: $1$, $-0.4$, $0.3$.\n---\nMaksimum: en büyüğü, $1$.\n---\nMinimum: en küçüğü, $-0.4$.\n---\nÇarpım: $1 \\cdot (-0.4) \\cdot 0.3 = -0.12$.",
    },
    {
      id: "ys-u2-kumulatif", tip: "num", zorluk: 2,
      soru: "Kümülatif toplam kullanan bir hücrede $NET(\\text{eski}) = 0.4$. Yeni gelen girdilerin ağırlıklı toplamı $0.9$ ise yeni NET kaçtır?",
      bosluklar: [["1.3"]],
      aciklama: "Kümülatif toplamda hücre eski değerini unutmaz: $NET = NET(\\text{eski}) + \\sum x_i w_i = 0.4 + 0.9 = 1.3$.",
    },
    {
      id: "ys-u2-toplama-yaygin", tip: "mcq", zorluk: 1,
      soru: "Yapay sinir hücresinde en çok tercih edilen toplama fonksiyonu hangisidir?",
      secenekler: ["Ağırlıklı toplam", "Maksimum", "Çoğunluk", "Çarpım"],
      dogru: 0,
      aciklama: "En yaygın olan **ağırlıklı toplamdır**. Hangi fonksiyonun uygun olduğunu belirleyen bir kural yoktur; ötekiler özel durumlarda denenir.",
    },
  ]),

  ...sunum(U, "u2-aktivasyon", [
    {
      id: "ys-u2-sigmoid", tip: "num", zorluk: 1,
      soru: "NET girdisi $0.9$ olan hücrenin sigmoid çıktısı kaçtır? (En az üç ondalık yaz.)",
      bosluklar: [["0.711±0.002"]],
      aciklama: "$f(NET) = \\frac{1}{1 + e^{-NET}}$\n---\n$e^{-0.9} \\approx 0.4066$\n---\n$\\frac{1}{1 + 0.4066} \\approx 0.711$",
    },
    {
      id: "ys-u2-tanh", tip: "num", zorluk: 1,
      soru: "NET girdisi $1$ olan hücrenin tanjant hiperbolik çıktısı kaçtır? (En az üç ondalık yaz.)",
      bosluklar: [["0.762±0.002"]],
      aciklama: "$f(NET) = \\frac{e^{NET} - e^{-NET}}{e^{NET} + e^{-NET}}$\n---\n$e^{1} \\approx 2.7183$, $e^{-1} \\approx 0.3679$\n---\n$\\frac{2.3504}{3.0862} \\approx 0.762$",
    },
    {
      id: "ys-u2-adim-esik", tip: "num", zorluk: 2,
      soru: "NET $= 0.35$ olsun. Adım fonksiyonunun eşiği $0.5$'tir; eşik değer fonksiyonu sunumdaki gibi 0 ile 1 arasında NET'in kendisini verir. İki çıktıyı bul.\n\nBoşluk 1: adım fonksiyonu, Boşluk 2: eşik değer fonksiyonu",
      bosluklar: [["0±0"], ["0.35"]],
      aciklama: "Adım fonksiyonu yalnızca 0 ya da 1 üretir: $0.35 \\le 0.5$ olduğu için **0**.\n---\nEşik değer fonksiyonunda $0 < 0.35 < 1$ olduğu için çıktı NET'in kendisidir: **0.35**.",
    },
    {
      id: "ys-u2-aralik", tip: "mcq", zorluk: 1,
      soru: "Çıktısı −1 ile 1 arasında sürekli değişen aktivasyon fonksiyonu hangisidir?",
      secenekler: ["Sigmoid", "Eşik değer", "Tanjant hiperbolik", "Adım"],
      dogru: 2,
      aciklama: "**Tanjant hiperbolik** −1 ile 1 arasındadır. Sigmoid ve eşik değer 0 ile 1 arasında kalır; adım yalnızca iki değer alır.",
    },
    {
      id: "ys-u2-sigmoid-sifir", tip: "mcq", zorluk: 1,
      soru: "$NET = 0$ iken sigmoid ve tanjant hiperbolik sırasıyla hangi değerleri verir?",
      secenekler: ["0 ve 0", "0.5 ve 0", "0.5 ve 0.5", "1 ve 0"],
      dogru: 1,
      aciklama: "Sigmoid: $\\frac{1}{1+1} = 0.5$. Tanh: $\\frac{1-1}{1+1} = 0$. İki eğrinin ortası bu noktalardır.",
    },
  ]),

  ...sunum(U, "u2-secim", [
    {
      id: "ys-u2-turev-neden", tip: "mcq", zorluk: 2,
      soru: "Geri yayılımla eğitilen bir ağda aktivasyon fonksiyonunun türevinin kolay hesaplanması neden istenir?",
      secenekler: [
        "Ağırlıklar rastgele atanabilsin diye",
        "Ağırlık değişimi hesabında türev kullanıldığı için",
        "Giriş sayısı azaltılabilsin diye",
        "Ağın ayrı bir test setine gerek duymaması için",
      ],
      dogru: 1,
      aciklama: "Hata geriye dağıtılırken her elemanda $f'(NET)$ hesaplanır. Türev kolaysa eğitim yavaşlamaz.",
    },
    {
      id: "ys-u2-turev", tip: "num", zorluk: 2,
      soru: "Sigmoid kullanan bir hücrenin çıktısı $\\text{Ç} = 0.8$. Bu noktada sigmoidin türevi kaçtır?",
      bosluklar: [["0.16"]],
      aciklama: "Sigmoidin türevi çıktının kendisiyle yazılır: $f'(NET) = \\text{Ç}(1 - \\text{Ç})$.\n---\n$0.8 \\cdot (1 - 0.8) = 0.8 \\cdot 0.2 = 0.16$",
    },
    {
      id: "ys-u2-cka-aktivasyon", tip: "tf", zorluk: 1,
      soru: "Aktivasyon fonksiyonu genellikle doğrusal olmayan bir fonksiyon seçilir.",
      dogru: true,
      aciklama: "Doğru. Doğrusal olmayan problemler ancak doğrusal olmayan aktivasyonla çözülür; ÇKA'da en yaygın seçim sigmoiddir.",
    },
  ]),
];
