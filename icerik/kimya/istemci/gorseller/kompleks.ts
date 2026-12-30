// 17. ünitenin ders şekilleri: addan formüle parça parça geçiş ve orbital kutucukları
import type { Gorsel } from "../../../../src/gorseller/tip";
import { cizgi, kutu, yazi } from "../../../dsp/istemci/gorseller/cizim";

const RENK = ["g-renk-d", "g-renk-a", "g-renk-a", "g-renk-c", "g-renk-c", "g-renk-d"];

// Üstte adın parçaları, ortada anlamları, altta formül; her sütun bir parça
function parcala(y: number, ust: string, sutunlar: [string, string, string][], sonuc: string[]): string {
  const w = 624 / sutunlar.length;
  return `<rect x="8" y="${y}" width="624" height="${150 + sonuc.length * 22}" rx="12" class="g-yonga"/>`
    + yazi(320, y + 20, ust, "g-kalin")
    + sutunlar.map(([a, b, c], i) => {
      const x = 8 + w * (i + 0.5);
      return kutu(x - w / 2 + 5, y + 38, w - 10, 32, "g-anahtar") + yazi(x, y + 54, a, `g-kalin ${RENK[i]}`)
        + cizgi([[x, y + 72], [x, y + 80]], "g-kesik") + yazi(x, y + 91, b, "g-kucuk") + cizgi([[x, y + 101], [x, y + 109]], "g-kesik")
        + yazi(x, y + 124, c, `g-kalin ${RENK[i]}`);
    }).join("")
    + sonuc.map((s, i) => yazi(320, y + 156 + i * 22, s, i === sonuc.length - 1 ? "g-kalin" : "")).join("");
}

// Orbital satırı. Her alt kabuk: ad ve kutular; "2" çift, "1" tek, "0" boş, "L" ligandın çifti
type Kabuk = [string, string];
const K = 30;
function orbitaller(y: number, etiket: [string, string], kabuklar: Kabuk[], hibrit?: string): string {
  let x = 150;
  let s = yazi(16, y + 8, etiket[0], "g-kalin", "start") + yazi(16, y + 27, etiket[1], "g-kucuk g-soluk", "start");
  let ilk = 0;
  let son = 0;
  for (const [ad, kutular] of kabuklar) {
    s += yazi(x + (kutular.length * K) / 2, y - 12, ad, "g-kucuk g-soluk");
    [...kutular].forEach((k, i) => {
      const kx = x + i * K;
      const L = k === "L";
      if (L) { ilk ||= kx; son = kx + K; }
      s += kutu(kx, y, K, K, L ? "g-uyari" : "g-kutu");
      if (k !== "0") s += yazi(kx + K / 2, y + K / 2, k === "1" ? "↑" : "↑↓", `g-kalin${L ? " g-renk-d" : ""}`);
    });
    x += kutular.length * K + 14;
  }
  if (hibrit) s += cizgi([[ilk, y + K + 5], [ilk, y + K + 11], [son, y + K + 11], [son, y + K + 5]], "g-cizgi") + yazi((ilk + son) / 2, y + K + 24, hibrit, "g-kalin");
  return s;
}

const cerceve = (y: number, h: number) => `<rect x="8" y="${y}" width="624" height="${h}" rx="12" class="g-yonga"/>`;

export const KOMPLEKS_SEKILLERI: Gorsel[] = [
  {
    kod: "G-H17-13", baslik: "Addan formüle ve formülden ada: her parçanın karşılığı", en: 640, boy: 416,
    aciklama: "Potasyum hekzasiyanoferrat(III) parçalanır: potasyum K artı bir, hekza altı, siyano CN eksi bir, ferrat demir ve iç küre anyon, III demirin yükü artı üç. İç küre yükü 3 eksi 6, eksi 3; üç K gerekir: K3[Fe(CN)6]. Altta [Co(NH3)4Cl2]Cl parçalanır: dört NH3 tetraamin, iki Cl dikloro, Co kobalt, yük III, dışarıdaki Cl klorür: tetraamindiklorokobalt(III) klorür.",
    icerik: parcala(8, "Potasyum hekzasiyanoferrat(III) → formül?",
      [["Potasyum", "dış küre", "K⁺"], ["hekza", "kaç ligand?", "6"], ["siyano", "ligand", "CN⁻"], ["ferrat", "metal; -at: anyon", "Fe"], ["(III)", "metalin yükü", "+3"]],
      ["İç küre: +3 + 6 · (−1) = −3, dengelemek için 3 tane K⁺ gerekir", "K₃[Fe(CN)₆]"])
      + parcala(214, "[Co(NH₃)₄Cl₂]Cl → ad?",
        [["(NH₃)₄", "4 amin ligandı", "tetraamin"], ["Cl₂", "içeride: ligand", "dikloro"], ["Co", "katyonda ek yok", "kobalt"], ["yük", "x − 2 − 1 = 0", "(III)"], ["Cl", "dışarıda: anyon", "klorür"]],
        ["Önce iç küre (katyon), sonra dışarıdaki anyon", "tetraamindiklorokobalt(III) klorür"]),
  },
  {
    kod: "G-H17-14", baslik: "Aynı Ni²⁺, iki ligand: CN⁻ boş d orbitali açar, Cl⁻ açmaz", en: 640, boy: 424,
    aciklama: "Üstte serbest Ni iki artı: 3d alt kabuğunda üç çift ve iki tek elektron, 4s ve 4p boş. Ortada CN eksi ile: 3d'de dört çift, boşalan bir 3d, 4s ve iki 4p orbitaline ligandların dört çifti girer; dsp2, kare düzlem, diamanyetik. Altta Cl eksi ile: 3d'de üç çift ve iki tek kalır, ligand çiftleri 4s ve üç 4p'ye girer; sp3, dörtyüzlü, iki tek elektron, paramanyetik.",
    icerik: cerceve(8, 96) + orbitaller(46, ["Ni²⁺", "ligandsız, 3d⁸"], [["3d", "22211"], ["4s", "0"], ["4p", "000"]])
      + yazi(496, 53, "sarı kutu:", "g-kucuk g-renk-d", "start") + yazi(496, 71, "ligandın verdiği çift", "g-kucuk g-renk-d", "start")
      + cerceve(114, 146) + orbitaller(152, ["[Ni(CN)₄]²⁻", "CN⁻ kuvvetli"], [["3d", "2222L"], ["4s", "L"], ["4p", "LL0"]], "dsp²: bir d + bir s + iki p")
      + yazi(320, 238, "Kare düzlem. Tek elektron yok: diamanyetik", "g-kalin g-renk-a")
      + cerceve(270, 146) + orbitaller(308, ["[NiCl₄]²⁻", "Cl⁻ zayıf"], [["3d", "22211"], ["4s", "L"], ["4p", "LLL"]], "sp³: bir s + üç p")
      + yazi(320, 394, "Dörtyüzlü. 2 tek elektron: paramanyetik", "g-kalin g-renk-b"),
  },
  {
    kod: "G-H17-15", baslik: "Altı ligand: içteki d mi (d²sp³), dıştaki d mi (sp³d²)?", en: 640, boy: 324,
    aciklama: "Üstte [Fe(CN)6] dört eksi: demirin altı 3d elektronu üç orbitalde çift, boşalan iki 3d, 4s ve üç 4p'ye ligandların altı çifti girer; d2sp3, diamanyetik. Altta [CoF6] üç eksi: kobaltın altı 3d elektronundan ikisi çift, dördü tek kalır; ligand çiftleri 4s, üç 4p ve iki 4d'ye girer; sp3d2, dört tek elektron, paramanyetik.",
    icerik: cerceve(8, 148) + orbitaller(46, ["[Fe(CN)₆]⁴⁻", "Fe²⁺ 3d⁶, kuvvetli"], [["3d", "222LL"], ["4s", "L"], ["4p", "LLL"], ["4d", "00000"]], "d²sp³: içteki 3d")
      + yazi(320, 136, "Oktahedral. Tek elektron yok: diamanyetik", "g-kalin g-renk-a")
      + cerceve(168, 148) + orbitaller(206, ["[CoF₆]³⁻", "Co³⁺ 3d⁶, zayıf"], [["3d", "21111"], ["4s", "L"], ["4p", "LLL"], ["4d", "LL000"]], "sp³d²: dıştaki 4d")
      + yazi(320, 296, "Oktahedral. 4 tek elektron: paramanyetik", "g-kalin g-renk-b"),
  },
];
