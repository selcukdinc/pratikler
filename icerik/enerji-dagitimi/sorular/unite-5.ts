// 5. ünite: İki taraftan beslenen hatlar
import { sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 5;

export const unite5: Soru[] = [
  ...sinav(U, [
    {
      id: "ed-c-iki-18", tip: "num", zorluk: 3, kavram: "u5-farkli", sinav: sinavAdi("final18", 4),
      soru: "3 fazlı, iki ucundan farklı gerilimle beslenen bakır hatta sol uç 380 V, sağ uç 386 V'tur. Soldan sağa: 150 m sonra A (27 A), 100 m sonra B (20 A), 100 m sonra C (12 A), 100 m sonra D (32 A), 50 m sonra sağ uç. Akımlar aktiftir, kesit 35 mm², f(φ) = 1, κ = 56 m/Ω·mm².\n\na) En büyük gerilim düşümünün oluşacağı yeri belirleyiniz.\nb) Bu noktadaki düşümü 380 V'luk uca göre hesaplayınız.\n\nBoşluk 1: sol kaynağın verdiği akım (A), Boşluk 2: gerilimin en düşük olduğu noktanın sol uca uzaklığı (m), Boşluk 3: 380 V'a göre düşüm (V)",
      bosluklar: [["22.12±0.1"], ["150±0"], ["2.93±0.03"]],
      aciklama: "Hat uzunluğu 500 m. Sol kaynağın akımı, sağ uca göre momentlerden ve gerilim farkından bulunur:\n---\n$I_A = \\frac{\\sum i_k (L - l_k)}{L} + \\frac{(U_A - U_B) \\kappa q}{\\sqrt{3} L}$\n---\n- Moment: 27·350 + 20·250 + 12·150 + 32·50 = 17 850 A·m, yani 35,70 A.\n- Gerilim farkı payı: $\\frac{(380 - 386) \\cdot 56 \\cdot 35}{\\sqrt{3} \\cdot 500} = -13{,}58$ A.\n- $I_A = 22{,}12$ A, sağ kaynak 91 − 22,12 = 68,88 A verir.\n---\nA noktasından sonra soldan gelen akım 22,12 − 27 = −4,88 A: yön değişir. Gerilimin en düşük olduğu yer **A noktasıdır** (akım iki taraftan da oraya gelir).\n---\n$\\Delta U = \\frac{\\sqrt{3} \\cdot 150 \\cdot 22{,}12}{56 \\cdot 35} = 2{,}93$ V. A'nın gerilimi 377,07 V; sağ uca göre düşüm 8,93 V'tur.",
    },
    {
      id: "ed-c-iki-17", tip: "num", zorluk: 3, kavram: "u5-farkli", sinav: sinavAdi("but17", 4),
      soru: "3 fazlı, iki taraftan beslenen bakır şebekede sol uç 380 V, sağ uç 376 V'tur. Soldan sağa: 100 m sonra A (30 A), 100 m sonra B (20 A), 100 m sonra C (25 A), 150 m sonra D (30 A), 50 m sonra sağ uç. Akımlar aktiftir, kesit 50 mm², f(φ) = 1, κ = 56 m/Ω·mm². Maksimum gerilim düşümünü (380 V'a göre) hesaplayınız.\n\nBoşluk 1: sol kaynağın verdiği akım (A), Boşluk 2: maksimum gerilim düşümü (V)",
      bosluklar: [["61.93±0.2"], ["6.54±0.05"]],
      aciklama: "Hat uzunluğu 500 m. Sağ uca göre moment: 30·400 + 20·300 + 25·200 + 30·50 = 24 500 A·m, yani 49 A.\n---\nGerilim farkı payı: $\\frac{(380 - 376) \\cdot 56 \\cdot 50}{\\sqrt{3} \\cdot 500} = 12{,}93$ A. Sol kaynak: $I_A = 61{,}93$ A.\n---\nParçalardaki akımlar: 61,93 → A'dan sonra 31,93 → B'den sonra 11,93 → C'den sonra −13,07 A. Yön C'de değişir, gerilim **C noktasında** en düşüktür.\n---\n$\\Delta U = \\frac{\\sqrt{3} \\cdot 100 \\cdot (61{,}93 + 31{,}93 + 11{,}93)}{56 \\cdot 50} = 6{,}54$ V. C'nin gerilimi 373,46 V.",
    },
  ]),
  ...turet(U, "u5-esit", [
    {
      id: "ed-t5-tek-yuk", tip: "num", zorluk: 1,
      soru: "İki ucundan eşit gerilimle beslenen 300 m'lik hatta sol uçtan 100 m uzakta 30 A'lik tek yük var. Kaynakların verdiği akımları bulunuz.\n\nBoşluk 1: sol kaynak (A), Boşluk 2: sağ kaynak (A)",
      bosluklar: [["20"], ["10"]],
      aciklama: "Sol kaynak: 30·200/300 = 20 A; kalan 10 A sağdan gelir. Yüke yakın kaynak daha çok akım verir.",
    },
    {
      id: "ed-t5-iki-yuk", tip: "num", zorluk: 2,
      soru: "İki ucundan eşit gerilimle beslenen 400 m'lik hatta sol uçtan 100 m sonra 40 A, 300 m sonra 20 A çekiliyor.\n\nBoşluk 1: sol kaynağın akımı (A), Boşluk 2: gerilimin en düşük olduğu noktanın sol uca uzaklığı (m)",
      bosluklar: [["35"], ["100±0"]],
      aciklama: "$I_A = \\frac{40 \\cdot 300 + 20 \\cdot 100}{400} = 35$ A. İlk yükten sonra 35 − 40 = −5 A: akım yön değiştirir, yani 40 A'lik yük iki taraftan beslenir ve en düşük gerilim 100 m'dedir.",
    },
    {
      id: "ed-t5-nokta", tip: "mcq", zorluk: 1,
      soru: "İki taraftan beslenen hatta gerilimin en düşük olduğu nokta nasıl bulunur?",
      secenekler: ["Akımın iki yönden geldiği yük noktasıdır", "Her zaman hattın tam ortasıdır", "Her zaman en büyük yükün noktasıdır", "Her zaman sağ uçtur"],
      dogru: 0,
      aciklama: "Bir kaynaktan ilerlerken parça akımının işaret değiştirdiği yük noktasıdır. Hat bu noktadan kesilip iki ayrı tek taraflı hat gibi hesaplanabilir.",
    },
  ]),
  ...turet(U, "u5-farkli", [
    {
      id: "ed-t5-buyuk-gerilim", tip: "mcq", zorluk: 2,
      soru: "İki uçtan eşit gerilimle beslenen hatta sağ ucun gerilimi biraz yükseltilirse ne olur?",
      secenekler: ["Sağ kaynağın akımı artar, solunki azalır", "İki kaynağın akımı da artar", "İki kaynağın akımı da azalır", "Akım dağılımı değişmez"],
      dogru: 0,
      aciklama: "Yük toplamı aynı kalır; gerilimi yüksek olan kaynak daha çok pay alır.",
    },
    {
      id: "ed-t5-sirkulasyon", tip: "num", zorluk: 3,
      soru: "3 fazlı, 500 m'lik, 50 mm² bakır hattın sol ucu 382 V, sağ ucu 380 V'tur ve hatta **hiç yük yoktur**. Soldan sağa akan akım kaç amperdir? (κ = 56 m/Ω·mm², f(φ) = 1)",
      bosluklar: [["6.47±0.05"]],
      aciklama: "$I = \\frac{(382 - 380) \\cdot 56 \\cdot 50}{\\sqrt{3} \\cdot 500} = 6{,}47$ A. Gerilim farkı, yük olmasa da hatta bir dolaşım akımı oluşturur.",
    },
  ]),
];
