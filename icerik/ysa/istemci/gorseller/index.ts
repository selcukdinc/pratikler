// Yapay Sinir Ağları şekilleri. Hepsi ders için yeniden çizildi; G-S kodluları
// sorulardaki şemalardır.
import type { Gorsel } from "../../../../src/gorseller/tip";
import { cizgi, kutu, ok, satirlar, yazi, yol, type Nokta } from "../../../dsp/istemci/gorseller/cizim";
import { eksen, fonksiyon, gosterge } from "../../../dsp/istemci/gorseller/grafik";
import { sigmoid } from "../../hesap";
import { PERCEPTRON_BAS, SOM_BAS } from "../etkilesim/mantik";
import { perceptronCiz, yarismaCiz } from "./etkilesimli";
import { bag, bagYazi, daire, eleman, hat, R } from "./ortak";

const noktali = (v: number) => String(v).replace("-", "−");

// Katman katman tam bağlı ağ: her katmanın eleman konumları
const tamBag = (a: Nokta[], b: Nokta[], cls = "g-bag") => a.flatMap((p) => b.map((q) => bag(p, q, cls))).join("");
const sutun = (x: number, ys: number[]): Nokta[] => ys.map((y) => [x, y]);

const kapiGrafigi = (x: number, ad: string, dolu: boolean[], dogru: (e: ReturnType<typeof eksen>) => string) => {
  const e = eksen({ x, y: 60, w: 110, h: 110, x0: -0.4, x1: 1.4, y0: -0.4, y1: 1.4, xTik: [0, 1], yTik: [0, 1], sifirdan: false });
  const n: Nokta[] = [[0, 0], [0, 1], [1, 0], [1, 1]];
  return e.s + dogru(e) + n.map(([a, b], i) => daire(e.X(a), e.Y(b), 6, dolu[i] ? "g-uc" : "g-kutu")).join("") + yazi(x + 55, 28, ad, "g-kalin");
};

// 2-2-2 ağının sabit yerleşimi (final sorusu)
const F = { x: sutun(60, [50, 230]), a: sutun(235, [90, 190]), c: sutun(410, [90, 190]) };

const XOR = { g: sutun(55, [55, 145, 235]), a: sutun(230, [80, 170]), b: [230, 262] as Nokta, c: [405, 125] as Nokta };

export const GORSELLER: Gorsel[] = [
  {
    kod: "G-H1-01",
    baslik: "Yapay zekâ, makine öğrenmesi ve YSA",
    aciklama: "İç içe kutular: en dışta yapay zekâ, içinde ayrı bir kutu olarak uzman sistemler ve makine öğrenmesi, makine öğrenmesinin içinde yapay sinir ağları.",
    en: 480,
    boy: 220,
    icerik:
      kutu(10, 10, 460, 200, "g-kutu") + yazi(26, 32, "Yapay zekâ", "g-kalin", "start") +
      kutu(26, 60, 150, 130, "g-bant-1") + yazi(101, 86, "Uzman sistemler", "g-kucuk g-kalin") + satirlar(101, 118, ["kuralı", "insan yazar"], "g-kucuk") +
      kutu(194, 60, 260, 130, "g-bant-2") + yazi(210, 80, "Makine öğrenmesi", "g-kucuk g-kalin", "start") +
      kutu(214, 100, 220, 76, "g-bant-3") + yazi(324, 122, "Yapay sinir ağları", "g-kucuk g-kalin") + yazi(324, 150, "kural ağırlıklarda, örneklerden", "g-mini"),
  },
  {
    kod: "G-H1-02",
    baslik: "YSA'nın dönüm noktaları",
    aciklama: "Zaman çizgisi: 1940'lar McCulloch-Pitts, 1949 Hebb, 1958 Perceptron, 1960'lar delta kuralı, 1969 XOR eleştirisi ve duraklama, 1982 Hopfield, 1986 geri yayılım. 1969 ile 1982 arası duraklama olarak işaretli.",
    en: 600,
    boy: 170,
    icerik: (() => {
      const X = (yil: number) => 40 + ((yil - 1943) / 45) * 530;
      const o: [number, string, string, boolean][] = [
        [1943, "1940'lar", "McCulloch-Pitts", true], [1949, "1949", "Hebb", false], [1958, "1958", "Perceptron", true], [1962, "1960'lar", "delta kuralı", false],
        [1969, "1969", "XOR eleştirisi", true], [1982, "1982", "Hopfield", false], [1986, "1986", "geri yayılım", true],
      ];
      return (
        kutu(X(1969), 76, X(1982) - X(1969), 18, "g-hata") + yazi((X(1969) + X(1982)) / 2, 85, "duraklama", "g-mini") +
        ok([[20, 85], [X(1969), 85]]).replace(/<polygon[^>]*>/, "") + ok([[X(1982), 85], [590, 85]]) +
        o.map(([y, yil, ad, ust]) => {
          const hiza = y === 1943 ? "start" : y === 1986 ? "end" : "middle";
          const tx = y === 1943 ? 14 : y === 1986 ? 592 : X(y);
          return daire(X(y), 85, 5, "g-uc") + cizgi([[X(y), ust ? 52 : 90], [X(y), ust ? 80 : 118]], "g-bag") + yazi(tx, ust ? 24 : 128, yil, "g-kucuk g-kalin", hiza) + yazi(tx, ust ? 41 : 146, ad, "g-mini", hiza);
        }).join("")
      );
    })(),
  },
  {
    kod: "G-H2-01",
    baslik: "Biyolojik sinir hücresi",
    aciklama: "Solda dentritler, ortada soma (hücre gövdesi), sağa uzanan akson ve ucunda sinapslar. Altlarında yapay hücredeki karşılıkları: girdiler, transfer fonksiyonu, çıkış, ağırlıklar.",
    en: 520,
    boy: 230,
    icerik:
      [[30, 40], [18, 85], [30, 140]].map(([x, y]) => yol(`M${x},${y} Q70,${y} 112,90`, "g-cizgi")).join("") +
      yol("M68,52 L50,66 L30,68 M68,126 L48,114 L28,114", "g-cizgi") +
      daire(140, 90, 34, "g-dolu") + daire(140, 90, 10, "g-kutu") +
      cizgi([[174, 90], [390, 90]], "g-yol") +
      yol("M390,90 Q425,90 450,50 M390,90 Q430,90 462,90 M390,90 Q425,90 450,132", "g-cizgi") +
      daire(453, 47, 6, "g-uyari") + daire(468, 90, 6, "g-uyari") + daire(453, 135, 6, "g-uyari") +
      yazi(50, 170, "dentrit", "g-kalin g-kucuk") + yazi(50, 190, "girdiler", "g-mini g-soluk") +
      yazi(155, 170, "soma (hücre gövdesi)", "g-kalin g-kucuk") + yazi(155, 190, "transfer fonksiyonu", "g-mini g-soluk") +
      yazi(300, 170, "akson", "g-kalin g-kucuk") + yazi(300, 190, "çıkış", "g-mini g-soluk") +
      yazi(450, 170, "sinaps", "g-kalin g-kucuk") + yazi(450, 190, "ağırlıklar", "g-mini g-soluk") +
      ok([[230, 74], [320, 74]], "g-bag") + yazi(275, 60, "sinyal", "g-mini"),
  },
  {
    kod: "G-H2-02",
    baslik: "Yapay sinir hücresinin yapısı",
    aciklama: "x1, x2, xn girişleri w1, w2, wn ağırlıklarıyla ve sabit 1 girişi b ağırlığıyla toplama fonksiyonuna gider; NET aktivasyon fonksiyonundan geçip y çıkışını verir.",
    en: 520,
    boy: 240,
    icerik: (() => {
      const g: [string, string, number][] = [["x1", "w1", 40], ["x2", "w2", 90], ["xn", "wn", 150], ["1", "b", 205]];
      const t: Nokta = [240, 110];
      return (
        g.map(([x, w, y]) => bag([40, y], t, "g-cizgi", "g-uc", R, 32) + eleman(40, y, x, x === "1" ? "g-sabit" : "g-io") + bagYazi([40, y], t, 0.45, w)).join("") +
        yazi(40, 120, "⋮") + eleman(...t, "Σ", "g-dolu", 32) + ok([[272, 110], [334, 110]]) + yazi(303, 96, "NET", "g-mini") +
        kutu(336, 80, 76, 60, "g-dolu") + yol("M348,128 C372,128 370,92 400,92", "g-seri-a") + ok([[412, 110], [474, 110]]) + yazi(490, 110, "y", "g-kalin") +
        yazi(40, 14, "girişler", "g-mini g-soluk") + yazi(148, 14, "ağırlıklar", "g-mini g-soluk") + yazi(240, 58, "toplama", "g-mini g-soluk") + yazi(374, 58, "aktivasyon", "g-mini g-soluk") + yazi(490, 58, "çıkış", "g-mini g-soluk")
      );
    })(),
  },
  {
    kod: "G-H2-03",
    baslik: "Dört aktivasyon fonksiyonu",
    aciklama: "Dört grafik. Adım: eşikte 0'dan 1'e sıçrar. Eşik değer: 0 ile 1 arasında eğimli, dışında düz. Sigmoid: 0'dan 1'e yumuşak S. Tanjant hiperbolik: −1'den 1'e yumuşak S.",
    en: 560,
    boy: 350,
    icerik: (() => {
      const cizim = (i: number, ad: string, f: (v: number) => number, y0: number) => {
        const e = eksen({ x: 40 + (i % 2) * 280, y: 50 + Math.floor(i / 2) * 165, w: 210, h: 90, x0: -4, x1: 4, y0, y1: 1.1, xTik: [-4, 4], yTik: y0 < -1 ? [-1, 1] : [1], sifirdan: true });
        return e.s + fonksiyon(e, f, "g-seri-a", 400) + yazi(40 + (i % 2) * 280, 20 + Math.floor(i / 2) * 165, ad, "g-kucuk g-kalin", "start");
      };
      return (
        cizim(0, "Adım (eşik 0)", (v) => (v > 0 ? 1 : 0), -0.1) +
        cizim(1, "Eşik değer", (v) => Math.max(0, Math.min(1, v)), -0.1) +
        cizim(2, "Sigmoid", sigmoid, -0.1) +
        cizim(3, "Tanjant hiperbolik", Math.tanh, -1.1)
      );
    })(),
  },
  {
    kod: "G-H3-01",
    baslik: "Giriş, ara ve çıkış katmanı",
    aciklama: "3 giriş, 4 ara ve 2 çıkış elemanlı tam bağlı ağ.",
    en: 480,
    boy: 260,
    icerik: (() => {
      const g = sutun(80, [75, 135, 195]), a = sutun(240, [55, 110, 165, 220]), c = sutun(400, [100, 170]);
      return (
        tamBag(g, a) + tamBag(a, c) + g.map(([x, y], i) => eleman(x, y, `x${i + 1}`, "g-io")).join("") + a.map(([x, y]) => eleman(x, y, "", "g-dolu")).join("") + c.map(([x, y], i) => eleman(x, y, `y${i + 1}`)).join("") +
        yazi(80, 16, "giriş katmanı", "g-kucuk g-kalin") + yazi(240, 16, "ara (gizli) katman", "g-kucuk g-kalin") + yazi(400, 16, "çıkış katmanı", "g-kucuk g-kalin")
      );
    })(),
  },
  {
    kod: "G-H3-02",
    baslik: "İleri ve geri beslemeli ağ",
    aciklama: "Solda ileri beslemeli ağ: oklar yalnızca sağa. Sağda geri beslemeli ağ: çıkıştan ara katmana ve ara elemandan kendine dönen kırmızı oklar var.",
    en: 520,
    boy: 220,
    icerik: (() => {
      const ag = (x: number) => {
        const g = sutun(x, [80, 150]), a = sutun(x + 95, [80, 150]), c: Nokta[] = [[x + 190, 115]];
        return tamBag(g, a) + tamBag(a, c) + [...g, ...a, ...c].map(([p, q]) => eleman(p, q)).join("");
      };
      return (
        ag(35) + ag(290) + yazi(130, 20, "İleri beslemeli", "g-kucuk g-kalin") + yazi(385, 20, "Geri beslemeli", "g-kucuk g-kalin") +
        ok([[480, 134], [480, 196], [385, 196], [385, 170]], "g-cizgi g-renk-b-cizgi", "g-renk-b") +
        ok([[372, 67], [360, 44], [410, 44], [398, 65]], "g-cizgi g-renk-b-cizgi", "g-renk-b")
      );
    })(),
  },
  {
    kod: "G-H3-03",
    baslik: "Eğitim döngüsü",
    aciklama: "Örneği göster, ileri hesapla, beklenen çıktıyla karşılaştır. Hata kabul edilir düzeydeyse bitir ve test et; değilse ağırlıkları değiştirip yeni örneğe dön.",
    en: 560,
    boy: 190,
    icerik: (() => {
      const k = (x: number, y: number, s: string[], cls = "g-kutu") => kutu(x, y, 112, 46, cls) + satirlar(x + 56, y + 23 - (s.length - 1) * 8, s, "g-kucuk");
      return (
        k(10, 30, ["örneği göster"], "g-io") + ok([[122, 53], [148, 53]]) + k(150, 30, ["ileri hesapla"]) + ok([[262, 53], [288, 53]]) + k(290, 30, ["beklenenle", "karşılaştır"]) +
        ok([[402, 53], [440, 53]], "g-cizgi g-renk-c-cizgi", "g-renk-c") + k(442, 30, ["eğitim bitti,", "test et"], "g-dolu") + yazi(421, 40, "küçük", "g-mini") +
        ok([[346, 76], [346, 126]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(354, 100, "hata büyük", "g-mini", "start") + k(290, 128, ["ağırlıkları", "değiştir"], "g-hata") + ok([[290, 151], [66, 151], [66, 78]])
      );
    })(),
  },
  {
    kod: "G-S3-1",
    baslik: "Karşılıklı bağlı iki işlem elemanı",
    aciklama: "İki işlem elemanının her biri dışarıdan bir girdi alır; birinci elemanın çıktısı ikincinin, ikincinin çıktısı birincinin girdisidir.",
    en: 480,
    boy: 190,
    icerik:
      ok([[50, 55], [180, 55]]) + yazi(38, 55, "x1", "", "end") + ok([[50, 135], [180, 135]]) + yazi(38, 135, "x2", "", "end") +
      eleman(206, 55, "1", "g-kutu", 25) + eleman(206, 135, "2", "g-kutu", 25) +
      ok([[231, 55], [420, 55]]) + yazi(432, 55, "y1", "", "start") + ok([[231, 135], [420, 135]]) + yazi(432, 135, "y2", "", "start") +
      ok([[300, 55], [300, 82], [150, 104], [150, 126], [181, 126]]) + ok([[340, 135], [340, 100], [150, 84], [150, 64], [181, 64]]),
  },
  {
    kod: "G-H4-01",
    baslik: "Perceptron eğitimi",
    aciklama: "AND, OR ya da XOR için dört nokta ve perceptronun karar doğrusu. Dolu nokta hedefi 1, boş nokta hedefi 0 olan örnektir; o anki ağırlıklarla yanlış bilinen nokta kırmızı halkalıdır.",
    en: 480,
    boy: 300,
    icerik: perceptronCiz("or", PERCEPTRON_BAS),
    etkilesim: "perceptron",
  },
  {
    kod: "G-H4-02",
    baslik: "AND, OR ve XOR'un ayrılabilirliği",
    aciklama: "AND'de yalnızca (1,1), OR'da (0,0) dışındakiler doludur ve birer doğru sınıfları ayırır. XOR'da dolu noktalar (0,1) ve (1,0) karşı köşelerdedir; tek doğru yetmez, iki doğru gerekir.",
    en: 520,
    boy: 210,
    icerik:
      kapiGrafigi(40, "AND", [false, false, false, true], (e) => cizgi([[e.X(0.15), e.Y(1.35)], [e.X(1.35), e.Y(0.15)]], "g-seri-c")) +
      kapiGrafigi(210, "OR", [false, true, true, true], (e) => cizgi([[e.X(-0.35), e.Y(0.85)], [e.X(0.85), e.Y(-0.35)]], "g-seri-c")) +
      kapiGrafigi(380, "XOR", [false, true, true, false], (e) => cizgi([[e.X(0.15), e.Y(1.35)], [e.X(1.35), e.Y(0.15)]], "g-kesik") + cizgi([[e.X(-0.35), e.Y(0.85)], [e.X(0.85), e.Y(-0.35)]], "g-kesik")) +
      yazi(435, 200, "tek doğru yetmez", "g-mini g-renk-b"),
  },
  {
    kod: "G-H5-01",
    baslik: "MADALINE",
    aciklama: "x1 ve x2 girdileri iki ADALINE'a gider; ikisinin ±1 çıktısı AND ya da OR elemanında birleşip tek çıktıyı verir.",
    en: 520,
    boy: 190,
    icerik: (() => {
      const g = sutun(45, [55, 135]);
      const h = (y: number, ad: string) => kutu(170, y - 24, 110, 48, "g-dolu") + yazi(225, y, ad, "g-kucuk g-kalin");
      return (
        g.flatMap(([x, y]) => [55, 135].map((q) => bag([x, y], [170, q], "g-bag", "g-uc", R, 0))).join("") + g.map(([x, y], i) => eleman(x, y, `x${i + 1}`, "g-io")).join("") +
        h(55, "ADALINE 1") + h(135, "ADALINE 2") + ok([[280, 55], [368, 86]]) + ok([[280, 135], [368, 104]]) + yazi(322, 56, "±1", "g-mini") + yazi(322, 136, "±1", "g-mini") +
        kutu(370, 70, 80, 50, "g-uyari") + satirlar(410, 87, ["AND", "ya da OR"], "g-mini g-kalin") + ok([[450, 95], [492, 95]]) + yazi(505, 95, "Ç")
      );
    })(),
  },
  {
    kod: "G-H5-02",
    baslik: "Kare hata ve en küçük kareler",
    aciklama: "Yatay eksen ağırlık, dikey eksen kare hata. Eğri tek çukurlu bir paraboldür; her adım ağırlığı çukurun dibine yaklaştırır ve adımlar küçülür.",
    en: 480,
    boy: 220,
    icerik: (() => {
      const e = eksen({ x: 50, y: 30, w: 380, h: 150, x0: 0, x1: 4, y0: 0, y1: 4.4, xAd: "ağırlık", yAd: "kare hata" });
      const f = (w: number) => (w - 2) ** 2 + 0.2;
      const w = [0.2, 1.1, 1.55, 1.8, 2];
      return (
        e.s + fonksiyon(e, f) + w.slice(1).map((v, i) => ok([[e.X(w[i]!), e.Y(f(w[i]!))], [e.X(v), e.Y(f(v))]], "g-cizgi g-renk-b-cizgi", "g-renk-b")).join("") +
        daire(e.X(0.2), e.Y(f(0.2)), 5, "g-uc") + yazi(e.X(0.2) + 12, e.Y(f(0.2)) - 4, "başlangıç", "g-mini", "start") + yazi(e.X(2), e.Y(0.2) - 22, "en küçük hata", "g-mini")
      );
    })(),
  },
  {
    kod: "G-H6-01",
    baslik: "ÇKA'da iki aşama",
    aciklama: "Girdi, ara ve çıktı katmanı. Üstte soldan sağa ileri hesap oku (NET ve çıktılar), altta sağdan sola geri hesap oku (hata, δ ve ağırlık değişimi).",
    en: 520,
    boy: 280,
    icerik: (() => {
      const g = sutun(90, [100, 170]), a = sutun(260, [80, 135, 190]), c = sutun(430, [100, 170]);
      return (
        tamBag(g, a) + tamBag(a, c) + g.map(([x, y], i) => eleman(x, y, `x${i + 1}`, "g-io")).join("") + a.map(([x, y]) => eleman(x, y, "", "g-dolu")).join("") + c.map(([x, y], i) => eleman(x, y, `Ç${i + 1}`)).join("") +
        ok([[90, 42], [430, 42]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(260, 26, "1. ileri: NET, sonra çıktı", "g-kucuk g-kalin g-renk-a") +
        ok([[430, 232], [90, 232]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(260, 250, "2. geri: hata, δ, ağırlık değişimi", "g-kucuk g-kalin g-renk-b")
      );
    })(),
  },
  {
    kod: "G-H6-02",
    baslik: "3-2-2 örnek ağı",
    aciklama: "Girdiler 10, 30, 20. H1'e gelen ağırlıklar 0.2, −0.1, 0.4; H2'ye gelenler 0.7, −1.2, 1.2. H1'den O1'e 1.1, O2'ye 3.1; H2'den O1'e 0.1, O2'ye 1.17.",
    en: 560,
    boy: 290,
    icerik: (() => {
      const g = sutun(60, [50, 145, 240]), a = sutun(280, [85, 205]), c = sutun(480, [85, 205]);
      const A = [[0.2, 0.7], [-0.1, -1.2], [0.4, 1.2]], W = [[1.1, 3.1], [0.1, 1.17]];
      return (
        tamBag(g, a) + tamBag(a, c) +
        g.map((p, k) => bagYazi(p, a[0]!, 0.3, noktali(A[k]![0]!)) + bagYazi(p, a[1]!, 0.3 + (k === 2 ? 0.12 : 0), noktali(A[k]![1]!))).join("") +
        a.map((p, j) => c.map((q, m) => bagYazi(p, q, 0.32, noktali(W[j]![m]!))).join("")).join("") +
        g.map(([x, y], i) => eleman(x, y, `I${i + 1}`, "g-io") + yazi(x - 26, y, ["10", "30", "20"][i]!, "g-kucuk g-kalin", "end")).join("") +
        a.map(([x, y], i) => eleman(x, y, `H${i + 1}`, "g-dolu")).join("") + c.map(([x, y], i) => eleman(x, y, `O${i + 1}`) + yazi(x + 26, y, `B=${i ? 0 : 1}`, "g-mini", "start")).join("")
      );
    })(),
  },
  {
    kod: "G-H7-01",
    baslik: "Bias'lı XOR ağı",
    aciklama: "İki girdi ve bir bias elemanı iki ara elemana bağlı; iki ara eleman ve ikinci bir bias elemanı tek çıktıya bağlı. Bias bağları kesikli.",
    en: 480,
    boy: 295,
    icerik:
      tamBag(XOR.g.slice(0, 2), XOR.a) + XOR.a.map((p) => bag(XOR.g[2]!, p, "g-kesik")).join("") + tamBag(XOR.a, [XOR.c]) + bag(XOR.b, XOR.c, "g-kesik") +
      eleman(...XOR.g[0]!, "x1", "g-io") + eleman(...XOR.g[1]!, "x2", "g-io") + eleman(...XOR.g[2]!, "1", "g-sabit") + eleman(...XOR.b, "1", "g-sabit") +
      XOR.a.map(([x, y], i) => eleman(x, y, `${i + 1}`, "g-dolu")).join("") + eleman(...XOR.c, "Ç") +
      yazi(55, 268, "bias", "g-mini g-soluk") + yazi(266, 268, "bias", "g-mini g-soluk", "start") + yazi(230, 42, "ara katman", "g-mini g-soluk") + yazi(405, 88, "çıktı", "g-mini g-soluk") + yazi(55, 20, "girdi", "g-mini g-soluk"),
  },
  {
    kod: "G-S7-1",
    baslik: "İki girdili, iki ara ve iki çıktı elemanlı ağ",
    aciklama: "X1'den A1'e Wxa11, A2'ye Wxa12; X2'den A1'e Wxa21, A2'ye Wxa22. A1'den Ç1'e Waç11, Ç2'ye Waç12; A2'den Ç1'e Waç21, Ç2'ye Waç22.",
    en: 480,
    boy: 280,
    icerik:
      tamBag(F.x, F.a) + tamBag(F.a, F.c) +
      F.x.map((p, k) => F.a.map((q, j) => bagYazi(p, q, k === j ? 0.5 : 0.3, `Wxa${k + 1}${j + 1}`)).join("")).join("") +
      F.a.map((p, j) => F.c.map((q, m) => bagYazi(p, q, j === m ? 0.5 : 0.28, `Waç${j + 1}${m + 1}`)).join("")).join("") +
      F.x.map(([x, y], i) => eleman(x, y, `X${i + 1}`, "g-io")).join("") + F.a.map(([x, y], i) => eleman(x, y, `A${i + 1}`, "g-dolu")).join("") + F.c.map(([x, y], i) => eleman(x, y, `Ç${i + 1}`)).join(""),
  },
  {
    kod: "G-H7-02",
    baslik: "Hata eğrisi ve yerel çözümler",
    aciklama: "Birkaç çukurlu hata eğrisi. Soldan başlayan nokta sığ bir çukura (yerel çözüm) iner; sağdan başlayan nokta en derin çukura iner. Kabul edilebilir hata kesikli yatay çizgiyle gösterilir, sığ çukur onun üstünde kalır.",
    en: 520,
    boy: 240,
    icerik: (() => {
      const e = eksen({ x: 40, y: 30, w: 440, h: 165, x0: 0, x1: 10, y0: 0, y1: 5.8, xAd: "ağırlıklar", yAd: "hata" });
      const f = (x: number) => 2.4 + 1.1 * Math.cos(1.55 * x) + 0.055 * (x - 6.3) ** 2 - 1.1 * Math.exp(-((x - 6.1) ** 2) / 1.2);
      return (
        e.s + fonksiyon(e, f) + cizgi([[40, e.Y(1.4)], [480, e.Y(1.4)]], "g-kesik") + yazi(478, e.Y(1.4) - 9, "kabul edilebilir hata", "g-mini", "end") +
        daire(e.X(0.7), e.Y(f(0.7)), 6, "g-hata") + ok([[e.X(0.95), e.Y(f(0.95)) + 2], [e.X(1.6), e.Y(f(1.6)) - 8]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(e.X(2.05), e.Y(f(2.05)) + 16, "yerel çözüm", "g-mini") +
        daire(e.X(4.7), e.Y(f(4.7)), 6, "g-dolu") + ok([[e.X(4.95), e.Y(f(4.95)) + 2], [e.X(5.75), e.Y(f(5.75)) - 8]], "g-cizgi g-renk-c-cizgi", "g-renk-c") + yazi(e.X(6.1), e.Y(f(6.1)) + 13, "en iyi çözüm", "g-mini")
      );
    })(),
  },
  {
    kod: "G-H7-03",
    baslik: "Eğitim ve test hatası",
    aciklama: "Epok arttıkça eğitim hatası sürekli azalır. Test hatası önce azalır, bir noktadan sonra artar; o noktadan sonrası ezberleme bölgesi olarak boyalı.",
    en: 520,
    boy: 240,
    icerik: (() => {
      const e = eksen({ x: 40, y: 40, w: 430, h: 150, x0: 0, x1: 10, y0: 0, y1: 1.1, yAd: "hata" });
      const egitim = (x: number) => 0.06 + 0.94 * Math.exp(-0.5 * x), test = (x: number) => 0.14 + 0.9 * Math.exp(-0.55 * x) + 0.0065 * x * x;
      return (
        kutu(e.X(4.8), 40, e.X(10) - e.X(4.8), 150, "g-bolge-b") + e.s + fonksiyon(e, egitim) + fonksiyon(e, test, "g-seri-b") + cizgi([[e.X(4.8), 40], [e.X(4.8), 190]], "g-kesik") +
        yazi(e.X(7.4), 56, "ezberleme", "g-kucuk g-kalin") + yazi(480, 206, "epok", "g-mini g-kalin", "end") + gosterge(130, 222, [["g-seri-a", "eğitim hatası"], ["g-seri-b", "test hatası"]], 140)
      );
    })(),
  },
  {
    kod: "G-H8-01",
    baslik: "SOM'un iki katmanı",
    aciklama: "Altta iki girdi elemanı, üstte dörde üç dizilmiş Kohonen elemanları. Kazanan eleman koyu çerçeveli, çevresindeki komşuları boyalı. Girdiler bütün elemanlara bağlıdır; şekilde yalnızca kazanana giden bağlar koyu.",
    en: 480,
    boy: 300,
    icerik: (() => {
      const h: Nokta[] = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => [130 + c * 62 + r * 16, 60 + r * 48] as Nokta));
      const k = 5, komsu = [0, 1, 2, 4, 6, 8, 9, 10], g = sutun(0, [0, 0]).map((_, i) => [190 + i * 100, 262] as Nokta);
      return (
        g.flatMap((p) => h.map((q) => hat(p, q))).join("") + g.map((p) => bag(p, h[k]!, "g-cizgi g-renk-a-cizgi", "g-renk-a", R, 14)).join("") +
        h.map(([x, y], i) => daire(x, y, 14, i === k ? "g-dolu g-secili" : komsu.includes(i) ? "g-dolu" : "g-kutu")).join("") + g.map(([x, y], i) => eleman(x, y, `x${i + 1}`, "g-io")).join("") +
        yazi(230, 20, "Kohonen katmanı (iki boyutlu)", "g-kucuk g-kalin") + yazi(320, 262, "girdi katmanı", "g-kucuk g-kalin", "start") + yazi(h[k]![0], h[k]![1], "1", "g-kucuk g-kalin") +
        yazi(20, 108, "kazanan: 1", "g-mini", "start") + yazi(20, 126, "ötekiler: 0", "g-mini", "start")
      );
    })(),
  },
  {
    kod: "G-H8-02",
    baslik: "Kazananı bul, ağırlığı taşı",
    aciklama: "İki boyutlu düzlemde numaralı ağırlık vektörleri ve bir girdi. Girdiye en yakın vektör kazanır; SOM'da girdiye yaklaşır, LVQ'da sınıfı doğruysa yaklaşır, yanlışsa uzaklaşır.",
    en: 480,
    boy: 320,
    icerik: yarismaCiz("som", SOM_BAS),
    etkilesim: "yarisma",
  },
  {
    kod: "G-H8-03",
    baslik: "LVQ'nun üç katmanı",
    aciklama: "Girdi katmanı Kohonen katmanına tam bağlı, bu bağlar referans vektörleri ve eğitilir. Dört Kohonen elemanının ilk ikisi A, son ikisi B çıktısına sabit 1 ağırlıkla bağlı.",
    en: 520,
    boy: 260,
    icerik: (() => {
      const g = sutun(70, [100, 180]), a = sutun(250, [55, 112, 169, 226]), c = sutun(430, [84, 198]);
      return (
        tamBag(g, a) + a.map((p, i) => bag(p, c[i < 2 ? 0 : 1]!, "g-kesik") + bagYazi(p, c[i < 2 ? 0 : 1]!, 0.5, "1")).join("") + g.map(([x, y], i) => eleman(x, y, `x${i + 1}`, "g-io")).join("") +
        a.map(([x, y], i) => eleman(x, y, `R${i + 1}`, "g-dolu")).join("") + c.map(([x, y], i) => eleman(x, y, "AB"[i]!)).join("") +
        yazi(70, 16, "girdi", "g-kucuk g-kalin") + yazi(250, 16, "Kohonen", "g-kucuk g-kalin") + yazi(430, 16, "çıktı (sınıf)", "g-kucuk g-kalin") + yazi(150, 236, "eğitilir", "g-mini g-renk-a") + yazi(352, 236, "sabit", "g-mini g-soluk")
      );
    })(),
  },
  {
    kod: "G-H9-01",
    baslik: "ART'ın yapısı",
    aciklama: "Altta F1 özellik katmanı, üstte F2 kategori katmanı. Aralarında yukarı giden b ağırlıkları ve aşağı inen t ağırlıkları var. Yanda oryantasyon modülü, benzerlik yetersizse F2'ye sıfırlama gönderir. Girdi F1'e ve oryantasyona gider.",
    en: 520,
    boy: 290,
    icerik: (() => {
      const f1: Nokta[] = [80, 140, 200, 260].map((x) => [x, 185]), f2: Nokta[] = [110, 170, 230].map((x) => [x, 65]);
      return (
        kutu(45, 155, 250, 60, "g-bant-2") + kutu(75, 35, 190, 60, "g-bant-3") + f1.map(([x, y]) => eleman(x, y, "", "g-kutu", 14)).join("") + f2.map(([x, y]) => eleman(x, y, "", "g-kutu", 14)).join("") +
        ok([[130, 153], [130, 98]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(120, 125, "b (yukarı)", "g-mini", "end") + ok([[210, 97], [210, 152]], "g-cizgi g-renk-c-cizgi", "g-renk-c") + yazi(220, 125, "t (aşağı)", "g-mini", "start") +
        yazi(40, 185, "F1", "g-kalin", "end") + yazi(70, 65, "F2", "g-kalin", "end") + yazi(170, 20, "kategoriler", "g-mini g-soluk") + yazi(302, 206, "özellikler", "g-mini g-soluk", "start") +
        kutu(380, 95, 120, 60, "g-uyari") + satirlar(440, 117, ["oryantasyon", "benzerlik > ρ ?"], "g-mini g-kalin") + ok([[440, 95], [440, 65], [268, 65]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(352, 52, "benzemiyor: sıradaki", "g-mini") +
        ok([[170, 262], [170, 218]]) + yazi(170, 276, "girdi", "g-kucuk g-kalin") + ok([[170, 244], [440, 244], [440, 158]]) + ok([[295, 178], [340, 178], [340, 130], [378, 130]])
      );
    })(),
  },
  {
    kod: "G-H9-02",
    baslik: "ART1'in akışı",
    aciklama: "Girdi alınır, y hesaplanır, en büyük y kazanır, benzerlik oranı ρ ile karşılaştırılır. Büyükse sınıfa kabul ve güncelleme; değilse sıradaki eleman denenir; eleman kalmadıysa yeni sınıf açılır.",
    en: 560,
    boy: 220,
    icerik: (() => {
      const k = (x: number, y: number, en: number, s: string[], cls = "g-kutu") => kutu(x, y, en, 48, cls) + satirlar(x + en / 2, y + 24 - (s.length - 1) * 8, s, "g-kucuk");
      return (
        k(10, 40, 70, ["girdi x"], "g-io") + ok([[80, 64], [104, 64]]) + k(106, 40, 90, ["y = Σ b·x"]) + ok([[196, 64], [220, 64]]) + k(222, 40, 104, ["en büyük y", "kazanır"]) + ok([[326, 64], [350, 64]]) + k(352, 40, 76, ["oran > ρ ?"], "g-uyari") +
        ok([[428, 64], [462, 64]], "g-cizgi g-renk-c-cizgi", "g-renk-c") + yazi(445, 52, "evet", "g-mini") + k(464, 40, 90, ["sınıfa al,", "güncelle"], "g-dolu") +
        ok([[390, 88], [390, 146]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(398, 116, "hayır", "g-mini", "start") + k(312, 148, 112, ["denenmemiş", "eleman var mı?"]) +
        ok([[312, 172], [274, 172], [274, 90]]) + yazi(294, 162, "var", "g-mini") + ok([[424, 172], [462, 172]]) + yazi(442, 162, "yok", "g-mini") + k(464, 148, 90, ["yeni sınıf", "aç"], "g-dolu")
      );
    })(),
  },
  {
    kod: "G-H10-01",
    baslik: "Elman ağı",
    aciklama: "Girdi elemanları ve içerik elemanları ara katmana bağlı, ara katman çıktıya bağlı. Ara elemanlardan içerik elemanlarına ağırlığı 1 olan sabit, kesikli geri bağlar var.",
    en: 500,
    boy: 300,
    icerik: (() => {
      const g = sutun(80, [55, 110]), i = sutun(80, [185, 240]), a = sutun(250, [90, 170]), c: Nokta = [420, 130];
      return (
        tamBag(g, a) + tamBag(i, a, "g-cizgi g-renk-a-cizgi") + tamBag(a, [c]) +
        ok([[262, 184], [285, 200], [285, 282], [30, 282], [30, 240], [60, 240]], "g-kesik", "g-renk-b") + ok([[264, 78], [310, 60], [310, 294], [16, 294], [16, 185], [60, 185]], "g-kesik", "g-renk-b") +
        g.map(([x, y], k) => eleman(x, y, `x${k + 1}`, "g-io")).join("") + i.map(([x, y], k) => eleman(x, y, `i${k + 1}`, "g-uyari")).join("") + a.map(([x, y], k) => eleman(x, y, `a${k + 1}`, "g-dolu")).join("") + eleman(...c, "Ç") +
        yazi(80, 20, "girdi", "g-kucuk g-kalin") + yazi(80, 152, "içerik", "g-kucuk g-kalin") + yazi(250, 40, "ara katman", "g-kucuk g-kalin") + yazi(420, 92, "çıktı", "g-kucuk g-kalin") + satirlar(320, 232, ["sabit ağırlık 1:", "a(t−1) kopyalanır"], "g-mini", "start")
      );
    })(),
  },
  {
    kod: "G-H10-02",
    baslik: "Dört elemanlı Hopfield ağı",
    aciklama: "Dört eleman bir karenin köşelerinde; her eleman öteki üçüne çift yönlü ve simetrik bağla bağlı, hiçbir eleman kendine bağlı değil.",
    en: 480,
    boy: 250,
    icerik: (() => {
      const n: Nokta[] = [[150, 60], [330, 60], [330, 190], [150, 190]];
      return (
        n.flatMap((p, i) => n.slice(i + 1).map((q) => bag(p, q, "g-cizgi", "g-uc", 22, 22) + bag(q, p, "g-cizgi", "g-uc", 22, 22))).join("") + n.map(([x, y], i) => eleman(x, y, `${i + 1}`, "g-dolu", 22)).join("") +
        yazi(240, 42, "a12 = a21", "g-mini") + yazi(240, 212, "a34 = a43", "g-mini") + yazi(112, 125, "a14 = a41", "g-mini", "end") + yazi(368, 125, "a23 = a32", "g-mini", "start")
      );
    })(),
  },
];
