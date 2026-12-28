// 2025 finalinin her şıkkından türetilmiş birer soru: 20 soru × 5 şık = 100 soru.
// Kimlik km-t25-<soru><şık>; her soru, kaynağındaki şıkkın dayandığı bilgiyi sınar.
import type { Soru } from "../../tipler.ts";
import { turet, type TuretilmisGovde } from "./yardimci.ts";

// Kavramın ünitesi ve konusu
const YER: Record<string, [number, string]> = {
  "u4-kuantum-sayilari": [4, "km-kuantum"],
  "u5-elektronegatiflik": [5, "km-periyodik-ozellikler"],
  "u7-bag-turu": [7, "km-kimyasal-bag"],
  "u7-sigma-pi": [7, "km-kimyasal-bag"],
  "u7-hibritlesme": [7, "km-molekul-geometrisi"],
  "u7-vsepr": [7, "km-molekul-geometrisi"],
  "u8-etkilesim-turu": [8, "km-molekuller-arasi"],
  "u8-hidrojen-bagi": [8, "km-molekuller-arasi"],
  "u11-asit-baz-tanim": [11, "km-asit-baz"],
  "u11-sert-yumusak": [11, "km-asit-baz"],
  "u14-molarite": [14, "km-derisim"],
  "u17-yapi": [17, "km-kompleks"],
  "u17-adlandirma": [17, "km-kompleks"],
  "u17-geometri": [17, "km-kompleks"],
  "u18-hidrokarbon": [18, "km-hidrokarbon"],
  "u18-adlandirma": [18, "km-hidrokarbon"],
  "u18-fonksiyonel": [18, "km-organik-grup"],
  "u18-aromatik": [18, "km-organik-grup"],
};

type Cikar<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type Govde = Cikar<TuretilmisGovde, "id"> & { kavram: string };

// Sınavdaki n. sorunun A-E şıklarından türetilen beş soru
function siklardan(n: number, liste: [Govde, Govde, Govde, Govde, Govde]): Soru[] {
  return liste.flatMap(({ kavram, ...s }, i) => {
    const [hafta, konu] = YER[kavram]!;
    const id = `km-t25-${String(n).padStart(2, "0")}${"abcde"[i]}`;
    return turet(hafta, konu, kavram, [{ ...s, id } as TuretilmisGovde]);
  });
}

export const final2025Turetilmis: Soru[] = [
  ...siklardan(1, [
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi bir hidrokarbondur?",
      secenekler: ["C₄H₁₀", "C₄H₈O₂", "C₂H₅OH", "CH₃NH₂", "CH₃Cl"], dogru: 0,
      aciklama: "Hidrokarbon yalnız C ve H içerir. Diğerlerinde O, N ya da Cl vardır.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-4]]\n\nŞekildeki bileşiğin adı nedir?",
      secenekler: ["Etil etanoat", "Metil propanoat", "Etil metanoat", "Bütanoik asit", "Dietil eter"], dogru: 0,
      aciklama: "Esterin adında önce **oksijene bağlı grup**, sonra asit kısmı söylenir. O'ya bağlı grup 2 karbonlu (etil), C=O tarafı C=O karbonuyla birlikte 2 karbonlu (etanoat): etil etanoat.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "tf", zorluk: 1,
      soru: "Küçük moleküllü esterlerin çoğu hoş kokuludur ve meyve aromalarında kullanılır.",
      dogru: true,
      aciklama: "Doğru. Muz, ananas ve elma aromalarının başlıca bileşenleri esterlerdir.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-5]]\n\nŞekildeki bileşik hangi sınıftandır?",
      secenekler: ["Amit", "Amin", "Ester", "Keton", "Karboksilik asit"], dogru: 0,
      aciklama: "C=O karbonuna **azot** bağlı: –CO–NH– grubu amittir. Aynı yerde oksijen olsaydı ester olurdu; C=O olmadan yalnız azot bulunsaydı amin olurdu.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "num", zorluk: 2,
      soru: "Metil propanoatın (CH₃CH₂COOCH₃) bir molekülünde kaç hidrojen atomu vardır?",
      bosluklar: [["8"]],
      aciklama: "CH₃ (3) + CH₂ (2) + CH₃ (3) = 8. Kapalı formül C₄H₈O₂'dir.",
    },
  ]),

  ...siklardan(2, [
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 1,
      soru: "Açık zincirli, bir tane ikili bağ içeren yedi karbonlu bir alkende kaç H atomu vardır?",
      bosluklar: [["14"]],
      aciklama: "Alken: CₙH₂ₙ → 2 · 7 = 14. Alkanda (C₇H₁₆) olsaydı 16 olurdu.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "Kapalı formülü C₅H₈ olan bir bileşik aşağıdakilerden hangisi **olamaz**?",
      secenekler: ["Tek halkalı bir alkan", "Tek halkalı bir alken", "Açık zincirli bir alkin", "Açık zincirli bir dien"], dogru: 0,
      aciklama: "C₅H₁₂'ye göre 4 H eksik, yani doymamışlık derecesi 2. Halkalı alkanda yalnız bir halka vardır (derece 1, C₅H₁₀). Halka + ikili bağ, üçlü bağ ve iki ikili bağ dereceyi 2 yapar.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 1,
      soru: "Beş karbonlu doymuş ve açık zincirli hidrokarbonun kapalı formülü nedir?",
      secenekler: ["C₅H₁₂", "C₅H₁₀", "C₅H₈", "C₅H₆", "C₅H₁₄"], dogru: 0,
      aciklama: "Alkan: CₙH₂ₙ₊₂ → 2 · 5 + 2 = 12 H.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 2,
      soru: "Siklopentadienin (C₅H₆) doymamışlık derecesi (halka sayısı + pi bağı sayısı) kaçtır?",
      bosluklar: [["3"]],
      aciklama: "(2C + 2 − H) / 2 = (12 − 6) / 2 = 3: bir halka ve iki pi bağı.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "**Altı** karbonlu, halkalı bir dialkenin kapalı formülü nedir?",
      secenekler: ["C₆H₈", "C₆H₆", "C₆H₁₀", "C₆H₁₂", "C₆H₁₄"], dogru: 0,
      aciklama: "Alkanda 14 H bulunur. Halka 2, iki ikili bağ 4 H eksiltir: 14 − 6 = 8.",
    },
  ]),

  ...siklardan(3, [
    {
      kavram: "u4-kuantum-sayilari", tip: "mcq", zorluk: 1,
      soru: "Aynı orbitalde bulunan iki elektronun hangi kuantum sayısı farklıdır?",
      secenekler: ["Spin", "Baş", "Yan", "Manyetik"], dogru: 0,
      aciklama: "Aynı orbital demek n, ℓ ve mℓ aynı demektir. Pauli ilkesi gereği geriye kalan spin farklı olmalıdır: +½ ve −½.",
    },
    {
      kavram: "u4-kuantum-sayilari", tip: "num", zorluk: 2,
      soru: "ℓ = 3 (f alt kabuğu) için manyetik kuantum sayısı mℓ kaç farklı değer alır?",
      bosluklar: [["7"]],
      aciklama: "mℓ = −3, −2, −1, 0, +1, +2, +3: 2ℓ + 1 = 7 değer, yani 7 orbital.",
    },
    {
      kavram: "u4-kuantum-sayilari", tip: "num", zorluk: 1,
      soru: "4d alt kabuğundaki bir elektronun baş kuantum sayısı n = ____, yan kuantum sayısı ℓ = ____ olur.",
      bosluklar: [["4"], ["2"]],
      aciklama: "Baştaki rakam n'dir. Harf ℓ'yi verir: s = 0, p = 1, d = 2, f = 3.",
    },
    {
      kavram: "u5-elektronegatiflik", tip: "mcq", zorluk: 1,
      soru: "Elektronegatiflik bir kuantum sayısı değil, atomun bağdaki davranışını anlatan bir özelliktir. Elektronegatifliği en yüksek element hangisidir?",
      secenekler: ["F", "O", "Cl", "N", "Cs"], dogru: 0,
      aciklama: "Flor, Pauling ölçeğinde yaklaşık 4,0 ile en elektronegatif elementtir. Periyotta sağa, grupta yukarı gidildikçe elektronegatiflik artar.",
    },
    {
      kavram: "u4-kuantum-sayilari", tip: "mcq", zorluk: 1,
      soru: "Bir orbitalin büyüklüğünü ve bulunduğu katmanı belirleyen kuantum sayısı hangisidir?",
      secenekler: ["Baş", "Yan", "Manyetik", "Spin"], dogru: 0,
      aciklama: "n büyüdükçe orbital büyür ve çekirdekten uzaklaşır. Şekli yan, yönelimi manyetik kuantum sayısı belirler.",
    },
  ]),

  ...siklardan(4, [
    {
      kavram: "u7-sigma-pi", tip: "num", zorluk: 2,
      soru: "Etin (H–C≡C–H) molekülünde ____ sigma ve ____ pi bağı vardır.",
      bosluklar: [["3"], ["2"]],
      aciklama: "İki C–H bağı 2 sigma; üçlü bağ 1 sigma + 2 pi. Toplam 3 sigma, 2 pi.",
    },
    {
      kavram: "u7-sigma-pi", tip: "mcq", zorluk: 1,
      soru: "Aşağıdaki moleküllerden hangisinde pi bağı **yoktur**?",
      secenekler: ["Cl₂", "N₂", "O₂", "CO₂", "C₂H₄"], dogru: 0,
      aciklama: "Cl–Cl tekli bağdır, yalnız sigma içerir. N₂ üçlü; O₂, CO₂ ve C₂H₄ ikili bağ taşır.",
    },
    {
      kavram: "u7-sigma-pi", tip: "num", zorluk: 2,
      soru: "Eten (H₂C=CH₂) molekülünde toplam kaç sigma bağı vardır?",
      bosluklar: [["5"]],
      aciklama: "4 C–H sigma + C=C içindeki 1 sigma = 5. İkili bağın ikincisi pi'dir.",
    },
    {
      kavram: "u7-bag-turu", tip: "mcq", zorluk: 1,
      soru: "H₂O molekülünün **içindeki** O–H bağının türü nedir?",
      secenekler: ["Polar kovalent bağ", "Apolar kovalent bağ", "İyonik bağ", "Hidrojen bağı", "Metalik bağ"], dogru: 0,
      aciklama: "İki farklı ametal elektron ortaklaşır; O elektronları daha çok çeker: polar kovalent. Hidrojen bağı ise **ayrı** su molekülleri arasındadır.",
    },
    {
      kavram: "u7-sigma-pi", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisinde CH₄'teki gibi yalnızca dört sigma bağı vardır?",
      secenekler: ["CCl₄", "NH₃", "CO₂", "C₂H₄", "HCN"], dogru: 0,
      aciklama: "CCl₄: dört C–Cl tekli bağı. NH₃'te 3 sigma, CO₂ ve HCN'de 2 sigma + 2 pi, C₂H₄'te 5 sigma + 1 pi vardır.",
    },
  ]),

  ...siklardan(5, [
    {
      kavram: "u18-adlandirma", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-6]]\n\nŞekildeki bileşiğin IUPAC adı nedir?",
      secenekler: ["3-metilhekzan-2-ol", "4-metilhekzan-5-ol", "2-metilhekzan-3-ol", "3-metilpentan-2-ol", "3-metilheptan-2-ol"], dogru: 0,
      aciklama: "En uzun zincir 6 karbon: hekzan. OH'ye en küçük numara verilir (sağdan 5, soldan **2**). Metil 3. karbondadır.",
    },
    {
      kavram: "u18-adlandirma", tip: "mcq", zorluk: 2,
      soru: "\"Pentan-1,5-diol\" adından hangisi anlaşılır?",
      secenekler: ["İki –OH grubu zincirin iki ucundadır.", "İki –OH grubu aynı karbona bağlıdır.", "Molekülde beş tane –OH grubu vardır.", "Zincirde bir ile beşinci karbon halka kurar."], dogru: 0,
      aciklama: "\"diol\" iki –OH demektir; 1 ve 5 bunların yerleridir. Pentan beş karbonlu olduğundan 1 ve 5 zincirin uçlarıdır.",
    },
    {
      kavram: "u18-adlandirma", tip: "mcq", zorluk: 3,
      soru: "\"1-metilheptan\" adı neden hatalıdır?",
      secenekler: ["1. karbondaki metil zinciri uzatır, doğrusu oktandır.", "Metil grubu heptana hiçbir karbondan bağlanamaz.", "Numara addan sonra yazılır, doğrusu metilheptan-1'dir.", "Heptan yedi değil altı karbonlu bir zincirdir."], dogru: 0,
      aciklama: "Uçtaki karbona eklenen CH₃ artık dal değil, ana zincirin devamıdır: 8 karbonlu düz zincir, oktan. Bu yüzden adında \"1-metil\" geçen bir alkan şıkkı hemen elenir.",
    },
    {
      kavram: "u18-adlandirma", tip: "mcq", zorluk: 1,
      soru: "Bir zincirin 2, 4 ve 6. karbonlarında birer metil dalı varsa ad nasıl başlar?",
      secenekler: ["2,4,6-trimetil", "2-4-6-metil", "3-metil-2,4,6", "2-metil-4-metil-6-metil", "2,4,6-tripropil"], dogru: 0,
      aciklama: "Aynı dallar tek sözcükte toplanır: önce virgülle ayrılmış yer numaraları, sonra di-, tri-, tetra- ile sayıları.",
    },
    {
      kavram: "u18-adlandirma", tip: "num", zorluk: 2,
      soru: "3,4,5-trimetilheptan-2,6-diol molekülünde toplam kaç karbon atomu vardır?",
      bosluklar: [["10"]],
      aciklama: "Heptan 7 karbon + üç metil 3 karbon = 10. Kapalı formülü C₁₀H₂₂O₂'dir.",
    },
  ]),

  ...siklardan(6, [
    {
      kavram: "u11-sert-yumusak", tip: "mcq", zorluk: 2,
      soru: "Aşağıdaki katyonlardan hangisi en **sert** asittir?",
      secenekler: ["Al³⁺", "Ag⁺", "Hg²⁺", "Cu⁺", "Tl⁺"], dogru: 0,
      aciklama: "Al³⁺ küçük ve yüksek yüklüdür, elektron bulutu zor bozulur: sert. Diğerleri büyük, düşük yüklü ya da d elektronları kolay kutuplanan yumuşak asitlerdir.",
    },
    {
      kavram: "u11-sert-yumusak", tip: "mcq", zorluk: 2,
      soru: "\"Sert sertle, yumuşak yumuşakla\" ilkesine göre Mg²⁺ hangi iyonla en kararlı etkileşimi kurar?",
      secenekler: ["F⁻", "I⁻", "Br⁻", "S²⁻", "CN⁻"], dogru: 0,
      aciklama: "Mg²⁺ sert asittir ve sert bazları seçer. F⁻ küçük ve zor kutuplanan sert bir bazdır; I⁻, S²⁻ ve CN⁻ yumuşak bazlardır, Br⁻ aradadır.",
    },
    {
      kavram: "u11-sert-yumusak", tip: "tf", zorluk: 1,
      soru: "Sert asitler küçük yarıçaplı, yüksek yüklü ve zor kutuplanan taneciklerdir.",
      dogru: true,
      aciklama: "Doğru. Yumuşak asitlerde tersi görülür: büyük yarıçap, düşük yük, kolay kutuplanma.",
    },
    {
      kavram: "u11-sert-yumusak", tip: "mcq", zorluk: 2,
      soru: "2A grubunda Be²⁺'dan Ba²⁺'ya inerken yumuşaklığın artmasının nedeni hangisidir?",
      secenekler: ["İyon yarıçapı ve kutuplanabilirlik artar.", "İyonların yükü +2'den +1'e düşer.", "İyonların elektronegatifliği hızla artar.", "Çekirdekteki proton sayısı giderek azalır."], dogru: 0,
      aciklama: "Yük hep +2 kalır; değişen büyüklüktür. Büyük iyonun dış elektronları daha gevşek tutulur ve bulut daha kolay bozulur.",
    },
    {
      kavram: "u11-sert-yumusak", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi genel sınıflamada **yumuşak** asit sayılır?",
      secenekler: ["Ag⁺", "H⁺", "Li⁺", "Mg²⁺", "Al³⁺"], dogru: 0,
      aciklama: "Ag⁺ büyük, düşük yüklü ve d¹⁰ dizilimlidir: tipik yumuşak asit. Bu yüzden I⁻ ve S²⁻ ile çok az çözünen bileşikler verir.",
    },
  ]),

  ...siklardan(7, [
    {
      kavram: "u18-fonksiyonel", tip: "mcq", zorluk: 2,
      soru: "Aşağıdaki bileşiklerden hangisinin kapalı formülü C₃H₆O'dur?",
      secenekler: ["Propanon", "Propan-1-ol", "Metoksietan", "Propanoik asit", "Propan"], dogru: 0,
      aciklama: "Propanon (aseton) CH₃COCH₃ = C₃H₆O. Propan-1-ol ve metoksietan C₃H₈O, propanoik asit C₃H₆O₂, propan C₃H₈'dir.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "tf", zorluk: 2,
      soru: "Propan-1,2-diolün kapalı formülü C₃H₈O₂'dir ve molekülde ikili bağ yoktur.",
      dogru: true,
      aciklama: "Doğru. İki O da –OH grubundadır. 3 karbon için en fazla 8 H bulunur ve hepsi vardır: molekül doymuştur.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "mcq", zorluk: 2,
      soru: "C₃H₈O formülüne uyan bileşikler hangi iki sınıftan olabilir?",
      secenekler: ["Alkol ya da eter", "Aldehit ya da keton", "Asit ya da ester", "Amin ya da amit", "Alken ya da alkin"], dogru: 0,
      aciklama: "Doymamışlık derecesi 0: C=O olamaz. Tek oksijen ya –OH içinde (propanoller) ya da iki karbon arasında (metoksietan) durur.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 2,
      soru: "Doymamışlık derecesi C₃H₈O için ____, C₄H₈O₂ için ____ olur.",
      bosluklar: [["0"], ["1"]],
      aciklama: "(2C + 2 − H)/2 formülünde oksijen yer almaz. C₃H₈O: (8 − 8)/2 = 0. C₄H₈O₂: (10 − 8)/2 = 1, örneğin bir C=O.",
    },
    {
      kavram: "u18-fonksiyonel", tip: "mcq", zorluk: 1,
      soru: "Aşağıdaki sınıflardan hangisinde karbonil grubu (C=O) **bulunmaz**?",
      secenekler: ["Eter", "Keton", "Aldehit", "Ester", "Amit"], dogru: 0,
      aciklama: "Eterde oksijen iki karbona tekli bağla bağlıdır: R–O–R′. Diğer dördünde C=O vardır.",
    },
  ]),

  ...siklardan(8, [
    {
      kavram: "u7-vsepr", tip: "num", zorluk: 1,
      soru: "PBr₃ molekülünde fosforun üzerinde kaç ortaklanmamış elektron çifti vardır?",
      bosluklar: [["1"]],
      aciklama: "P'nin 5 değerlik elektronu var; üçü bağlara gider, kalan 2 elektron bir çift oluşturur. Bu çift şekli üçgen piramit yapar.",
    },
    {
      kavram: "u7-vsepr", tip: "mcq", zorluk: 1,
      soru: "BH₃'te H–B–H bağ açısı kaç derecedir?",
      secenekler: ["120°", "109,5°", "107°", "104,5°", "180°"], dogru: 0,
      aciklama: "Üç bağ çifti, ortaklanmamış çift yok: düzlemde eşit aralıkla dizilirler, 360° / 3 = 120°.",
    },
    {
      kavram: "u7-hibritlesme", tip: "mcq", zorluk: 2,
      soru: "AsF₃'te merkez atomun hibritleşmesi nedir?",
      secenekler: ["sp³", "sp²", "sp", "sp³d", "sp³d²"], dogru: 0,
      aciklama: "3 bağ + 1 ortaklanmamış çift = 4 elektron bölgesi → sp³. Hibritleşme bulunurken ortaklanmamış çift de sayılır.",
    },
    {
      kavram: "u7-vsepr", tip: "tf", zorluk: 2,
      soru: "PCl₃ ve BCl₃ aynı formül tipinde (AX₃ yazımında) olduğu için ikisi de düzlem üçgendir.",
      dogru: false,
      aciklama: "Yanlış. B'nin ortaklanmamış çifti yoktur, BCl₃ düzlem üçgendir. P'nin bir ortaklanmamış çifti vardır, PCl₃ üçgen piramittir. Şekli formül değil, merkez atomun çevresindeki elektron bölgeleri belirler.",
    },
    {
      kavram: "u7-vsepr", tip: "mcq", zorluk: 2,
      soru: "CH₄, NH₃ ve H₂O'nun bağ açıları büyükten küçüğe nasıl sıralanır?",
      secenekler: ["CH₄ > NH₃ > H₂O", "H₂O > NH₃ > CH₄", "NH₃ > CH₄ > H₂O", "CH₄ > H₂O > NH₃", "NH₃ > H₂O > CH₄"], dogru: 0,
      aciklama: "Üçü de sp³. Ortaklanmamış çift bağları sıkıştırır: CH₄'te 0 çift (109,5°), NH₃'te 1 (107°), H₂O'da 2 (104,5°).",
    },
  ]),

  ...siklardan(9, [
    {
      kavram: "u14-molarite", tip: "num", zorluk: 1,
      soru: "0,5 M'lık 2 L NaOH çözeltisi hazırlamak için kaç gram NaOH gerekir? (NaOH: 40 g/mol)",
      bosluklar: [["40"]],
      aciklama: "n = 0,5 · 2 = 1 mol; m = 1 · 40 = 40 g.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "40 g NaOH suda çözülüp hacim 500 mL'ye tamamlanıyor. Çözelti kaç molardır? (NaOH: 40 g/mol)",
      bosluklar: [["2"]],
      aciklama: "n = 40 / 40 = 1 mol; V = 0,5 L; M = 1 / 0,5 = 2 mol/L. Hacmi litreye çevirmeyi unutma.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "20 g NaOH ile 0,25 M'lık en fazla kaç litre çözelti hazırlanabilir? (NaOH: 40 g/mol)",
      bosluklar: [["2"]],
      aciklama: "n = 20 / 40 = 0,5 mol; V = n / M = 0,5 / 0,25 = 2 L.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "2 g NaOH ile hazırlanan 100 mL çözelti kaç molardır? (NaOH: 40 g/mol)",
      bosluklar: [["0.5"]],
      aciklama: "n = 2 / 40 = 0,05 mol; M = 0,05 / 0,1 = 0,5 mol/L.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "2 M'lık 50 mL NaOH çözeltisi suyla 200 mL'ye seyreltiliyor. Yeni derişim kaç M olur?",
      bosluklar: [["0.5"]],
      aciklama: "Seyreltmede mol değişmez: M₁V₁ = M₂V₂ → 2 · 50 = M₂ · 200 → M₂ = 0,5 M.",
    },
  ]),

  ...siklardan(10, [
    {
      kavram: "u11-asit-baz-tanim", tip: "mcq", zorluk: 1,
      soru: "\"Suda H⁺ veren madde asit, OH⁻ veren madde bazdır.\" Bu tanım kimindir?",
      secenekler: ["Arrhenius", "Brønsted-Lowry", "Lewis", "Lux-Flood", "Usanoviç"], dogru: 0,
      aciklama: "Arrhenius tanımı yalnız **sulu** çözeltiler içindir. Bu yüzden yapısında OH bulunmayan NH₃'ün bazlığını açıklamakta zorlanır.",
    },
    {
      kavram: "u11-asit-baz-tanim", tip: "mcq", zorluk: 2,
      soru: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesinde H₂O'nun görevi nedir?",
      secenekler: ["Brønsted asidi", "Brønsted bazı", "Yalnız çözücü", "Lewis asidi", "Oksit iyonu vericisi"], dogru: 0,
      aciklama: "H₂O bir proton verip OH⁻'ye dönüşür: asit. NH₃ protonu alır: baz. Su, daha güçlü bir asidin yanında (ör. HCl) baz olarak davranır.",
    },
    {
      kavram: "u11-asit-baz-tanim", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi bir **Lewis asididir**?",
      secenekler: ["BF₃", "NH₃", "F⁻", "OH⁻", "CN⁻"], dogru: 0,
      aciklama: "Lewis asidi elektron çifti **alır**. BF₃'te bor 6 elektronludur, boş orbitaline bir çift alabilir. Diğerleri elektron çifti verir, yani Lewis bazıdır.",
    },
    {
      kavram: "u11-asit-baz-tanim", tip: "mcq", zorluk: 2,
      soru: "Lux-Flood tanımında baz ne verir?",
      secenekler: ["Oksit iyonu", "Proton", "Hidroksit iyonu", "Nötron", "Klorür iyonu"], dogru: 0,
      aciklama: "Lux-Flood tanımı susuz, erimiş oksit sistemleri içindir: baz O²⁻ verir, asit O²⁻ alır. CaO + SiO₂ → CaSiO₃'te CaO baz, SiO₂ asittir.",
    },
    {
      kavram: "u11-asit-baz-tanim", tip: "tf", zorluk: 2,
      soru: "Usanoviç tanımı diğerlerinden geniştir; elektron alışverişi yapan redoks tepkimelerini bile asit-baz tepkimesi sayar.",
      dogru: true,
      aciklama: "Doğru. Usanoviç'e göre katyon veren ya da anyon veya elektron alan madde asittir; tersi bazdır.",
    },
  ]),

  ...siklardan(11, [
    {
      kavram: "u17-yapi", tip: "num", zorluk: 2,
      soru: "K₄[Fe(CN)₆] bileşiğinde demirin yükseltgenme basamağı kaçtır?",
      bosluklar: [["2", "+2"]],
      aciklama: "4·(+1) + x + 6·(−1) = 0 → x = +2.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 2,
      soru: "K₂[PtCl₄] bileşiğinin adı nedir?",
      secenekler: ["Potasyum tetrakloroplatinat(II)", "Potasyum tetrakloroplatin(II)", "Dipotasyum kloroplatinat(IV)", "Potasyum tetrakloroplatinat(IV)", "Fosfor tetrakloroplatinat(II)"], dogru: 0,
      aciklama: "Kompleks anyon olduğu için metal adı \"-at\" ile biter: platinat. Yükü: 2 + x − 4 = 0 → x = +2. Dıştaki potasyumun sayısı söylenmez.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 2,
      soru: "K₃[Fe(CN)₆] bileşiğinin adı nedir?",
      secenekler: ["Potasyum hekzasiyanoferrat(III)", "Potasyum hekzasiyanoferrat(II)", "Potasyum hekzasiyanodemir(III)", "Potasyum trisiyanoferrat(III)", "Potasyum hekzasiyanoferrat(VI)"], dogru: 0,
      aciklama: "3 + x − 6 = 0 → Fe +3. Altı CN⁻: hekzasiyano. Anyon kompleks: ferrat. K₄ olsaydı ferrat(II) olurdu.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 3,
      soru: "Tetraamindiklorokobalt(III) klorür bileşiğinin formülü nedir?",
      secenekler: ["[Co(NH₃)₄Cl₂]Cl", "[Co(NH₃)₄Cl₃]", "[Co(NH₃)₄]Cl₃", "K[Co(NH₃)₄Cl₂]", "[Co(NH₃)₄Cl₂]Cl₂"], dogru: 0,
      aciklama: "İç kürede 4 NH₃ ve 2 Cl⁻: yük +3 − 2 = +1. Dengelemek için dış kürede bir Cl⁻ yeter. Adda \"-at\" eki yok, çünkü kompleks **katyondur**.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 1,
      soru: "Kompleks adında metalin sonuna \"-at\" eki (kobaltat, ferrat) ne zaman gelir?",
      secenekler: ["Kompleks iyon eksi yüklüyse", "Kompleks iyon artı yüklüyse", "Ligand sayısı altıysa", "Ligandlardan biri su ise", "Metal +3 yüklüyse"], dogru: 0,
      aciklama: "\"-at\" eki **anyon** kompleksleri gösterir. Katyon ve nötr komplekslerde metal kendi adıyla söylenir: tetraaminbakır(II).",
    },
  ]),

  ...siklardan(12, [
    {
      kavram: "u17-yapi", tip: "tf", zorluk: 2,
      soru: "Suda çözündüğünde çift tuz bütün iyonlarına ayrışır; kompleks bileşikte ise köşeli parantezin içi bir bütün olarak kalır.",
      dogru: true,
      aciklama: "Doğru. (NH₄)₂Fe(SO₄)₂ çözeltisinde serbest Fe²⁺ bulunur; K₄[Fe(CN)₆] çözeltisinde ise Fe²⁺ değil [Fe(CN)₆]⁴⁻ bulunur.",
    },
    {
      kavram: "u17-yapi", tip: "mcq", zorluk: 1,
      soru: "Bir bileşiğin kompleks olduğunu adından en iyi hangi parça belli eder?",
      secenekler: ["Ligand ve sayısı, ör. \"tetraakua\"", "Kristal suyu, ör. \"pentahidrat\"", "Asit kökü, ör. \"sülfat\"", "Metal yükü, ör. \"(II)\"", "İki ayrı katyon, ör. \"amonyum demir\""], dogru: 0,
      aciklama: "Yük ve asit kökü sıradan tuzlarda da yazılır. Ligand adı (akua, amin, kloro, siyano) ve önündeki sayı ise metalin çevresinde bir iç küre olduğunu söyler.",
    },
    {
      kavram: "u17-yapi", tip: "mcq", zorluk: 2,
      soru: "Şap, KAl(SO₄)₂·12H₂O, ne tür bir bileşiktir?",
      secenekler: ["Çift tuz", "Kompleks anyon", "Organik tuz", "Metal alaşımı", "Bazik oksit"], dogru: 0,
      aciklama: "İki farklı katyon (K⁺, Al³⁺) aynı anyonla birlikte kristallenmiştir ve suda hepsi ayrışır: çift tuz.",
    },
    {
      kavram: "u17-yapi", tip: "num", zorluk: 3,
      soru: "[Cu(en)₂]²⁺ iyonunda bakırın koordinasyon sayısı kaçtır? (en: etilendiamin, çift dişli ligand)",
      bosluklar: [["4"]],
      aciklama: "Koordinasyon sayısı ligand sayısı değil, metale bağlanan **atom** sayısıdır: 2 ligand · 2 diş = 4.",
    },
    {
      kavram: "u17-yapi", tip: "mcq", zorluk: 1,
      soru: "CdSO₄·5H₂O yazımındaki \"·5H₂O\" neyi gösterir?",
      secenekler: ["Kristal suyunu", "Çözelti hacmini", "Dış küre anyonunu", "Tepkimenin ürününü", "Metalin yükünü"], dogru: 0,
      aciklama: "Birim formül başına kristalde beş su molekülü vardır; adına hidrat denir. Yazım, suyun metale ligand olarak bağlandığını söylemez; söylenmek istense köşeli parantezin içine yazılırdı.",
    },
  ]),

  ...siklardan(13, [
    {
      kavram: "u18-aromatik", tip: "num", zorluk: 2,
      soru: "Naftalinde (C₁₀H₈, beş ikili bağ) kaç π elektronu vardır?",
      bosluklar: [["10"]],
      aciklama: "Her π bağında 2 elektron: 5 · 2 = 10. 4n + 2 = 10 → n = 2, Hückel kuralına uyar.",
    },
    {
      kavram: "u18-aromatik", tip: "mcq", zorluk: 1,
      soru: "Siklohekzan (C₆H₁₂) halkalı olduğu hâlde neden aromatik değildir?",
      secenekler: ["Konjuge π sistemi yoktur.", "Halkası altı üyelidir.", "Kokusu benzene benzemez.", "Yapısında oksijen yoktur."], dogru: 0,
      aciklama: "Bütün bağları tekli, bütün karbonları sp³'tür: π elektronu yoktur. Ayrıca halkası düzlemsel de değildir.",
    },
    {
      kavram: "u18-aromatik", tip: "tf", zorluk: 3,
      soru: "Siklooktatetraen (C₈H₈) 8 π elektronludur ve düzlemsel değildir; bu yüzden aromatik sayılmaz.",
      dogru: true,
      aciklama: "Doğru. 4n + 2 = 8 eşitliğini sağlayan tam sayı n yoktur. Molekül \"küvet\" biçiminde bükülür ve konjugasyon kesilir.",
    },
    {
      kavram: "u18-aromatik", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi aromatik **değildir**?",
      secenekler: ["1,3,5-hekzatrien", "Benzen", "Naftalin", "Toluen", "Piridin"], dogru: 0,
      aciklama: "1,3,5-hekzatrienin 6 π elektronu ve konjugasyonu vardır ama **halkalı değildir**. Şartların hepsi birden sağlanmalıdır.",
    },
    {
      kavram: "u18-aromatik", tip: "tf", zorluk: 1,
      soru: "Hoş kokulu her bileşik kimyasal anlamda aromatiktir.",
      dogru: false,
      aciklama: "Yanlış. Etil etanoat gibi esterler kokuludur ama aromatik değildir; aromatik olup kokusu hoş olmayan bileşikler de vardır.",
    },
  ]),

  ...siklardan(14, [
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "Siklohekzanla aynı kapalı formüle sahip olan bileşik hangisidir?",
      secenekler: ["Hekz-1-en", "Hekzan", "Benzen", "Hekz-1-in", "Siklohekzen"], dogru: 0,
      aciklama: "İkisi de C₆H₁₂: biri halkayla, diğeri ikili bağla 2 H eksiltir. Formül tek başına doymuşluğu söylemez; \"siklo\" sözcüğü bu yüzden önemlidir.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 1,
      soru: "20 karbonlu, açık zincirli bir alkanda kaç H atomu vardır?",
      bosluklar: [["42"]],
      aciklama: "2 · 20 + 2 = 42: C₂₀H₄₂.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "siklo-C₈H₁₄ bileşiğinde halkanın dışında hangi doymamışlık vardır?",
      secenekler: ["Bir ikili bağ", "İki ikili bağ", "Bir üçlü bağ", "Üç ikili bağ", "Hiç yoktur"], dogru: 0,
      aciklama: "Doymuş tek halkada C₈H₁₆ olurdu. 2 H eksik: bir ikili bağ (siklookten).",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi bromlu suyun rengini katılma tepkimesiyle giderir?",
      secenekler: ["Dek-1-en", "Dekan", "Siklodekan", "Siklohekzan", "Oktan"], dogru: 0,
      aciklama: "Br₂, ikili bağa katılır ve renk kaybolur; alkenler böyle tanınır. Doymuş hidrokarbonlar bu katılmayı vermez.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi doymuş bir hidrokarbondur?",
      secenekler: ["Siklobütan", "Eten", "Etin", "Benzen", "Siklohekzen"], dogru: 0,
      aciklama: "Siklobütan C₄H₈: halkalı ama bütün bağları tekli. Halkalı olmak doymamış olmak demek değildir.",
    },
  ]),

  ...siklardan(15, [
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 1,
      soru: "Katı MgCl₂'yi bir arada tutan etkileşim hangisidir?",
      secenekler: ["İyonik bağ", "Dipol-dipol", "London kuvveti", "Hidrojen bağı", "Metalik bağ"], dogru: 0,
      aciklama: "Kristal Mg²⁺ ve Cl⁻ iyonlarından oluşur. Ayrı moleküller olmadığı için moleküller arası etkileşimden söz edilmez.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 2,
      soru: "LiBr suda çözündüğünde Li⁺ ile su molekülleri arasında hangi etkileşim oluşur?",
      secenekler: ["İyon-dipol", "Dipol-dipol", "Yalnız London", "Metalik bağ", "Hidrojen bağı"], dogru: 0,
      aciklama: "Li⁺ bir iyon, su polar bir moleküldür: suyun kısmi eksi O ucu Li⁺'ya yönelir. İyonik katıların suda çözünmesini bu etkileşim sağlar.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisinin molekülleri arasında dipol-dipol etkileşimi vardır?",
      secenekler: ["HCl", "CH₄", "O₂", "CO₂", "CCl₄"], dogru: 0,
      aciklama: "HCl polar bir moleküldür. CH₄, CO₂ ve CCl₄ simetrik oldukları için, O₂ aynı iki atomdan oluştuğu için apolardır.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 1,
      soru: "CO₂ molekülleri arasındaki etkileşim hangisidir?",
      secenekler: ["London kuvveti", "Dipol-dipol", "Hidrojen bağı", "İyon-dipol", "İyonik bağ"], dogru: 0,
      aciklama: "CO₂ apolardır; geriye her molekülde bulunan London (anlık dipol) kuvveti kalır. Kuru buzun −78 °C'de süblimleşmesi bu kuvvetin zayıflığını gösterir.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "tf", zorluk: 1,
      soru: "NaCl'nin erime noktasının HCl'ninkinden çok yüksek olmasının nedeni, NaCl'de iyonik bağların, HCl'de ise moleküller arası kuvvetlerin yenilmesidir.",
      dogru: true,
      aciklama: "Doğru. NaCl 801 °C'de, HCl −114 °C'de erir. HCl erirken H–Cl bağı kopmaz, yalnız moleküller birbirinden ayrılır.",
    },
  ]),

  ...siklardan(16, [
    {
      kavram: "u17-geometri", tip: "mcq", zorluk: 3,
      soru: "[NiCl₄]²⁻ iyonu paramanyetiktir. Nikelin hibritleşmesi ve kompleksin şekli nedir?",
      secenekler: ["sp³, dörtyüzlü", "dsp², kare düzlem", "sp², düzlem üçgen", "d²sp³, oktahedral", "sp, doğrusal"], dogru: 0,
      aciklama: "Cl⁻ zayıf alan ligandıdır; 3d⁸ elektronları çiftleşmeye zorlanmaz, 2 eşleşmemiş elektron kalır. Boş 3d olmadığından 4s ve 4p karışır: sp³, dörtyüzlü. CN⁻ ile sonuç tersine döner.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 2,
      soru: "[Cu(NH₃)₄]²⁺ iyonunun adı nedir?",
      secenekler: ["Tetraaminbakır(II)", "Tetraaminkuprat(II)", "Tetraakuabakır(II)", "Triaminbakır(II)", "Tetraaminbakır(IV)"], dogru: 0,
      aciklama: "NH₃ ligandı \"amin\", dört tane: tetraamin. Kompleks katyon olduğu için kuprat değil bakır denir. NH₃ yüksüz olduğundan Cu +2'dir.",
    },
    {
      kavram: "u17-geometri", tip: "mcq", zorluk: 1,
      soru: "Kare düzlem komplekslerde merkez atomun hibritleşmesi hangisidir?",
      secenekler: ["dsp²", "sp³", "sp²", "d²sp³", "sp"], dogru: 0,
      aciklama: "Bir d, bir s ve iki p orbitali karışır: dört hibrit orbital aynı düzlemde, 90° arayla. sp³ de dört orbital verir ama dörtyüzlüdür.",
    },
    {
      kavram: "u17-geometri", tip: "num", zorluk: 3,
      soru: "Dörtyüzlü [NiCl₄]²⁻ iyonunda kaç eşleşmemiş elektron vardır? (₂₈Ni)",
      bosluklar: [["2"]],
      aciklama: "Ni²⁺: 3d⁸. Beş d orbitaline sekiz elektron: üçü çift, ikisi tek (↑↓ ↑↓ ↑↓ ↑ ↑). 2 eşleşmemiş elektron, paramanyetik.",
    },
    {
      kavram: "u17-geometri", tip: "mcq", zorluk: 2,
      soru: "Koordinasyon sayısı 4 olan bir kompleks hangi iki şekilden birini alabilir?",
      secenekler: ["Dörtyüzlü ya da kare düzlem", "Doğrusal ya da oktahedral", "Düzlem üçgen ya da oktahedral", "Kare düzlem ya da doğrusal", "Dörtyüzlü ya da oktahedral"], dogru: 0,
      aciklama: "Hangisi olacağını metalin d elektron sayısı ve ligandın alan kuvveti belirler: [Ni(CN)₄]²⁻ kare düzlem, [NiCl₄]²⁻ dörtyüzlüdür.",
    },
  ]),

  ...siklardan(17, [
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 3,
      soru: "N₂O doğrusal (N–N–O dizilişli) ama polar bir moleküldür. Molekülleri arasında London kuvvetine ek olarak ne bulunur?",
      secenekler: ["Dipol-dipol etkileşimi", "Hidrojen bağı", "İyonik bağ", "Metalik bağ", "İyon-dipol etkileşimi"], dogru: 0,
      aciklama: "Doğrusal olmak apolar olmaya yetmez: iki uçtaki atom farklı (N ve O), dipoller birbirini götürmez. CO₂'de uçlar aynı olduğu için götürür.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "mcq", zorluk: 2,
      soru: "Halojenlerden hangisinin kaynama noktası en yüksektir?",
      secenekler: ["I₂", "Br₂", "Cl₂", "F₂"], dogru: 0,
      aciklama: "Hepsi apolardır, aralarında yalnız London kuvveti vardır. Elektron sayısı arttıkça bulut daha kolay kutuplanır ve London kuvveti büyür: I₂ en yüksek, F₂ en düşük.",
    },
    {
      kavram: "u7-vsepr", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi polar bir moleküldür?",
      secenekler: ["SO₂", "CO₂", "BF₃", "CCl₄", "N₂"], dogru: 0,
      aciklama: "SO₂'de kükürdün ortaklanmamış çifti molekülü açısal yapar; bağ dipolleri birbirini götürmez. CO₂, BF₃ ve CCl₄'te bağlar polar ama şekil simetriktir.",
    },
    {
      kavram: "u8-etkilesim-turu", tip: "tf", zorluk: 2,
      soru: "CO ve N₂'nin mol kütleleri aynı (28 g/mol) olduğu hâlde CO'nun kaynama noktası biraz daha yüksektir, çünkü CO polardır.",
      dogru: true,
      aciklama: "Doğru. London kuvvetleri yaklaşık eşittir; CO'daki küçük dipol fazladan bir çekim ekler (CO −191,5 °C, N₂ −195,8 °C).",
    },
    {
      kavram: "u8-hidrojen-bagi", tip: "mcq", zorluk: 2,
      soru: "NH₃'ün kaynama noktasının PH₃'ünkinden yüksek olmasının nedeni nedir?",
      secenekler: ["NH₃ molekülleri hidrojen bağı kurar.", "NH₃'ün mol kütlesi daha büyüktür.", "NH₃'te N–H bağları iyoniktir.", "PH₃ molekülünde hiç elektron çifti yoktur."], dogru: 0,
      aciklama: "PH₃ daha ağırdır ama P yeterince elektronegatif değildir, hidrojen bağı kuramaz. NH₃'te H doğrudan N'ye bağlıdır.",
    },
  ]),

  ...siklardan(18, [
    {
      kavram: "u17-yapi", tip: "num", zorluk: 1,
      soru: "[CoCl(NH₃)₅]Cl₂ bileşiğinde kobaltın koordinasyon sayısı kaçtır?",
      bosluklar: [["6"]],
      aciklama: "Yalnız köşeli parantezin içi sayılır: 1 Cl⁻ + 5 NH₃ = 6. Dıştaki iki Cl⁻ metale bağlı değildir.",
    },
    {
      kavram: "u17-yapi", tip: "mcq", zorluk: 2,
      soru: "Werner kuramındaki \"yardımcı valans\" bugün hangi adla anılır?",
      secenekler: ["Koordinasyon sayısı", "Yükseltgenme basamağı", "Atom numarası", "Elektron ilgisi", "Dış küre yükü"], dogru: 0,
      aciklama: "Werner'e göre metalin iki değerliği vardır: **esas valans** yükseltgenme basamağı, **yardımcı valans** koordinasyon sayısıdır. Her kompleks ikisini de taşır.",
    },
    {
      kavram: "u17-yapi", tip: "num", zorluk: 2,
      soru: "[Zn(NH₃)₄]Cl₂ bileşiğinde çinkonun yükseltgenme basamağı kaçtır?",
      bosluklar: [["2", "+2"]],
      aciklama: "NH₃ yüksüz, dışta 2 Cl⁻ var: x + 0 − 2 = 0 → x = +2. Çinko bileşiklerinde hep +2'dir.",
    },
    {
      kavram: "u17-yapi", tip: "mcq", zorluk: 1,
      soru: "Aşağıdaki ligandlardan hangisi çift dişlidir?",
      secenekler: ["Etilendiamin", "Klorür", "Amonyak", "Su", "Siyanür"], dogru: 0,
      aciklama: "Etilendiamin (H₂N–CH₂–CH₂–NH₂) iki azotundan aynı anda bağlanır. Diğerleri metale tek atomla tutunur.",
    },
    {
      kavram: "u17-geometri", tip: "mcq", zorluk: 1,
      soru: "Altı ligandlı bir kompleksin beklenen geometrisi nedir?",
      secenekler: ["Oktahedral", "Tetrahedral", "Kare düzlem", "Doğrusal", "Düzlem üçgen"], dogru: 0,
      aciklama: "Altı ligand birbirinden en uzak duracak biçimde bir sekizyüzlünün köşelerine yerleşir. Tetrahedral ve kare düzlem dört ligandlı komplekslerin şekilleridir.",
    },
  ]),

  ...siklardan(19, [
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-7]]\n\nŞekildeki bileşik aşağıdakilerden hangisiyle izomerdir?",
      secenekler: ["Hekzan", "Pentan", "Heptan", "Siklohekzan", "Hekz-1-en"], dogru: 0,
      aciklama: "4 zincir + 2 dal = 6 karbon, halka ve ikili bağ yok: C₆H₁₄. Hekzan da C₆H₁₄'tür. Siklohekzan ve hekz-1-en C₆H₁₂'dir.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-8]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₆H₈", "C₆H₁₀", "C₆H₆", "C₆H₁₂", "C₆H₁₄"], dogru: 0,
      aciklama: "6 karbon: 14 H'den başla. Bir halka (−2) ve iki ikili bağ (−4): 8 H.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 2,
      soru: "[[G-S18-9]]\n\nŞekildeki bileşiğin bir molekülünde kaç H atomu vardır?",
      bosluklar: [["14"]],
      aciklama: "6 + 1 = 7 karbon, bir halka, ikili bağ yok: 2 · 7 + 2 − 2 = 14. Kapalı formül C₇H₁₄.",
    },
    {
      kavram: "u18-aromatik", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-10]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₁₀H₈", "C₁₀H₁₀", "C₁₀H₁₂", "C₁₂H₁₀", "C₁₂H₁₂"], dogru: 0,
      aciklama: "Ortak kenardaki iki karbon bir kez sayılır: 10 karbon. 22 − 2·(2 halka + 5 ikili bağ) = 8 H. Naftalin, aromatiktir. İkili bağ sayısı 3 olsaydı formül C₁₀H₁₂ olurdu.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-11]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₁₃H₁₂", "C₁₃H₁₈", "C₁₂H₁₀", "C₁₃H₁₄", "C₁₄H₁₄"], dogru: 0,
      aciklama: "6 + 1 + 6 = 13 karbon. 2 halka + 6 ikili bağ: 28 − 16 = 12 H. Halkalardan biri doymuş olsaydı 3 ikili bağ eksilir, C₁₃H₁₈ olurdu.",
    },
  ]),

  ...siklardan(20, [
    {
      kavram: "u7-vsepr", tip: "mcq", zorluk: 2,
      soru: "CO₂'de C=O bağları polar olduğu hâlde molekül neden apolardır?",
      secenekler: ["Zıt yöndeki iki bağ dipolü birbirini götürür.", "Karbon ile oksijen eşit elektronegatiftir.", "Molekülde ortaklanmamış elektron çifti yoktur.", "İkili bağlar hiçbir molekülde polar olmaz."], dogru: 0,
      aciklama: "Doğrusal O=C=O'da iki dipol eşit büyüklükte ve zıt yönlüdür. Molekülün polarlığını bağlar tek başına değil, şekille birlikte belirler.",
    },
    {
      kavram: "u7-vsepr", tip: "mcq", zorluk: 2,
      soru: "Aşağıdaki moleküllerden hangisi açısaldır?",
      secenekler: ["H₂S", "CO₂", "BeCl₂", "HCN", "C₂H₂"], dogru: 0,
      aciklama: "Kükürdün iki ortaklanmamış çifti bağları iter ve H₂S su gibi açısal olur. Diğerlerinde merkez atomun ortaklanmamış çifti yoktur, hepsi doğrusaldır.",
    },
    {
      kavram: "u7-sigma-pi", tip: "num", zorluk: 2,
      soru: "CO₂ molekülünde ____ sigma ve ____ pi bağı vardır.",
      bosluklar: [["2"], ["2"]],
      aciklama: "Her C=O ikili bağı 1 sigma + 1 pi içerir; iki tane C=O vardır.",
    },
    {
      kavram: "u7-hibritlesme", tip: "mcq", zorluk: 2,
      soru: "CO₂'de karbonun hibritleşmesi nedir?",
      secenekler: ["sp", "sp²", "sp³", "dsp²", "sp³d"], dogru: 0,
      aciklama: "Karbonun çevresinde iki elektron bölgesi var (ikili bağ tek bölge sayılır): sp, 180°.",
    },
    {
      kavram: "u7-vsepr", tip: "num", zorluk: 2,
      soru: "CO₂ molekülünde toplam kaç ortaklanmamış elektron çifti vardır?",
      bosluklar: [["4"]],
      aciklama: "Toplam değerlik elektronu 4 + 2·6 = 16. Dört bağ 8 elektron kullanır; kalan 8 elektron 4 çifttir: her oksijende 2, karbonda 0.",
    },
  ]),
];
