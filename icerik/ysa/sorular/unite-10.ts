// 10. ünite: tam ve kısmi geri dönüşümlü ağlar, Elman, Hopfield
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 10;

export const unite10: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-f20-2", tip: "yaz", zorluk: 2, kavram: "u10-elman", sinav: "2020 Final, soru 2",
      soru: "Kısmi geri dönüşümlü ağlara örnek veriniz ve nasıl çalışır anlatınız (20 p)",
      aciklama: "**Örnek: Elman ağı.** Temelde ileri beslemeli bir ağdır; geri besleme yalnızca **içerik (context) elemanları** üzerinden yapılır.\n\n**Yapı:** dört tür eleman vardır: girdi, ara katman, içerik ve çıktı elemanları. Ara katmandan içerik elemanlarına giden bağların ağırlığı sabittir, 1'dir.\n\n**Çalışma:**\n\n1. $t$ anında girdi elemanları dış girdiyi, içerik elemanları ara katmanın $t-1$ anındaki çıktısını verir.\n2. Ara katman ikisinin ağırlıklı toplamını aktivasyondan geçirir.\n3. Çıktı elemanları ağın çıktısını üretir.\n4. Ara katmanın yeni çıktısı içerik elemanlarına kopyalanır, bir sonraki adımda kullanılır.\n\n**Eğitim:** genelleştirilmiş delta kuralı kullanılır. Geri besleme ağırlıkları sabit olduğu için hesaba katılmaz; ileri yönlü ağırlıkların hepsi (içerikten ara katmana gidenler dahil) eğitilir.\n\n**Tam geri dönüşümlüden farkı:** onda ileri ve geri bütün bağlar eğitilebilir.",
    },
    {
      id: "ys-d1-4", tip: "mcq", zorluk: 2, kavram: "u10-hopfield", sinav: "Soru derlemesi 1, soru 4",
      soru: "Ysa sınıflandırmasında aşağıdakilerden hangisi sürekli-değerli giriş sınıfında değildir?",
      secenekler: ["Perceptron", "Multi layer Perceptron", "Kohonen'in haritaları", "Hopfield ağı", "Gaussian sınıflandırıcı"],
      dogru: 3,
      aciklama: "Hopfield ağı girişte **ikili** (0/1) ya da çift kutuplu (−1/+1) değer alır. Sürekli Hopfield ağında sürekli olan, sigmoid kullanan çıktıdır; klasik sınıflandırmada ağ ikili girişli sayılır.",
    },
    {
      id: "ys-d1-13", tip: "tf", zorluk: 1, kavram: "u10-hopfield", sinav: "Soru derlemesi 1, soru 13",
      soru: "Hopfield ağı çok katmanlı bir yapıya sahiptir.",
      dogru: false,
      aciklama: "Yanlış. Hopfield **tek katmanlı** ve geri beslemelidir; her eleman hem girdi hem çıktı elemanıdır.",
    },
    {
      id: "ys-d2-13", tip: "mcq", zorluk: 1, kavram: "u10-hopfield", sinav: "Soru derlemesi 2, soru 13",
      soru: "Geri beslemeye sahip tek katmanlı bir ağdır.\n\nKesikli ve sürekli olmak üzere ikiye ayrılır.\n\nYukarıdaki veriler hangi ağa aittir.",
      secenekler: ["Sigmoid", "Liner", "Basamak", "Tanh(x)", "Hopfield"],
      dogru: 4,
      aciklama: "**Hopfield** ağı. Öteki şıklar ağ değil, aktivasyon fonksiyonudur.",
    },
  ]),

  ...sunum(U, "u10-geri", [
    {
      id: "ys-u10-kismi", tip: "mcq", zorluk: 1,
      soru: "Kısmi geri dönüşümlü ağlarda geri besleme nasıl yapılır?",
      secenekler: [
        "Her elemandan her elemana eğitilebilir bağlarla",
        "Yalnızca içerik elemanları üzerinden, eğitilmeyen bağlarla",
        "Yalnızca çıktıdan girdiye, eğitilebilir bağlarla",
        "Hata sinyali girdi katmanına yazılarak",
      ],
      dogru: 1,
      aciklama: "Ağ temelde ileri beslemelidir; geri dönüş **içerik elemanlarından** geçer ve bu bağların ağırlığı sabittir.",
    },
    {
      id: "ys-u10-tam", tip: "tf", zorluk: 1,
      soru: "Tam geri dönüşümlü ağlarda ileri ve geri bağlantıların hepsi eğitilebilir.",
      dogru: true,
      aciklama: "Doğru. Kısmi geri dönüşümlüden farkı budur; onda geri besleme bağları eğitilmez.",
    },
    {
      id: "ys-u10-geri-yayilim-fark", tip: "mcq", zorluk: 3,
      soru: "\"ÇKA'da hata geriye yayıldığı için ÇKA geri dönüşümlü bir ağdır.\" Bu yargı neden yanlıştır?",
      secenekler: [
        "ÇKA'da hata hesaplanmadığı için",
        "ÇKA'nın ara katmanı olmadığı için",
        "Geri dönüşümlü ağlarda hiçbir bağ eğitilemediği için",
        "ÇKA'da çıktılar girdi olarak geri dönmediği için",
      ],
      dogru: 3,
      aciklama: "Geri dönüşüm, elemanın **çıktısının** ağa yeniden girdi olmasıdır. Geri yayılım ise yalnızca eğitimde ağırlıkları düzeltmek için yapılan bir hesaptır; ÇKA çalışırken bilgi hep ileri akar.",
    },
  ]),

  ...sunum(U, "u10-elman", [
    {
      id: "ys-u10-elman-tur", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi Elman ağının dört tür işlem elemanından biri **değildir**?",
      secenekler: ["İçerik elemanı", "Kategori elemanı", "Girdi elemanı", "Ara katman elemanı"],
      dogru: 1,
      aciklama: "Dört tür: girdi, ara katman, **içerik** ve çıktı. Kategori elemanları ART'ın F2 katmanındadır.",
    },
    {
      id: "ys-u10-icerik-gorev", tip: "mcq", zorluk: 1,
      soru: "İçerik elemanlarının görevi nedir?",
      secenekler: [
        "Ara katmanın önceki çıktısını yeniden girdi yapmak",
        "Beklenen çıktıyı saklamak",
        "Çıktı katmanının hatasını hesaplayıp geriye dağıtmak",
        "Yeni sınıf açılmasına karar vermek",
      ],
      dogru: 0,
      aciklama: "İçerik elemanları ağa kısa bir **bellek** kazandırır: çıktı, yalnızca o anki girdiye değil önceki duruma da bağlı olur.",
    },
    {
      id: "ys-u10-elman-sayi", tip: "num", zorluk: 2,
      soru: "3 girdi, 5 ara, 2 çıktı elemanı olan bias'sız bir Elman ağında her ara elemana bir içerik elemanı düşüyor. İleri yönde katmanlar tam bağlı.\n\nBoşluk 1: içerik elemanı sayısı, Boşluk 2: eğitilen ağırlık sayısı, Boşluk 3: sabit ağırlık sayısı",
      bosluklar: [["5±0"], ["50±0"], ["5±0"]],
      aciklama: "Her ara elemanın bir içerik elemanı vardır: **5**.\n---\nEğitilenler: girdi → ara $3 \\cdot 5 = 15$, içerik → ara $5 \\cdot 5 = 25$, ara → çıktı $5 \\cdot 2 = 10$. Toplam **50**.\n---\nSabit olanlar: ara → içerik, elemandan elemana **5** bağ, ağırlıkları 1.",
    },
  ]),

  ...sunum(U, "u10-elman-hesap", [
    {
      id: "ys-u10-elman-iki-adim", tip: "num", zorluk: 3,
      soru: "Bir ara ve bir içerik elemanı olan Elman ağında girdi → ara ağırlığı $0.6$, içerik → ara ağırlığı $0.5$, ara eleman sigmoid, bias yok, içerik başlangıçta 0. Ağa iki adım üst üste $x = 1$ veriliyor. (En az üç ondalık.)\n\nBoşluk 1: 1. adımda ara çıktı, Boşluk 2: 2. adımda ara çıktı",
      bosluklar: [["0.646±0.002"], ["0.716±0.002"]],
      aciklama: "$NET(t) = 0.6\\,x(t) + 0.5\\,a(t-1)$\n---\nİlk adım: içerik 0. $NET = 0.6$, $a \\approx 0.6457$.\n---\nBu değer 1 ağırlığıyla içerik elemanına kopyalanır.\n---\nİkinci adım: $NET = 0.6 + 0.5 \\cdot 0.6457 \\approx 0.9228$, $a \\approx 0.7156$. Girdi aynı olduğu halde çıktı değişti: ağ geçmişi hatırlıyor.",
    },
    {
      id: "ys-u10-elman-egitim", tip: "mcq", zorluk: 2,
      soru: "Elman ağı neden ÇKA ile aynı öğrenme kuralıyla eğitilebilir?",
      secenekler: [
        "Ara katmanı bulunmadığı için",
        "Beklenen çıktıya gerek duymadığı için",
        "Geri besleme ağırlıkları sabit olduğu için",
        "Bütün ağırlıkları 1 olduğu için",
      ],
      dogru: 2,
      aciklama: "Sabit ağırlıklar güncellenmez; kalan ağ ileri beslemelidir ve **genelleştirilmiş delta kuralı** olduğu gibi uygulanır.",
    },
    {
      id: "ys-u10-elman-sabit", tip: "fill", zorluk: 1,
      soru: "Elman ağında ara katman elemanlarını içerik elemanlarına bağlayan ağırlıkların sabit değeri ____'dir.",
      bosluklar: [["1", "bir"]],
      aciklama: "Ağırlık **1** olduğu için ara çıktı içerik elemanına olduğu gibi kopyalanır.",
    },
  ]),

  ...sunum(U, "u10-hopfield", [
    {
      id: "ys-u10-hop-aktivasyon", tip: "mcq", zorluk: 1,
      soru: "Kesikli ve sürekli Hopfield ağlarının aktivasyon fonksiyonları sırasıyla hangileridir?",
      secenekler: ["Sigmoid ve işaret", "Doğrusal ve sigmoid", "İşaret ve sigmoid", "Tanh ve adım"],
      dogru: 2,
      aciklama: "Kesikli ağ **işaret** fonksiyonuyla +1 / −1, sürekli ağ **sigmoidle** 0 ile 1 arasında değer üretir. Çalışma biçimleri aynıdır.",
    },
    {
      id: "ys-u10-hop-simetrik", tip: "tf", zorluk: 1,
      soru: "Hopfield ağında i'den j'ye giden ağırlık, j'den i'ye gidene eşittir.",
      dogru: true,
      aciklama: "Doğru. Bağlantılar çift yönlü ve **simetriktir**: $a_{ij} = a_{ji}$. Eleman kendine bağlı değildir: $a_{ii} = 0$.",
    },
  ]),

  ...sunum(U, "u10-hopfield-hesap", [
    {
      id: "ys-u10-hop-agirlik", tip: "num", zorluk: 2,
      soru: "Kesikli bir Hopfield ağına tek örüntü $P = (1, 1, -1)$ yükleniyor. $a_{ij} = \\sum_p P_{i,p}P_{j,p}$ ($i \\ne j$), $a_{ii} = 0$.\n\nBoşluk 1: a12, Boşluk 2: a13, Boşluk 3: a22",
      bosluklar: [["1±0"], ["-1±0"], ["0±0"]],
      aciklama: "$a_{12} = 1 \\cdot 1 = 1$: iki hücre aynı değerde, bağ pozitif.\n---\n$a_{13} = 1 \\cdot (-1) = -1$: zıt değerde, bağ negatif.\n---\n$a_{22} = 0$: hücrenin kendine bağı yoktur.",
    },
    {
      id: "ys-u10-hop-iki", tip: "num", zorluk: 3,
      soru: "Hopfield ağına iki örüntü yükleniyor: $(1, 1, -1, -1)$ ve $(1, -1, 1, -1)$. $a_{ij} = \\sum_p P_{i,p}P_{j,p}$ ($i \\ne j$).\n\nBoşluk 1: a12, Boşluk 2: a14, Boşluk 3: a23",
      bosluklar: [["0±0"], ["-2±0"], ["-2±0"]],
      aciklama: "Her örüntünün katkısı ayrı hesaplanıp toplanır.\n---\n$a_{12} = 1 \\cdot 1 + 1 \\cdot (-1) = 0$\n---\n$a_{14} = 1 \\cdot (-1) + 1 \\cdot (-1) = -2$\n---\n$a_{23} = 1 \\cdot (-1) + (-1) \\cdot 1 = -2$",
    },
    {
      id: "ys-u10-hop-duzeltme", tip: "num", zorluk: 3,
      soru: "$(1, -1, 1, -1)$ örüntüsü yüklü bir Hopfield ağına ikinci elemanı bozuk $(1, 1, 1, -1)$ veriliyor. 2. hücrenin ağırlıkları $a_{21} = -1$, $a_{23} = -1$, $a_{24} = 1$, eşik 0; aktivasyon işaret fonksiyonu.\n\nBoşluk 1: 2. hücrenin net girdisi, Boşluk 2: 2. hücrenin yeni çıktısı",
      bosluklar: [["-3±0"], ["-1±0"]],
      aciklama: "$g_i(t) = \\sum_{j \\ne i} a_{ij} \\text{ç}_j(t-1) - \\theta_i$\n---\n$g_2 = -1 \\cdot 1 + (-1) \\cdot 1 + 1 \\cdot (-1) - 0 = -3$\n---\nNegatif olduğu için çıktı −1. Ağ bozuk elemanı düzeltip yüklenen örüntüye döndü.",
    },
  ]),
];
