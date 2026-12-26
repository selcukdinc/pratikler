// Tonal Armoni'nin ders ve soru şekilleri: her biri kısa yazımla (src/armoni/denetim.ts
// pasajOku) yazılmış kendi pasajımızdır; kitabın nota örnekleri kopyalanmadı. Şekiller
// istemcide porteCizim.ts ile çizilir. `beklenen` alanı şeklin ne gösterdiğini söyler ve
// armoni.test.ts bunu kural denetimiyle sınar: soru "burada paralel 5'li var" diyorsa
// denetim de aynısını bulmalıdır.
//
// Bu dosya saf veridir; istemci ve testler içe aktarır, soru dosyaları aktarmaz.

export type SesAdi = "S" | "A" | "T" | "B";

export interface PasajSecenekleri {
  ton?: string;
  tonEtiketiYok?: boolean;
  olcu?: [number, number];
  tekPorte?: boolean;
  alt?: (string | undefined)[];
  ust?: (string | undefined)[];
  renk?: Record<string, "a" | "b" | "c" | "d" | "soluk">;
  kutu?: number[];
  cizgi?: [number, SesAdi, SesAdi][];
  ciftCizgi?: boolean;
  gizli?: string[];
}

export interface Beklenen {
  // Denetimin bulması gereken kuralların tam kümesi (hata ve uyarılar). Roman
  // rakamları `roma` ile verilirse akor üyeleri de denetlenir.
  kurallar?: string[];
  roma?: string[];
  // Katlama ve eksik beşli uyarıları sayılmasın
  katlamaYok?: boolean;
  // Akorların yapısı: yakin | acik | hatali (komşu sesler arası mesafe hatası)
  yapilar?: ("yakin" | "acik" | "hatali")[];
  // Akordan tanınması gereken roman rakamları (çevrim rakamıyla)
  analiz?: string[];
  // Ardışık ses çiftlerinin hareket türü (iki sesli örneklerde: üst ve alt ses)
  hareketler?: ("duragan" | "egik" | "zit" | "benzer" | "paralel")[];
  // Melodi denetiminin bulması gereken kurallar (roma ile)
  melodi?: string[];
}

export interface PasajTanimi {
  kod: string;
  baslik: string;
  aciklama: string;
  pasaj: string;
  sec: PasajSecenekleri;
  beklenen?: Beklenen;
}

// Ünite 1'in koral parçası (g minör, kendi yazımımız): i iv V i | VI iv V | i6 ii°6 V | i
export const KORAL_G = "G2 D4 G4 Bb4:4, C3 Eb4 G4 C5:4, D3 D4 F#4 A4:4, G2 D4 G4 Bb4:4 | Eb3 Eb4 G4 Bb4:4, C3 Eb4 G4 C5:4, D3 D4 F#4 A4:2 | Bb2 G3 D4 G4:4, C3 A3 C4 Eb4:4, D3 F#3 A3 D4:2 | G2 G3 Bb3 D4:1";
export const KORAL_G_ROMA = ["i", "iv", "V", "i", "VI", "iv", "V", "i6", "ii°6", "V", "i"];

// Ünite 1'in ders koralı (Re majör): I IV V I | vi ii6 V | I
const KORAL_D = "D3 F#4 A4 D5:4, G3 G4 B4 D5:4, A3 E4 A4 C#5:4, D3 F#4 A4 D5:4 | B2 F#4 B4 D5:4, G2 E4 B4 E5:4, A2 E4 A4 C#5:2 | D3 F#4 A4 D5:1";
const KORAL_D_ROMA = ["I", "IV", "V", "I", "vi", "ii6", "V", "I"];

export const PASAJLAR: PasajTanimi[] = [
  // ---------------- Ünite 1: diyatonik akorlar ----------------
  {
    kod: "G-H1-01",
    baslik: "Do majörün diyatonik üçlüleri",
    aciklama: "Do majör dizisinin her basamağına kurulan yedi üçlü ve roman rakamları: I, ii, iii, IV, V, vi, vii°.",
    pasaj: "C4 E4 G4, D4 F4 A4, E4 G4 B4, F4 A4 C5, G4 B4 D5, A4 C5 E5, B4 D5 F5",
    sec: { ton: "C", tekPorte: true, alt: ["I", "ii", "iii", "IV", "V", "vi", "vii°"] },
    beklenen: { analiz: ["I", "ii", "iii", "IV", "V", "vi", "vii°"] },
  },
  {
    kod: "G-H1-02",
    baslik: "La minörün diyatonik üçlüleri",
    aciklama: "La minörde yedinci basamak (Sol) yükseltilince V majör, vii° eksik olur; III ve VI doğal minörden gelir.",
    pasaj: "A3 C4 E4, B3 D4 F4, C4 E4 G4, D4 F4 A4, E4 G#4 B4, F4 A4 C5, G#4 B4 D5",
    sec: { ton: "a", tekPorte: true, alt: ["i", "ii°", "III", "iv", "V", "VI", "vii°"], renk: { "4-A": "a", "6-T": "a" } },
    beklenen: { analiz: ["i", "ii°", "III", "iv", "V", "VI", "vii°"] },
  },
  {
    kod: "G-H1-03",
    baslik: "Sol majörde I, I6 ve I64",
    aciklama: "Aynı tonik akorunun basta kök (Sol), üçlü (Si) ve beşli (Re) ile yazılışı.",
    pasaj: "G2 B3 D4 G4:2, B2 G3 D4 G4:2, D3 B3 D4 G4:2",
    sec: { ton: "G", alt: ["I", "I6", "I64"], renk: { "0-B": "a", "1-B": "a", "2-B": "a" } },
    beklenen: { analiz: ["I", "I6", "I64"] },
  },
  {
    kod: "G-H1-04",
    baslik: "Do majörde dominant yedili ve çevrimleri",
    aciklama: "V7 akoru basta kök, üçlü, beşli ve yedili ile: V7, V65, V43, V42.",
    pasaj: "G2 B3 F4 D5:2, B2 G3 D4 F4:2, D3 G3 B3 F4:2, F3 B3 D4 G4:2",
    sec: { ton: "C", alt: ["V7", "V65", "V43", "V42"], renk: { "0-B": "a", "1-B": "a", "2-B": "a", "3-B": "a" } },
    beklenen: { analiz: ["V7", "V65", "V43", "V42"] },
  },
  {
    kod: "G-H1-05",
    baslik: "Re majörde kısa bir koral ve analizi",
    aciklama: "Üç ölçülük kendi yazdığımız bir koral: I IV V I, vi ii6 V, I.",
    pasaj: KORAL_D,
    sec: { ton: "D", olcu: [4, 4], alt: KORAL_D_ROMA },
    beklenen: { analiz: KORAL_D_ROMA, kurallar: [], roma: KORAL_D_ROMA },
  },
  {
    kod: "G-S1-01",
    baslik: "Re majörde bir akor",
    aciklama: "Basta Mi, tenorda Si, altoda Sol, sopranoda Mi.",
    pasaj: "E3 B3 G4 E5",
    sec: { ton: "D" },
    beklenen: { analiz: ["ii"] },
  },
  {
    kod: "G-S1-02",
    baslik: "Mi minörde bir akor",
    aciklama: "Basta Si, tenorda Fa diyez, altoda Re diyez, sopranoda Si.",
    pasaj: "B2 F#3 D#4 B4",
    sec: { ton: "e" },
    beklenen: { analiz: ["V"] },
  },
  {
    kod: "G-S1-03",
    baslik: "Fa majörde bir akor",
    aciklama: "Basta Re, tenorda Si bemol, altoda Fa, sopranoda Si bemol.",
    pasaj: "D3 Bb3 F4 Bb4",
    sec: { ton: "F" },
    beklenen: { analiz: ["IV6"] },
  },
  {
    kod: "G-S1-04",
    baslik: "Sol majörde bir yedili akor",
    aciklama: "Basta Fa diyez, tenorda La, altoda Re, sopranoda Do.",
    pasaj: "F#3 A3 D4 C5",
    sec: { ton: "G" },
    beklenen: { analiz: ["V65"] },
  },
  {
    kod: "G-S1-05",
    baslik: "Sol minörde numaralı bir koral",
    aciklama: "On bir akorluk koral; akorların üstünde sıra numaraları var.",
    pasaj: KORAL_G,
    sec: { ton: "g", olcu: [4, 4], ust: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"] },
    beklenen: { analiz: KORAL_G_ROMA },
  },
  {
    kod: "G-S1-06",
    baslik: "Si bemol majörde bir akor",
    aciklama: "Basta Sol, tenorda Re, altoda Sol, sopranoda Si bemol.",
    pasaj: "G2 D4 G4 Bb4",
    sec: { ton: "Bb" },
    beklenen: { analiz: ["vi"] },
  },
  {
    kod: "G-S1-07",
    baslik: "Re minörde bir akor",
    aciklama: "Basta Do diyez, tenorda Mi, altoda Sol, sopranoda Mi.",
    pasaj: "C#3 E3 G3 E4",
    sec: { ton: "d" },
    beklenen: { analiz: ["vii°"] },
  },

  // ---------------- Ünite 2: melodik çizgi ----------------
  {
    kod: "G-H2-01",
    baslik: "Akor dizisine uyan bir melodi",
    aciklama: "Sol majörde I IV V I vi ii V I dizisine yazılmış, çoğunlukla adımla ilerleyen, tepe noktası Si olan ve 7→1 ile biten bir melodi.",
    pasaj: "D4:4, E4:4, F#4:4, G4:4 | B4:4, A4:4, F#4:4 | G4:2.",
    sec: { ton: "G", tekPorte: true, olcu: [4, 4], alt: ["I", "IV", "V", "I", "vi", "ii", "V", "I"], renk: { "4-S": "a" } },
    beklenen: { roma: ["I", "IV", "V", "I", "vi", "ii", "V", "I"], melodi: [] },
  },
  {
    kod: "G-H2-02",
    baslik: "Kusurlu bir melodi",
    aciklama: "La minörde bir melodi: Mi'den Fa'ya 7'li sıçrama, Fa'dan Sol diyeze artık 2'li, iki kez gelen tepe noktası, ardı ardına büyük sıçramalar ve toniğe sıçrayarak kapanış.",
    pasaj: "A4:4, C5:4, E5:4, F4:4 | G#4:4, A4:4, E5:4, E4:4 | A4:1",
    sec: { ton: "a", tekPorte: true, olcu: [4, 4], alt: ["i", "i", "i", "iv", "V", "i", "i", "V", "i"], renk: { "3-S": "b", "4-S": "b", "2-S": "d", "6-S": "d", "8-S": "b" } },
    beklenen: { roma: ["i", "i", "i", "iv", "V", "i", "i", "V", "i"], melodi: ["artik-aralik", "tepe", "son-adim", "sicrama-sonrasi", "yedili-sicrama"] },
  },
  {
    kod: "G-S2-01",
    baslik: "Re minörde numaralı bir melodi",
    aciklama: "Yedi notalı bir melodi; notaların üstünde sıra numaraları var.",
    pasaj: "D5:4, A4:4, Bb4:4, C#5:4 | D5:4, E5:4, D5:2",
    sec: { ton: "d", tekPorte: true, olcu: [4, 4], ust: ["1", "2", "3", "4", "5", "6", "7"] },
    beklenen: { roma: ["i", "i", "VI", "V", "i", "V", "i"], melodi: ["artik-aralik"] },
  },
  {
    kod: "G-S2-02",
    baslik: "Fa majörde bir melodi",
    aciklama: "Sekiz notalı bir melodi; en yüksek nota Re.",
    pasaj: "F4:4, A4:4, D5:4, C5:4 | D5:4, Bb4:4, G4:4, F4:4",
    sec: { ton: "F", tekPorte: true, olcu: [4, 4], ust: ["1", "2", "3", "4", "5", "6", "7", "8"] },
    beklenen: { roma: ["I", "I", "vi", "I", "vi", "IV", "ii", "I"], melodi: ["tepe"] },
  },
  {
    kod: "G-S2-03",
    baslik: "Do majörde akor dizisine yazılmış melodi",
    aciklama: "I IV V I ii V I dizisine yazılmış yedi notalı melodi; altında roman rakamları, üstünde sıra numaraları var.",
    pasaj: "E4:4, F4:4, G4:4, E4:4 | C4:4, D4:4, C4:2",
    sec: { ton: "C", tekPorte: true, olcu: [4, 4], alt: ["I", "IV", "V", "I", "ii", "V", "I"], ust: ["1", "2", "3", "4", "5", "6", "7"] },
    beklenen: { roma: ["I", "IV", "V", "I", "ii", "V", "I"], melodi: ["akor-disi"] },
  },
  {
    kod: "G-S2-04",
    baslik: "Sol majörde bir melodinin sonu",
    aciklama: "Son dört nota: Si, Sol, La ve Re.",
    pasaj: "B4:4, G4:4, A4:4, D5:4",
    sec: { ton: "G", tekPorte: true, alt: ["I", "I", "V", "V"] },
    beklenen: { roma: ["I", "I", "V", "V"], melodi: ["son-nota"] },
  },

  // ---------------- Ünite 3: ses aralıkları, geçişme, örtüşme ----------------
  {
    kod: "G-H3-01",
    baslik: "Dört sesin ses aralıkları",
    aciklama: "Soprano Do4-Sol5, alto Sol3-Re5, tenor Do3-Sol4, bas Mi2-Do4.",
    pasaj: "- - - C4, - - - G5 | - - G3 -, - - D5 - | - C3 - -, - G4 - - | E2 - - -, C4 - - -",
    sec: { ust: ["S", "S", "A", "A", "T", "T", "B", "B"], ciftCizgi: true },
  },
  {
    kod: "G-H3-02",
    baslik: "Geçişme",
    aciklama: "Do majör tonik akorunda tenor (Mi4) altonun (Do4) üstüne çıkmış.",
    pasaj: "C3 E4 C4 G4",
    sec: { ton: "C", renk: { "0-T": "b", "0-A": "b" } },
    beklenen: { kurallar: ["gecisme"] },
  },
  {
    kod: "G-H3-03",
    baslik: "Örtüşme",
    aciklama: "Tenor Sol3'ten Sol4'e çıkıyor ve altonun bir önceki notasını (Mi4) aşıyor; aynı akorda geçişme yok.",
    pasaj: "C3 G3 E4 C5:2, G2 G4 B4 D5:2",
    sec: { ton: "C", alt: ["I", "V"], renk: { "1-T": "b", "0-A": "d" } },
    beklenen: { kurallar: ["ortusme"], roma: ["I", "V"] },
  },
  {
    kod: "G-S3-01",
    baslik: "Mi bemol majörde bir akor",
    aciklama: "Basta Mi bemol, tenorda Sol, altoda Mi bemol, sopranoda Si bemol.",
    pasaj: "Eb3 G3 Eb4 Bb4",
    sec: { ton: "Eb" },
    beklenen: { kurallar: [], yapilar: ["acik"] },
  },
  {
    kod: "G-S3-02",
    baslik: "La majörde bir akor",
    aciklama: "Basta La, tenorda Mi, altoda Mi, sopranoda Do diyez; alto Mi5'te.",
    pasaj: "A2 E4 E5 C#5",
    sec: { ton: "A" },
    beklenen: { kurallar: ["aralik-disi", "gecisme"] },
  },
  {
    kod: "G-S3-03",
    baslik: "Re majörde bir akor",
    aciklama: "Basta Re2, tenorda La3, altoda Fa diyez4, sopranoda Re5.",
    pasaj: "D2 A3 F#4 D5",
    sec: { ton: "D" },
    beklenen: { kurallar: ["aralik-disi"] },
  },
  {
    kod: "G-S3-04",
    baslik: "Fa majörde iki akor",
    aciklama: "I'den V'ye iki akor: bas Fa3'ten Do3'e, tenor La3'ten Sol3'e, alto Fa4'ten Mi4'e iner, soprano Do5'te kalır.",
    pasaj: "F3 A3 F4 C5:2, C3 G3 E4 C5:2",
    sec: { ton: "F", alt: ["I", "V"] },
    beklenen: { kurallar: [], roma: ["I", "V"] },
  },
  {
    kod: "G-S3-05",
    baslik: "Sol majörde iki akor",
    aciklama: "I'den IV'e iki akor: tenor Re3'ten Do4'e çıkıyor.",
    pasaj: "G2 D3 B3 G4:2, C3 C4 E4 G4:2",
    sec: { ton: "G", alt: ["I", "IV"] },
    beklenen: { kurallar: ["ortusme"], roma: ["I", "IV"] },
  },
  {
    kod: "G-S3-06",
    baslik: "Do majörde bir akor",
    aciklama: "Basta Do3, tenorda Sol3, altoda Sol4, sopranoda Mi4.",
    pasaj: "C3 G3 G4 E4",
    sec: { ton: "C" },
    beklenen: { kurallar: ["gecisme"] },
  },

  // ---------------- Ünite 4: yakın ve açık yapı ----------------
  {
    kod: "G-H4-01",
    baslik: "Aynı akor yakın ve açık yapıda",
    aciklama: "Do majör tonik akoru: solda yakın yapı (soprano-tenor arası 5'li), sağda açık yapı (soprano-tenor arası 11'li).",
    pasaj: "C3 C4 E4 G4:2, C3 G3 E4 C5:2",
    sec: { ton: "C", ust: ["yakın", "açık"] },
    beklenen: { kurallar: [], yapilar: ["yakin", "acik"] },
  },
  {
    kod: "G-H4-02",
    baslik: "Soprano ile alto arası oktavdan geniş",
    aciklama: "Do majör tonik akorunda soprano Sol5, alto Mi4: aralarında 13'lü var.",
    pasaj: "C3 C4 E4 G5",
    sec: { ton: "C", renk: { "0-S": "b", "0-A": "b" } },
    beklenen: { kurallar: ["genis-aralik"], yapilar: ["hatali"] },
  },
  {
    kod: "G-H4-03",
    baslik: "Soprano ve bas verilince alto ile tenor",
    aciklama: "Sol majörde IV: soprano Mi5, bas Do3. Solda yakın yapıda (alto Do5, tenor Sol4), sağda açık yapıda (alto Sol4, tenor Do4) doldurulmuş.",
    pasaj: "C3 G4 C5 E5:2, C3 C4 G4 E5:2",
    sec: { ton: "G", alt: ["IV", "IV"], ust: ["yakın", "açık"], renk: { "0-A": "a", "0-T": "a", "1-A": "a", "1-T": "a" } },
    beklenen: { kurallar: [], roma: ["IV", "IV"], yapilar: ["yakin", "acik"] },
  },
  {
    kod: "G-H4-04",
    baslik: "Doldurma alıştırması",
    aciklama: "Re minörde iv: soprano Si bemol4, bas Sol2; alto ve tenor boş.",
    pasaj: "G2 D3 G3 Bb4",
    sec: { ton: "d", alt: ["iv"], gizli: ["0-A", "0-T"] },
  },
  {
    kod: "G-S4-01",
    baslik: "Beş akor: a, b, c, d, e",
    aciklama: "Do majör tonik akorunun beş dizilişi.",
    pasaj: "C3 E4 G4 C5 | C3 G3 E4 C5 | C3 C4 E4 G5 | E3 G3 C4 E4 | C3 G3 E4 G4",
    sec: { ton: "C", ust: ["a", "b", "c", "d", "e"], ciftCizgi: true },
    beklenen: { yapilar: ["yakin", "acik", "hatali", "yakin", "acik"] },
  },
  {
    kod: "G-S4-02",
    baslik: "Mi minörde doldurulmuş iv",
    aciklama: "Soprano Do5 ve bas La2 verilmiş; alto Mi4, tenor La3 yazılmış.",
    pasaj: "A2 A3 E4 C5",
    sec: { ton: "e", alt: ["iv"], renk: { "0-A": "a", "0-T": "a" } },
    beklenen: { kurallar: [], roma: ["iv"], yapilar: ["acik"] },
  },
  {
    kod: "G-S4-03",
    baslik: "Si bemol majörde doldurulmuş vi",
    aciklama: "Soprano Re5 ve bas Sol2 verilmiş; alto Re4, tenor Sol3 yazılmış.",
    pasaj: "G2 G3 D4 D5",
    sec: { ton: "Bb", alt: ["vi"], renk: { "0-A": "a", "0-T": "a" } },
    beklenen: { kurallar: ["eksik-ucu"], roma: ["vi"] },
  },
  {
    kod: "G-S4-04",
    baslik: "Si minörde doldurulmuş V",
    aciklama: "Soprano Fa diyez5 ve bas Fa diyez2 verilmiş; alto La diyez4, tenor La diyez3 yazılmış.",
    pasaj: "F#2 A#3 A#4 F#5",
    sec: { ton: "b", alt: ["V"], renk: { "0-A": "a", "0-T": "a" } },
    beklenen: { kurallar: ["yeden-katlama", "eksik-besli"], roma: ["V"] },
  },
  {
    kod: "G-S4-05",
    baslik: "La majörde doldurulmuş ii",
    aciklama: "Soprano Si4 ve bas Si2 verilmiş; alto Re4, tenor Fa diyez3 yazılmış.",
    pasaj: "B2 F#3 D4 B4",
    sec: { ton: "A", alt: ["ii"], renk: { "0-A": "a", "0-T": "a" } },
    beklenen: { kurallar: [], roma: ["ii"], yapilar: ["acik"] },
  },

  // ---------------- Ünite 5: hareket türleri ve paralel 5'li/8'liler ----------------
  {
    kod: "G-H5-01",
    baslik: "Beş hareket türü",
    aciklama: "İki ses arasında: a durağan (ikisi de yerinde), b eğik (biri yerinde), c zıt (ters yönler), d benzer (aynı yön, farklı aralık), e paralel (aynı yön, aynı aralık).",
    pasaj: "G4 B4:2, G4 B4:2 | G4 B4:2, G4 D5:2 | G4 B4:2, F#4 C5:2 | G4 B4:2, A4 D5:2 | G4 B4:2, A4 C5:2",
    sec: { ton: "G", tekPorte: true, ciftCizgi: true, ust: ["a", "", "b", "", "c", "", "d", "", "e", ""] },
    beklenen: { hareketler: ["duragan", "egik", "zit", "benzer", "paralel"] },
  },
  {
    kod: "G-H5-02",
    baslik: "Paralel 5'li ve paralel 8'li",
    aciklama: "Do majörde I'den ii'ye: bas ile tenor Do-Sol'den Re-La'ya paralel 5'li, bas ile soprano Do'dan Re'ye paralel 8'li yapıyor.",
    pasaj: "C3 G3 E4 C5:2, D3 A3 F4 D5:2",
    sec: { ton: "C", alt: ["I", "ii"], cizgi: [[0, "T", "B"], [0, "S", "B"]], renk: { "0-T": "b", "1-T": "b", "0-S": "b", "1-S": "b", "0-B": "b", "1-B": "b" } },
    beklenen: { kurallar: ["paralel-5", "paralel-8"], roma: ["I", "ii"] },
  },
  {
    kod: "G-H5-03",
    baslik: "Aynı geçiş, düzeltilmiş",
    aciklama: "Üst üç ses basa zıt yönde aşağı iner: tenor Sol3'ten Fa3'e, alto Mi4'ten Re4'e, soprano Do5'ten La4'e.",
    pasaj: "C3 G3 E4 C5:2, D3 F3 D4 A4:2",
    sec: { ton: "C", alt: ["I", "ii"] },
    beklenen: { kurallar: [], roma: ["I", "ii"] },
  },
  {
    kod: "G-H5-04",
    baslik: "Zıt hareketle ardışık 5'li",
    aciklama: "Do majörde I'den V'ye: bas Do3'ten Sol2'ye iner, tenor Sol3'ten Re4'e çıkar; aralık tam 5'liden tam 12'liye (yine 5'li) geçer.",
    pasaj: "C3 G3 E4 C5:2, G2 D4 G4 B4:2",
    sec: { ton: "C", alt: ["I", "V"], cizgi: [[0, "T", "B"]], renk: { "0-T": "b", "1-T": "b", "0-B": "b", "1-B": "b" } },
    beklenen: { kurallar: ["zit-5"], roma: ["I", "V"] },
  },
  {
    kod: "G-H5-05",
    baslik: "Gizli 5'li",
    aciklama: "Do majörde IV'ten V'ye: soprano Fa4'ten Re4'e sıçrarken bas da aşağı iner ve dış sesler tam 5'liye (12'li) varır.",
    pasaj: "F3 A3 C4 F4:2, G2 G3 B3 D4:2",
    sec: { ton: "C", alt: ["IV", "V"], renk: { "1-S": "d", "1-B": "d" } },
    beklenen: { kurallar: ["gizli-5"], roma: ["IV", "V"] },
  },
  {
    kod: "G-H5-06",
    baslik: "Kusur sayılmayanlar",
    aciklama: "a: soprano ile bas aynı notalarda kalır (durağan 8'li). b: alto ile soprano tam 5'liden eksik 5'liye iner. c: alto ile soprano paralel 3'lü yapar.",
    pasaj: "C3 G3 E4 C5:2, C3 G3 E4 C5:2 | C3 E3 C4 G4:2, G2 D3 B3 F4:2 | C3 C4 E4 G4:2, F3 C4 F4 A4:2",
    sec: { ton: "C", ciftCizgi: true, ust: ["a", "", "b", "", "c", ""], alt: ["I", "I", "I", "V7", "I", "IV"] },
    beklenen: { kurallar: [], katlamaYok: true },
  },
  {
    kod: "G-S5-01",
    baslik: "İki sesli bir geçiş",
    aciklama: "Üst ses Re5'ten Mi5'e, alt ses Si4'ten Sol4'e.",
    pasaj: "B4 D5:2, G4 E5:2",
    sec: { ton: "G", tekPorte: true },
    beklenen: { hareketler: ["zit"] },
  },
  {
    kod: "G-S5-02",
    baslik: "İki sesli bir geçiş",
    aciklama: "Üst ses La4'ten Re5'e, alt ses Fa4'ten Sol4'e.",
    pasaj: "F4 A4:2, G4 D5:2",
    sec: { ton: "F", tekPorte: true },
    beklenen: { hareketler: ["benzer"] },
  },
  {
    kod: "G-S5-03",
    baslik: "Re majörde iki akor",
    aciklama: "I'den V'ye iki akor.",
    pasaj: "D3 A3 D4 F#4:2, A2 E3 C#4 A4:2",
    sec: { ton: "D", alt: ["I", "V"] },
    beklenen: { kurallar: ["paralel-5"], roma: ["I", "V"] },
  },
  {
    kod: "G-S5-04",
    baslik: "Fa majörde iki akor",
    aciklama: "IV'ten V'ye iki akor.",
    pasaj: "Bb2 F3 D4 Bb4:2, C3 G3 E4 C5:2",
    sec: { ton: "F", alt: ["IV", "V"] },
    beklenen: { kurallar: ["paralel-5", "paralel-8"], roma: ["IV", "V"] },
  },
  {
    kod: "G-S5-05",
    baslik: "La minörde iki akor",
    aciklama: "i'den V'ye iki akor.",
    pasaj: "A2 E4 A4 C5:2, E3 E4 G#4 B4:2",
    sec: { ton: "a", alt: ["i", "V"] },
    beklenen: { kurallar: [], roma: ["i", "V"] },
  },
  {
    kod: "G-S5-06",
    baslik: "Sol majörde iki akor",
    aciklama: "I'den V'ye iki akor.",
    pasaj: "G2 D4 G4 B4:2, D3 D4 F#4 D5:2",
    sec: { ton: "G", alt: ["I", "V"] },
    beklenen: { kurallar: ["gizli-8"], roma: ["I", "V"] },
  },
  {
    kod: "G-S5-07",
    baslik: "Do majörde iki akor",
    aciklama: "I'den V'ye iki akor.",
    pasaj: "C3 C4 E4 G4:2, G2 B3 G4 D5:2",
    sec: { ton: "C", alt: ["I", "V"] },
    beklenen: { kurallar: ["zit-5"], roma: ["I", "V"] },
  },
];

export const pasajBul = (kod: string) => PASAJLAR.find((p) => p.kod === kod);
