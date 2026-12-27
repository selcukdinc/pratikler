// 1. ünite: yapay zekâ teknolojileri, YSA'nın tanımı, tarihi, özellikleri ve dezavantajları
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 1;

export const unite1: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-v20-1", tip: "yaz", zorluk: 1, kavram: "u1-tanim", sinav: "2020 Vize, soru 1",
      soru: "Yapay zeka nedir, yapay sinir ağı nedir? Kısaca açıklayınız. (10 p)",
      aciklama: "**Yapay zekâ:** canlı bir organizmadan yararlanmadan, tümüyle yapay araçlarla insan gibi davranış ve hareket sergileyen makineler geliştirme teknolojisidir. Uzman sistemler, makine öğrenmesi ve YSA bu teknolojinin dallarıdır.\n\n**Yapay sinir ağı:** insan beyninin öğrenme yoluyla yeni bilgi türetme yeteneğini kendiliğinden gerçekleştirmek için geliştirilen bilgisayar sistemidir. Birbirine ağırlıklı bağlarla bağlı işlem elemanlarından oluşur; örneklerden öğrenir ve bilgiyi ağırlıklarında saklar.\n\n**Puan getiren noktalar:** insan gibi davranma, örneklerden öğrenme, ağırlıklı bağlantılar.",
    },
    {
      id: "ys-d1-9", tip: "tf", zorluk: 1, kavram: "u1-ozellik", sinav: "Soru derlemesi 1, soru 9",
      soru: "İyi eğitilmiş ve genelleme kapasitesi yüksek bir sinir ağı kendisine sunulan veriler eksik bile olsa karar verme işlemine devam eder.",
      dogru: true,
      aciklama: "Doğru. YSA eksik bilgiyle çalışabilir ve hata toleransına sahiptir. Eksik bilgi önemliyse başarım düşebilir, ama ağ çalışmayı bırakmaz.",
    },
    {
      id: "ys-d1-16", tip: "mcq", zorluk: 1, kavram: "u1-ozellik", sinav: "Soru derlemesi 1, soru 16",
      soru: "Aşağıdakilerden hangisi ysa'nın özelliklerinden biri olamaz?",
      secenekler: [
        "Kendi kendine organize etme ve öğrenebilme yeteneği vardır.",
        "Hata toleransına sahiptir.",
        "Belirsiz ve tam olmayan bilgileri işleyemez.",
        "Sadece nümerik bilgilerle çalışabilmektedir.",
        "Ysa normal yollarla çözülmesi zor olan problemleri çözmek için tasarlanmıştır",
      ],
      dogru: 2,
      aciklama: "YSA belirsiz ve tam olmayan bilgileri **işleyebilir**; bu cümle özelliğin tersini söyler. Yalnızca sayısal bilgiyle çalışması da gerçek bir özelliktir (kısıttır).",
    },
    {
      id: "ys-d1-23", tip: "tf", zorluk: 1, kavram: "u1-tanim", sinav: "Soru derlemesi 1, soru 23",
      soru: "Yapay sinir ağları biyolojik sinir sisteminden esinlenir.",
      dogru: true,
      aciklama: "Doğru. Yapay sinir hücresi, biyolojik hücrenin sadeleştirilmiş bir benzetimidir.",
    },
    {
      id: "ys-d2-30", tip: "mcq", zorluk: 1, kavram: "u1-ozellik", sinav: "Soru derlemesi 2, soru 30",
      soru: "Aşağıdakilerden hangisi YSA'nın avantajları arasında gösterilemez?",
      secenekler: [
        "Bilgiler ağın tamamında saklanır",
        "Non-lineer problemlerin çözümü mümkündür",
        "Algılamaya yönelik olaylarda kullanılabilirler",
        "Örüntü ilişkilendirme ve sınıflandırma yapabilirler",
        "Eğitim iterasyonunun bir sınırı yoktur,",
      ],
      dogru: 4,
      aciklama: "Eğitimin ne zaman biteceğini söyleyen kesin bir kural olmaması bir **dezavantajdır**. Ötekiler YSA'nın bilinen üstünlükleridir.",
    },
    {
      id: "ys-d2-41", tip: "mcq", zorluk: 1, kavram: "u1-tarih", sinav: "Soru derlemesi 2, soru 41",
      soru: "Çağdaş ysa devrinin başlama tarihi aşağıdakilerden hangisidir?",
      secenekler: ["1982", "1979", "1943", "1935", "1984"],
      dogru: 0,
      aciklama: "Hopfield'in 1982'deki çalışması çağdaş YSA devrinin başlangıcı sayılır. 1943 (McCulloch ve Pitts) ilk hücre modelinin yılıdır.",
    },
  ]),

  ...sunum(U, "u1-yz", [
    {
      id: "ys-u1-uzman-eleman", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi bir uzman sistemin dört temel elemanından biri **değildir**?",
      secenekler: ["Çıkarım mekanizması", "Bilgi tabanı", "Kullanıcı arabirimi", "Ara katman"],
      dogru: 3,
      aciklama: "Uzman sistem: bilginin temin edilmesi, bilgi tabanı, çıkarım mekanizması ve kullanıcı arabirimi. **Ara katman** bir sinir ağının parçasıdır.",
    },
    {
      id: "ys-u1-uzman-fark", tip: "mcq", zorluk: 2,
      soru: "Bir hastalık teşhis programında kurallar doktorlarla konuşularak yazılıp bilgi tabanına konmuş, karar bu kurallardan çıkarılıyor. Bu hangi yapay zekâ teknolojisidir?",
      secenekler: ["Yapay sinir ağı", "Uzman sistem", "Danışmansız öğrenme", "Genetik algoritma"],
      dogru: 1,
      aciklama: "Bilgi bir uzmandan alınıp açıkça yazılıyorsa **uzman sistemdir**. YSA'da kural yazılmaz, bilgi örneklerden öğrenilip ağırlıklara yerleşir.",
    },
    {
      id: "ys-u1-mo-hedef", tip: "mcq", zorluk: 1,
      soru: "Makine öğrenmesinde kurulan modelin asıl hedefi nedir?",
      secenekler: ["Eğitim verisini sıkıştırmak", "Uzman kurallarını saklamak", "Daha önce görülmemiş kayıtları doğru tahmin etmek", "Eğitim kayıtlarını eksiksiz hatırlamak"],
      dogru: 2,
      aciklama: "Hedef iyi **genelleme** kabiliyetidir: model, eğitimde görmediği kayıtların sınıf etiketini doğru tahmin etmelidir.",
    },
  ]),

  ...sunum(U, "u1-tarih", [
    {
      id: "ys-u1-mcculloch", tip: "mcq", zorluk: 1,
      soru: "Biyolojik nöronun temel işlevinin basit bir eşik cihazıyla modellenebileceğini 1940'larda kimler gösterdi?",
      secenekler: ["Widrow ve Hoff", "McCulloch ve Pitts", "Minsky ve Papert", "Rumelhart ve arkadaşları"],
      dogru: 1,
      aciklama: "İlk hücre modeli **McCulloch ve Pitts**'indir. Widrow-Hoff delta kuralını, Minsky-Papert XOR eleştirisini, Rumelhart geri yayılımı anlatır.",
    },
    {
      id: "ys-u1-duraklama", tip: "mcq", zorluk: 1,
      soru: "1969'da YSA çalışmalarını yıllarca yavaşlatan sonuç neydi?",
      secenekler: [
        "Hopfield ağının kararsız çalışması",
        "Geri yayılımın çok yavaş olması",
        "Basit perceptronun XOR'u çözememesi",
        "Hebb kuralının yanlışlanması",
      ],
      dogru: 2,
      aciklama: "Minsky ve Papert, basit perceptronun yalnızca doğrusal bir sınırla ayrılabilen sınıfları ayırdığını, **XOR**'u çözemediğini gösterdi.",
    },
    {
      id: "ys-u1-delta-kim", tip: "fill", zorluk: 1,
      soru: "Beklenen çıkış ile gerçek çıkış arasındaki farkı kullanarak ağırlıkları değiştiren ve Widrow ile Hoff'un 1960'larda ortaya koyduğu öğrenme kuralına ____ kuralı denir.",
      bosluklar: [["delta"]],
      aciklama: "**Delta kuralı** ADALINE'ın öğrenme kuralıdır; genelleştirilmiş biçimi çok katmanlı ağlarda kullanılır.",
    },
    {
      id: "ys-u1-sira", tip: "mcq", zorluk: 2,
      soru: "Hangi sıralama eskiden yeniye doğrudur?",
      secenekler: [
        "Hebb kuralı, Perceptron, Hopfield ağı, Geri yayılım",
        "Perceptron, Hebb kuralı, Geri yayılım, Hopfield ağı",
        "Hebb kuralı, Hopfield ağı, Perceptron, Geri yayılım",
        "Perceptron, Hopfield ağı, Hebb kuralı, Geri yayılım",
      ],
      dogru: 0,
      aciklama: "Hebb 1949, Perceptron 1950'lerin sonu, Hopfield 1982, geri yayılım (Rumelhart ve arkadaşları) 1986.",
    },
  ]),

  ...sunum(U, "u1-ozellik", [
    {
      id: "ys-u1-dereceli", tip: "mcq", zorluk: 2,
      soru: "Eğitilmiş bir ağın birkaç bağlantısı bozulunca ağ birden durmuyor, başarımı yavaş yavaş düşüyor. Bu özelliğin adı nedir?",
      secenekler: ["Dereceli bozulma", "Örüntü tamamlama", "Ezberleme", "Dinamik öğrenme"],
      dogru: 0,
      aciklama: "Bilgi bütün ağa dağıldığı için birkaç bağın kaybı bütün bilgiyi götürmez; başarım **dereceli** düşer.",
    },
    {
      id: "ys-u1-tamamlama", tip: "tf", zorluk: 1,
      soru: "Bir kısmı silinmiş bir harf görüntüsünden harfin tamamını çıkarmak, YSA'nın örüntü tamamlama özelliğine örnektir.",
      dogru: true,
      aciklama: "Doğru. Örüntü tamamlama, eksik verilen bir desenin geri kalanını üretmektir. 10. ünitedeki Hopfield ağı tam olarak bunu yapar.",
    },
    {
      id: "ys-u1-program", tip: "tf", zorluk: 1,
      soru: "YSA ile çözülen bir problemde programcı, çözüm adımlarını klasik programlamadaki gibi tek tek yazar.",
      dogru: false,
      aciklama: "Yanlış. Çözüm adımları yazılmaz; ağa örnekler gösterilir ve ağ, örneklerdeki ilişkiyi ağırlıklarını değiştirerek öğrenir.",
    },
  ]),

  ...sunum(U, "u1-dezavantaj", [
    {
      id: "ys-u1-aciklanamaz", tip: "mcq", zorluk: 1,
      soru: "Sunuma göre YSA'nın **en önemli** sorunu hangisidir?",
      secenekler: ["Yalnızca doğrusal problemleri çözmesi", "Davranışının açıklanamaması", "Örnek gerektirmesi", "Görüntü işleyememesi"],
      dogru: 1,
      aciklama: "Ağ bir çözüm ürettiğinde bunun **neden ve nasıl** olduğu söylenemez; bu da ağa güveni azaltır.",
    },
    {
      id: "ys-u1-topoloji", tip: "tf", zorluk: 1,
      soru: "Bir problem için kaç ara katman ve kaç eleman gerektiğini veren kesin bir kural vardır.",
      dogru: false,
      aciklama: "Yanlış. Uygun ağ yapısı da öğrenme ve momentum katsayıları da **deneme yanılmayla** bulunur.",
    },
    {
      id: "ys-u1-sayisal", tip: "mcq", zorluk: 2,
      soru: "\"Renk: kırmızı, mavi, yeşil\" bilgisini ağa vermeden önce ne yapmak gerekir?",
      secenekler: ["Öğrenme katsayısını büyütmek", "Renk sayısı kadar ara katman eklemek", "Bilgiyi sayısal bir gösterime çevirmek", "Renkleri alfabetik sıraya koymak"],
      dogru: 2,
      aciklama: "YSA yalnızca sayısal bilgiyle çalışır. Gösterimin nasıl seçildiği ağın başarımını doğrudan etkiler; bu yüzden dezavantajlar arasında sayılır.",
    },
  ]),
];
