// 6. ünite: ÇKA'nın yapısı, ileri hesap, toplam hata, δ'lar, ağırlık değişimi
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 6;

export const unite6: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-d1-22", tip: "fill", zorluk: 1, kavram: "u6-yapi", sinav: "Soru derlemesi 1, soru 22",
      soru: "Multi layer perceptron katmanları ____, ____ ve ____ dır. (Girişten çıkışa sırayla yaz.)",
      bosluklar: [["giriş katmanı", "giriş", "girdi katmanı", "girdi"], ["gizli katman", "gizli", "ara katman", "ara"], ["çıkış katmanı", "çıkış", "çıktı katmanı", "çıktı"]],
      aciklama: "**Giriş, gizli (ara) ve çıkış** katmanı. Ara katman birden fazla olabilir.",
    },
    {
      id: "ys-d2-3", tip: "mcq", zorluk: 2, kavram: "u6-yapi", sinav: "Soru derlemesi 2, soru 3",
      soru: "C,T,I,H karakterleri 3x3 lük matris karakter setinde tanınmak istenmiştir. Bu işlem için MLP(Multi Layer Perceptron) ağı kullanılmıştır. Ağın giriş ve çıkış katman sayıları aşağıda verilenlerden hangisi olabilir.",
      secenekler: ["Giriş 3, çıkış 4", "Giriş 9, çıkış 4", "Giriş 3, çıkış 9", "Giriş 9, çıkış 3", "Giriş 4, çıkış 3"],
      dogru: 1,
      aciklama: "Soru katmanlardaki **eleman** sayısını sorar. $3 \\times 3 = 9$ hücrenin her biri bir giriş, dört karakterin her biri bir çıkış elemanıdır: **9 giriş, 4 çıkış**.",
    },
    {
      id: "ys-d2-4", tip: "mcq", zorluk: 2, kavram: "u6-yapi", sinav: "Soru derlemesi 2, soru 4",
      soru: "Aşağıdakilerden hangisi XOR problemi için en uygun perceptron yapısıdır?",
      secenekler: ["Tek katmanlı", "İki katmanlı", "Üç katmanlı", "Dört katmanlı", "Beş katmanlı"],
      dogru: 2,
      aciklama: "Giriş, bir ara katman ve çıkış: **üç katman** yeter. Bu sayım girişi de sayar. Yalnızca ağırlıklı katmanları sayan kaynaklar aynı ağa \"iki katmanlı\" der; anahtar ve ders gösterimi giriş dahil sayar.",
    },
    {
      id: "ys-d2-5", tip: "mcq", zorluk: 1, kavram: "u6-yapi", sinav: "Soru derlemesi 2, soru 5",
      soru: "MLP yapısında aşağıdakilerden hangisi yoktur?",
      secenekler: ["Transfer fonksiyonu", "İşlem elemanı", "Çıkış katmanı", "Gizli katman", "Hata katmanı"],
      dogru: 4,
      aciklama: "Hata ayrı bir katmanda değil, çıkış katmanında hesaplanır ve ağırlıklar üzerinden geriye dağıtılır.",
    },
    {
      id: "ys-d2-14", tip: "mcq", zorluk: 1, kavram: "u6-yapi", sinav: "Soru derlemesi 2, soru 14",
      soru: "MLP için hangisi yanlıştır?",
      secenekler: [
        "İleri yayılımlıdır.",
        "Gizli katmanlara sahiptir.",
        "Kullanılan ilk ağırlıklar hiçbir zaman değişmez.",
        "Giriş ve çıkış katmanları birbirleri ile doğrudan bağlı değildir.",
        "Sonuçlar çıkış katmanında oluşur.",
      ],
      dogru: 2,
      aciklama: "İlk ağırlıklar yalnızca başlangıç noktasıdır; öğrenme onların **değişmesidir**.",
    },
    {
      id: "ys-d2-29", tip: "mcq", zorluk: 1, kavram: "u6-ara", sinav: "Soru derlemesi 2, soru 29",
      soru: "BP algoritması için düşünüldüğünde aşağıdaki sıralı işlem adımlarından hangisi yanlış olur?",
      secenekler: [
        "Çıkış Nöronları için hata katsayılarını hesapla",
        "Çıkış katmanı ağırlıklarını güncelle",
        "Giriş değerlerini değiştir",
        "Gizli katman hatalarını (geriye yayılım) hesapla",
        "Gizli katman ağırlıklarını güncelle",
      ],
      dogru: 2,
      aciklama: "Giriş örneğin kendisidir, **değiştirilmez**; değişen yalnızca ağırlıklardır. Gizli katman hatası hesaplanırken çıkış ağırlıklarının güncellenmeden önceki değeri kullanılır.",
    },
    {
      id: "ys-d2-33", tip: "fill", zorluk: 1, kavram: "u6-yapi", sinav: "Soru derlemesi 2, soru 33",
      soru: "Çok katmanlı Perceptron giriş ve çıkış katmanları arasında birden fazla katmanın kullanıldığı ____ yayılımlı YSA sistemidir.",
      bosluklar: [["ileri"]],
      aciklama: "Bilgi girişten çıkışa akar: **ileri** yayılımlı. Geriye yayılan bilgi değil, eğitim sırasındaki hatadır. (Ara katman sayısı bir de olabilir.)",
    },
  ]),

  ...sunum(U, "u6-yapi", [
    {
      id: "ys-u6-iki-asama", tip: "fill", zorluk: 1,
      soru: "Genelleştirilmiş delta kuralının iki aşaması vardır: ____ doğru hesaplama ve ____ doğru hesaplama.",
      bosluklar: [["ileri"], ["geri", "geriye"]],
      aciklama: "**İleri** aşamada çıktı, **geri** aşamada hatanın ağırlıklara dağıtılması hesaplanır.",
    },
    {
      id: "ys-u6-neden-cka", tip: "mcq", zorluk: 1,
      soru: "ÇKA'nın geliştirilmesindeki başlıca neden neydi?",
      secenekler: ["Eğitim verisini azaltmak", "Doğrusal olmayan problemleri çözmek", "Beklenen çıktıya gerek kalmaması", "Bias kullanımını kaldırmak"],
      dogru: 1,
      aciklama: "Tek katmanlı ağlar XOR gibi **doğrusal olmayan** problemleri çözemez; ara katman bu sınırı kaldırır.",
    },
  ]),

  ...sunum(U, "u6-ileri", [
    {
      id: "ys-u6-ileri", tip: "num", zorluk: 2,
      soru: "Bias'sız 2-2-1 ağı, sigmoid. Girdi → ara: $A_{11} = 0.5$, $A_{12} = -0.4$, $A_{21} = 0.3$, $A_{22} = 0.6$ (ilk indis girdi, ikinci indis ara eleman). Ara → çıktı: $W_{1} = 0.8$, $W_{2} = -0.5$. $x = (1, 1)$ için ileri hesabı yap (en az üç ondalık).\n\nBoşluk 1: ara elemanların NET değerleri [NET1 NET2], Boşluk 2: ara çıktılar [Ç1 Ç2], Boşluk 3: ağın çıktısı",
      bosluklar: [["[0.8 0.2]±0.002"], ["[0.690 0.550]±0.002"], ["0.569±0.002"]],
      aciklama: "Her elemanda önce NET, sonra sigmoid.\n---\n$NET_1 = 0.5 + 0.3 = 0.8$, $NET_2 = -0.4 + 0.6 = 0.2$.\n---\n$\\text{Ç}_1 = \\frac{1}{1+e^{-0.8}} \\approx 0.690$, $\\text{Ç}_2 = \\frac{1}{1+e^{-0.2}} \\approx 0.550$.\n---\n$NET = 0.8 \\cdot 0.690 - 0.5 \\cdot 0.550 \\approx 0.277$, çıktı $\\approx 0.569$.",
    },
    {
      id: "ys-u6-girdi-elemani", tip: "tf", zorluk: 1,
      soru: "ÇKA'da girdi elemanının çıktısı, aldığı girdinin sigmoidden geçirilmiş halidir.",
      dogru: false,
      aciklama: "Yanlış. Girdi katmanı bilgiyi değiştirmeden geçirir: $\\text{Ç}_k = G_k$. Sigmoid ara ve çıktı elemanlarında uygulanır.",
    },
    {
      id: "ys-u6-doyma", tip: "mcq", zorluk: 3,
      soru: "Girdileri 10, 30, 20 olan bir ağda bir ara elemanın NET'i 7, çıktısı 0.999 çıkıyor. Bu elemanın δ'sı neden çok küçük olur?",
      secenekler: [
        "Öğrenme katsayısı küçük olduğu için",
        "Beklenen çıktı 1 olduğu için",
        "Sigmoidin türevi burada sıfıra yakın olduğu için",
        "Girdi değerleri negatif olmadığı için",
      ],
      dogru: 2,
      aciklama: "$\\text{Ç}(1 - \\text{Ç}) = 0.999 \\cdot 0.001 \\approx 0.001$. Sigmoid **doymuştur**; bu yüzden girdiler çoğunlukla küçük bir aralığa ölçeklenir.",
    },
  ]),

  ...sunum(U, "u6-hata", [
    {
      id: "ys-u6-th", tip: "num", zorluk: 1,
      soru: "İki çıktılı bir ağ $(0.8, 0.3)$ üretti, beklenen $(1, 0)$. Toplam hata $TH = \\frac{1}{2}\\sum E_m^2$ kaçtır?",
      bosluklar: [["0.065"]],
      aciklama: "$E_1 = 1 - 0.8 = 0.2$, $E_2 = 0 - 0.3 = -0.3$.\n---\nKareler: $0.04$ ve $0.09$, toplam $0.13$.\n---\n$TH = 0.13 / 2 = 0.065$.",
    },
    {
      id: "ys-u6-kare-neden", tip: "mcq", zorluk: 2,
      soru: "Toplam hatada elemanların hataları neden doğrudan toplanmaz da kareleri alınır?",
      secenekler: [
        "Kareler daha hızlı hesaplandığı için",
        "Zıt işaretli hatalar birbirini götürmesin diye",
        "Çıktı 0 ile 1 arasında kalsın diye",
        "Öğrenme katsayısı küçülsün diye",
      ],
      dogru: 1,
      aciklama: "$0.3$ ve $-0.3$ hatalarının toplamı 0'dır, oysa ağ iki çıktıda da yanılmıştır. **Kare** alınca hatalar birbirini götürmez.",
    },
  ]),

  ...sunum(U, "u6-cikti", [
    {
      id: "ys-u6-delta-cikti", tip: "num", zorluk: 1,
      soru: "Sigmoid kullanan bir çıktı elemanının çıktısı $0.6$, beklenen değer 1. δ kaçtır?",
      bosluklar: [["0.096"]],
      aciklama: "$\\delta_m = \\text{Ç}_m (1 - \\text{Ç}_m) E_m$\n---\n$E = 1 - 0.6 = 0.4$\n---\n$0.6 \\cdot 0.4 \\cdot 0.4 = 0.096$",
    },
    {
      id: "ys-u6-momentum", tip: "num", zorluk: 2,
      soru: "Ara → çıktı bağının ağırlığı $0.3$. $\\delta = 0.096$, ara elemanın çıktısı $0.7$, $\\lambda = 0.5$, momentum $\\alpha = 0.8$ ve bir önceki değişim $\\Delta A(t-1) = 0.02$. (En az dört ondalık yaz.)\n\nBoşluk 1: yeni değişim, Boşluk 2: yeni ağırlık",
      bosluklar: [["0.0496±0.0002"], ["0.3496±0.0002"]],
      aciklama: "$\\Delta A(t) = \\lambda \\delta \\text{Ç} + \\alpha \\Delta A(t-1)$\n---\nDelta kısmı: $0.5 \\cdot 0.096 \\cdot 0.7 = 0.0336$\n---\nMomentum kısmı: $0.8 \\cdot 0.02 = 0.016$. Toplam $0.0496$.\n---\n$A(t) = 0.3 + 0.0496 = 0.3496$",
    },
    {
      id: "ys-u6-delta-isaret", tip: "mcq", zorluk: 2,
      soru: "Beklenen çıktı 0, sigmoid elemanın çıktısı 0.7. Bu elemana gelen ağırlıklar bir adımda nasıl değişir? (Ara çıktılar pozitif, momentum yok.)",
      secenekler: ["Hepsi artar", "Bir kısmı artar", "Hiçbiri değişmez", "Hepsi azalır"],
      dogru: 3,
      aciklama: "$E = -0.7$, δ negatiftir. $\\lambda \\delta \\text{Ç}_j$ de negatif olur; hepsi azalır ve çıktı 0'a yaklaşır.",
    },
  ]),

  ...sunum(U, "u6-ara", [
    {
      id: "ys-u6-delta-ara", tip: "num", zorluk: 2,
      soru: "Ara elemanın çıktısı $0.7$. Bu eleman, δ değerleri $0.1$ ve $-0.05$ olan iki çıktı elemanına sırasıyla $0.5$ ve $0.4$ ağırlıklarıyla bağlı. Ara elemanın δ'sı kaçtır? (En az dört ondalık yaz.)",
      bosluklar: [["0.0063±0.0001"]],
      aciklama: "$\\delta_j = \\text{Ç}_j(1 - \\text{Ç}_j)\\sum_m \\delta_m A_{jm}$\n---\n$\\sum = 0.1 \\cdot 0.5 + (-0.05) \\cdot 0.4 = 0.05 - 0.02 = 0.03$\n---\n$\\text{Ç}_j(1-\\text{Ç}_j) = 0.7 \\cdot 0.3 = 0.21$\n---\n$0.21 \\cdot 0.03 = 0.0063$",
    },
    {
      id: "ys-u6-ara-beklenen", tip: "mcq", zorluk: 2,
      soru: "Ara katmandaki bir elemanın hatası neden $E = B - \\text{Ç}$ ile bulunmaz?",
      secenekler: [
        "Ara elemanın beklenen çıktısı bilinmediği için",
        "Ara elemanın çıktısı hep 1 olduğu için",
        "Ara katmanda aktivasyon kullanılmadığı için",
        "Ara ağırlıklar eğitilmediği için",
      ],
      dogru: 0,
      aciklama: "Eğitim setinde yalnızca **çıktı katmanının** beklenen değeri vardır. Ara elemanın payı, bağlı olduğu çıktıların δ'ları ağırlıklarla geriye taşınarak bulunur.",
    },
    {
      id: "ys-u6-zincir", tip: "num", zorluk: 3,
      soru: "Her katmanda bir eleman olan 1-1-1 ağı, sigmoid, $\\lambda = 0.5$, momentum yok. Girdi → ara ağırlığı $0.4$, ara bias $0.1$; ara → çıktı ağırlığı $0.6$, çıktı bias $-0.2$. $x = 1.5$, $B = 1$ için bir adım uygula (en az üç ondalık).\n\nBoşluk 1: ağın çıktısı, Boşluk 2: çıktı δ'sı, Boşluk 3: yeni ara → çıktı ağırlığı, Boşluk 4: yeni girdi → ara ağırlığı",
      bosluklar: [["0.550±0.002"], ["0.111±0.001"], ["0.637±0.001"], ["0.411±0.001"]],
      aciklama: "**İleri:** $NET_a = 0.4 \\cdot 1.5 + 0.1 = 0.7$, $\\text{Ç}_a \\approx 0.6682$. $NET_{\\text{ç}} = 0.6 \\cdot 0.6682 - 0.2 \\approx 0.2009$, $\\text{Ç} \\approx 0.5501$.\n---\n**Çıktı δ'sı:** $E = 0.4499$; $\\delta = 0.5501 \\cdot 0.4499 \\cdot 0.4499 \\approx 0.1114$.\n---\n**Ara δ'sı** (eski ağırlıkla): $0.6682 \\cdot 0.3318 \\cdot 0.1114 \\cdot 0.6 \\approx 0.0148$.\n---\n**Ara → çıktı:** $0.6 + 0.5 \\cdot 0.1114 \\cdot 0.6682 \\approx 0.6372$.\n---\n**Girdi → ara:** $0.4 + 0.5 \\cdot 0.0148 \\cdot 1.5 \\approx 0.4111$.",
    },
  ]),

  ...sunum(U, "u6-ornek", [
    {
      id: "ys-u6-ornek-net", tip: "num", zorluk: 1,
      soru: "3-2-2 ağında birinci ara elemana gelen ağırlıklar $0.2$, $-0.1$, $0.4$; ikinciye gelenler $0.7$, $-1.2$, $1.2$. Girdi $(10, 30, 20)$ için ara elemanların NET değerlerini bul.\n\nBoşluk 1: NET1, Boşluk 2: NET2",
      bosluklar: [["7"], ["-5"]],
      aciklama: "$NET_1 = 0.2 \\cdot 10 - 0.1 \\cdot 30 + 0.4 \\cdot 20 = 2 - 3 + 8 = 7$\n---\n$NET_2 = 0.7 \\cdot 10 - 1.2 \\cdot 30 + 1.2 \\cdot 20 = 7 - 36 + 24 = -5$",
    },
    {
      id: "ys-u6-ornek-delta", tip: "num", zorluk: 2,
      soru: "Bir ağın iki sigmoid çıktısı $0.750$ ve $0.957$, beklenenler 1 ve 0. Çıktı δ'larını bul (en az üç ondalık).\n\nBoşluk 1: birinci δ, Boşluk 2: ikinci δ",
      bosluklar: [["0.0469±0.0005"], ["-0.0394±0.0005"]],
      aciklama: "$\\delta = \\text{Ç}(1 - \\text{Ç})(B - \\text{Ç})$\n---\n$0.750 \\cdot 0.250 \\cdot 0.250 \\approx 0.0469$\n---\n$0.957 \\cdot 0.043 \\cdot (-0.957) \\approx -0.0394$. İkinci çıktının hatası çok daha büyüktür, ama sigmoid doyduğu için δ'sı küçük kalır.",
    },
  ]),
];
