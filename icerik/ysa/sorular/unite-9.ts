// 9. ünite: ART'ın özellikleri, F1-F2 yapısı, ART1 hesabı ve türleri
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 9;

const ART_KURAL =
  "ART1 kuralı: $y_j = \\sum b_{ji}x_i$; benzerlik oranı $\\frac{\\sum t_{ji}x_i}{\\sum x_i} > \\rho$ ise sınıf kabul edilir. Güncelleme: $t_{yeni} = t \\cdot x$ (eleman eleman), $b_{yeni} = \\frac{t_{yeni}}{0.5 + \\sum t_{yeni}}$.";

export const unite9: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-f20-3", tip: "yaz", zorluk: 2, kavram: "u9-yapi", sinav: "2020 Final, soru 3",
      soru: "ART ağı hakkında bilgi veriniz ve çalışma mantığını anlatınız. Bu ağın özellikleri nelerdir? (20 p)",
      aciklama: "**Tanım:** ART (Adaptif Rezonans Teorisi), Grossberg'in 1976'da beynin işleyişini açıklama çalışmalarından doğan, **danışmansız** öğrenen bir ağdır.\n\n**Yapı:** F1 girdinin özelliklerini, F2 kategorileri (sınıfları) gösterir. İki katman arasında aşağıdan yukarı ve yukarıdan aşağı ağırlıklar (uzun dönemli hafıza) vardır. Oryantasyon modülü yeni sınıf açılmasını sağlar.\n\n**Çalışma mantığı:**\n\n1. Girdi F1'e verilir, aşağıdan yukarı ağırlıklarla F2 çıktıları hesaplanır.\n2. En yüksek çıktılı F2 elemanı kazanır.\n3. Kazananın hafızadaki vektörü girdiyle karşılaştırılır; benzerlik, benzerlik katsayısıyla (ρ) sınanır.\n4. Yeterince benzerse girdi o sınıfa girer ve ağırlıklar güncellenir.\n5. Benzemezse sıradaki kazanan denenir; hiçbiri uymazsa yeni sınıf oluşturulur.\n\n**Özellikler:** normalizasyon, ayrıştırabilme, ayrıntıların kısa dönemli hafızada saklanması; gerçek zamanlı ve çevrimiçi öğrenme, hızlı ve kararlı çalışma, yeni duruma uyum.",
    },
  ]),

  ...sunum(U, "u9-tanim", [
    {
      id: "ys-u9-grossberg", tip: "mcq", zorluk: 1,
      soru: "ART ağları kimin, ne amaçla yaptığı çalışmalardan doğdu?",
      secenekler: [
        "Kohonen, duyusal haritaları modellemek",
        "Hopfield, eniyileme problemlerini çözmek",
        "Rosenblatt, şekilleri sınıflandırmak",
        "Grossberg, beynin işlevlerini açıklamak",
      ],
      dogru: 3,
      aciklama: "**Grossberg**, 1976. ART, Uyarlamalı (Adaptif) Rezonans Teorisi'nin kısaltmasıdır.",
    },
    {
      id: "ys-u9-kdh", tip: "mcq", zorluk: 1,
      soru: "ART'ta bilginin geçici tutulduğu, zamanla silinip yerine yenisinin geldiği bellek hangisidir?",
      secenekler: ["Uzun dönemli hafıza", "Kısa dönemli hafıza", "Oryantasyon modülü", "Kategori alanı"],
      dogru: 1,
      aciklama: "**Kısa dönemli hafıza (KDH)** geçicidir. Sürekli tekrarlanan bilgi, kolay unutulmayan uzun dönemli hafızaya (UDH) geçebilir.",
    },
    {
      id: "ys-u9-uc-ozellik", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi ART ağlarının üç temel özelliğinden biri **değildir**?",
      secenekler: ["Hatanın geriye yayılması", "Normalizasyon", "Ayrıştırabilme", "Ayrıntıların kısa dönemli hafızada saklanması"],
      dogru: 0,
      aciklama: "ART danışmansızdır, beklenen çıktı ve geriye yayılan hata yoktur. Üç özellik ötekilerdir.",
    },
    {
      id: "ys-u9-normalizasyon", tip: "mcq", zorluk: 2,
      soru: "Karanlık bir odaya girince gözün bir süre sonra ortama alışması, ART'ın hangi özelliğine benzetilir?",
      secenekler: ["Ayrıştırabilme", "Uzun dönemli hafıza", "Normalizasyon", "Dereceli bozulma"],
      dogru: 2,
      aciklama: "Çevredeki değişime uyum sağlamak **normalizasyondur**: çok düşük ve çok yüksek girdilerin etkisi azaltılır. Benzer iki durumu ayırt etmek ise ayrıştırabilmedir.",
    },
  ]),

  ...sunum(U, "u9-yapi", [
    {
      id: "ys-u9-f1f2", tip: "mcq", zorluk: 1,
      soru: "ART ağında F1 ve F2 katmanları sırasıyla neyi gösterir?",
      secenekler: ["Kategoriler, özellikler", "Girdinin özellikleri, kategoriler", "Ağırlıklar, hatalar", "Girdiler, beklenen çıktılar"],
      dogru: 1,
      aciklama: "**F1** özellik gösterim alanı, **F2** kategori gösterim alanıdır. Aralarındaki iki yönlü ağırlıklar uzun dönemli hafızadır.",
    },
    {
      id: "ys-u9-oryantasyon", tip: "fill", zorluk: 1,
      soru: "ART'ta girdi var olan sınıfların hiçbirine yeterince benzemiyorsa yeni sınıf açılmasını ____ modülü sağlar.",
      bosluklar: [["oryantasyon", "yönlendirme"]],
      aciklama: "**Oryantasyon** modülü, benzerlik testi başarısız olduğunda devreye girer.",
    },
    {
      id: "ys-u9-sira", tip: "mcq", zorluk: 2,
      soru: "ART'ta bir girdi için işlemlerin doğru sırası hangisidir?",
      secenekler: [
        "Benzerlik testi, kazananın bulunması, F2 çıktıları, güncelleme",
        "F2 çıktıları, benzerlik testi, kazananın bulunması, güncelleme",
        "F2 çıktıları, kazananın bulunması, benzerlik testi, güncelleme",
        "Kazananın bulunması, güncelleme, F2 çıktıları, benzerlik testi",
      ],
      dogru: 2,
      aciklama: "Kazanmak tek başına yetmez: kazananın hafızadaki vektörü girdiye benzemiyorsa güncelleme yapılmaz, sıradaki eleman denenir.",
    },
    {
      id: "ys-u9-en-cok-sinif", tip: "mcq", zorluk: 2,
      soru: "20 örnekle eğitilen bir ART ağında en çok kaç sınıf oluşabilir?",
      secenekler: ["2", "10", "20", "40"],
      dogru: 2,
      aciklama: "Hiçbir örnek ötekine yeterince benzemezse her örnek kendi sınıfını açar: en çok **örnek sayısı kadar**, 20.",
    },
  ]),

  ...sunum(U, "u9-algoritma", [
    {
      id: "ys-u9-baslangic", tip: "num", zorluk: 1,
      soru: "9 girişli bir ART1 ağında başlangıç ağırlıkları nedir? (Aşağıdan yukarı: $b = \\frac{1}{n+1}$, $n$ giriş sayısı.)\n\nBoşluk 1: yukarıdan aşağı t, Boşluk 2: aşağıdan yukarı b",
      bosluklar: [["1"], ["0.1"]],
      aciklama: "Yukarıdan aşağı ağırlıkların hepsi 1'le başlar: ilk girdi her zaman kabul edilir.\n---\n$b = \\frac{1}{9 + 1} = 0.1$",
    },
    {
      id: "ys-u9-kabul", tip: "num", zorluk: 2,
      soru: `${ART_KURAL}\n\nTek sınıflı ağda $t = (1, 1, 1, 0, 0)$. Girdi $x = (1, 1, 0, 0, 1)$, $\\rho = 0.6$. (En az üç ondalık.)\n\nBoşluk 1: benzerlik oranı, Boşluk 2: yeni t [t1 t2 t3 t4 t5], Boşluk 3: yeni b'nin sıfır olmayan elemanları`,
      bosluklar: [["0.667±0.002"], ["[1 1 0 0 0]±0"], ["0.4"]],
      aciklama: "Pay: iki vektörde de 1 olan yer sayısı. Payda: girdideki 1 sayısı.\n---\nOrtak 1'ler ilk iki konumda: $\\frac{2}{3} \\approx 0.667 > 0.6$, sınıf **kabul edilir**.\n---\n$t_{yeni} = t \\cdot x = (1, 1, 0, 0, 0)$. Hafıza yalnızca küçülebilir, yeni 1 eklenmez.\n---\n$b = \\frac{1}{0.5 + 2} = 0.4$",
    },
    {
      id: "ys-u9-ret", tip: "mcq", zorluk: 2,
      soru: "ART1'de kazanan sınıfın $t = (1, 1, 1, 0, 0)$, girdi $x = (1, 1, 0, 0, 1)$. $\\rho = 0.7$ ise ne olur? (Başka sınıf yok.)",
      secenekler: ["Yeni bir sınıf açılır", "Girdi bu sınıfa alınır", "Kazananın ağırlıkları sıfırlanır", "Girdi yok sayılır"],
      dogru: 0,
      aciklama: "Oran $\\frac{2}{3} \\approx 0.667$, $0.7$'yi geçmez. Denenecek başka sınıf olmadığı için **yeni sınıf** açılır ve $t$'si girdinin kendisi olur.",
    },
    {
      id: "ys-u9-ro", tip: "mcq", zorluk: 2,
      soru: "Benzerlik katsayısı ρ büyütülürse sınıf sayısı genellikle nasıl değişir?",
      secenekler: ["Azalır", "Bire iner", "Değişmez", "Artar"],
      dogru: 3,
      aciklama: "Kabul koşulu sıkılaşır; daha az girdi var olan sınıfa girer ve **daha çok, daha ince** sınıf oluşur.",
    },
  ]),

  ...sunum(U, "u9-ornek", [
    {
      id: "ys-u9-kazanan", tip: "num", zorluk: 3,
      soru: `${ART_KURAL}\n\nAğda iki sınıf var: $t_1 = (1, 1, 0, 0)$, $b_1 = (0.4, 0.4, 0, 0)$ ve $t_2 = (0, 0, 1, 1)$, $b_2 = (0, 0, 0.4, 0.4)$. $\\rho = 0.6$, girdi $x = (1, 1, 1, 0)$.\n\nBoşluk 1: [y1 y2], Boşluk 2: kazananın benzerlik oranı (en az üç ondalık), Boşluk 3: girdinin sınıfı`,
      bosluklar: [["[0.8 0.4]±0.002"], ["0.667±0.002"], ["1±0"]],
      aciklama: "$y_1 = 0.4 + 0.4 = 0.8$, $y_2 = 0.4$. Kazanan 1. sınıf.\n---\nOran: $\\frac{1 + 1 + 0 + 0}{3} \\approx 0.667 > 0.6$, test geçilir.\n---\nGirdi **1. sınıfa** girer. $t_1 \\cdot x = (1, 1, 0, 0)$ değişmediği için ağırlıklar aynı kalır.",
    },
    {
      id: "ys-u9-sinif-sayisi", tip: "num", zorluk: 3,
      soru: `${ART_KURAL}\n\nBoş bir ART1 ağına sırayla $(1,1,0,0)$, $(0,0,1,1)$, $(1,1,1,0)$, $(1,0,0,0)$ veriliyor. Kazanan testi geçemezse sıradaki denenir. İki farklı ρ için kaç sınıf oluşur?\n\nBoşluk 1: ρ = 0.7, Boşluk 2: ρ = 0.3`,
      bosluklar: [["3±0"], ["2±0"]],
      aciklama: "İlk girdi 1. sınıfı kurar: $t_1 = (1,1,0,0)$. İkincinin onunla ortak 1'i yoktur, oran 0: 2. sınıf, $t_2 = (0,0,1,1)$. Bu iki ρ için de böyledir.\n---\nÜçüncü girdi, $\\rho = 0.7$: 1. sınıfla oran $2/3$, 2. sınıfla $1/3$; ikisi de kalır, **3. sınıf** açılır.\n---\nÜçüncü girdi, $\\rho = 0.3$: 1. sınıfla $2/3 > 0.3$, kabul edilir.\n---\nDördüncü girdi iki durumda da 1. sınıfı kazanır, oran $1/1$: kabul. Toplam **3** ve **2** sınıf.",
    },
  ]),

  ...sunum(U, "u9-tur", [
    {
      id: "ys-u9-art1-art2", tip: "mcq", zorluk: 1,
      soru: "ART1 ile ART2 arasındaki temel fark nedir?",
      secenekler: [
        "ART1 danışmanlı, ART2 danışmansızdır",
        "ART1 ikili, ART2 sürekli girdi de kabul eder",
        "ART1 tek katmanlı, ART2 üç katmanlıdır",
        "ART1 çevrimiçi, ART2 çevrimdışı öğrenir",
      ],
      dogru: 1,
      aciklama: "**ART1** ilk geliştirilen ağdır ve yalnızca 0/1 girdi alır. **ART2** sürekli değerleri de kabul eder. ART3, Fuzzy ART ve ARTMAP başka türleridir.",
    },
    {
      id: "ys-u9-cevrimici", tip: "tf", zorluk: 1,
      soru: "ART ağı kullanılırken yeni bir durumla karşılaşırsa, baştan eğitilmeden yeni bir sınıf açarak öğrenmeyi sürdürebilir.",
      dogru: true,
      aciklama: "Doğru. ART **çevrimiçi** öğrenir; ağların çoğu ise yeni veri gelince çevrimdışı yeniden eğitilir.",
    },
  ]),
];
