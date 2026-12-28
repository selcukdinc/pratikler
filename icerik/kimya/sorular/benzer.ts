// "Benzerini çöz" kartları için yazılan sorular (istemci/benzer.ts): her biri dersteki
// bir "Kendini dene" sorusuyla aynı mantıkta, ama onda bulunmayan bir tuzak taşır.
import type { Soru } from "../../tipler.ts";
import { hBul } from "./h-bul.ts";
import { turet } from "./yardimci.ts";

export const benzer: Soru[] = [
  ...turet(4, "km-kuantum", "u4-de-broglie", [
    {
      id: "km-bz-debroglie-hiz", tip: "mcq", zorluk: 2,
      soru: "Bir elektronun hızı iki katına çıkarılırsa De Broglie dalga boyu nasıl değişir?",
      secenekler: ["Yarıya iner", "İki katına çıkar", "Dörtte birine iner", "Değişmez"], dogru: 0,
      aciklama: "λ = h / (m · v) bağıntısında hız paydadadır ve kuvveti 1'dir.\n---\nh ve m aynı kalır. v yerine 2v yaz: λ' = h / (m · 2v) = **λ / 2**.\n---\n\"Dörtte bir\", hızın karesiyle değişen kinetik enerjiyle karıştırınca bulunur; burada kare yoktur.",
    },
  ]),
  ...turet(7, "km-kimyasal-bag", "u7-bag-turu", [
    {
      id: "km-bz-peroksit", tip: "mcq", zorluk: 2,
      soru: "Hidrojen peroksit (H–O–O–H) molekülünde iki oksijen **arasındaki** bağın türü nedir?",
      secenekler: ["Apolar kovalent bağ", "Polar kovalent bağ", "İyonik bağ", "Hidrojen bağı", "Metalik bağ"], dogru: 0,
      aciklama: "Bağın türüne, molekülün adına değil **bağın iki ucundaki atomlara** bakarak karar ver.\n---\nİki uç da oksijen: ikisi de ametal → kovalent.\n---\nElektronegatiflikleri aynı, elektronlar eşit paylaşılır → **apolar kovalent**. Aynı moleküldeki O–H bağları ise polardır: bir molekülde iki tür bağ birlikte bulunabilir.",
    },
  ]),
  ...turet(8, "km-katilar", "u8-birim-hucre", [
    {
      id: "km-bz-hucre-kenar", tip: "mcq", zorluk: 2,
      soru: "Mol kütlesi ve birim hücresindeki tanecik sayısı aynı olan iki kübik katıdan ikincisinin birim hücre kenarı birincinin 2 katıdır. İkincinin yoğunluğu birincinin kaç katıdır?",
      secenekler: ["1/8", "1/2", "1/4", "2", "8"], dogru: 0,
      aciklama: "Yoğunluk $d = \\dfrac{M_A \\cdot n}{N \\cdot a^3}$. Değişen yalnız a'dır.\n---\nPaydada a değil $a^3$ var, çünkü küpün **hacmi** gerekir: $(2a)^3 = 8a^3$.\n---\nKütle aynı, hacim 8 katı → yoğunluk **1/8**. Kenarı 2 kat görüp yoğunluğa yarısı demek bu sorunun tuzağıdır.",
    },
  ]),
  ...turet(11, "km-asit-baz", "u11-asit-baz-tanim", [
    {
      id: "km-bz-su-baz", tip: "mcq", zorluk: 2,
      soru: "HCl + H₂O → H₃O⁺ + Cl⁻ tepkimesinde H₂O'nun görevi nedir?",
      secenekler: ["Brønsted bazı", "Brønsted asidi", "Yalnız çözücü", "Lewis asidi", "Oksit iyonu vericisi"], dogru: 0,
      aciklama: "Suyun başına ne geldiğine bak: tepkimeden önce H₂O, sonra H₃O⁺.\n---\nBir H ve bir artı yük kazanmış: proton (H⁺) **almış**. Proton alan maddeye Brønsted **bazı** denir. HCl protonu verdiği için asittir.\n---\nNH₃'ün yanında ise su proton verir ve asit olur. Suyun görevi sabit değildir, karşısındakine bağlıdır.",
    },
    {
      id: "km-bz-lewis-baz", tip: "mcq", zorluk: 2,
      soru: "BF₃ + NH₃ → F₃B–NH₃ tepkimesinde NH₃'ün görevi nedir?",
      secenekler: ["Lewis bazı", "Lewis asidi", "Brønsted asidi", "Brønsted bazı", "Oksit iyonu alıcısı"], dogru: 0,
      aciklama: "Ortada el değiştiren bir proton yok; NH₃'ün üç H'si de yerinde duruyor. Brønsted tanımı burada işe yaramaz.\n---\nYeni kurulan B–N bağının iki elektronu nereden geldi? Azotun ortaklanmamış çiftinden.\n---\nElektron çifti **veren** madde Lewis bazıdır: NH₃. Çifti alan BF₃ ise Lewis asididir.",
    },
  ]),
  ...turet(11, "km-asit-baz", "u11-sert-yumusak", [
    {
      id: "km-bz-yumusak-cift", tip: "mcq", zorluk: 2,
      soru: "\"Sert sertle, yumuşak yumuşakla\" ilkesine göre Ag⁺ hangi iyonla en kararlı etkileşimi kurar?",
      secenekler: ["I⁻", "F⁻", "OH⁻", "SO₄²⁻", "CO₃²⁻"], dogru: 0,
      aciklama: "Önce katyonu sınıflandır: Ag⁺ büyük, düşük yüklü ve kolay kutuplanır → **yumuşak asit**.\n---\nÖyleyse yumuşak baz aranır. F⁻, OH⁻, SO₄²⁻ ve CO₃²⁻ metale F ya da O ile bağlanan **sert** bazlardır.\n---\nI⁻ büyük ve kolay kutuplanır: **yumuşak baz**. AgI'nin suda çok az çözünmesi bu uyumun sonucudur.",
    },
  ]),
  ...turet(14, "km-derisim", "u14-molarite", [
    {
      id: "km-bz-h2so4-ml", tip: "num", zorluk: 2,
      soru: "49 g H₂SO₄ suda çözülüp hacim 250 mL'ye tamamlanıyor. Çözelti kaç molardır? (H: 1, S: 32, O: 16 g/mol)",
      bosluklar: [["2"]],
      aciklama: "Bu kez mol kütlesi verilmedi, önce onu bul.\n---\n**Mol kütlesi:** 2 · 1 + 32 + 4 · 16 = **98 g/mol**.\n---\n**Mol:** 49 / 98 = **0,5 mol**. **Hacim:** 250 mL = **0,25 L**.\n---\n**Derişim:** 0,5 / 0,25 = **2 mol/L**.",
    },
    {
      id: "km-bz-iyon-derisimi", tip: "num", zorluk: 3,
      soru: "0,1 mol MgCl₂ suda tamamen çözünüp hacim 500 mL'ye tamamlanıyor. Çözeltideki Cl⁻ iyonu derişimi kaç mol/L'dir?",
      bosluklar: [["0.4"]],
      aciklama: "Soru tuzun değil, **iyonun** derişimini istiyor.\n---\n**Tuz:** V = 0,5 L → 0,1 / 0,5 = 0,2 mol/L MgCl₂.\n---\n**Ayrışma:** MgCl₂ → Mg²⁺ + 2 Cl⁻. Her birim MgCl₂ **iki** Cl⁻ verir.\n---\n2 · 0,2 = **0,4 mol/L** Cl⁻. 0,2'de kalmak bu sorunun tuzağıdır.",
    },
  ]),
  ...turet(18, "km-hidrokarbon", "u18-hidrokarbon", [
    {
      id: "km-bz-metilsiklopenten", tip: "mcq", zorluk: 2,
      soru: "[[G-S18-12]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₆H₁₀", "C₅H₈", "C₆H₁₂", "C₆H₈", "C₅H₁₀"], dogru: 0,
      aciklama: hBul({
        sekil: "G-S18-25", c: 6, karbon: "Beşgende 5 köşe, yukarı çıkan çizginin boş ucunda 1 karbon daha var.", halka: 1, halkaNerede: "Beşgen kapalı bir çevrimdir:",
        ikili: 1, ikiliNerede: "Çift çizgi yalnız alt kenarda var:", saglama: "1 tane CH₃ + 3 tane CH + 2 tane CH₂ = 3 + 3 + 4",
        son: "Tuzak daldaydı: yalnız halkanın köşelerini sayan C₅H₈ bulur. Dışarı çıkan her çizginin ucu da bir karbondur.",
      }),
    },
    {
      id: "km-bz-siklohekzanon", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-13]]\n\nŞekildeki bileşiğin kapalı formülü nedir?",
      secenekler: ["C₆H₁₀O", "C₆H₁₂O", "C₇H₁₀O", "C₆H₈O", "C₇H₁₂O"], dogru: 0,
      aciklama: hBul({
        sekil: "G-S18-26", c: 6, karbon: "Altıgende 6 köşe var. Yukarı çıkan çizginin ucunda **O yazdığı için** orası karbon değildir.", halka: 1, halkaNerede: "Altıgen kapalı bir çevrimdir:",
        ikili: 1, ikiliNerede: "Halkada çift çizgi yok ama C=O da bir ikili bağdır:", saglama: "5 tane CH₂, oksijene bağlı karbonda H yok = 10 + 0", o: 1,
        son: "İki tuzak vardı: harfle yazılan ucu karbon saymak (C₇) ve C=O'yu ikili bağdan saymamak (H₁₂).",
      }),
    },
  ]),
  ...turet(18, "km-hidrokarbon", "u18-adlandirma", [
    {
      id: "km-bz-bukuk-zincir", tip: "mcq", zorluk: 3,
      soru: "[[G-S18-14]]\n\nŞekildeki bileşiğin IUPAC adı nedir?",
      secenekler: ["3-metilhekzan", "2-etilpentan", "4-metilhekzan", "2-metilhekzan", "4-etilpentan"], dogru: 0,
      aciklama: "Ana zincir en **uzun** zincirdir, en düz görünen değil. Kâğıtta köşe dönebilir.\n---\n**Zinciri ara.** Yatay sıra 5 karbon. Yukarı çıkan 2 karbonlu koldan başlayıp sağ uca gidersen: 2 + 4 = **6 karbon** → hekzan.\n---\n**Dal.** Bu zincirin dışında kalan tek karbon, en soldaki uçtur: bir **metil**.\n---\n**Numara.** Koldan sayınca metil 3. karbonda, öteki uçtan sayınca 4. karbondadır. Küçüğü seçilir: **3-metilhekzan**. \"2-etilpentan\" yatay sırayı ana zincir sanınca bulunur.",
    },
    {
      id: "km-bz-etilhekzan", tip: "mcq", zorluk: 3,
      soru: "\"2-etilhekzan\" adı hatalıdır. Bileşiğin doğru adı nedir?",
      secenekler: ["3-metilheptan", "2-metilheptan", "3-etilhekzan", "5-etilhekzan", "Oktan"], dogru: 0,
      aciklama: "Adın dediğini çiz: 6 karbonlu zincir, 2. karbonunda 2 karbonlu bir kol.\n---\n**Daha uzun zincir var mı?** Kolun ucundan başla: 2 karbon + zincirin 2-6. karbonları (5 karbon) = **7 karbon** → heptan.\n---\nDışarıda eski 1. karbon kaldı: bir metil. Yeni sayımda kolun iki karbonu 1 ve 2, bağlandığı karbon **3** olur: **3-metilheptan**.\n---\nKural: adında \"1-metil\" ya da \"2-etil\" geçen açık zincirli alkanda ana zincir kısa seçilmiştir.",
    },
  ]),
];
