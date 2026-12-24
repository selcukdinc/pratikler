// Anahtar bağlantı şemaları (G-S2-1..4): üstte açık, altta kapalı şema.
import type { Gorsel } from "../../../src/gorseller/tip";
import { cizgi, daire, kutu, yazi } from "../../fizik/istemci/gorseller/cizim";

type Nokta = [number, number];
const K = { kucuk: true } as const;
const tel = (...n: Nokta[]) => n.slice(1).map((b, i) => cizgi(...n[i]!, ...b)).join("");
const uclar = (...n: Nokta[]) => n.map(([x, y]) => daire(x, y, 3, "sk-siyah-d")).join("");
const lamba = (x: number, y: number) => daire(x, y, 11) + cizgi(x - 8, y - 8, x + 8, y + 8) + cizgi(x - 8, y + 8, x + 8, y - 8);

// ---- açık şema: nötr y=40, faz y=70
const N = 40, F = 70, ALT = 200;
const besleme = (faz: number, lambaX: number) =>
  yazi(22, N, "Nötr", K) + yazi(22, F, "Faz", K) + tel([42, N], [lambaX, N]) + tel([42, F], [52, F]) + kutu(52, F - 6, 26, 12) + tel([78, F], [faz, F]);
const lambaya = (x: number, donusY: number) => tel([x, N], [x, 49]) + lamba(x, 60) + tel([x, 71], [x, donusY]);
const buat = (x: number, r = 34) => daire(x, 72, r, "sk-kesik") + yazi(x, 24, "buat", K);
const govde = (x: number, r: number, ad: string) => daire(x, ALT, r) + yazi(x, ALT + r + 14, ad, K);

// Vaviyen: ortak uç aşağıda, iki ara iletkenin ucu yukarıda
const vaviyen = (x: number, ortak: number, ara: number) =>
  govde(x, 27, "vaviyen") + uclar([ortak, ALT + 8], [ara, ALT - 8], [2 * x - ortak, ALT - 8]) + cizgi(ortak, ALT + 8, ara, ALT - 8);

// ---- kapalı şema: hat y=300
const H = 300;
const centik = (x: number, y: number, n: number, dikey = false) =>
  Array.from({ length: n }, (_, i) => {
    const d = (i - (n - 1) / 2) * 6;
    return dikey ? cizgi(x - 6, y + d + 4, x + 6, y + d - 4) : cizgi(x + d - 4, y + 6, x + d + 4, y - 6);
  }).join("");
type Tur = "basit" | "komutator" | "vaviyen" | "ara";
const KOLLAR: Record<Tur, Nokta[]> = { basit: [[1, -1]], komutator: [[1, -1], [-1, -1]], vaviyen: [[1, -1], [-1, 1]], ara: [[1, -1], [-1, 1], [-1, -1], [1, 1]] };
const sembol = (x: number, y: number, tur: Tur) =>
  daire(x, y, 10) + KOLLAR[tur].map(([a, b]) => tel([x + 7 * a, y + 7 * b], [x + 18 * a, y + 18 * b], [x + 24 * a, y + 12 * b])).join("");

interface Inis { x: number; tur: Tur; iletken: number; ad: string }
function kapali(inisler: Inis[], lambaX: number, lambaIletken: number, not = ""): string {
  let p = tel([40, H], [58, H]) + kutu(58, H - 6, 26, 12) + yazi(71, H - 18, "6 A", K) + tel([84, H], [lambaX - 11, H]) + lamba(lambaX, H);
  p += centik((84 + inisler[0]!.x) / 2, H, 2);
  inisler.forEach((n, i) => {
    p += daire(n.x, H, 6, "sk-siyah-d") + tel([n.x, H], [n.x, 370]) + centik(n.x, 335, n.iletken, true) + sembol(n.x, 380, n.tur) + yazi(n.x, 414, n.ad, K);
    const sonra = inisler[i + 1];
    p += centik(((sonra?.x ?? lambaX - 11) + n.x) / 2, H, sonra ? 3 : lambaIletken);
  });
  p += yazi(lambaX - 40, H - 22, "1,5 mm²", K) + yazi(inisler[0]!.x + 34, 335, "PØ18", K);
  return p + (not ? yazi(lambaX, H + 24, not, K) : "");
}

const sema = (sira: number, baslik: string, aciklama: string, acik: string, kapaliSema: string): Gorsel => ({
  kod: `G-S2-${sira}`,
  baslik,
  aciklama,
  en: 460,
  boy: 430,
  icerik: yazi(230, 10, "Açık şema", { kalin: true }) + acik + yazi(230, 262, "Kapalı şema", { kalin: true }) + kapaliSema,
});

export const SEMALAR: Gorsel[] = [
  sema(
    1, "Basit anahtar bağlantısı",
    "Nötr doğrudan lambaya gider. Faz sigortadan sonra buattan anahtara iner, anahtardan lambaya döner. Kapalı şemada her parçada iki iletken vardır.",
    besleme(160, 390) + buat(170) + tel([160, F], [160, ALT]) + tel([180, ALT], [180, 85], [390, 85]) + lambaya(390, 85) +
      govde(170, 24, "basit anahtar") + uclar([160, ALT], [180, ALT]) + cizgi(160, ALT, 176, ALT - 14),
    kapali([{ x: 170, tur: "basit", iletken: 2, ad: "basit anahtar" }], 390, 2),
  ),
  sema(
    2, "Komütatör anahtar bağlantısı",
    "Faz komütatöre iner; iki ayrı dönüş iletkeni bir lambayı ve iki lambalık grubu besler. Nötr bütün lambalara doğrudan gider. Kapalı şemada anahtar inişinde ve lamba hattında üçer iletken vardır.",
    besleme(155, 430) + buat(170, 38) + tel([155, F], [155, ALT + 8]) + tel([170, ALT - 8], [170, 85], [330, 85]) + tel([185, ALT - 8], [185, 100], [430, 100]) +
      lambaya(330, 85) + lambaya(380, 100) + lambaya(430, 100) +
      govde(170, 27, "komütatör") + uclar([155, ALT + 8], [170, ALT - 8], [185, ALT - 8]) + cizgi(155, ALT + 8, 170, ALT - 8) + cizgi(155, ALT + 8, 185, ALT - 8),
    kapali([{ x: 170, tur: "komutator", iletken: 3, ad: "komütatör" }], 390, 3, "1 + 2"),
  ),
  sema(
    3, "Vaviyen anahtar bağlantısı",
    "Faz birinci vaviyenin ortak ucuna iner. İki vaviyen iki ara iletkenle birbirine bağlıdır. İkinci vaviyenin ortak ucu lambaya gider, nötr doğrudan lambadadır. Kapalı şemada anahtar inişlerinde ve buatlar arasında üçer, lambaya giden parçada iki iletken vardır.",
    besleme(125, 420) + buat(140, 38) + buat(300, 38) +
      tel([125, F], [125, ALT + 8]) + tel([140, ALT - 8], [140, 85], [300, 85], [300, ALT - 8]) + tel([155, ALT - 8], [155, 100], [285, 100], [285, ALT - 8]) +
      tel([315, ALT + 8], [315, F], [420, F]) + tel([420, N], [420, 44]) + lamba(420, 55) + tel([420, 66], [420, F]) +
      vaviyen(140, 125, 140) + vaviyen(300, 315, 300),
    kapali([{ x: 140, tur: "vaviyen", iletken: 3, ad: "vaviyen" }, { x: 290, tur: "vaviyen", iletken: 3, ad: "vaviyen" }], 420, 2),
  ),
  sema(
    4, "Deviyatör (ara vaviyen) bağlantısı",
    "İki uçta vaviyen, ortada dört uçlu ara vaviyen vardır. İki ara iletken ara vaviyenden geçer; ara vaviyen bunları düz ya da çapraz bağlar. Kapalı şemada ara vaviyen inişinde dört, vaviyen inişlerinde üçer iletken vardır.",
    besleme(95, 430) + buat(110, 32) + buat(225, 38) + buat(340, 32) +
      tel([95, F], [95, ALT + 8]) + tel([110, ALT - 8], [110, 85], [218, 85], [218, ALT - 8]) + tel([125, ALT - 8], [125, 100], [203, 100], [203, ALT + 8]) +
      tel([232, ALT - 8], [232, 85], [340, 85], [340, ALT - 8]) + tel([247, ALT + 8], [247, 100], [325, 100], [325, ALT - 8]) +
      tel([355, ALT + 8], [355, F], [430, F]) + tel([430, N], [430, 44]) + lamba(430, 55) + tel([430, 66], [430, F]) +
      vaviyen(110, 95, 110) + govde(225, 32, "ara vaviyen") + uclar([218, ALT - 8], [232, ALT - 8], [203, ALT + 8], [247, ALT + 8]) +
      cizgi(218, ALT - 8, 232, ALT - 8) + cizgi(203, ALT + 8, 247, ALT + 8) + vaviyen(340, 355, 340),
    kapali([{ x: 125, tur: "vaviyen", iletken: 3, ad: "vaviyen" }, { x: 230, tur: "ara", iletken: 4, ad: "ara vaviyen" }, { x: 335, tur: "vaviyen", iletken: 3, ad: "vaviyen" }], 430, 2),
  ),
];
