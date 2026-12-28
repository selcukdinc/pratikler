// Kimya Pratik (kimya.selcukdinc.dev): Genel Kimya dersi. Site bugün kendi
// deposunda (selcukdinc/kimya-pratik) yayında; buradaki kopya Faz 3 taşımasıdır.
// Alan adı çatıya alınana kadar yayinda: false kalır (docs/tasima.md).
// Ders anlatımları, Sanal Lab ve çıkmış sınavlar istemci/ içindedir.
import type { PratikMeta } from "../tipler.ts";

export const kimya: PratikMeta = {
  id: "kimya",
  alt: "kimya",
  yol: "kimya",
  eskiAlan: true,
  ad: "Kimya",
  digerAdlar: ["Genel kimya", "Chemistry"],
  renk: "#1f7a5a",
  alan: "Temel bilimler",
  aciklama:
    "Genel Kimya için vize ve final konularına ayrılmış ünite anlatımları, tarayıcıda çalışan Sanal Lab deneyleri, çıkmış sorular ve onlardan türetilen soru havuzu.",
  kaynakAdi: "Genel Kimya dersi ve çıkmış sınavlar",
  kaynakAciklamasi:
    "İki tür soru var ve her soru etiketlidir:\n" +
    "- **Çıkmış**: önceki yılların vize ve final sınavlarında sorulmuş sorular. Sınavdaki cevap anahtarı gösterilir; anahtarda tartışmalı bir nokta varsa açıklamada ayrıca belirtilir.\n" +
    "- **Türetilmiş**: aynı konulardan kendi cümlelerimizle yazılan yeni sorular. Sayısal cevaplı soruların sonuçları hesaplanarak denetlenir; virgüllü ya da üslü yazım (ör. `0,75`, `4.52e23`) kabul edilir.\n\n" +
    "Anlatımlar, şekiller ve sorular bu site için yeniden yazılmıştır; kitaplardan, ders notlarından ve sınav kâğıtlarından görsel alınmaz.",
  tanitim: {
    baslik: "Kimyayı görerek ve deneyerek öğren",
    giris:
      "Kimya Pratik, Genel Kimya dersine hazırlanmak için ücretsiz ve açık kaynaklı bir çalışma alanı. Vize ve final konularına ayrılmış üniteler, tarayıcında çalışan Sanal Lab deneyleri, çıkmış sorular ve onlardan türetilen soru havuzu, yanlışlar için aralıklı tekrar tek yerde. Kurulum gerekmez.",
    kitleler: [
      { baslik: "Genel Kimya dersini alan öğrenciler", metin: "Vize ve finale hazırlanırken konuları üniteler halinde tekrar et, çıkmış sorularla ve onlardan türetilen yeni sorularla kendini dene. Yanlış yaptığın sorular aralıklı tekrarla unutmadan önce yeniden karşına çıkar; ilerleme sayfası zayıf konularını gösterir." },
      { baslik: "Konuyu görerek anlamak isteyenler", metin: "Orbital doldurma, karışım ayırma ve sıcaklık ölçekleri gibi konuları Sanal Lab'da kendin dene: bir elektron ekle, bir yöntemi değiştir, sonucun nasıl değiştiğini hemen gör." },
      { baslik: "Laboratuvara erişimi olmayanlar", metin: "Karışım ayırma gibi deneyleri tarayıcında, hiçbir malzeme ve kurulum olmadan yapabilirsin." },
    ],
  },
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: true,
  kucukSekil: true,
  anaSayfa: "lab",
  logo: "/logolar/kimya.svg",
  etiketler: [
    { id: "cikmis", ad: "Çıkmış", renk: "cikmis", gercek: true, aciklama: "Önceki yılların vize ya da final sınavında çıkmış soru" },
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Aynı konudan kendi cümlelerimizle yazılmış yeni soru" },
    { id: "final", ad: "Final Hazırlık", renk: "ders", hazirTest: true, aciklama: "2025 finalinde sorulan konulardan çıkmış ve türetilmiş sorular" },
  ],
  uniteler: [
    { no: 1, baslik: "Madde, karışımlar ve ayırma yöntemleri" },
    { no: 2, baslik: "Ölçme, birimler ve kimya kanunları" },
    { no: 3, baslik: "Atom modelleri ve atomun yapısı" },
    { no: 4, baslik: "Kuantum sayıları ve elektron dizilimi" },
    { no: 5, baslik: "Periyodik tablo ve periyodik özellikler" },
    { no: 6, baslik: "Mol kavramı ve kimyasal bileşikler" },
    { no: 7, baslik: "Kimyasal bağlar ve molekül geometrisi" },
    { no: 8, baslik: "Moleküller arası etkileşimler, sıvılar ve katılar" },
    { no: 9, baslik: "Metaller, yarı iletkenler ve korozyon" },
    { no: 10, baslik: "Kimyasal tepkimeler ve stokiyometri" },
    { no: 11, baslik: "Sulu çözeltiler, asitler ve bazlar" },
    { no: 12, baslik: "Gazlar" },
    { no: 13, baslik: "Termokimya" },
    { no: 14, baslik: "Çözeltiler ve derişim" },
    { no: 15, baslik: "Kimyasal kinetik" },
    { no: 16, baslik: "Elektrokimya" },
    { no: 17, baslik: "Koordinasyon (kompleks) bileşikleri" },
    { no: 18, baslik: "Organik kimyaya giriş" },
  ],
  // Kimlik biçimi: u<ünite>-<kısa ad>. Aralıklı tekrarda bir soruyu yanlış yapan
  // kişiye aynı kavramdan henüz çözmediği sorular da eklenir.
  kavramlar: {
    // 1. ünite
    "u1-madde-sinif": { ad: "Saf madde, element, bileşik ve karışım" },
    "u1-fiziksel-kimyasal": { ad: "Fiziksel ve kimyasal değişim" },
    "u1-karisim-ozellik": { ad: "Karışımların özellikleri" },
    "u1-ayirma-yontemi": { ad: "Karışımları ayırma yöntemleri" },
    "u1-kristallendirme": { ad: "Kristallendirme" },
    // 2. ünite
    "u2-birim-donusum": { ad: "SI birimleri ve birim dönüştürme" },
    "u2-anlamli-rakam": { ad: "Anlamlı rakamlar" },
    "u2-sicaklik-olcegi": { ad: "Sıcaklık ölçekleri arasında dönüşüm" },
    "u2-yogunluk": { ad: "Yoğunluk" },
    "u2-kimya-kanunlari": { ad: "Kütlenin korunumu, sabit ve katlı oranlar" },
    // 3. ünite
    "u3-dalton-modeli": { ad: "Dalton atom modeli" },
    "u3-rutherford-modeli": { ad: "Thomson ve Rutherford atom modelleri" },
    "u3-atom-tanecikleri": { ad: "Proton, nötron, elektron ve izotoplar" },
    "u3-bohr-modeli": { ad: "Bohr atom modeli" },
    // 4. ünite
    "u4-foton-enerjisi": { ad: "Işığın dalga boyu, frekansı ve foton enerjisi" },
    "u4-de-broglie": { ad: "De Broglie dalga boyu" },
    "u4-kuantum-sayilari": { ad: "Kuantum sayıları" },
    "u4-dizilim-kurallari": { ad: "Aufbau, Pauli ve Hund kuralları" },
    // 5. ünite
    "u5-periyot-grup": { ad: "Elektron diziliminden periyot ve grup bulma" },
    "u5-elektronegatiflik": { ad: "Elektronegatiflik" },
    // 6. ünite
    "u6-mol-kutle": { ad: "Mol, kütle ve tanecik sayısı" },
    // 7. ünite
    "u7-bag-turu": { ad: "İyonik ve kovalent bağ" },
    "u7-kovalent-bag-kosul": { ad: "Kovalent bağ oluşumunun koşulları" },
    "u7-sigma-pi": { ad: "Sigma ve pi bağları" },
    "u7-hibritlesme": { ad: "Hibritleşme" },
    "u7-vsepr": { ad: "Molekül geometrisi ve polarlık" },
    // 8. ünite
    "u8-etkilesim-turu": { ad: "Moleküller arası etkileşim türleri" },
    "u8-hidrojen-bagi": { ad: "Hidrojen bağı" },
    "u8-birim-hucre": { ad: "Birim hücre ve katı yoğunluğu" },
    // 9. ünite
    "u9-ametal-ozellik": { ad: "Metal ve ametallerin özellikleri" },
    "u9-yari-iletken": { ad: "n ve p tipi yarı iletkenler" },
    "u9-korozyon-turu": { ad: "Korozyon türleri ve etkenleri" },
    "u9-korozyon-koruma": { ad: "Korozyondan korunma" },
    // 11. ünite
    "u11-asit-baz-tanim": { ad: "Asit-baz tanımları" },
    "u11-sert-yumusak": { ad: "Sert ve yumuşak asitler, bazlar" },
    // 14. ünite
    "u14-molarite": { ad: "Molarite, çözelti hazırlama ve seyreltme" },
    // 17. ünite
    "u17-yapi": { ad: "Ligand, koordinasyon sayısı ve yükseltgenme basamağı" },
    "u17-adlandirma": { ad: "Kompleks bileşiklerin adlandırılması" },
    "u17-geometri": { ad: "Komplekslerde hibritleşme, şekil ve manyetiklik" },
    // 18. ünite
    "u18-hidrokarbon": { ad: "Hidrokarbonlar, kapalı formül ve doymuşluk" },
    "u18-adlandirma": { ad: "Organik bileşiklerin adlandırılması" },
    "u18-fonksiyonel": { ad: "Fonksiyonel gruplar" },
    "u18-aromatik": { ad: "Aromatiklik" },
  },
  // Sık geçen genel sözcükler (madde, atom, molekül) bilerek listede yok: her
  // kullanımda İngilizcesi yazılırsa metin okunmaz olur.
  terimler: [
  { tr: "homojen karışım", en: "homogeneous mixture", aciklama: "Her yerinde aynı bileşimde olan karışım; çözelti" },
  { tr: "heterojen karışım", en: "heterogeneous mixture", aciklama: "Bileşenleri ayırt edilebilen karışım" },
  { tr: "saf madde", en: "pure substance", aciklama: "Her yerinde aynı bileşimde olan, belirli erime ve kaynama noktası olan madde" },
  { tr: "süzme", en: "filtration", aciklama: "Katı tanecikleri sıvıdan süzgeçle ayırma" },
  { tr: "damıtma", en: "distillation", aciklama: "Kaynama noktası farkıyla sıvıları ayırma" },
  { tr: "ayrımsal damıtma", en: "fractional distillation", aciklama: "Kaynama noktaları yakın sıvıları kolonla ayırma" },
  { tr: "kromatografi", en: "chromatography", aciklama: "Bileşenleri, bir yüzeye farklı güçte tutunmalarından yararlanarak ayırma" },
  { tr: "kristallendirme", en: "crystallization", aciklama: "Çözünürlük farkıyla katıyı çözeltiden kristal olarak ayırma" },
  { tr: "anlamlı rakam", en: "significant figure", aciklama: "Ölçümde kesin bilinen basamaklar ile tahmin edilen son basamak" },
  { tr: "yoğunluk", en: "density", aciklama: "Birim hacmin kütlesi, d = m / V" },
  { tr: "katlı oranlar kanunu", en: "law of multiple proportions", aciklama: "Aynı iki elementin farklı bileşiklerinde, birinin sabit kütlesiyle birleşen ötekinin kütleleri arasında küçük tam sayılı oran vardır" },
  { tr: "sabit oranlar kanunu", en: "law of definite proportions", aciklama: "Bir bileşikte elementlerin kütle oranı hep aynıdır" },
  { tr: "kütlenin korunumu kanunu", en: "law of conservation of mass", aciklama: "Tepkimede toplam kütle değişmez" },
  { tr: "çekirdek", en: "nucleus", aciklama: "Atomun merkezindeki, proton ve nötronları taşıyan küçük ve yoğun bölge" },
  { tr: "izotop", en: "isotope", aciklama: "Proton sayısı aynı, nötron sayısı farklı atomlar" },
  { tr: "foton", en: "photon", aciklama: "Işığın enerji paketi, E = hν" },
  { tr: "dalga boyu", en: "wavelength", aciklama: "Dalganın ardışık iki tepesi arasındaki uzaklık, λ" },
  { tr: "belirsizlik ilkesi", en: "uncertainty principle", aciklama: "Bir taneciğin konumu ve momentumu aynı anda kesin bilinemez" },
  { tr: "kuantum sayısı", en: "quantum number", aciklama: "Atomdaki elektronun katmanını, orbitalini ve spinini tanımlayan sayı" },
  { tr: "Aufbau ilkesi", en: "Aufbau principle", aciklama: "Elektronlar en düşük enerjili orbitalden başlayarak yerleşir" },
  { tr: "Pauli dışarlama ilkesi", en: "Pauli exclusion principle", aciklama: "Bir atomda iki elektronun dört kuantum sayısı birden aynı olamaz" },
  { tr: "Hund kuralı", en: "Hund's rule", aciklama: "Eş enerjili orbitallere elektronlar önce birer birer, aynı spinle girer" },
  { tr: "orbital", en: "orbital", aciklama: "Elektronun bulunma olasılığının yüksek olduğu bölge" },
  { tr: "elektron dizilimi", en: "electron configuration", aciklama: "Elektronların orbitallere dağılımı, ör. 1s² 2s² 2p³" },
  { tr: "iyonlaşma enerjisi", en: "ionization energy", aciklama: "Gaz hâlindeki atomdan bir elektron koparmak için gereken enerji" },
  { tr: "elektron ilgisi", en: "electron affinity", aciklama: "Gaz hâlindeki atom bir elektron aldığında gerçekleşen enerji değişimi" },
  { tr: "elektronegatiflik", en: "electronegativity", aciklama: "Atomun bağ elektronlarını kendine çekme yeteneği" },
  { tr: "hibritleşme", en: "hybridization", aciklama: "Atomun orbitallerinin karışıp birbirine eş yeni orbitaller oluşturması" },
  { tr: "hidrojen bağı", en: "hydrogen bond", aciklama: "F, O ya da N'ye bağlı H ile komşu molekülün ortaklanmamış çifti arasındaki çekim" },
  { tr: "dipol-dipol etkileşimi", en: "dipole-dipole interaction", aciklama: "Polar moleküllerin zıt uçları arasındaki çekim" },
  { tr: "London kuvvetleri", en: "London dispersion forces", aciklama: "Elektronların anlık kaymasıyla oluşan, bütün moleküllerde bulunan zayıf çekim" },
  { tr: "birim hücre", en: "unit cell", aciklama: "Kristalin kendini tekrar eden en küçük parçası" },
  { tr: "koordinasyon sayısı", en: "coordination number", aciklama: "Kristalde bir taneciğe değen komşu sayısı; komplekste metale bağlanan atom sayısı" },
  { tr: "yarı iletken", en: "semiconductor", aciklama: "İletkenliği metal ile yalıtkan arasında olan madde, ör. Si, Ge" },
  { tr: "korozyon", en: "corrosion", aciklama: "Metalin çevresiyle tepkimeye girip aşınması" },
  { tr: "katodik koruma", en: "cathodic protection", aciklama: "Metali katot yaparak korozyondan koruma" },
  { tr: "stokiyometri", en: "stoichiometry", aciklama: "Tepkimedeki madde miktarlarını denklemden hesaplama" },
  { tr: "sınırlayıcı bileşen", en: "limiting reactant", aciklama: "Tepkimede ilk tükenen, ürün miktarını belirleyen madde" },
  { tr: "entalpi", en: "enthalpy", aciklama: "Sabit basınçta alınan ya da verilen ısıyı gösteren büyüklük, H" },
  { tr: "molarite", en: "molarity", aciklama: "Bir litre çözeltideki çözünenin mol sayısı" },
  { tr: "molalite", en: "molality", aciklama: "Bir kilogram çözücüdeki çözünenin mol sayısı" },
  { tr: "koordinasyon bileşiği", en: "coordination compound", aciklama: "Bir metal atomu ya da iyonuna ligandların bağlandığı bileşik; kompleks" },
  { tr: "ligand", en: "ligand", aciklama: "Metale elektron çifti vererek bağlanan molekül ya da iyon" },
  { tr: "çift tuz", en: "double salt", aciklama: "Suda bütün iyonlarına ayrışan, iki farklı katyonlu (ya da anyonlu) tuz" },
  { tr: "doymamışlık derecesi", en: "degree of unsaturation", aciklama: "Halka sayısı ile pi bağı sayısının toplamı" },
  { tr: "mol", en: "mole", aciklama: "6,02 × 10²³ tanecik" },
  { tr: "mol kütlesi", en: "molar mass", aciklama: "Bir molün gram olarak kütlesi, g/mol" },
  { tr: "hidrokarbon", en: "hydrocarbon", aciklama: "Yalnız karbon ve hidrojenden oluşan bileşik" },
  { tr: "izomer", en: "isomer", aciklama: "Kapalı formülü aynı, yapısı farklı bileşikler" },
  { tr: "alkan", en: "alkane", aciklama: "Bütün C–C bağları tekli hidrokarbon; adı -an ile biter" },
  { tr: "alken", en: "alkene", aciklama: "C=C ikili bağı olan hidrokarbon; adı -en ile biter" },
  { tr: "alkin", en: "alkyne", aciklama: "C≡C üçlü bağı olan hidrokarbon; adı -in ile biter" },
  { tr: "siklo", en: "cyclo", aciklama: "Adın başında: karbonlar halka kurmuş" },
  { tr: "konjuge", en: "conjugated", aciklama: "İkili ve tekli bağların sırayla dizildiği yapı" },
  { tr: "fonksiyonel grup", en: "functional group", aciklama: "Molekülün sınıfını ve kimyasal davranışını belirleyen atom grubu" },
  { tr: "aromatik", en: "aromatic", aciklama: "Halkalı, düzlemsel, konjuge ve 4n + 2 π elektronlu" },
  { tr: "elektroliz", en: "electrolysis", aciklama: "Elektrik akımıyla kendiliğinden olmayan bir tepkimeyi yürütme" },
  { tr: "VSEPR", en: "valence shell electron pair repulsion", buyuk: true },
  ],
  benzerler: [
    ["km-v24-15", "km-v24-18"],
    ["km-v24-09", "km-f25-20"],
    ["km-v24-12", "km-f25-15"],
    ["km-v24-14", "km-f25-17"],
  ],
};
