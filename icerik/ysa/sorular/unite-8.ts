// 8. ünite: SOM (Kohonen), kazananı bulma, komşuluk; LVQ ve türevleri
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 8;

const LVQ_AG =
  "Bir LVQ ağında üç referans vektörü var: $R_1 = (0.2, 0.3)$ A sınıfı, $R_2 = (0.7, 0.8)$ B sınıfı, $R_3 = (0.6, 0.2)$ B sınıfı. $\\alpha = 0.1$.";

export const unite8: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-d1-12", tip: "tf", zorluk: 1, kavram: "u8-som", sinav: "Soru derlemesi 1, soru 12",
      soru: "Kohonen öğreticisiz öğrenme çeşididir.",
      dogru: true,
      aciklama: "Doğru. Kohonen ağına (SOM) beklenen çıktı verilmez; elemanlar yarışır ve kazanan güncellenir.",
    },
    {
      id: "ys-d1-29", tip: "mcq", zorluk: 3, kavram: "u8-guncelle", sinav: "Soru derlemesi 1, soru 29",
      soru: "Giriş vektörü; X= [0.208, 0.590, 0.780] olan, Kohonen ağına ait ağırlık vektörlerinin girişide şöyle olsun; W1= [0.530, 0.270, 0.801], W2= [0.424, 0.566, 0.707], W3=[0.440, 0.871, 0.220] ve α sabitini 0.3 olsun. Yeni ağırlık değeri ve kazanan ağırlık vektörü nedir?",
      secenekler: [
        "W1 kazanandır. W1=[0.456, 0.543, 0.729]",
        "W3 kazanandır. W3=[0.342, 0.786, 0.324]",
        "W2 kazanandır. W2=[0.434, 0.871, 0.222]",
        "W2 kazanandır. W2=[0.359, 0.573, 0.729]",
        "W3 kazanandır. W3=[0.359, 0.573, 0.729]",
      ],
      dogru: 3,
      aciklama: "Önce girdiye en yakın ağırlık vektörü, sonra $W \\leftarrow W + \\alpha(X - W)$.\n---\nÖklid uzaklıkları: $d_1 \\approx 0.454$, $d_2 \\approx 0.229$, $d_3 \\approx 0.668$. Kazanan **W2**.\n---\n$0.424 + 0.3(0.208 - 0.424) = 0.359$\n---\n$0.566 + 0.3(0.590 - 0.566) = 0.573$\n---\n$0.707 + 0.3(0.780 - 0.707) = 0.729$",
    },
    {
      id: "ys-d1-30", tip: "mcq", zorluk: 1, kavram: "u8-guncelle", sinav: "Soru derlemesi 1, soru 30",
      soru: "Aşağıdakilerden hangisi Kohonen öğrenme kuralı formülüdür?(a=sabittir. x=giriş vektörü)",
      secenekler: [
        "Wi(yeni)=Wi(eski)",
        "Wi(yeni)=Wi(eski)- a(x-Wi(eski))",
        "Wi(yeni)=Wi(eski)+a(x-Wi(eski))",
        "Wi(yeni)=Wi(eski)+a(x+Wi(eski))",
        "Wi(yeni)=a(x-Wi(eski))",
      ],
      dogru: 2,
      aciklama: "Ağırlık, girdiyle arasındaki farkın $a$ katı kadar girdiye **yaklaşır**. Eksi işaretli olan uzaklaştırır; onu LVQ yanlış sınıflandırmada kullanır.",
    },
    {
      id: "ys-d2-7", tip: "mcq", zorluk: 2, kavram: "u8-kazanan", sinav: "Soru derlemesi 2, soru 7", sabit: true,
      soru: "I) Yarış sonucu kazananı tespit et.\n\nII) Yarışı kazananın ağırlığını güncelle.\n\nIII) Kohonen öğrenme kuralına göre hesaplama yap.\n\nYukarıdaki maddelerin Kohonen öğrenme kuralına göre gerekli sıralaması hangisidir?",
      secenekler: ["I-II-III", "III-II-I", "I-III-II", "III-I-II", "II-III-I"],
      dogru: 3,
      aciklama: "Buradaki \"hesaplama\" elemanların girdiye uzaklığının (ya da çıktısının) bulunmasıdır: önce **hesapla**, sonra **kazananı bul**, sonra **ağırlığını güncelle**.",
    },
    {
      id: "ys-d2-28", tip: "fill", zorluk: 1, kavram: "u8-guncelle", sinav: "Soru derlemesi 2, soru 28",
      soru: "____ öğrenmede işlem elemanları yarışma stratejisine tabi tutulur. Kazanan işlem elemanlarının en yakın komşu ağırlıkları güncellenir.",
      bosluklar: [["Kohonen", "Kohonen öğrenme", "Kohonen kuralı", "yarışmacı", "rekabetçi", "kompetitif"]],
      aciklama: "**Kohonen** öğrenme. Kazananla birlikte komşularının ağırlıkları da güncellenir.",
    },
  ]),

  ...sunum(U, "u8-som", [
    {
      id: "ys-u8-katman", tip: "mcq", zorluk: 1,
      soru: "Tipik bir SOM hangi katmanlardan oluşur?",
      secenekler: [
        "Girdi, ara ve çıktı katmanı",
        "Girdi katmanı ve iki boyutlu Kohonen katmanı",
        "Girdi katmanı, Kohonen katmanı ve sınıf katmanı",
        "Özellik ve kategori katmanı",
      ],
      dogru: 1,
      aciklama: "SOM **iki** katmanlıdır; çıktı katmanı iki boyutlu bir haritadır. Üç katmanlı olan LVQ, özellik ve kategori katmanlı olan ART'tır.",
    },
    {
      id: "ys-u8-wta", tip: "mcq", zorluk: 1,
      soru: "\"Kazanan hepsini alır\" stratejisinde elemanların çıktısı ne olur?",
      secenekler: [
        "Kazanan 1, ötekiler 0",
        "Kazanan 1, ötekiler −1",
        "Hepsi uzaklığı kadar",
        "Kazanan ve komşuları 0.5",
      ],
      dogru: 0,
      aciklama: "Yalnızca **kazanan 1** olur. Komşuluk çıktıyı değil, eğitimde hangi ağırlıkların güncelleneceğini etkiler.",
    },
  ]),

  ...sunum(U, "u8-kazanan", [
    {
      id: "ys-u8-uzaklik", tip: "num", zorluk: 2,
      soru: "SOM'da ağırlık vektörleri $W_1 = (0.2, 0.8)$, $W_2 = (0.9, 0.3)$, $W_3 = (0.5, 0.5)$. $X = (0.6, 0.4)$ için Öklid uzaklıklarını ve kazananı bul (en az üç ondalık).\n\nBoşluk 1: [d1 d2 d3], Boşluk 2: kazananın numarası",
      bosluklar: [["[0.566 0.316 0.141]±0.002"], ["3±0"]],
      aciklama: "$d_i = \\sqrt{\\sum_j (W_{ij} - x_j)^2}$; en küçük uzaklık kazanır.\n---\n$d_1 = \\sqrt{0.4^2 + 0.4^2} = \\sqrt{0.32} \\approx 0.566$\n---\n$d_2 = \\sqrt{0.3^2 + 0.1^2} = \\sqrt{0.10} \\approx 0.316$\n---\n$d_3 = \\sqrt{0.1^2 + 0.1^2} = \\sqrt{0.02} \\approx 0.141$. Kazanan **3**.",
    },
    {
      id: "ys-u8-ic-carpim", tip: "num", zorluk: 2,
      soru: "Vektörlerin hepsi normalize (uzunluğu 1). Kazanan, ağırlıklı toplam $y_i = \\sum_j w_{ij}x_j$ ile bulunuyor. $X = (0.28, 0.96)$, $W_1 = (0.6, 0.8)$, $W_2 = (0.8, 0.6)$, $W_3 = (1, 0)$.\n\nBoşluk 1: [y1 y2 y3], Boşluk 2: kazananın numarası",
      bosluklar: [["[0.936 0.8 0.28]±0.002"], ["1±0"]],
      aciklama: "$y_1 = 0.6 \\cdot 0.28 + 0.8 \\cdot 0.96 = 0.168 + 0.768 = 0.936$\n---\n$y_2 = 0.8 \\cdot 0.28 + 0.6 \\cdot 0.96 = 0.224 + 0.576 = 0.8$\n---\n$y_3 = 0.28$\n---\nBu yöntemde **en büyük** çıktı kazanır: 1. eleman.",
    },
    {
      id: "ys-u8-iki-yontem", tip: "mcq", zorluk: 2,
      soru: "Kazananı bulmanın iki yönteminde hangi eleman kazanır?",
      secenekler: [
        "İkisinde de değeri en büyük olan",
        "İkisinde de değeri en küçük olan",
        "Ağırlıklı toplamda en küçük, uzaklıkta en büyük",
        "Ağırlıklı toplamda en büyük, uzaklıkta en küçük",
      ],
      dogru: 3,
      aciklama: "Ağırlıklı toplam **benzerliği**, Öklid uzaklığı **farkı** ölçer. Vektörler normalizeyse iki yöntem aynı kazananı verir.",
    },
  ]),

  ...sunum(U, "u8-guncelle", [
    {
      id: "ys-u8-guncelle", tip: "num", zorluk: 1,
      soru: "Kazanan elemanın ağırlığı $(0.5, 0.5)$, girdi $X = (0.6, 0.4)$, öğrenme katsayısı $\\alpha = 0.5$. SOM'un yeni ağırlığı nedir?\n\nBoşluk 1: [w1 w2]",
      bosluklar: [["[0.55 0.45]±0.002"]],
      aciklama: "$W_{yeni} = W + \\alpha(X - W)$\n---\n$0.5 + 0.5 \\cdot (0.6 - 0.5) = 0.55$\n---\n$0.5 + 0.5 \\cdot (0.4 - 0.5) = 0.45$. $\\alpha = 0.5$ olduğu için ağırlık tam yarı yola geldi.",
    },
    {
      id: "ys-u8-komsu", tip: "num", zorluk: 2,
      soru: "Kazananın bir komşusunun ağırlığı $(0.43, 0.21)$, girdi $X = (0.52, 0.12)$. Komşular $\\alpha = 0.1$ ile güncelleniyor. Komşunun yeni ağırlığı nedir?\n\nBoşluk 1: [w1 w2]",
      bosluklar: [["[0.439 0.201]±0.001"]],
      aciklama: "Komşu da aynı kuralla girdiye yaklaşır; çoğunlukla katsayısı kazananınkinden küçüktür.\n---\n$0.43 + 0.1 \\cdot 0.09 = 0.439$\n---\n$0.21 + 0.1 \\cdot (-0.09) = 0.201$",
    },
    {
      id: "ys-u8-azalma", tip: "mcq", zorluk: 1,
      soru: "SOM eğitimi ilerledikçe öğrenme katsayısı ve komşuluk alanı nasıl değiştirilir?",
      secenekler: ["İkisi de büyütülür", "Katsayı büyür, komşuluk daralır", "İkisi de küçültülür", "Katsayı küçülür, komşuluk genişler"],
      dogru: 2,
      aciklama: "Geniş bölgelerle kaba düzen kurulur, sonra bölge **daraltılır** ve katsayı **düşürülür**; harita ince ayara geçer.",
    },
    {
      id: "ys-u8-yakin-uzak", tip: "tf", zorluk: 1,
      soru: "SOM'da kazanana yakın elemanlar destekleyici, uzak elemanlar engelleyicidir.",
      dogru: true,
      aciklama: "Doğru. Yakın elemanlar (excitatory) kazananla aynı cevabı vermeye yönlendirilir, uzak elemanlar (inhibitory) bastırılır.",
    },
  ]),

  ...sunum(U, "u8-lvq", [
    {
      id: "ys-u8-lvq-sabit", tip: "mcq", zorluk: 1,
      soru: "LVQ ağında eğitim sırasında değişmeyen ve değeri 1 olan ağırlıklar hangileridir?",
      secenekler: [
        "Girdi ile Kohonen katmanı arasındakiler",
        "Kohonen ile çıktı katmanı arasındakiler",
        "Çıktı ile girdi katmanı arasındakiler",
        "Kohonen katmanının kendi içindekiler",
      ],
      dogru: 1,
      aciklama: "Her Kohonen elemanı tek bir çıktı elemanına (sınıfa) **sabit 1** ağırlıkla bağlıdır. Öğrenen kısım girdi–Kohonen ağırlıkları, yani referans vektörleridir.",
    },
    {
      id: "ys-u8-lvq-bilgi", tip: "mcq", zorluk: 2,
      soru: "LVQ eğitilirken ağa çıktı üretildikten sonra ne söylenir?",
      secenekler: [
        "Her çıktının tam olarak kaç olması gerektiği",
        "Hiçbir şey söylenmez",
        "Üretilen sınıfın doğru mu yanlış mı olduğu",
        "Kaç epok daha gerektiği",
      ],
      dogru: 2,
      aciklama: "LVQ yalnızca **doğru/yanlış** bilgisini kullanır; bu yönüyle destekleyici öğrenmeye benzer, danışmansız SOM'dan ayrılır.",
    },
    {
      id: "ys-u8-referans", tip: "fill", zorluk: 1,
      soru: "LVQ'da bir Kohonen elemanına girdi katmanından gelen ağırlıkların oluşturduğu vektöre ____ vektörü denir.",
      bosluklar: [["referans"]],
      aciklama: "**Referans** vektörü, problem uzayının bir bölgesini temsil eder; girdi en yakın referansın sınıfına atanır.",
    },
  ]),

  ...sunum(U, "u8-lvq-kural", [
    {
      id: "ys-u8-lvq-yanlis", tip: "num", zorluk: 3,
      soru: `${LVQ_AG} Girdi $X = (0.5, 0.3)$, doğru sınıfı **A**. Standart LVQ ile bir adım uygula.\n\nBoşluk 1: kazanan referansın numarası, Boşluk 2: kazananın yeni değeri [r1 r2]`,
      bosluklar: [["3±0"], ["[0.61 0.19]±0.001"]],
      aciklama: "Önce kazanan, sonra sınıf denetimi, sonra yön.\n---\nUzaklıklar: $d_1 = 0.3$, $d_2 \\approx 0.539$, $d_3 \\approx 0.141$. Kazanan $R_3$.\n---\n$R_3$ B sınıfında, girdi A sınıfında: **yanlış**, uzaklaştır: $R \\leftarrow R - \\alpha(X - R)$.\n---\n$0.6 - 0.1(0.5 - 0.6) = 0.61$, $0.2 - 0.1(0.3 - 0.2) = 0.19$",
    },
    {
      id: "ys-u8-lvq-dogru", tip: "num", zorluk: 2,
      soru: `${LVQ_AG} Girdi $X = (0.5, 0.3)$, doğru sınıfı **B**; kazanan $R_3$. Standart LVQ'ya göre $R_3$'ün yeni değeri nedir?\n\nBoşluk 1: [r1 r2]`,
      bosluklar: [["[0.59 0.21]±0.001"]],
      aciklama: "Kazananın sınıfı doğru: girdiye **yaklaştır**, $R \\leftarrow R + \\alpha(X - R)$.\n---\n$0.6 + 0.1(0.5 - 0.6) = 0.59$\n---\n$0.2 + 0.1(0.3 - 0.2) = 0.21$",
    },
    {
      id: "ys-u8-lvq-eksik", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi standart LVQ'nun dezavantajlarındandır?",
      secenekler: [
        "Sınıra çok yakın girdilerin sınıfının belirsiz kalması",
        "Danışmansız olduğu için sınıf üretememesi",
        "Yalnızca ikili girdi kabul etmesi",
        "Her girdide bütün referans vektörlerinin değişmesi",
      ],
      dogru: 0,
      aciklama: "Ötekiler LVQ için doğru değildir. Öbür dezavantajları: öğrenme katsayısı zamanında 0'a inmezse doğru değerlerden uzaklaşması ve **hep aynı vektörün** kazanabilmesi.",
    },
  ]),

  ...sunum(U, "u8-turev", [
    {
      id: "ys-u8-lvq2", tip: "mcq", zorluk: 2,
      soru: "LVQ2'de iki referans vektörünün birlikte güncellenmesi için hangi durum gerekir?",
      secenekler: [
        "En yakın doğru, ikinci yakın yanlış sınıfta; girdi iki sınıftan da uzakta",
        "En yakın yanlış, ikinci yakın doğru sınıfta; girdi ikisinin arasındaki aralıkta",
        "En yakın iki vektör de doğru sınıfta; girdi ikisinin arasındaki aralıkta",
        "En yakın iki vektör de yanlış sınıfta; girdi herhangi bir yerde",
      ],
      dogru: 1,
      aciklama: "LVQ2 **sınırdaki** hataları düzeltir: yanlış olan en yakın vektör uzaklaştırılır, doğru olan ikinci yaklaştırılır.",
    },
    {
      id: "ys-u8-ceza", tip: "num", zorluk: 2,
      soru: "Cezalı bir LVQ'da her vektörün uzaklığına, kazandığı her sefer için $0.02$ ekleniyor. Uzaklıklar $d_1 = 0.40$, $d_2 = 0.46$; $R_1$ daha önce 4 kez, $R_2$ hiç kazanmamış.\n\nBoşluk 1: R1'in cezalı uzaklığı, Boşluk 2: kazananın numarası",
      bosluklar: [["0.48"], ["2±0"]],
      aciklama: "$0.40 + 4 \\cdot 0.02 = 0.48$\n---\n$R_2$ cezasızdır: $0.46 < 0.48$, kazanan **2**. Sürekli kazanan vektörün önü kesilip ötekilere şans verilir (DeSieno, 1988).",
    },
    {
      id: "ys-u8-lvqx", tip: "num", zorluk: 3,
      soru: `${LVQ_AG} Girdi $X = (0.5, 0.3)$, doğru sınıfı **A**. LVQ-X kuralını uygula.\n\nBoşluk 1: yerel kazananın numarası, Boşluk 2: yerel kazananın yeni değeri [r1 r2]`,
      bosluklar: [["1±0"], ["[0.23 0.3]±0.001"]],
      aciklama: "Mutlak kazanan: en yakın vektör, $R_3$ ($d = 0.141$). Sınıfı yanlış olduğu için uzaklaştırılır.\n---\n**Yerel kazanan**: doğru sınıf (A) içindeki en yakın vektör. A'da yalnızca $R_1$ var.\n---\n$R_1$ girdiye yaklaştırılır: $0.2 + 0.1(0.5 - 0.2) = 0.23$, $0.3 + 0.1(0.3 - 0.3) = 0.3$.",
    },
    {
      id: "ys-u8-lvqx-kazanan", tip: "tf", zorluk: 2,
      soru: "LVQ-X'te mutlak ve yerel kazanan aynı elemansa yalnızca bir vektör değişir ve girdiye yaklaştırılır.",
      dogru: true,
      aciklama: "Doğru. İkisi aynıysa en yakın vektör zaten doğru sınıftadır; standart LVQ'daki gibi yaklaştırılır.",
    },
  ]),
];
