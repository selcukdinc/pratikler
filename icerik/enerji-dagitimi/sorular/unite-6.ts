// 6. ünite: Güç kaybı ve yayılı yük
import { sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 6;
const YUKLER = "- 32 kVA (cos φ = 0,8): $I = \\frac{32000}{\\sqrt{3} \\cdot 380} = 48{,}62$ A, i_p = 38,90 A, i_q = 29,17 A.\n- 12 kW (cos φ = 0,6): $I = \\frac{12000}{\\sqrt{3} \\cdot 380 \\cdot 0{,}6} = 30{,}39$ A, i_p = 18,23 A, i_q = 24,31 A.";
const DIRENC = "Metre başına direnç: $r = \\frac{1}{56 \\cdot 50} = 3{,}571 \\cdot 10^{-4}$ Ω/m.";

export const unite6: Soru[] = [
  ...sinav(U, [
    {
      id: "ed-c-kayip-21", tip: "num", zorluk: 3, kavram: "u6-yayili", sinav: sinavAdi("but21", 4),
      soru: "3 fazlı, 380 V'luk bakır hat 360 m uzunluğunda ve kesiti 50 mm²'dir. Hat boyunca J = 0,2 A/m (cos φ = 1) eşit yayılı yük, ayrıca kaynaktan 100 m sonra i_p = 30 A, i_q = 10 A çeken bir yük var. κ = 56 m/Ω·mm². Hatta harcanan toplam kayıp güç kaç watt'tır?",
      bosluklar: [["1172±8"]],
      aciklama: `${DIRENC}\n---\nYayılı yükün toplamı 0,2·360 = 72 A. Kaynaktan x metre uzakta aktif akım:\n- 0-100 m: 102 − 0,2x (102 A'den 82 A'e)\n- 100-360 m: 72 − 0,2x (52 A'den 0'a)\n\nReaktif akım ilk 100 m'de 10 A.\n---\nAkım karelerinin hat boyunca integrali:\n- 0-100 m aktif: $\\frac{102^3 - 82^3}{3 \\cdot 0{,}2} = 849\\,733$\n- 100-360 m aktif: $\\frac{52^3}{3 \\cdot 0{,}2} = 234\\,347$\n- reaktif: 10²·100 = 10 000\n\nToplam 1 094 080 A²·m.\n---\n$P_k = 3 r \\int i^2 dx = 3 \\cdot 3{,}571 \\cdot 10^{-4} \\cdot 1\\,094\\,080 = 1172$ W.`,
    },
    {
      id: "ed-c-kayip-18", tip: "num", zorluk: 3, kavram: "u6-kayip", sinav: sinavAdi("final18", 5),
      soru: "3 fazlı, 380 V'luk bakır hattın kesiti her yerde 50 mm²'dir. Kaynaktan 100 m sonra 32 kVA (cos φ = 0,8), 50 m daha sonra 12 kW (cos φ = 0,6) yük var; ikinci yükten sonra 150 m boyunca J = 0,1 A/m (cos φ = 1) eşit yayılı yük bulunuyor. κ = 56 m/Ω·mm². Hatta harcanan toplam kayıp güç kaç watt'tır?",
      bosluklar: [["967±7"]],
      aciklama: `${YUKLER}\n- Yayılı yük: 0,1·150 = 15 A. ${DIRENC}\n---\n1. parça (100 m): i_p = 38,90 + 18,23 + 15 = 72,13 A, i_q = 53,48 A. Kayıp $3 \\cdot r \\cdot 100 \\cdot (72{,}13^2 + 53{,}48^2) = 863{,}8$ W.\n---\n2. parça (50 m): i_p = 33,23 A, i_q = 24,31 A. Kayıp 90,8 W.\n---\n3. parça (yayılı, 150 m): yayılı yükte kayıp, aynı akım uçta toplansaydı oluşacak kaybın üçte biridir: $\\frac{1}{3} \\cdot 3 \\cdot r \\cdot 150 \\cdot 15^2 = 12{,}1$ W.\n---\nToplam 863,8 + 90,8 + 12,1 = **967 W**.`,
    },
    {
      id: "ed-c-kayip-17", tip: "num", zorluk: 3, kavram: "u6-kayip", sinav: sinavAdi("but17", 5),
      soru: "3 fazlı, iki ucundan **eşit** gerilimle beslenen 300 m'lik bakır hattın kesiti her yerde 50 mm², nominal gerilimi 380 V'tur. Sol uçtan 100 m sonra 32 kVA (cos φ = 0,8), 150 m sonra 12 kW (cos φ = 0,6) yük var; 100 m ile 200 m arasında J = 0,1 A/m (cos φ = 1) eşit yayılı yük bulunuyor. κ = 56 m/Ω·mm². Toplam kayıp gücü hesaplayınız.\n\nBoşluk 1: sol kaynağın aktif akımı (A), Boşluk 2: sol kaynağın reaktif akımı (A), Boşluk 3: toplam kayıp (W)",
      bosluklar: [["40.05±0.2"], ["31.6±0.2"], ["467±4"]],
      aciklama: `${YUKLER}\n- Yayılı yükün toplamı 10 A, ağırlık merkezi 150 m'dedir. ${DIRENC}\n---\nSol kaynak (sağ uca göre moment):\n- $I_{pA} = \\frac{38{,}90 \\cdot 200 + (18{,}23 + 10) \\cdot 150}{300} = 40{,}05$ A\n- $I_{qA} = \\frac{29{,}17 \\cdot 200 + 24{,}31 \\cdot 150}{300} = 31{,}60$ A\n---\nParçalardaki akımlar:\n- 0-100 m: i_p = 40,05, i_q = 31,60, kayıp 278,8 W\n- 100-150 m: i_p 1,15'ten −3,85'e, i_q = 2,43, kayıp 0,5 W\n- 150-200 m: i_p −22,08'den −27,08'e, i_q = −21,88, kayıp 58,1 W\n- 200-300 m: i_p = −27,08, i_q = −21,88, kayıp 129,9 W\n---\nToplam **467 W**.`,
    },
  ]),
  ...turet(U, "u6-kayip", [
    {
      id: "ed-t6-kayip-basit", tip: "num", zorluk: 1,
      soru: "3 fazlı hatta 200 m boyunca 20 A akıyor. Kesit 25 mm² bakır (κ = 56 m/Ω·mm²). Toplam kayıp güç kaç watt'tır?",
      bosluklar: [["171.4±1"]],
      aciklama: "$R = \\frac{200}{56 \\cdot 25} = 0{,}1429$ Ω; $P_k = 3 I^2 R = 3 \\cdot 400 \\cdot 0{,}1429 = 171{,}4$ W.",
    },
    {
      id: "ed-t6-akim-iki-kat", tip: "mcq", zorluk: 1,
      soru: "Hat akımı iki katına çıkarsa hattaki güç kaybı ne olur?",
      secenekler: ["Dört katına çıkar", "İki katına çıkar", "Değişmez", "Sekiz katına çıkar"],
      dogru: 0,
      aciklama: "Kayıp akımın karesiyle orantılıdır.",
    },
    {
      id: "ed-t6-reaktif-kayip", tip: "tf", zorluk: 2,
      soru: "Reaktif akım iş yapmadığı için hatta güç kaybı oluşturmaz.",
      dogru: false,
      aciklama: "Reaktif akım da iletkenin direncinden geçer ve ısı üretir: $P_k = 3R(i_p^2 + i_q^2)$. Kompanzasyonun kazancı da budur.",
    },
  ]),
  ...turet(U, "u6-yayili", [
    {
      id: "ed-t6-yayili-dusum", tip: "num", zorluk: 2,
      soru: "3 fazlı, 200 m'lik, 35 mm² bakır hat boyunca J = 0,2 A/m (cos φ = 1) eşit yayılı yük var. Hat sonundaki gerilim düşümü kaç volttur? (κ = 56 m/Ω·mm²)",
      bosluklar: [["3.53±0.03"]],
      aciklama: "Yayılı yük, toplam akımı (40 A) hattın **ortasında** toplanmış gibi gerilim düşümü yapar: $\\Delta U = \\frac{\\sqrt{3} \\cdot 40 \\cdot 100}{56 \\cdot 35} = 3{,}53$ V.",
    },
    {
      id: "ed-t6-yayili-kayip", tip: "num", zorluk: 3,
      soru: "Aynı hatta (3 fazlı, 200 m, 35 mm² bakır, J = 0,2 A/m, cos φ = 1, κ = 56 m/Ω·mm²) toplam kayıp güç kaç watt'tır?",
      bosluklar: [["163.3±1.2"]],
      aciklama: "$R = \\frac{200}{56 \\cdot 35} = 0{,}102$ Ω. 40 A uçta toplansaydı kayıp 3·40²·0,102 = 489,8 W olurdu; eşit yayılı yükte üçte biridir: 163,3 W.",
    },
    {
      id: "ed-t6-ucte-bir", tip: "mcq", zorluk: 2,
      soru: "Toplam akımı I olan eşit yayılı yük, aynı akımın hat sonunda toplandığı duruma göre ne kadar güç kaybı oluşturur?",
      secenekler: ["Üçte biri", "Yarısı", "Dörtte biri", "Aynısı"],
      dogru: 0,
      aciklama: "Akım kaynaktan uca doğru doğrusal azalır; karesinin ortalaması I²/3'tür. Gerilim düşümü ise yarısıdır.",
    },
  ]),
];
