// 3. ünite: katmanlar, ağ ve öğrenme türleri, eğitim aşamaları, bilgi ve öğrenme kuralları
import { cikmis, sunum, type Soru } from "./yardimci.ts";

const U = 3;

export const unite3: Soru[] = [
  ...cikmis(U, [
    {
      id: "ys-v20-3", tip: "yaz", zorluk: 1, kavram: "u3-ogrenme", sinav: "2020 Vize, soru 3",
      soru: "Öğrenme algoritmalarına göre YSA kaça ayrılır, bunları kısaca açıklayınız. (15 p)",
      aciklama: "**Üçe ayrılır:**\n\n1. **Danışmanlı (öğreticili) öğrenme:** ağa girdiyle birlikte beklenen çıktı da verilir. Ağ, çıktısıyla beklenen arasındaki hataya göre ağırlıklarını değiştirir. Örnek: perceptron, ADALINE, ÇKA.\n2. **Danışmansız (öğreticisiz) öğrenme:** yalnızca girdiler verilir. Ağ, benzer örnekleri kendi kurallarıyla gruplar. Örnek: SOM, ART.\n3. **Destekleyici öğrenme (skorla eğitme):** beklenen çıktı verilmez, üretilen sonucun iyi ya da kötü olduğu (skor) söylenir. Ağ kendini buna göre düzenler.",
    },
    {
      id: "ys-d1-5", tip: "fill", zorluk: 1, kavram: "u3-baglanti", sinav: "Soru derlemesi 1, soru 5",
      soru: "Herbir katmandaki hücreler sadece önceki katmanın hücrelerince beslenir ve dolayısıyle bilgi akışı sadece ileriye doğru olan ağın adı ____",
      bosluklar: [["ileri beslemeli", "ileri beslemeli ağ", "ileri beslemelidir", "ileri"]],
      aciklama: "Bilgi yalnızca girişten çıkışa akıyorsa ağ **ileri beslemelidir**.",
    },
    {
      id: "ys-d1-6", tip: "fill", zorluk: 1, kavram: "u3-baglanti", sinav: "Soru derlemesi 1, soru 6",
      soru: "En az bir hücre sonraki katmanlardaki hücrelerce beslenir. Bir katmandan diğerine veya kendisine doğru uzanan ağırlıklar yoluyla geri besleme bağlantılarına izin veren daha genel bir ağ yapısı gösterir. Buna ____ denir",
      bosluklar: [["geri beslemeli", "geri beslemeli ağ", "geri"]],
      aciklama: "Bir elemanın çıktısı önceki katmana ya da kendi katmanına dönebiliyorsa ağ **geri beslemelidir**.",
    },
    {
      id: "ys-d1-8", tip: "tf", zorluk: 2, kavram: "u3-ogrenme", sinav: "Soru derlemesi 1, soru 8",
      soru: "Probleme ait veri girişlerine karşın çıkışlar mevcut değildir. Bu yüzden bu tür bir eğitme, giriş verilerini gruplandırarak eğittikten sonra verilen herhangi bir girişin eğitme sınıflarından hangi sınıfa ait olduğunu gösterebilir. Kendini düzenleyen ağ, giriş işaretine göre kendini düzenleyerek organize eder. Bu tür eğitmeye Öğreticili eğitme denir.",
      dogru: false,
      aciklama: "Yanlış. Anlatılan **öğreticisiz (danışmansız)** eğitmedir: beklenen çıkış yoktur, ağ girişleri kendi gruplar.",
    },
    {
      id: "ys-d1-18", tip: "yaz", zorluk: 1, kavram: "u3-egitim", sinav: "Soru derlemesi 1, soru 18",
      soru: "Ysa'da öğrenme nedir?",
      aciklama: "Bağlantı ağırlıklarının belirlenmesi işlemine **ağın eğitilmesi** denir. Ağ, gösterilen örneklere göre ağırlıklarını değiştirir; doğru değerlere ulaşıp örneklerin temsil ettiği olay hakkında **genelleme yapabilir** duruma gelmesine **ağın öğrenmesi** denir. Öğrenip öğrenmediği, eğitimde görmediği örneklerle test edilerek anlaşılır.",
    },
    {
      id: "ys-d1-28", tip: "fill", zorluk: 2, kavram: "u3-kural", sinav: "Soru derlemesi 1, soru 28",
      soru: "giriş işaretinin türevlerininde öğrenme de kullanılması gerektiğini öne süren kural ____",
      bosluklar: [["Kosko ve Klopf", "Klopf ve Kosko", "Kosko-Klopf", "Klopf-Kosko", "Kosko Klopf", "spatiotemporal"]],
      aciklama: "**Kosko ve Klopf** kuralı (spatiotemporal öğrenme) işaretin değerinin yanında zamana göre değişimini de kullanır. Bu ad sunumlarda geçmez, derlemedeki sorularda geçer.",
    },
    {
      id: "ys-d2-10", tip: "mcq", zorluk: 2, kavram: "u3-ogrenme", sinav: "Soru derlemesi 2, soru 10",
      soru: "Aşağıdakilerden hangisi eğitme Algoritmalarından bir tanesidir.",
      secenekler: ["Skor ile eğitme", "Rastlantısal", "Performans", "Filtreleme", "Kohonen"],
      dogru: 0,
      aciklama: "Eğitme algoritmaları üçtür: öğreticili, öğreticisiz ve **skor ile eğitme**. Öteki dördü birer öğrenme **kuralıdır**.",
    },
    {
      id: "ys-d2-11", tip: "mcq", zorluk: 1, kavram: "u3-kural", sinav: "Soru derlemesi 2, soru 11",
      soru: "Aşağıdakilerden hangisi Öğrenme kurallarından değildir.",
      secenekler: ["Filtreleme", "Rastlantısal", "Spotitemporal", "Kohonen", "Sigmoid"],
      dogru: 4,
      aciklama: "**Sigmoid** bir aktivasyon fonksiyonudur. Ötekiler Grossberg (filtreleme), Hebb (rastlantısal), Kosko-Klopf (spatiotemporal) ve Kohonen (rekabetçi) kurallarıdır.",
    },
    {
      id: "ys-d2-12", tip: "mcq", zorluk: 1, kavram: "u3-baglanti", sinav: "Soru derlemesi 2, soru 12",
      soru: "Aşağıdakilerden hangisi Ağ tiplerindendir.",
      secenekler: ["İleri beslemeli", "Filtreleme", "Performans", "Grossberg", "Kohonen"],
      dogru: 0,
      aciklama: "Yapılarına göre ağlar **ileri beslemeli** ve geri beslemeli olarak ayrılır. Öteki şıklar öğrenme kuralı adlarıdır.",
    },
    {
      id: "ys-d2-18", tip: "mcq", zorluk: 2, kavram: "u3-bilgi", sinav: "Soru derlemesi 2, soru 18",
      soru: "İşlem biriminin yapısındaki lokal bellek hangi bilgiyi saklamaktadır?",
      secenekler: ["Son ağırlıkları", "Giriş işaretleri", "Çıkış işaretleri", "Gizli katman sayısı", "Standart sapmaları"],
      dogru: 0,
      aciklama: "Ağın öğrendiği bilgi ağırlıklardadır; işlem elemanının yerel belleği de **son ağırlıkları** tutar. Derlemede bu sorunun anahtarı yoktur, cevap bizim çözümümüzdür.",
    },
    {
      id: "ys-d2-19", tip: "mcq", zorluk: 3, kavram: "u3-bilgi", sinav: "Soru derlemesi 2, soru 19",
      soru: "Aşağıdakilerden hangisi bağlantı demetlerinde olması gereken kurallardan değildir?",
      secenekler: [
        "Bağlantı demetini oluşturan işlem elemanları aynı bölgeden çıkmalıdır",
        "Bağlantı demetleri nxn matris boyutlarında olmalıdır",
        "Bağlantı demetinin işaretleri aynı matematiksel tipten olmalıdır",
        "Bağlantı demetinin işaretleri aynı sınıftan olmalıdır",
        "Bağlantı demetinin bir seçim fonksiyonu olmalıdır",
      ],
      dogru: 1,
      aciklama: "Demetler için **kare matris koşulu yoktur**; katmanların eleman sayıları farklı olabilir. Öteki dördü bir demetin ortak özellikleridir.",
    },
    {
      id: "ys-d2-37", tip: "mcq", zorluk: 1, kavram: "u3-katman", sinav: "Soru derlemesi 2, soru 37",
      soru: "Basit bir ysa ağ mimarisinde kaç katman bulunur?",
      secenekler: ["2", "4", "3", "6", "7"],
      dogru: 2,
      aciklama: "Genel yapı **üç** ana katmandır: giriş, ara (gizli) ve çıkış. Perceptron gibi ara katmanı olmayan ağlara tek katmanlı denir; soru genel yapıyı sorar.",
    },
    {
      id: "ys-d2-43", tip: "fill", zorluk: 3, kavram: "u3-kural", sinav: "Soru derlemesi 2, soru 43",
      soru: "Aşağıda verilen işlem elemanı ____ işlem elemanıdır ve ____ Öğrenme kuralına ait bir yapıdır.\n\n[[G-S3-1]]",
      bosluklar: [["resiprok", "reciprocal", "karşılıklı"], ["Kosko ve Klopf", "Klopf ve Kosko", "Kosko-Klopf", "Klopf-Kosko", "Kosko Klopf"]],
      aciklama: "İki elemanın çıktısı birbirine girdi olduğu için elemanlar karşılıklı (**resiprok**) bağlıdır. Bu düzen **Kosko ve Klopf** kuralını anlatmak için kullanılır. Şekil asıl sorudaki şemanın yeniden çizimidir.",
    },
  ]),

  ...sunum(U, "u3-katman", [
    {
      id: "ys-u3-giris-islem", tip: "tf", zorluk: 1,
      soru: "Giriş katmanındaki elemanlar genellikle girdiyi işlemeden sonraki katmana iletir.",
      dogru: true,
      aciklama: "Doğru. Giriş katmanında giriş sayısı kadar eleman bulunur ve bilgi çoğunlukla olduğu gibi geçer; hesap ara ve çıkış katmanında yapılır.",
    },
    {
      id: "ys-u3-baglanti-sayisi", tip: "num", zorluk: 2,
      soru: "4 girişli, 3 ara elemanlı, 2 çıkışlı tam bağlı ileri beslemeli bir ağ kuruluyor. Her ara ve çıkış elemanının ayrıca bir bias ağırlığı var.\n\nBoşluk 1: katmanlar arası bağlantı sayısı, Boşluk 2: bias dahil eğitilecek ağırlık sayısı",
      bosluklar: [["18±0"], ["23±0"]],
      aciklama: "Tam bağlı ağda ardışık iki katmanın eleman sayıları çarpılır.\n---\nGiriş-ara: $4 \\cdot 3 = 12$. Ara-çıkış: $3 \\cdot 2 = 6$. Toplam **18**.\n---\nBias: ara katmanda 3, çıkışta 2 ek ağırlık. $18 + 5 = 23$.",
    },
  ]),

  ...sunum(U, "u3-ogrenme", [
    {
      id: "ys-u3-destekleyici", tip: "mcq", zorluk: 2,
      soru: "Bir robotu denetleyen ağa doğru hareketin ne olduğu söylenmiyor; her denemeden sonra yalnızca \"iyi\" ya da \"kötü\" bilgisi veriliyor. Bu hangi öğrenmedir?",
      secenekler: ["Danışmanlı öğrenme", "Danışmansız öğrenme", "Statik öğrenme", "Destekleyici öğrenme"],
      dogru: 3,
      aciklama: "Beklenen çıktı yerine bir değerlendirme (skor) verildiği için **destekleyici öğrenmedir**. Kontrol uygulamaları için uygundur.",
    },
    {
      id: "ys-u3-danismanli-veri", tip: "mcq", zorluk: 1,
      soru: "Danışmanlı öğrenmede eğitim setinin her satırında ne bulunur?",
      secenekler: ["Yalnızca girdi", "Girdi ve beklenen çıktı", "Yalnızca beklenen çıktı", "Girdi ve bir skor"],
      dogru: 1,
      aciklama: "Örnekler **girdi / çıktı** çifti olarak verilir; hata ancak beklenen çıktı bilinirse hesaplanabilir.",
    },
  ]),

  ...sunum(U, "u3-zaman", [
    {
      id: "ys-u3-statik", tip: "mcq", zorluk: 1,
      soru: "Eğitimi bittikten sonra kullanılırken ağırlıkları hiç değişmeyen ağ hangi öğrenmeye göre çalışır?",
      secenekler: ["Dinamik öğrenme", "Statik öğrenme", "Destekleyici öğrenme", "Danışmansız öğrenme"],
      dogru: 1,
      aciklama: "**Statik** öğrenmede eğitim ve kullanım ayrıdır. **Dinamik** öğrenmede ağ kullanılırken de ağırlıklarını değiştirir (ART gibi).",
    },
  ]),

  ...sunum(U, "u3-egitim", [
    {
      id: "ys-u3-test-agirlik", tip: "tf", zorluk: 1,
      soru: "Ağ test edilirken yanlış bilinen örneklerde ağırlıklar düzeltilir.",
      dogru: false,
      aciklama: "Yanlış. Test yalnızca ölçümdür: ağın **görmediği** örnekler verilir ve ağırlıklara dokunulmaz.",
    },
    {
      id: "ys-u3-asama-sira", tip: "mcq", zorluk: 2,
      soru: "Eğitim döngüsünde bir örnek ağa gösterildikten sonra hangi sıra izlenir?",
      secenekler: [
        "Ağırlık değişimi, ileri hesaplama, karşılaştırma",
        "Karşılaştırma, ileri hesaplama, ağırlık değişimi",
        "İleri hesaplama, karşılaştırma, ağırlık değişimi",
        "İleri hesaplama, ağırlık değişimi, karşılaştırma",
      ],
      dogru: 2,
      aciklama: "Önce çıktı hesaplanır, beklenenle karşılaştırılıp hata bulunur, sonra ağırlıklar hatayı azaltacak biçimde değiştirilir.",
    },
    {
      id: "ys-u3-topoloji-asama", tip: "mcq", zorluk: 1,
      soru: "\"Kaç ara katman, her katmanda kaç eleman?\" sorusu eğitimin hangi aşamasında cevaplanır?",
      secenekler: ["Örneklerin toplanması", "Topolojik yapının belirlenmesi", "Öğrenme parametrelerinin belirlenmesi", "Ağırlıkların değiştirilmesi"],
      dogru: 1,
      aciklama: "Eleman ve katman sayıları **topoloji** kararıdır. Öğrenme ve momentum katsayısı bir sonraki aşamada, parametrelerle seçilir.",
    },
    {
      id: "ys-u3-genelleme", tip: "fill", zorluk: 1,
      soru: "Ağın, öğrendiği örneklerden yola çıkarak görmediği örnekler hakkında doğru yorum yapabilmesine ____ denir.",
      bosluklar: [["genelleme", "genelleştirme", "genelleme yapabilme"]],
      aciklama: "Öğrenmenin ölçüsü **genellemedir**. Sunum bu yeteneğe adaptif öğrenme adını da verir.",
    },
  ]),

  ...sunum(U, "u3-bilgi", [
    {
      id: "ys-u3-bilgi-nerede", tip: "mcq", zorluk: 1,
      soru: "Eğitilmiş bir ağın öğrendiği bilgi nerede durur?",
      secenekler: ["Giriş katmanının elemanlarında", "Eğitim dosyasında", "Aktivasyon fonksiyonunda", "Bağlantı ağırlıklarında"],
      dogru: 3,
      aciklama: "Bilgi bütün ağa yayılmış **ağırlıklardadır** (dağıtık bellek). Tek bir ağırlık tek başına anlam taşımaz.",
    },
    {
      id: "ys-u3-karakterize", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi bir YSA modelini tanımlayan (karakterize eden) bilgilerden **değildir**?",
      secenekler: ["Ağın topolojisi", "Öğrenme kuralı", "Bilgisayarın işlemci hızı", "Aktivasyon fonksiyonu"],
      dogru: 2,
      aciklama: "Model şu beş bilgiyle tanımlanır: topoloji, toplama fonksiyonu, aktivasyon fonksiyonu, öğrenme stratejisi, öğrenme kuralı.",
    },
  ]),

  ...sunum(U, "u3-kural", [
    {
      id: "ys-u3-hebb", tip: "mcq", zorluk: 2,
      soru: "\"Birlikte etkin olan iki hücre arasındaki bağ güçlenir\" düşüncesi hangi kurala aittir?",
      secenekler: ["Hebb kuralı", "Delta kuralı", "Kohonen kuralı", "Kosko-Klopf kuralı"],
      dogru: 0,
      aciklama: "Bu 1949'da anlatılan **Hebb** kuralıdır; derlemedeki sorularda \"rastlantısal öğrenme\" adıyla geçer. Delta kuralı hatayı, Kohonen kuralı yarışmayı kullanır.",
    },
  ]),
];
