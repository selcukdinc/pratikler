import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_6: Ders = {
  hafta: 6,
  donem: "vize",
  baslik: "Mol kavramı ve kimyasal bileşikler",
  ozet: "Mol ve Avogadro sayısı; mol kütlesi; kütleden mole, molden molekül ve atom sayısına geçiş.",
  bolumler: [
    {
      baslik: "Mol, kütle ve tanecik sayısı",
      metin: md(`
**Neden önemli?** Atomlar sayılamayacak kadar küçük ve çoktur. Kimyacı tartar, sonra **mol** ile sayıya geçer. Derişim ve yoğunluk hesapları da buradan başlar.

**Mol** bir sayı adıdır; "düzine" nasıl 12 demekse mol de $6{,}02 \\times 10^{23}$ demektir. Bu sayıya **Avogadro sayısı** ($N_A$) denir.

**Mol kütlesi** ($M_A$), 1 molün gram olarak kütlesidir; birimi g/mol. Formüldeki her atomun kütlesini sayısıyla çarpıp toplarsın:

- H₂O → 2 · 1 + 16 = 18 g/mol
- CO₂ → 12 + 2 · 16 = 44 g/mol

**Üç geçiş**

| Nereden nereye | İşlem |
|---|---|
| Gram → mol | $n = m / M_A$ |
| Mol → gram | $m = n \\cdot M_A$ |
| Mol → tanecik | $N = n \\cdot N_A$ |

**Formül mol oranını da verir.** Bir CO₂ molekülünde 1 C ve 2 O atomu vardır. O hâlde 1 mol CO₂'de 1 mol C ve 2 mol O atomu bulunur. Bir elementin molünden bileşiğin molüne geçmek için formüldeki sayısına **bölersin**.

**Molekül mü, atom mu?** Soru "kaç molekül" diyorsa bileşiğin molünü $N_A$ ile çarp. "Toplam kaç atom" diyorsa önce bir moleküldeki atomları say: CO₂'de 1 + 2 = 3. Sonra bu sayıyla da çarp.

> **Çözümlü örnek:** 6 g C içeren propan (C₃H₈) kaç gramdır, kaç molekül ve kaç atom içerir? (H = 1, C = 12)
>
> 1. C molü: 6 / 12 = 0,5 mol
> 2. Bir propanda 3 C var: 0,5 / 3 ≈ 0,167 mol propan
> 3. Mol kütlesi 3 · 12 + 8 · 1 = 44; kütle 0,167 · 44 ≈ 7,3 g
> 4. Molekül: 0,167 · 6,02 × 10²³ ≈ 1,0 × 10²³
> 5. Bir molekülde 3 + 8 = 11 atom: 11 · 1,0 × 10²³ ≈ 1,1 × 10²⁴ atom

> **Sık hata:** 2. adımı atlamak. Karbonun molü bileşiğin molü **değildir**; formüldeki C sayısına bölünür.
`),
      dene: ["km-vd-11"],
    },
  ],
  test: ["km-vd-13"],
};
