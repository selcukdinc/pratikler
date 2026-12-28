// 2025 finalinin her şıkkından türetilmiş birer soru: 20 soru × 5 şık = 100 soru.
// Kimlik km-t25-<soru><şık>; her soru, kaynağındaki şıkkın dayandığı bilgiyi sınar.
import type { Soru } from "../../tipler.ts";
import { hBul } from "./h-bul.ts";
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
      aciklama: "–COO– grubu bir **ester** demektir. Ad iki parçadan oluşur; parçaları **zincirdeki oksijen** ayırır.\n---\n**1. parça: zincirdeki O'nun öteki yanındaki grup.** Sağda, C=O'suz tarafta 2 karbon var: **etil**.\n---\n**2. parça: C=O'nun bulunduğu taraf.** C=O karbonunun kendisi de sayılır: 1 + 1 = 2 karbon → **etanoat**.\n---\nSonuç **etil etanoat**. Taraflar karışırsa metil propanoat bulunur; ikisi de C₄H₈O₂ olduğu için formül seni uyarmaz, C=O'nun yerine bak.",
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
      aciklama: "Yarı açık formülde her grubun H'si yazılıdır; grupları tek tek topla.\n---\nCH₃ (3) + CH₂ (2) + COO (0) + CH₃ (3) = **8 H**.\n---\n**Sağlama.** 4 karbon en çok 2 · 4 + 2 = 10 H taşır. Bir C=O 2 H eksiltir: 10 − 2 = 8 ✓. Kapalı formül C₄H₈O₂.",
    },
  ]),

  ...siklardan(2, [
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 1,
      soru: "Açık zincirli, bir tane ikili bağ içeren yedi karbonlu bir alkende kaç H atomu vardır?",
      bosluklar: [["14"]],
      aciklama: "H sayısını, aynı karbon sayılı **alkandan** başlayarak bul.\n---\n**En çok kaç H olabilirdi?** 7 karbonlu alkanda her karbon 2 H, iki uç birer H daha taşır: 2 · 7 + 2 = **16 H** (C₇H₁₆).\n---\n**Eksilen.** Bir ikili bağ için iki komşu karbon birer H bırakır: 16 − 2 = **14 H** → C₇H₁₄. Açık zincirli, tek ikili bağlı alkenlerin genel formülü CₙH₂ₙ bu yüzden böyledir.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "Kapalı formülü C₅H₈ olan bir bileşik aşağıdakilerden hangisi **olamaz**?",
      secenekler: ["Tek halkalı bir alkan", "Tek halkalı bir alken", "Açık zincirli bir alkin", "Açık zincirli bir dien"], dogru: 0,
      aciklama: "Soru, formülün hangi yapılara **izin verdiğini** soruyor. Önce kaç H eksik, onu bul.\n---\n**Eksik H.** 5 karbonlu alkan C₅H₁₂'dir (2 · 5 + 2 = 12). C₅H₈'de 12 − 8 = **4 H eksik**.\n---\n**4 H'yi ne eksiltir?** Halka 2, ikili bağ 2, üçlü bağ 4 H eksiltir:\n\n- Halka + ikili bağ (halkalı alken): 2 + 2 = 4 ✓\n- Üçlü bağ (alkin): 4 ✓\n- İki ikili bağ (dien): 2 + 2 = 4 ✓\n- Yalnız halka (halkalı alkan): 2 ✗ → formülü C₅H₁₀ olurdu.",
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
      aciklama: "Doymamışlık derecesi, molekülün alkana göre kaç **çift H** eksik olduğudur. Her halka 1, her pi bağı 1 sayılır.\n---\n**Alkanla karşılaştır.** 5 karbonlu alkanda 2 · 5 + 2 = **12 H** vardır. Siklopentadiende 6 H var: **6 H eksik**.\n---\n**İkiye böl.** Halka da ikili bağ da 2 H eksilttiği için 6 / 2 = **3**.\n---\n**Adla sağla.** **Siklo** → 1 halka, **dien** → 2 ikili bağ (2 pi). 1 + 2 = 3 ✓",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "**Altı** karbonlu, halkalı bir dialkenin kapalı formülü nedir?",
      secenekler: ["C₆H₈", "C₆H₆", "C₆H₁₀", "C₆H₁₂", "C₆H₁₄"], dogru: 0,
      aciklama: "Adı parçala: **halkalı** → 1 halka, **dialken** → 2 ikili bağ.\n---\n**En çok H.** 6 karbonlu alkan: 2 · 6 + 2 = **14 H**.\n---\n**Eksilenler.** Halka kapanırken iki uçtan birer H gider (−2). Her ikili bağda iki komşu karbon birer H bırakır (2 · 2 = −4).\n---\n14 − 2 − 4 = **8 H** → **C₆H₈**. Beş karbonlu olanda aynı hesap 12 − 6 = 6 verir: C₅H₆.",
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
      aciklama: "Her çizgi grubunu ayrı ayrı çevir: tekli = 1 σ, üçlü = 1 σ + 2 π.\n---\n**C–H bağları:** iki tane tekli → 2 σ.\n---\n**C≡C bağı:** ilk bağ σ, öteki ikisi π → 1 σ + 2 π.\n---\nToplam **3 σ, 2 π**.",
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
      aciklama: "σ sayısı, birbirine bağlı **atom çifti** sayısıdır: ikili de olsa her çiftte tek σ bulunur.\n---\n**C–H:** dört çift → 4 σ.\n---\n**C=C:** bir çift → 1 σ (ikinci bağ π'dir).\n---\n4 + 1 = **5 σ**, ayrıca 1 π.",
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
      aciklama: "Adlandırmada sıra hep aynı: **zincir, numara, dallar**.\n---\n**Zincir.** Her köşe ve uç bir karbondur. Soldan sağa 6 karbon: hekzan. –OH olduğu için sonek -ol.\n---\n**Numara.** İki uçtan da say; –OH'ye küçük numarayı veren uç kazanır. Soldan 2, sağdan 5 → **soldan** say: hekzan-2-ol.\n---\n**Dal.** Aşağı inen çizginin ucu bir CH₃'tür ve aynı sayımda 3. karbondadır: **3-metilhekzan-2-ol**. Sağdan sayılsaydı 4-metilhekzan-5-ol çıkardı; –OH'nin numarası büyük olduğu için yanlıştır.",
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
      aciklama: "Adın her parçası karbon sayısını söyler.\n---\n**Ana zincir:** heptan → 7 karbon.\n\n**Dallar:** trimetil → üç tane CH₃ → 3 karbon.\n\n**diol:** iki –OH; karbon eklemez.\n---\n7 + 3 = **10 karbon**. Molekülde halka ve ikili bağ yok: H = 2 · 10 + 2 = 22. Kapalı formül C₁₀H₂₂O₂.",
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
      aciklama: "Önce formüle bakıp molekülde ikili bağ ya da halka olabilir mi, ona karar ver.\n---\n**Eksik H var mı?** 3 karbon en çok 2 · 3 + 2 = **8 H** taşır; oksijen bu sayıyı değiştirmez, çünkü iki bağlı O iki atomun arasına girer, H eksiltmez. C₃H₈O'da 8 H var: **eksik yok**.\n---\n**Sonuç.** Eksik H yoksa ikili bağ, yani C=O da olamaz. C=O taşıyan sınıflar elenir. Tek oksijen ya –OH içindedir (**alkol**, propanoller) ya da iki karbonun arasındadır (**eter**, metoksietan).",
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 2,
      soru: "Doymamışlık derecesi C₃H₈O için ____, C₄H₈O₂ için ____ olur.",
      bosluklar: [["0"], ["1"]],
      aciklama: "Derece = (en çok H − eldeki H) / 2. En çok H = 2C + 2'dir ve **oksijen hesaba girmez**.\n---\n**C₃H₈O:** en çok 2 · 3 + 2 = 8 H, elde 8 H. (8 − 8) / 2 = **0** → halka da ikili bağ da yok.\n---\n**C₄H₈O₂:** en çok 2 · 4 + 2 = 10 H, elde 8 H. (10 − 8) / 2 = **1** → bir halka ya da bir ikili bağ, örneğin esterdeki C=O.",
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
      aciklama: "Ortaklanmamış çift = (değerlik elektronu − bağlara giden elektron) / 2.\n---\n**Değerlik elektronu.** Fosfor 5A grubundadır: 5.\n---\n**Bağlar.** Üç Br ile üç tekli bağ kurar, her bağa kendinden 1 elektron verir: 3.\n---\n(5 − 3) / 2 = **1 çift**. Şekli üçgen piramit yapan bu çifttir.",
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
      aciklama: "Hibritleşme, merkez atomun çevresindeki **elektron bölgesi** sayısından bulunur.\n---\n**Bağlar.** As, üç F'ye bağlı → 3 bölge.\n---\n**Ortaklanmamış çift.** As 5A grubunda: 5 elektronun 3'ü bağlarda, kalan 2 elektron 1 çift → 1 bölge.\n---\n3 + 1 = 4 bölge → dört hibrit orbital → **sp³**. Çifti unutup 3 sayarsan sp² bulursun.",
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
      aciklama: "Derişim sana **mol** verir, soru **gram** ister. Aradaki köprü mol kütlesidir.\n---\n**Mol:** M = n / V olduğundan n = M · V = 0,5 mol/L · 2 L = **1 mol**.\n---\n**Kütle:** m = n · mol kütlesi = 1 mol · 40 g/mol = **40 g**.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "40 g NaOH suda çözülüp hacim 500 mL'ye tamamlanıyor. Çözelti kaç molardır? (NaOH: 40 g/mol)",
      bosluklar: [["2"]],
      aciklama: "M = n / V. Önce molü, sonra **litre** cinsinden hacmi bul.\n---\n**Mol:** n = m / mol kütlesi = 40 g / 40 g/mol = **1 mol**.\n---\n**Hacim:** 500 mL / 1000 = **0,5 L**. Molarite litreyle tanımlıdır; mL ile bölersen sonuç 1000 kat küçük çıkar.\n---\n**Derişim:** M = 1 mol / 0,5 L = **2 mol/L**. 1 L'de 1 mol olsaydı 1 M olurdu; hacim yarıya inince derişim iki katına çıktı.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "20 g NaOH ile 0,25 M'lık en fazla kaç litre çözelti hazırlanabilir? (NaOH: 40 g/mol)",
      bosluklar: [["2"]],
      aciklama: "Bilinmeyen bu kez hacim: M = n / V bağıntısından V = n / M.\n---\n**Mol:** 20 g / 40 g/mol = **0,5 mol**.\n---\n**Hacim:** V = 0,5 mol / 0,25 mol/L = **2 L**. Sağlama: 2 L · 0,25 mol/L = 0,5 mol ✓",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "2 g NaOH ile hazırlanan 100 mL çözelti kaç molardır? (NaOH: 40 g/mol)",
      bosluklar: [["0.5"]],
      aciklama: "Önce gramı mole, mL'yi litreye çevir.\n---\n**Mol:** 2 g / 40 g/mol = **0,05 mol**.\n---\n**Hacim:** 100 mL = **0,1 L**.\n---\n**Derişim:** 0,05 / 0,1 = **0,5 mol/L**.",
    },
    {
      kavram: "u14-molarite", tip: "num", zorluk: 2,
      soru: "2 M'lık 50 mL NaOH çözeltisi suyla 200 mL'ye seyreltiliyor. Yeni derişim kaç M olur?",
      bosluklar: [["0.5"]],
      aciklama: "Su eklemek çözünen NaOH miktarını değiştirmez; yalnız hacim büyür.\n---\n**Mol aynı kalır:** M₁ · V₁ = M₂ · V₂. İki yanda aynı birim kullanıldığı için mL'yi çevirmeye gerek yok.\n---\n2 · 50 = M₂ · 200 → M₂ = 100 / 200 = **0,5 M**. Hacim 4 katına çıktı, derişim 4'te 1'e indi ✓",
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
      aciklama: "Bileşik yüksüzdür: bütün yüklerin toplamı 0 olmalıdır.\n---\n**Bilinen yükler.** Dışta 4 tane K⁺ → +4. İçte 6 tane CN⁻ → −6. Demire x de.\n---\n**Denklem.** 4 + x − 6 = 0 → **x = +2**. Bu yüzden adı potasyum hekzasiyanoferrat(II)'dir.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 2,
      soru: "K₂[PtCl₄] bileşiğinin adı nedir?",
      secenekler: ["Potasyum tetrakloroplatinat(II)", "Potasyum tetrakloroplatin(II)", "Dipotasyum kloroplatinat(IV)", "Potasyum tetrakloroplatinat(IV)", "Fosfor tetrakloroplatinat(II)"], dogru: 0,
      aciklama: "Adı üç parçada kur: dıştaki katyon, ligandlar, metal ve yükü.\n---\n**Dış küre:** K⁺ → potasyum. İki tane olması söylenmez; yükten anlaşılır. (P değil K: P fosfordur.)\n---\n**Ligandlar:** dört Cl⁻ → tetrakloro.\n---\n**Metalin yükü:** 2·(+1) + x + 4·(−1) = 0 → x = +2.\n---\n**Metalin adı:** iç küre [PtCl₄]²⁻ eksi yüklü, yani anyon. Anyonda metal \"-at\" eki alır: platinat(II). Sonuç: **potasyum tetrakloroplatinat(II)**.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 2,
      soru: "K₃[Fe(CN)₆] bileşiğinin adı nedir?",
      secenekler: ["Potasyum hekzasiyanoferrat(III)", "Potasyum hekzasiyanoferrat(II)", "Potasyum hekzasiyanodemir(III)", "Potasyum trisiyanoferrat(III)", "Potasyum hekzasiyanoferrat(VI)"], dogru: 0,
      aciklama: "Önce demirin yükünü, sonra adı bul.\n---\n**Yük:** 3·(+1) + x + 6·(−1) = 0 → x = **+3**.\n---\n**Ligandlar:** altı CN⁻ → hekzasiyano. **Metal:** iç küre [Fe(CN)₆]³⁻ anyon olduğu için demir değil **ferrat**.\n---\nSonuç: potasyum hekzasiyanoferrat(III). Dışta üç yerine **dört** K olsaydı yük +2 çıkar, ad ferrat(II) olurdu.",
    },
    {
      kavram: "u17-adlandirma", tip: "mcq", zorluk: 3,
      soru: "Tetraamindiklorokobalt(III) klorür bileşiğinin formülü nedir?",
      secenekler: ["[Co(NH₃)₄Cl₂]Cl", "[Co(NH₃)₄Cl₃]", "[Co(NH₃)₄]Cl₃", "K[Co(NH₃)₄Cl₂]", "[Co(NH₃)₄Cl₂]Cl₂"], dogru: 0,
      aciklama: "Addan formüle giderken önce köşeli parantezin içini kur.\n---\n**Adı oku.** Tetraamin → 4 NH₃, dikloro → 2 Cl⁻, kobalt(III) → Co³⁺. İç küre: Co(NH₃)₄Cl₂.\n---\n**İç kürenin yükü.** +3 + 4·0 + 2·(−1) = **+1** → [Co(NH₃)₄Cl₂]⁺. Adda \"-at\" eki olmaması da bunun katyon olduğunu söylüyor.\n---\n**Dış küre.** +1'i dengelemek için bir Cl⁻ yeter: **[Co(NH₃)₄Cl₂]Cl**. Addaki sondaki \"klorür\" bu dıştaki iyondur, içteki iki Cl ligand olarak \"kloro\" diye söylendi.",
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
      aciklama: "Koordinasyon sayısı, metale bağlanan ligandların değil **atomların** sayısıdır.\n---\n**Diş sayısı.** Etilendiamin H₂N–CH₂–CH₂–NH₂ iki azotundan birden tutunur: her \"en\" 2 bağ kurar.\n---\n2 ligand · 2 diş = **4**. Yalnız ligand sayısına bakan 2 bulur; sorunun tuzağı budur.",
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
      aciklama: "π elektronu saymak, ikili bağ saymaktır.\n---\nHer ikili bağ 1 σ + 1 π içerir ve π bağında **2 elektron** vardır. 5 ikili bağ → 5 · 2 = **10 π elektronu**.\n---\n**Hückel sınaması.** 4n + 2 = 10 → 4n = 8 → n = 2. n tam sayı çıktığı için kurala uyar; naftalin aromatiktir.",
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
      aciklama: "Önce adı oku, sonra H say.\n---\n**Adı parçala: siklo + hekz + an.**\n\n- **siklo:** karbonlar halka kurmuş. Yazmasaydı açık zincir olurdu.\n- **hekz:** 6 karbon.\n- **-an:** karbonlar arasında yalnız tekli bağ var. **-en** olsaydı bir ikili, **-in** olsaydı bir üçlü bağ olurdu.\n---\n**Siklohekzanın H sayısı.** 6 karbonlu açık zincir en çok 2 · 6 + 2 = 14 H taşır. Halka kapanırken iki uçtaki karbonlar birbirine tutunmak için birer H bırakır: 14 − 2 = 12 → **C₆H₁₂**.\n---\n**Şıkları aynı şekilde oku.** İkili bağ 2, üçlü bağ 4 H eksiltir:\n\n- Hekz-1-en: açık zincir, bir ikili bağ (1. karbondan başlıyor), 14 − 2 = 12 → **C₆H₁₂** ✓\n- Hekzan: açık zincir, hepsi tekli, eksilme yok → C₆H₁₄\n- Hekz-1-in: açık zincir, bir üçlü bağ, 14 − 4 → C₆H₁₀\n- Siklohekzen: halka ve bir ikili bağ, 14 − 2 − 2 → C₆H₁₀\n- Benzen: özel ad; halka ve üç ikili bağ, 14 − 2 − 6 → C₆H₆\n---\nDemek ki aynı formül hem doymuş hem doymamış bir bileşiğe ait olabilir. \"Siklo\" sözcüğü bu yüzden önemlidir.",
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
      aciklama: "Halkanın kendisi 2 H eksiltir. Önce onu düş, kalan eksikliğe bak.\n---\n**8 karbonlu alkan:** 2 · 8 + 2 = 18 H. **Tek halka:** 18 − 2 = 16 H, yani doymuş halka C₈H₁₆ olurdu.\n---\nElimizde 14 H var: 16 − 14 = **2 H daha eksik**. 2 H eksilten tek şey **bir ikili bağdır** (siklookten). Üçlü bağ 4 H eksiltirdi.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "Aşağıdakilerden hangisi bromlu suyun rengini katılma tepkimesiyle giderir?",
      secenekler: ["Dek-1-en", "Dekan", "Siklodekan", "Siklohekzan", "Oktan"], dogru: 0,
      aciklama: "Br₂ ikili bağa katılır ve renk kaybolur. Adı **-en** ile biten tek şık dek-1-en: 10 karbon, bir ikili bağ. Ötekiler **-an** ile bitiyor, bağları hep tekli. Doymuş hidrokarbonlar bu katılmayı vermez.",
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi doymuş bir hidrokarbondur?",
      secenekler: ["Siklobütan", "Eten", "Etin", "Benzen", "Siklohekzen"], dogru: 0,
      aciklama: "Doymuş, yalnız tekli bağ demektir; bunu adın sonundaki **-an** söyler. Siklobütan C₄H₈: **siklo** halka, **büt** 4 karbon, **-an** hepsi tekli. Eten ve siklohekzende ikili (-en), etinde üçlü (-in) bağ vardır; benzen özel addır, üç ikili bağ taşır. Halkalı olmak doymamış olmak demek değildir.",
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
      aciklama: "Soruda verilen **paramanyetik** sözcüğü asıl ipucudur: eşleşmemiş elektron var.\n---\n**Ni²⁺ dizilimi.** Ni: [Ar] 4s² 3d⁸. Önce 4s elektronları gider → Ni²⁺: [Ar] 3d⁸, yani ↑↓ ↑↓ ↑↓ ↑ ↑.\n---\n**Ligand.** Cl⁻ zayıf alan ligandıdır, son iki elektronu çiftleşmeye zorlayamaz. Beş d orbitalinin hepsinde elektron kalır: **boş 3d yok**.\n---\n**Hibritleşme.** Dört ligand için dört boş orbital gerekir: 4s + üç 4p → **sp³**, dörtyüzlü. CN⁻ ise elektronları çiftleştirir, bir 3d boşalır ve dsp², kare düzlem olur.",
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
      aciklama: "Önce iyonun d elektronlarını say, sonra orbitallere dağıt.\n---\n**Dizilim.** Ni (28): [Ar] 4s² 3d⁸. +2 yüklenirken 4s'teki iki elektron gider: **3d⁸**.\n---\n**Dağıt.** Beş orbitale önce birer tane (5 elektron), kalan 3 elektron çiftleşir: ↑↓ ↑↓ ↑↓ ↑ ↑.\n---\nTek kalan **2** elektron → paramanyetik. Cl⁻ zayıf ligand olduğu için bu ikisi eşleşmez.",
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
      aciklama: "Metale bağlı olanlar köşeli parantezin **içindedir**.\n---\n**İçeriyi say.** 1 Cl⁻ + 5 NH₃; ikisi de tek dişli → 1 + 5 = **6**.\n---\n**Dıştakiler sayılmaz.** Sondaki Cl₂ iki ayrı Cl⁻ iyonudur; yalnız yükü dengeler, metale bağlı değildir.",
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
      aciklama: "Toplam yük sıfırdır; ligandın yüksüz olup olmadığına dikkat et.\n---\n**Yükler.** NH₃ nötr bir moleküldür → 4 · 0 = 0. Dışta 2 Cl⁻ → −2.\n---\nx + 0 − 2 = 0 → **x = +2**. Çinko bileşiklerinde hep +2'dir.",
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
      aciklama: hBul({
        sekil: "G-S18-20", c: 6, karbon: "Zincirde 4, aşağı ve yukarı çıkan dallarda 2 karbon var.", halka: 0, ikili: 0,
        saglama: "4 tane CH₃ + 2 tane CH = 12 + 2",
        son: "**İzomer**, kapalı formülü aynı olan farklı bileşik demektir. Hekzan da C₆H₁₄'tür. Siklohekzan (bir halka) ve hekz-1-en (bir ikili bağ) 2 H eksik olduğu için C₆H₁₂'dir.",
      }),
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-8]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₆H₈", "C₆H₁₀", "C₆H₆", "C₆H₁₂", "C₆H₁₄"], dogru: 0,
      aciklama: hBul({
        sekil: "G-S18-21", c: 6, karbon: "Altıgenin 6 köşesi var, dışarı çıkan dal yok.", halka: 1, halkaNerede: "Altıgen kapalı bir çevrimdir:",
        ikili: 2, ikiliNerede: "Çift çizgi iki kenarda var, sol üstte ve sağda:", saglama: "4 tane CH + 2 tane CH₂ = 4 + 4",
      }),
    },
    {
      kavram: "u18-hidrokarbon", tip: "num", zorluk: 2,
      soru: "[[G-S18-9]]\n\nŞekildeki bileşiğin bir molekülünde kaç H atomu vardır?",
      bosluklar: [["14"]],
      aciklama: hBul({
        sekil: "G-S18-22", c: 7, karbon: "Halkada 6 köşe, yukarı çıkan çizginin boş ucunda 1 karbon daha var.", halka: 1, halkaNerede: "Altıgen kapalı bir çevrimdir:", ikili: 0,
        saglama: "1 tane CH₃ + 1 tane CH + 5 tane CH₂ = 3 + 1 + 10",
      }),
    },
    {
      kavram: "u18-aromatik", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-10]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₁₀H₈", "C₁₀H₁₀", "C₁₀H₁₂", "C₁₂H₁₀", "C₁₂H₁₂"], dogru: 0,
      aciklama: hBul({
        sekil: "G-S18-23", c: 10, karbon: "İki altıgen 12 köşe eder ama ortak kenarın 2 köşesi iki halkaya da aittir, bir kez sayılır: 12 − 2.", halka: 2, halkaNerede: "Yan yana iki kapalı çevrim var:",
        ikili: 5, ikiliNerede: "Çift çizgileri tek tek say:", saglama: "8 tane CH, ortak kenardaki 2 karbonda H yok = 8 + 0",
        son: "Bu bileşik naftalindir ve aromatiktir. İkili bağ sayısı 3 olsaydı 4 H daha fazla olur, formül C₁₀H₁₂ çıkardı.",
      }),
    },
    {
      kavram: "u18-hidrokarbon", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-11]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₁₃H₁₂", "C₁₃H₁₈", "C₁₂H₁₀", "C₁₃H₁₄", "C₁₄H₁₄"], dogru: 0,
      aciklama: hBul({
        sekil: "G-S18-24", c: 13, karbon: "Her halkada 6, aradaki köprünün köşesinde 1 karbon var: 6 + 1 + 6.", halka: 2, halkaNerede: "Köprünün iki yanında birer kapalı çevrim var:",
        ikili: 6, ikiliNerede: "Her halkada üçer çift çizgi var:", saglama: "10 tane CH + 1 tane CH₂, köprünün bağlandığı 2 karbonda H yok = 10 + 2",
        son: "Halkalardan biri doymuş olsaydı 3 ikili bağ eksilir, 6 H artar ve formül C₁₃H₁₈ olurdu.",
      }),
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
      aciklama: "Yapıyı yaz: O=C=O.\n---\nHer C=O ikili bağı **1 σ + 1 π** içerir.\n---\nİki tane C=O var: 2 · 1 = **2 σ**, 2 · 1 = **2 π**.",
    },
    {
      kavram: "u7-hibritlesme", tip: "mcq", zorluk: 2,
      soru: "CO₂'de karbonun hibritleşmesi nedir?",
      secenekler: ["sp", "sp²", "sp³", "dsp²", "sp³d"], dogru: 0,
      aciklama: "Elektron bölgesi say: ikili bağ da **tek** bölgedir.\n---\nO=C=O'da karbonun iki yanında birer ikili bağ var → 2 bölge.\n---\n**Ortaklanmamış çift.** Karbon 4A grubunda, dört elektronunun dördü de bağlarda → 0.\n---\n2 bölge → **sp**, 180°, doğrusal.",
    },
    {
      kavram: "u7-vsepr", tip: "num", zorluk: 2,
      soru: "CO₂ molekülünde toplam kaç ortaklanmamış elektron çifti vardır?",
      bosluklar: [["4"]],
      aciklama: "Bütün değerlik elektronlarını say, bağlarda kullanılanları çıkar.\n---\n**Toplam.** C 4, her O 6: 4 + 2 · 6 = **16 elektron**.\n---\n**Bağlar.** İki ikili bağ = 4 bağ çifti = 8 elektron.\n---\nKalan 16 − 8 = 8 elektron = **4 çift**. Hepsi oksijenlerde, ikişer tane; karbonda hiç yok.",
    },
  ]),
];
