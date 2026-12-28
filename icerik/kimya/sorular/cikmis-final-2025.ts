// 9 Ocak 2025 genel sınavı (final): 20 çoktan seçmeli soru. Metin ve şıklar kâğıttaki
// gibidir; molekül çizimleri yeniden çizildi (istemci/gorseller/sorular.ts). Cevap
// anahtarı elimizde yok: cevaplar bizim çözümümüzdür. Kâğıtta kusurlu olan
// sorularda (2, 18) açıklama bunu "Not:" ile söyler.

import { cikmisSorular } from "./yardimci.ts";

const ANAHTARSIZ = "\n\n> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.";

export const final2025 = cikmisSorular("km-f25", "2025 final", [
  {
    sira: 1, hafta: 18, konu: "km-organik-grup", kavram: "u18-fonksiyonel", zorluk: 2,
    soru: "[[G-S18-1]]\n\nmolekülü ile alakalı olarak hangisi doğrudur?",
    secenekler: ["Doymuş bir hidrokarbondur.", "Bileşiğin adı metiletanoat.", "Kokulu bir bileşiktir.", "Amit sınıfında bir bileşiktir.", "Kapalı formülü C₄O₂H₇"],
    dogru: 2,
    aciklama: "Yapıda –COO– grubu var: bu bir **ester**. Küçük moleküllü esterler kokuludur; meyve aromalarının çoğu esterdir.\n\nDiğer şıklar neden yanlış:\n- Molekülde oksijen olduğu için hidrokarbon değildir.\n- Asit tarafında C=O karbonuyla birlikte 3 karbon var: adı metil **propanoat**.\n- Amitte C=O'ya oksijen değil azot bağlıdır.\n- Kapalı formülü C₄H₈O₂'dir; H sayısı 8'dir." + ANAHTARSIZ,
  },
  {
    sira: 2, hafta: 18, konu: "km-hidrokarbon", kavram: "u18-hidrokarbon", zorluk: 3,
    soru: "Yalnız karbon ve hidrojenden oluşan X, Y, Z bileşikleri ile ilgili bilgiler şöyledir:\n\n- X: Beş karbonlu, halkalı dialkendir.\n- Y: Yedi karbondan oluşan düz zincirli bir doymuş bileşiktir.\n- Z: Beş karbonlu, düz zincirli ve bir tane üçlü bağı olan bir alkindir.\n\nBuna göre X, Y, Z bileşiklerinin kapalı formülleri aşağıdakilerin hangisinde doğru olarak verilmiştir?",
    secenekler: [
      "X: C₅H₆, Y: C₇H₁₄, Z: C₅H₈",
      "X: C₅H₆, Y: C₇H₁₄O, Z: C₅H₆",
      "X: C₅H₆, Y: C₇H₁₂O, Z: C₅H₁₂",
      "X: C₅H₆, Y: C₇H₁₆O, Z: C₅H₈",
      "X: C₅H₈, Y: C₆H₁₄, Z: C₅H₁₀",
    ],
    dogru: 3,
    aciklama: "Beş karbonlu alkan C₅H₁₂'dir. Her halka ve her ikili bağ 2 H, her üçlü bağ 4 H eksiltir.\n\n- X: bir halka + iki ikili bağ = 6 H eksik → **C₅H₆**\n- Y: düz zincirli ve doymuş → alkan, CₙH₂ₙ₊₂ → **C₇H₁₆**\n- Z: bir üçlü bağ = 4 H eksik → **C₅H₈**\n\nX ve Z'yi birlikte doğru veren iki seçenek var; Y'nin H sayısı 16 olan seçilir.\n\n> **Not:** Kâğıtta bu şıkta Y \"C₇H₁₆O\" basılmış. Soru \"yalnız karbon ve hidrojen\" dediği için fazladan O bir yazım hatası görünüyor; doğrusu C₇H₁₆'dır. Cevap anahtarı elimizde yok, bu yüzden bu soruya temkinli yaklaş.",
  },
  {
    sira: 3, hafta: 4, konu: "km-kuantum", kavram: "u4-kuantum-sayilari",
    soru: "Bir yörüngenin kaç orbitale sahip olduğunu belirten sayıya (s, p, d, f) ............ denir.",
    secenekler: ["Spin Kuantum Sayısı", "Manyetik Kuantum Sayısı", "Yan Kuantum Sayısı", "Elektronegatif Kuantum Sayısı", "Baş Kuantum Sayısı"],
    dogru: 2,
    aciklama: "s, p, d, f alt kabuklarını **yan (açısal) kuantum sayısı** ℓ belirler: ℓ = 0, 1, 2, 3. Alt kabuktaki orbital sayısı da ℓ'den bulunur: 2ℓ + 1.\n\nManyetik kuantum sayısı ise bu orbitallerden **hangisi** olduğunu (yönelimini) söyler. Parantezdeki \"s, p, d, f\" ipucu yan kuantum sayısını gösterir." + ANAHTARSIZ,
  },
  {
    sira: 4, hafta: 7, konu: "km-kimyasal-bag", kavram: "u7-sigma-pi",
    soru: "Aşağıdaki moleküllerden hangisindeki bağ türü ve sayısı yanlış verilmiştir?",
    secenekler: ["CO: 1 sigma, 2 pi", "N₂: 1 sigma, 2 pi", "BH₃: 3 sigma", "H₂O: 2 iyonik bağ", "CH₄: 4 sigma"],
    dogru: 3,
    aciklama: "H ve O ametaldir; H₂O'da iyonik bağ yoktur, **2 sigma (polar kovalent) bağ** vardır.\n\nTekli bağ 1 sigma, ikili bağ 1 sigma + 1 pi, üçlü bağ 1 sigma + 2 pi'dir. CO ve N₂'de üçlü bağ bulunur." + ANAHTARSIZ,
  },
  {
    sira: 5, hafta: 18, konu: "km-hidrokarbon", kavram: "u18-adlandirma", zorluk: 3,
    soru: "[[G-S18-2]]\n\nYukarıda verilen molekülün IUPAC sistemine göre adı aşağıdakilerden hangisidir?",
    secenekler: ["3,4,5-trimetilheptan-2,6-diol", "3,4,5-trimetilheptan-1,5-diol", "1,3,5-trimetilheptan-2,6-diol", "4,6-dimetil-2,6-dimetiloktandiol", "4,5-dimetiloktan-1,5-diol"],
    dogru: 0,
    aciklama: "Uçtaki HO– bir karbon değildir. Ana zincir, OH taşıyan karbonlardan **yukarı bakan metillere** uzanır.\n\n---\n\nEn uzun zinciri say: CH₃–CH(OH)–CH–CH–CH–CH(OH)–CH₃ → 7 karbon: **heptan**.\n\n---\n\nOH'lere en küçük numarayı ver: 2 ve 6 → **heptan-2,6-diol**.\n\n---\n\nZincirde kalmayan üç metil 3, 4 ve 5. karbonlarda: **3,4,5-trimetilheptan-2,6-diol**." + ANAHTARSIZ,
  },
  {
    sira: 6, hafta: 11, konu: "km-asit-baz", kavram: "u11-sert-yumusak", zorluk: 2,
    soru: "Aşağıdaki katyonlardan hangisi diğerlerine göre daha yumuşak asittir?",
    secenekler: ["Be²⁺", "Mg²⁺", "Ca²⁺", "Sr²⁺", "Ba²⁺"],
    dogru: 4,
    aciklama: "Hepsi 2A grubunda ve yükleri +2. Grupta aşağı inildikçe iyon büyür, elektron bulutu daha kolay bozulur (kutuplanır), yani **yumuşaklık artar**. En büyükleri Ba²⁺'dır.\n\nBa²⁺ yine de genel sınıflamada sert asit sayılır; soru \"diğerlerine göre\" diyor." + ANAHTARSIZ,
  },
  {
    sira: 7, sabit: true, hafta: 18, konu: "km-organik-grup", kavram: "u18-fonksiyonel", zorluk: 2,
    soru: "Molekül formülü verilen:\n\nI. C₃H₈O\nII. C₃H₆O\nIII. C₃H₈O₂\n\nbileşiklerinden hangilerinde karbonil grubu (C=O) olabilir?",
    secenekler: ["Yalnız II", "Yalnız III", "I ve II", "I ve III", "II ve III"],
    dogru: 0,
    aciklama: "C=O bir ikili bağdır ve 2 H eksiltir. Üç karbonlu doymuş bir bileşikte 2·3 + 2 = 8 H bulunur; oksijen bu sayıyı değiştirmez.\n\n- I ve III'te 8 H var: eksik yok, ikili bağ olamaz.\n- II'de 6 H var: 2 H eksik, bir C=O olabilir (propanal, propanon)." + ANAHTARSIZ,
  },
  {
    sira: 8, hafta: 7, konu: "km-molekul-geometrisi", kavram: "u7-vsepr",
    soru: "Aşağıdaki bileşiklerden hangisinin geometrik şekli farklıdır?",
    secenekler: ["PBr₃", "BH₃", "AsF₃", "PCl₃", "NH₃"],
    dogru: 1,
    aciklama: "P, As ve N 5A grubundadır: üç bağdan sonra bir ortaklanmamış çiftleri kalır ve şekil **üçgen piramit** olur. B 3A grubundadır, ortaklanmamış çifti kalmaz: BH₃ **düzlem üçgendir**." + ANAHTARSIZ,
  },
  {
    sira: 9, hafta: 14, konu: "km-derisim", kavram: "u14-molarite",
    soru: "2,5 M'lık 4 L bir çözelti hazırlayabilmek için kaç gram NaOH kullanılmalıdır? (Na: 23 g/mol, O: 16 g/mol, H: 1 g/mol)",
    secenekler: ["400 g", "40 g", "20 g", "2 g", "0,2 g"],
    dogru: 0,
    aciklama: "Mol sayısı: n = M · V = 2,5 · 4 = 10 mol.\n\nNaOH'nin mol kütlesi: 23 + 16 + 1 = 40 g/mol.\n\nKütle: 10 · 40 = **400 g**." + ANAHTARSIZ,
  },
  {
    sira: 10, hafta: 11, konu: "km-asit-baz", kavram: "u11-asit-baz-tanim",
    soru: "............ asit-baz tanımına göre \"H alan maddeye baz, proton veren maddeye asit denir\" boşluğuna aşağıdakilerden hangisi getirilmelidir?",
    secenekler: ["Arrhenius", "Bronsted-Lowry", "Lewis", "Lux-Flood", "Usanoviç"],
    dogru: 1,
    aciklama: "**Brønsted-Lowry**: asit proton (H⁺) verir, baz proton alır.\n\nArrhenius suda H⁺/OH⁻ oluşmasına, Lewis elektron çifti alışverişine, Lux-Flood oksit iyonu (O²⁻) alışverişine bakar. Usanoviç bunları kapsayan en geniş tanımdır." + ANAHTARSIZ,
  },
  {
    sira: 11, hafta: 17, konu: "km-kompleks", kavram: "u17-adlandirma", zorluk: 2,
    soru: "Potasyum Tetraklorodiaminkobaltat (III) bileşiğinin kapalı formülü hangisidir?",
    secenekler: ["K₄[Co(NH₃)₄Cl₂]", "K₂[Co(NH₃)₂Cl₂]", "K₃[Co(NH₃)₂Cl₄]", "K[Co(NH₃)₂Cl₄]", "P[Co(NH₃)₂Cl₄]"],
    dogru: 3,
    aciklama: "Adı parçala: tetrakloro = 4 Cl⁻, diamin = 2 NH₃, kobaltat(III) = Co³⁺ (\"-at\" eki kompleksin anyon olduğunu söyler).\n\n---\n\nİç kürenin yükü: +3 + 2·0 + 4·(−1) = **−1**.\n\n---\n\n−1'i dengelemek için bir tane K⁺ gerekir: **K[Co(NH₃)₂Cl₄]**. Potasyumun simgesi K'dir; P fosfordur." + ANAHTARSIZ,
  },
  {
    sira: 12, hafta: 17, konu: "km-kompleks", kavram: "u17-yapi", zorluk: 2,
    soru: "Aşağıdakilerden hangisi bir kompleks (koordinasyon) bileşiktir?",
    secenekler: ["Amonyumdemir(II) sülfat", "Monosodyumglutamat(III)", "Potasyumdialuminyumsülfat", "Tetraakuaçinko(II)sülfat", "Kadmiyum(II)sülfatpentahidrat"],
    dogru: 3,
    aciklama: "\"Tetraakua\" sözü ligandı ve sayısını söyler: Zn²⁺'ye dört su **ligand olarak** bağlıdır, [Zn(H₂O)₄]SO₄.\n\nDiğerlerinin adında ligand yoktur: amonyum demir(II) sülfat ve potasyum alüminyum sülfat **çift tuz**, monosodyum glutamat bir organik asit tuzu, kadmiyum sülfat pentahidrat ise **hidrat** olarak adlandırılmıştır." + ANAHTARSIZ,
  },
  {
    sira: 13, hafta: 18, konu: "km-organik-grup", kavram: "u18-aromatik",
    soru: "Aşağıdakilerden hangisi aromatik bileşik olma şartları arasında yer almaz?",
    secenekler: ["Huckel kuralına uygun olmalıdır.", "Konjuge yapıda olmalıdır.", "Atomların hepsi aynı düzlemde olmalıdır.", "Halkalı bir yapıda olmalıdır.", "Aromatik bir kokusu olmalıdır."],
    dogru: 4,
    aciklama: "Aromatiklik bir **yapı** özelliğidir, koku değil. Dört şart: halkalı, düzlemsel, kesintisiz konjuge ve 4n + 2 π elektronu (Hückel). Ad, ilk bulunan örneklerin kokulu olmasından kalmıştır." + ANAHTARSIZ,
  },
  {
    sira: 14, sabit: true, hafta: 18, konu: "km-hidrokarbon", kavram: "u18-hidrokarbon", zorluk: 2,
    soru: "Aşağıdaki bileşiklerden kaç tanesi doymuş hidrokarbondur?\n\nI. siklo-C₆H₁₂\nII. C₁₃H₂₈\nIII. siklo-C₈H₁₄\nIV. C₁₀H₂₀",
    secenekler: ["1", "2", "3", "4", "Hiçbiri"],
    dogru: 1,
    aciklama: "Doymuş = yalnız tekli bağ. Açık zincirde CₙH₂ₙ₊₂, tek halkada CₙH₂ₙ.\n\n- I: halkalı, 2·6 = 12 H → doymuş\n- II: 2·13 + 2 = 28 H → doymuş\n- III: halkalı ama 16 yerine 14 H → bir ikili bağ var\n- IV: açık zincirde 22 yerine 20 H → bir ikili bağ var\n\nDoymuş olan **2** tanedir. IV'ün başında \"siklo\" yazmadığı için açık zincirli kabul edilir." + ANAHTARSIZ,
  },
  {
    sira: 15, hafta: 8, konu: "km-molekuller-arasi", kavram: "u8-etkilesim-turu",
    soru: "Aşağıdakilerden hangisinde dipol-dipol etkileşimi bulunur?",
    secenekler: ["MgCl₂", "LiBr", "CO", "CO₂", "NaCl"],
    dogru: 2,
    aciklama: "Dipol-dipol etkileşimi için **polar molekül** gerekir. CO iki farklı ametalden oluşur ve polardır. MgCl₂, LiBr ve NaCl iyonik katılardır; CO₂ doğrusal ve apolardır, yalnız London kuvveti gösterir.\n\n2024 vizesinde aynı soru NO ile sorulmuştu." + ANAHTARSIZ,
  },
  {
    sira: 16, hafta: 17, konu: "km-kompleks", kavram: "u17-geometri", zorluk: 3,
    soru: "[Ni(CN)₄]²⁻ molekülüyle ilgili aşağıdakilerden hangisi yanlıştır? (₂₈Ni)",
    secenekler: ["Bileşikteki merkez atom sp³ hibritleşmesi yapmıştır.", "İsmi tetrasiyanonikelat(II)'dır.", "Kare düzlem yapıdadır.", "Diamanyetik bir kompleks bileşiktir.", "Koordinasyon sayısı 4'dür."],
    dogru: 0,
    aciklama: "Ni²⁺'nin dizilimi [Ar] 3d⁸'dir.\n\n---\n\nCN⁻ kuvvetli alan ligandıdır: sekiz d elektronu dört orbitalde çiftleşir, bir 3d orbitali boşalır.\n\n---\n\nBoş 3d, 4s ve iki 4p karışır: **dsp²** hibritleşmesi, kare düzlem. Eşleşmemiş elektron kalmadığı için diamanyetiktir.\n\nsp³ olsaydı dörtyüzlü ve paramanyetik olurdu; [NiCl₄]²⁻ böyledir." + ANAHTARSIZ,
  },
  {
    sira: 17, hafta: 8, konu: "km-molekuller-arasi", kavram: "u8-hidrojen-bagi",
    soru: "Aşağıdaki kimyasal etkileşimlerden hangisinde bulunan moleküller arası bağ en güçlüdür?",
    secenekler: ["N₂O", "F₂", "CO₂", "CO", "NH₃"],
    dogru: 4,
    aciklama: "NH₃'te H doğrudan N'ye bağlıdır: moleküller arasında **hidrojen bağı** kurulur. N₂O ve CO'da zayıf dipol-dipol, F₂ ve CO₂'de yalnız London kuvveti vardır. F₂'de H olmadığı için F bulunması hidrojen bağına yetmez.\n\n2024 vizesinde aynı soru HF ile sorulmuştu." + ANAHTARSIZ,
  },
  {
    sira: 18, hafta: 17, konu: "km-kompleks", kavram: "u17-yapi", zorluk: 3,
    soru: "K₂[ZnCl₆] bileşiğiyle ilgili aşağıdakilerden hangisi doğrudur? (₃₀Zn)",
    secenekler: ["8'li koordinasyona sahiptir.", "Esas valansı vardır ama yardımcı valansı yoktur.", "Organik bir bileşiktir.", "Bileşikteki Ligand tek dişlidir.", "Geometrik yapısı tetrahedraldir."],
    dogru: 3,
    aciklama: "Ligand Cl⁻'dir ve metale tek atomdan bağlanır: **tek dişlidir**.\n\nAltı ligand olduğu için koordinasyon sayısı (yardımcı valans) 6'dır ve geometri oktahedraldir. Yapıda karbon yoktur, organik değildir.\n\n> **Not:** Formüle göre çinkonun yükü +4 çıkar (2·1 + x − 6 = 0); çinko ise bileşiklerinde +2'dir. Gerçekte bilinen bileşik dörtyüzlü K₂[ZnCl₄]'tür. Soru kâğıttaki formüle göre çözüldü; cevap anahtarı elimizde yok.",
  },
  {
    sira: 19, sabit: true, hafta: 18, konu: "km-hidrokarbon", kavram: "u18-hidrokarbon", zorluk: 3,
    soru: "Aşağıdaki bileşiklerden hangisi, karşısında verilen kapalı formülü uymaz?\n\n[[G-S18-3]]",
    secenekler: ["I", "II", "III", "IV", "V"],
    dogru: 4,
    aciklama: "Alkanın H sayısından (2C + 2) başla; her halka ve her ikili bağ için 2 çıkar.\n\n- I: 6 C, halka yok → 14 H ✓\n- II: 6 C, 1 halka + 1 ikili → 14 − 4 = 10 H ✓\n- III: 6 C, 1 halka → 12 H ✓\n- IV: 10 C, 2 halka + 3 ikili → 22 − 10 = 12 H ✓\n- V: 13 C, 2 halka + 3 ikili → 28 − 10 = **18 H**; yazılan C₁₃H₂₀ yanlış.\n\n> **Not:** Sınavda çizimler şıkların içindeydi; burada tek şekilde toplandı. Cevap anahtarı elimizde yok, cevap hesaplanarak bulundu.",
  },
  {
    sira: 20, hafta: 7, konu: "km-molekul-geometrisi", kavram: "u7-vsepr",
    soru: "Karbondioksit bileşiğiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    secenekler: ["Bileşik apolardır.", "Bileşik geometrisi açısaldır.", "Bileşikte ikili bağ bulunmaktadır.", "Bileşikte kovalent bağ vardır.", "Bileşikte ortaklanmamış elektron çiftleri vardır."],
    dogru: 1,
    aciklama: "O=C=O yapısında karbonun ortaklanmamış çifti yoktur; molekül **doğrusaldır** (180°). Zıt yöndeki iki bağ dipolü birbirini götürür, molekül apolardır. Ortaklanmamış çiftler oksijenlerin üzerindedir.\n\nBu soru 2024 vizesinde de aynı şıklarla çıktı." + ANAHTARSIZ,
  },
]);
