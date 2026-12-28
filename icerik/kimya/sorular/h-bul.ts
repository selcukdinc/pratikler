// İskelet çiziminden H sayısını bulan ortak çözüm: şekli oku, en çok H'yi yaz, çıkar, sağla.
// Sayılar burada hesaplanır; formülün çizimle tuttuğunu kimya.test.ts denetler.
const altSimge = (n: number) => String(n).replace(/\d/g, (r) => "₀₁₂₃₄₅₆₇₈₉"[Number(r)]!);

interface HBul {
  // Etiketli çözüm çizimi (G-S18-2x)
  sekil: string;
  c: number;
  // Karbonların nasıl sayıldığı
  karbon: string;
  halka: number;
  halkaNerede?: string;
  ikili: number;
  ikiliNerede?: string;
  // Etiketlerin toplamı, ör. "4 tane CH + 2 tane CH₂ = 4 + 4"
  saglama: string;
  // Oksijen sayısı
  o?: number;
  son?: string;
}

export function hBul({ sekil, c, karbon, halka, halkaNerede, ikili, ikiliNerede, saglama, o, son }: HBul): string {
  const enCok = 2 * c + 2;
  const h = enCok - 2 * (halka + ikili);
  const formul = `C${altSimge(c)}H${altSimge(h)}${o ? `O${o > 1 ? altSimge(o) : ""}` : ""}`;
  const cikar = [
    halka
      ? `- **${halka} halka → −${2 * halka} H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.`
      : "- **Halka yok → eksilme yok.**",
    ikili
      ? `- **${ikili} ikili bağ → −${2 * ikili} H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.`
      : "- **İkili bağ yok → eksilme yok.**",
  ].join("\n");
  return [
    "H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H'yi hesapla.",
    `**Şekli oku.**\n\n[[${sekil}]]\n\n- **Karbon:** her köşe ve her boş uç bir karbondur. ${karbon} Toplam **${c} C**.\n- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. ${halkaNerede ?? "Burada dönülemiyor:"} **${halka} halka**.\n- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. ${ikiliNerede ?? "Burada çift çizgi yok:"} **${ikili} ikili bağ**.`,
    `**En çok kaç H olabilirdi?** ${c} karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · ${c} + 2 = **${enCok} H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.`,
    `**Eksilenleri çıkar.**\n\n${cikar}\n\n${enCok} − ${2 * halka} − ${2 * ikili} = **${h} H** → **${formul}**`,
    `**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H'dir. Şekildeki etiketleri topla: ${saglama} = **${h} H** ✓${son ? `\n\n${son}` : ""}`,
  ].join("\n---\n");
}
