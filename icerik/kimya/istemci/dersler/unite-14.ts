import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_14: Ders = {
  hafta: 14,
  donem: "final",
  baslik: "Çözeltiler ve derişim",
  ozet: "Molarite, çözelti hazırlama ve seyreltme.",
  bolumler: [
    {
      baslik: "Molarite, çözelti hazırlama ve seyreltme",
      metin: md(`
**Neden önemli?** Sınavın hesap sorusu buradan geldi: "şu kadar M, şu kadar L için kaç gram?"

Molarite, bir litre **çözeltideki** çözünenin mol sayısıdır:

$$M = \\frac{n}{V} \\qquad n = \\frac{m}{M_A}$$

M molarite (mol/L), n mol sayısı, V çözeltinin hacmi (**litre**), m kütle (gram), $M_A$ mol kütlesidir (g/mol).

**Mol kütlesi**, formüldeki her atomun kütlesini sayısıyla çarpıp toplayarak bulunur: H₂SO₄ → 2 · 1 + 32 + 4 · 16 = 98 g/mol.

[[G-H14-10]]

> **Çözümlü örnek:** 0,2 M'lık 500 mL NaOH çözeltisi için kaç gram NaOH gerekir? (40 g/mol)
>
> 1. Hacmi litreye çevir: 500 mL = 0,5 L
> 2. n = M · V = 0,2 · 0,5 = 0,1 mol
> 3. m = n · 40 = 4 g

**Seyreltme.** Su eklemek çözünenin molünü değiştirmez:

$$M_1 V_1 = M_2 V_2$$

> **Çözümlü örnek:** 6 M'lık 100 mL asit 300 mL'ye seyreltilirse derişim kaç olur?
>
> 1. 6 · 100 = M₂ · 300
> 2. M₂ = 2 M

> **Sık hata:** mL'yi litreye çevirmemek (sonuç 1000 kat şaşar) ve $V_2$ yerine **eklenen** suyu yazmak. $V_2$ son toplam hacimdir.

**İyon derişimi.** İyonik tuz suda iyonlarına ayrışır. Bir iyonun derişimi, tuzun derişimi ile formüldeki iyon sayısının çarpımıdır.

> **Çözümlü örnek:** 0,2 M'lık MgCl₂ çözeltisinde Cl⁻ derişimi kaçtır?
>
> 1. MgCl₂ → Mg²⁺ + 2 Cl⁻: her birimden **2** Cl⁻ çıkar.
> 2. 2 · 0,2 = 0,4 M (Mg²⁺ ise 0,2 M)

> **İpucu:** NaOH'nin mol kütlesi 40 g/mol'dür (23 + 16 + 1). Şıklar 10'un katlarıyla değişiyorsa önce mol sayısını yaz, sonra çarp.
`),
      dene: ["km-t25-09b"],
    },
  ],
  test: ["km-f25-09", "km-t25-09a", "km-t25-09c", "km-t25-09d", "km-t25-09e"],
};
