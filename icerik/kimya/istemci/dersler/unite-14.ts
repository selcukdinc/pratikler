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

**Çözelti = çözünen + çözücü.** Tuzlu suda tuz çözünen, su çözücüdür. **Mol**, tanecik sayma birimidir (düzine gibi, ama çok daha büyük).

Molarite, bir litre **çözeltideki** çözünenin mol sayısıdır:

$$M = \\frac{n}{V} \\qquad n = \\frac{m}{M_A}$$

Aynı iki bağıntının öteki yüzleri: n = M · V, V = n / M, m = n · $M_A$. Hangi yönde çarpıp hangi yönde böleceğini şekilden izle:

[[G-H14-12]]

M molarite (mol/L), n mol sayısı, V çözeltinin hacmi (**litre**; 1 L = 1000 mL), m kütle (gram), $M_A$ mol kütlesidir (g/mol).

**Mol kütlesi**, formüldeki her atomun kütlesini sayısıyla çarpıp toplayarak bulunur: H₂SO₄ → 2 · 1 + 32 + 4 · 16 = 98 g/mol.

[[G-H14-10]]

> **Çözümlü örnek:** 0,2 M'lık 500 mL NaOH çözeltisi için kaç gram NaOH gerekir? (40 g/mol)
>
> 1. Hacmi litreye çevir: 500 mL = 0,5 L
> 2. n = M · V = 0,2 · 0,5 = 0,1 mol
> 3. m = n · 40 = 4 g

> **Çözümlü örnek (M sorulursa):** 20 g NaOH ile 250 mL çözelti hazırlanıyor. Derişim kaç M? (40 g/mol)
>
> 1. n = 20 / 40 = 0,5 mol
> 2. V = 250 mL = 0,25 L
> 3. M = 0,5 / 0,25 = 2 M

> **Çözümlü örnek (V sorulursa):** 0,6 mol çözünenle 1,5 M'lık kaç litre çözelti yapılır?
>
> V = n / M = 0,6 / 1,5 = 0,4 L (400 mL)

**Seyreltme.** Su eklemek çözünenin molünü değiştirmez; aynı tanecikler daha büyük hacme yayılır:

[[G-H14-11]]

$$M_1 V_1 = M_2 V_2$$

1 numara su eklenmeden **önceki**, 2 numara **sonraki** derişim ve hacimdir. Burada iki hacim aynı birimdeyse mL kalabilir, birimler sadeleşir. M = n / V'de ise V hep **litre** olmalıdır.

> **Çözümlü örnek:** 6 M'lık 100 mL asit 300 mL'ye seyreltilirse derişim kaç olur?
>
> 1. 6 · 100 = M₂ · 300
> 2. M₂ = 2 M

> **Sık hata:** M = n / V'de mL'yi litreye çevirmemek (sonuç 1000 kat şaşar) ve $V_2$ yerine **eklenen** suyu yazmak. $V_2$ son toplam hacimdir.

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
