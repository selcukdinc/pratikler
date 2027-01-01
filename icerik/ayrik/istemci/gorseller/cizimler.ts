// Ayrık Matematik — Bölüm 1 çizimleri (G-H13-01 .. G-H17-03).
// Tema sınıfları src/styles.css içindeki g-* sınıflarıdır; sabit renk, defs, marker, id veya script yoktur.
import type { Gorsel } from "../../../../src/gorseller/tip";

const f = (n: number) => Number(n.toFixed(1));

// İki nokta arasında n adet simetrik yay çizer (G-H13-01)
function yolDemeti(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  n: number,
  yayGenisligi: number,
  sinif: string,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  const ux = dx / L;
  const uy = dy / L;
  const nx = -uy;
  const ny = ux;
  const r = 19;
  const sx = x1 + ux * r;
  const sy = y1 + uy * r;
  const ex = x2 - ux * r;
  const ey = y2 - uy * r;
  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;
  const parcalar: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2;
    const off = t * yayGenisligi;
    const cx = f(mx + nx * off);
    const cy = f(my + ny * off);
    parcalar.push(
      `<path d="M ${f(sx)} ${f(sy)} Q ${cx} ${cy} ${f(ex)} ${f(ey)}" class="${sinif}" style="stroke-width:1.9"/>`,
    );
  }
  return parcalar.join("\n  ");
}

function cizG_K13_01(): string {
  const A = { x: 48, y: 146 };
  const B = { x: 210, y: 78 };
  const C = { x: 210, y: 214 };
  const D = { x: 372, y: 146 };
  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="292" rx="14" class="g-yonga"/>
  <text x="210" y="34" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">B üzerinden: 4 × 2 = 8 yol</text>
  ${yolDemeti(A.x, A.y, B.x, B.y, 4, 24, "g-seri-a")}
  ${yolDemeti(B.x, B.y, D.x, D.y, 2, 16, "g-seri-a")}
  ${yolDemeti(A.x, A.y, C.x, C.y, 3, 22, "g-seri-c")}
  ${yolDemeti(C.x, C.y, D.x, D.y, 3, 22, "g-seri-c")}
  <text x="112" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">4 yol</text>
  <text x="308" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">2 yol</text>
  <text x="112" y="226" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">3 yol</text>
  <text x="308" y="226" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">3 yol</text>
  <rect x="180" y="133" width="60" height="26" rx="13" class="g-sabit"/>
  <text x="210" y="151" text-anchor="middle" class="g-metin g-soluk" font-size="13">ya da</text>
  <circle cx="${A.x}" cy="${A.y}" r="18" class="g-kutu"/>
  <text x="${A.x}" y="${A.y + 5}" text-anchor="middle" class="g-metin g-kalin" font-size="15">A</text>
  <circle cx="${B.x}" cy="${B.y}" r="18" class="g-prog"/>
  <text x="${B.x}" y="${B.y + 5}" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">B</text>
  <circle cx="${C.x}" cy="${C.y}" r="18" class="g-io"/>
  <text x="${C.x}" y="${C.y + 5}" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="15">C</text>
  <circle cx="${D.x}" cy="${D.y}" r="18" class="g-kutu"/>
  <text x="${D.x}" y="${D.y + 5}" text-anchor="middle" class="g-metin g-kalin" font-size="15">D</text>
  <text x="210" y="254" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">C üzerinden: 3 × 3 = 9 yol</text>
  <rect x="28" y="264" width="364" height="30" rx="8" class="g-dolu"/>
  <text x="210" y="284" text-anchor="middle" class="g-metin g-kalin" font-size="14">Toplam: 8 + 9 = 17 yol (kolları topla)</text>
</g>`;
}

// Dört dönmüş yuvarlak masa (G-H14-03)
function cizG_K14_03(): string {
  const kisiler = ["A", "B", "C", "D"];
  const merkezX = [56, 159, 261, 364];
  const cy = 108;
  const masaR = 17;
  const koltukR = 27;
  // Üst, sağ, alt, sol açıları
  const acilar = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const masalar: string[] = [];

  for (let d = 0; d < 4; d++) {
    const cx = merkezX[d]!;
    masalar.push(`<circle cx="${cx}" cy="${cy}" r="${masaR}" class="g-dolu"/>`);
    const etiketler: string[] = [];
    for (let i = 0; i < 4; i++) {
      // d adım saat yönünde döndürülmüş
      const kisiIndis = (i - d + 4) % 4;
      const harf = kisiler[kisiIndis]!;
      etiketler.push(harf);
      const sx = f(cx + Math.cos(acilar[i]!) * koltukR);
      const sy = f(cy + Math.sin(acilar[i]!) * koltukR);
      const kutuSinif = harf === "A" ? "g-prog" : "g-kutu";
      const metinSinif = harf === "A" ? "g-metin g-kalin g-renk-a" : "g-metin g-kalin";
      masalar.push(`<circle cx="${sx}" cy="${sy}" r="10" class="${kutuSinif}"/>`);
      masalar.push(
        `<text x="${sx}" y="${f(sy + 4.5)}" text-anchor="middle" class="${metinSinif}" font-size="13">${harf}</text>`,
      );
    }
    masalar.push(
      `<text x="${cx}" y="172" text-anchor="middle" class="g-metin g-kod" font-size="13.5">${etiketler.join("")}</text>`,
    );
    if (d < 3) {
      const araX = f((merkezX[d]! + merkezX[d + 1]!) / 2);
      masalar.push(
        `<text x="${araX}" y="113" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">≡</text>`,
      );
    }
  }

  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="252" rx="14" class="g-yonga"/>
  <text x="210" y="34" text-anchor="middle" class="g-metin g-kalin" font-size="14">4 dönmüş diziliş = aynı yuvarlak masa oturuşu</text>
  ${masalar.join("\n  ")}
  <line x1="64" y1="184" x2="355" y2="184" class="g-bag"/>
  <line x1="210" y1="184" x2="210" y2="198" class="g-bag"/>
  <rect x="30" y="198" width="360" height="50" rx="10" class="g-prog"/>
  <text x="210" y="219" text-anchor="middle" class="g-metin g-soluk" font-size="13">Her oturuş 4 dönüşle 4 kez sayılır</text>
  <text x="210" y="239" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">Farklı oturuş = 4! / 4 = 3! = 6</text>
</g>`;
}

// Yıldız ve çubuk satır üretici (G-H15-01)
function yildizCubukSatir(
  y: number,
  cozum: [number, number, number],
  etiketSinif: string,
  yildizKutuSinif: string,
  yildizMetinSinif: string,
): string {
  const [xVal, yVal, zVal] = cozum;
  const ogeler: ("*" | "|")[] = [
    ...Array<"*">(xVal).fill("*"),
    "|",
    ...Array<"*">(yVal).fill("*"),
    "|",
    ...Array<"*">(zVal).fill("*"),
  ];
  const basX = 46;
  const adim = 41;
  const parcalar: string[] = [];
  parcalar.push(
    `<text x="26" y="${y - 24}" class="g-metin g-kalin ${etiketSinif}" font-size="13.5">(${xVal}, ${yVal}, ${zVal}):</text>`,
  );

  for (let i = 0; i < ogeler.length; i++) {
    const cx = basX + i * adim;
    if (ogeler[i] === "*") {
      parcalar.push(`<circle cx="${cx}" cy="${y}" r="12" class="${yildizKutuSinif}"/>`);
      parcalar.push(
        `<text x="${cx}" y="${y + 5}" text-anchor="middle" class="g-metin ${yildizMetinSinif}" font-size="14">★</text>`,
      );
    } else {
      parcalar.push(`<rect x="${cx - 3}" y="${y - 17}" width="6" height="34" rx="3" class="g-renk-b"/>`);
    }
  }

  // Grup etiketleri (x, y, z)
  const cubuk1 = xVal;
  const cubuk2 = xVal + 1 + yVal;
  const xOrta = xVal === 0 ? basX - 20 : basX + ((xVal - 1) / 2) * adim;
  const yOrta = yVal === 0 ? basX + cubuk1 * adim + adim / 2 : basX + (cubuk1 + 1 + (yVal - 1) / 2) * adim;
  const zOrta = zVal === 0 ? basX + cubuk2 * adim + 20 : basX + (cubuk2 + 1 + (zVal - 1) / 2) * adim;

  parcalar.push(
    `<text x="${f(xOrta)}" y="${y + 32}" text-anchor="middle" class="g-metin g-soluk" font-size="13">x=${xVal}</text>`,
  );
  parcalar.push(
    `<text x="${f(yOrta)}" y="${y + 32}" text-anchor="middle" class="g-metin g-soluk" font-size="13">y=${yVal}</text>`,
  );
  parcalar.push(
    `<text x="${f(zOrta)}" y="${y + 32}" text-anchor="middle" class="g-metin g-soluk" font-size="13">z=${zVal}</text>`,
  );
  return parcalar.join("\n  ");
}

function cizG_K15_01(): string {
  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="278" rx="14" class="g-yonga"/>
  <text x="210" y="34" text-anchor="middle" class="g-metin g-kalin" font-size="14">x + y + z = 7  (7 yıldız ★, 2 çubuk | → 9 yer)</text>
  ${yildizCubukSatir(84, [2, 4, 1], "g-renk-a", "g-prog", "g-renk-a")}
  <line x1="26" y1="128" x2="394" y2="128" class="g-kesik"/>
  ${yildizCubukSatir(172, [0, 5, 2], "g-renk-c", "g-io", "g-renk-c")}
  <rect x="24" y="226" width="372" height="46" rx="10" class="g-dolu"/>
  <text x="210" y="246" text-anchor="middle" class="g-metin g-soluk" font-size="13">9 yerden 2 çubuk yeri seçilir</text>
  <text x="210" y="264" text-anchor="middle" class="g-metin g-kalin" font-size="14">C(7 + 3 − 1, 2) = C(9, 2) = 36 çözüm</text>
</g>`;
}

// Kafes yolu: ızgara, yol ve altındaki harf dizisi aynı diziden üretilir (G-H15-02)
function cizG_K15_02(): string {
  const sutun = 4;
  const satir = 3;
  const adim = 48;
  const gx0 = 114;
  const gy0 = 184; // (0, 0) noktası
  const adimlar: ("S" | "Y")[] = ["S", "S", "Y", "S", "Y", "Y", "S"];

  const parcalar: string[] = [];

  // Izgara çizgileri
  for (let c = 0; c <= sutun; c++) {
    const x = gx0 + c * adim;
    parcalar.push(`<line x1="${x}" y1="${gy0 - satir * adim}" x2="${x}" y2="${gy0}" class="g-bag"/>`);
  }
  for (let r = 0; r <= satir; r++) {
    const y = gy0 - r * adim;
    parcalar.push(`<line x1="${gx0}" y1="${y}" x2="${gx0 + sutun * adim}" y2="${y}" class="g-bag"/>`);
  }

  // Yol parçaları ve düğümler
  let cx = 0;
  let cy = 0;
  const dugumler: Array<[number, number]> = [[gx0, gy0]];
  for (const yon of adimlar) {
    const x1 = gx0 + cx * adim;
    const y1 = gy0 - cy * adim;
    if (yon === "S") cx += 1;
    else cy += 1;
    const x2 = gx0 + cx * adim;
    const y2 = gy0 - cy * adim;
    dugumler.push([x2, y2]);
    const sinif = yon === "S" ? "g-seri-a" : "g-seri-c";
    parcalar.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${sinif}" style="stroke-width:3.4"/>`);
  }

  // Ara noktalar
  for (let i = 1; i < dugumler.length - 1; i++) {
    const [px, py] = dugumler[i]!;
    parcalar.push(`<circle cx="${px}" cy="${py}" r="4" class="g-uc"/>`);
  }

  // Başlangıç ve bitiş noktaları
  const bitisX = gx0 + sutun * adim;
  const bitisY = gy0 - satir * adim;
  parcalar.push(`<circle cx="${gx0}" cy="${gy0}" r="6.5" class="g-kutu"/>`);
  parcalar.push(`<circle cx="${bitisX}" cy="${bitisY}" r="6.5" class="g-prog"/>`);
  parcalar.push(`<text x="${gx0 - 10}" y="${gy0 + 5}" text-anchor="end" class="g-metin g-kalin" font-size="13.5">(0,0)</text>`);
  parcalar.push(`<text x="${bitisX + 10}" y="${bitisY + 5}" class="g-metin g-kalin g-renk-a" font-size="13.5">(4,3)</text>`);

  // Eksen yön ipuçları
  parcalar.push(`<text x="58" y="106" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">3 Yukarı</text>`);
  parcalar.push(`<text x="58" y="124" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">(Y) ↑</text>`);
  parcalar.push(`<text x="${gx0 + (sutun * adim) / 2}" y="206" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">4 Sağ (S) →</text>`);

  // Alttaki harf kutuları (adimlar dizisinden doğrudan üretilir)
  const kutuEn = 36;
  const kutuAra = 8;
  const basKutuX = 60;
  const kutuY = 220;
  for (let i = 0; i < adimlar.length; i++) {
    const yon = adimlar[i]!;
    const kx = basKutuX + i * (kutuEn + kutuAra);
    const kSinif = yon === "S" ? "g-prog" : "g-io";
    const mSinif = yon === "S" ? "g-renk-a" : "g-renk-c";
    parcalar.push(`<rect x="${kx}" y="${kutuY}" width="${kutuEn}" height="32" rx="7" class="${kSinif}"/>`);
    parcalar.push(
      `<text x="${kx + kutuEn / 2}" y="${kutuY + 21}" text-anchor="middle" class="g-metin g-kalin ${mSinif}" font-size="14.5">${yon}</text>`,
    );
  }

  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="304" rx="14" class="g-yonga"/>
  ${parcalar.join("\n  ")}
  <rect x="24" y="266" width="372" height="36" rx="10" class="g-dolu"/>
  <text x="210" y="289" text-anchor="middle" class="g-metin g-kalin" font-size="14">7 adımda 3 Yukarı seçimi = C(7, 3) = 35 yol</text>
</g>`;
}

// Güvercin yuvası kutuları (G-H17-01)
function yuvaSatiri(y: number, kutuBoy: number, dagilim: number[], esik: number): string {
  const en = 82;
  const ara = 12;
  const basX = 28;
  const parcalar: string[] = [];

  for (let i = 0; i < dagilim.length; i++) {
    const n = dagilim[i]!;
    const x = basX + i * (en + ara);
    const dolu = n >= esik;
    const kutuSinif = dolu ? "g-hata" : "g-kutu";
    const noktaSinif = dolu ? "g-renk-b" : "g-renk-a";
    parcalar.push(`<rect x="${x}" y="${y}" width="${en}" height="${kutuBoy}" rx="10" class="${kutuSinif}"/>`);

    const cx = x + en / 2;
    const cy = y + kutuBoy / 2;
    if (n === 1) {
      parcalar.push(`<circle cx="${cx}" cy="${cy}" r="9" class="${noktaSinif}"/>`);
    } else if (n === 2) {
      parcalar.push(`<circle cx="${cx - 16}" cy="${cy}" r="8.5" class="${noktaSinif}"/>`);
      parcalar.push(`<circle cx="${cx + 16}" cy="${cy}" r="8.5" class="${noktaSinif}"/>`);
    } else if (n === 3) {
      parcalar.push(`<circle cx="${cx}" cy="${cy - 13}" r="8.5" class="${noktaSinif}"/>`);
      parcalar.push(`<circle cx="${cx - 16}" cy="${cy + 13}" r="8.5" class="${noktaSinif}"/>`);
      parcalar.push(`<circle cx="${cx + 16}" cy="${cy + 13}" r="8.5" class="${noktaSinif}"/>`);
    }

    const etiketSinif = dolu ? "g-kalin g-renk-b" : "g-soluk";
    parcalar.push(
      `<text x="${cx}" y="${y + kutuBoy + 19}" text-anchor="middle" class="g-metin ${etiketSinif}" font-size="13.5">${n}</text>`,
    );
  }
  return parcalar.join("\n  ");
}

function cizG_K17_01(): string {
  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="130" rx="14" class="g-yonga"/>
  <text x="26" y="34" class="g-metin g-kalin g-renk-a" font-size="14">5 güvercin, 4 yuva</text>
  <text x="394" y="34" text-anchor="end" class="g-metin g-kalin g-renk-b" font-size="14">⌈5 / 4⌉ = 2</text>
  ${yuvaSatiri(48, 58, [2, 1, 1, 1], 2)}

  <rect x="10" y="152" width="400" height="162" rx="14" class="g-yonga"/>
  <text x="26" y="176" class="g-metin g-kalin g-renk-a" font-size="14">10 güvercin, 4 yuva</text>
  <text x="394" y="176" text-anchor="end" class="g-metin g-kalin g-renk-b" font-size="14">⌈10 / 4⌉ = 3</text>
  ${yuvaSatiri(190, 66, [3, 3, 2, 2], 3)}
  <text x="210" y="302" text-anchor="middle" class="g-metin g-kalin" font-size="13">En dengeli dağılımda bile en az 3'lü yuva çıkar</text>
</g>`;
}

// Kenarı 2 olan eşkenar üçgen ve 5 nokta (G-H17-02)
function cizG_K17_02(): string {
  const S = 240; // 2 birim → 1 birim = 120 px
  const H = (S * Math.sqrt(3)) / 2;
  const A = { x: 210, y: 28 };
  const B = { x: 210 - S / 2, y: 28 + H };
  const C = { x: 210 + S / 2, y: 28 + H };
  const Mab = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const Mac = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
  const Mbc = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };

  const bari = (
    p1: { x: number; y: number },
    p2: { x: number; y: number },
    p3: { x: number; y: number },
    u: number,
    v: number,
    w: number,
  ) => ({
    x: f(p1.x * u + p2.x * v + p3.x * w),
    y: f(p1.y * u + p2.y * v + p3.y * w),
  });

  const pts = (list: Array<{ x: number; y: number }>) =>
    list.map((p) => `${f(p.x)},${f(p.y)}`).join(" ");

  const pTop = bari(A, Mab, Mac, 0.44, 0.28, 0.28);
  const pSol = bari(Mab, B, Mbc, 0.36, 0.40, 0.24);
  const pOrta = bari(Mab, Mac, Mbc, 0.33, 0.33, 0.34);
  // Sağ alt küçük üçgende iki nokta (aynı yuvada → uzaklık ≤ 1)
  const pSag1 = bari(Mac, Mbc, C, 0.56, 0.26, 0.18);
  const pSag2 = bari(Mac, Mbc, C, 0.20, 0.24, 0.56);

  return `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="304" rx="14" class="g-yonga"/>
  <polygon points="${pts([A, B, C])}" class="g-kutu" style="stroke-width:2"/>
  <polygon points="${pts([Mac, Mbc, C])}" class="g-hata"/>
  <polygon points="${pts([Mab, Mac, Mbc])}" class="g-cizgi" style="stroke-width:1.6"/>
  <text x="164" y="80" text-anchor="end" class="g-metin g-soluk" font-size="13.5">1</text>
  <text x="104" y="184" text-anchor="end" class="g-metin g-soluk" font-size="13.5">1</text>
  <text x="150" y="256" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">1</text>
  <text x="270" y="256" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">1</text>
  <line x1="${pSag1.x}" y1="${pSag1.y}" x2="${pSag2.x}" y2="${pSag2.y}" class="g-seri-b" style="stroke-width:2.2"/>
  <line x1="${f((pSag1.x + pSag2.x) / 2)}" y1="${f((pSag1.y + pSag2.y) / 2)}" x2="334" y2="174" class="g-kesik"/>
  <text x="338" y="179" text-anchor="start" class="g-metin g-kalin g-renk-b" font-size="13.5">d ≤ 1</text>
  <circle cx="${pTop.x}" cy="${pTop.y}" r="5.5" class="g-renk-a"/>
  <circle cx="${pSol.x}" cy="${pSol.y}" r="5.5" class="g-renk-a"/>
  <circle cx="${pOrta.x}" cy="${pOrta.y}" r="5.5" class="g-renk-a"/>
  <circle cx="${pSag1.x}" cy="${pSag1.y}" r="6" class="g-renk-b"/>
  <circle cx="${pSag2.x}" cy="${pSag2.y}" r="6" class="g-renk-b"/>
  <rect x="20" y="268" width="380" height="36" rx="10" class="g-dolu"/>
  <text x="210" y="291" text-anchor="middle" class="g-metin g-kalin" font-size="13">5 nokta, 4 üçgen (kenar 1) ⇒ ikisi aynı üçgende, d ≤ 1</text>
</g>`;
}

const CIZIMLER_1: Gorsel[] = [
  {
    kod: "G-H13-01",
    baslik: "Toplama ve çarpma kuralları",
    aciklama: "A'dan D'ye giden iki ayrık kol gösterilir: B üzerinden 4 ve 2 yol çarpılarak 8 yol, C üzerinden 3 ve 3 yol çarpılarak 9 yol eder; iki kol toplanarak toplam 17 yol bulunur.",
    en: 420,
    boy: 312,
    dar: true,
    icerik: cizG_K13_01(),
  },
  {
    kod: "G-H13-02",
    baslik: "Kutu doldurma: 4 basamaklı çift sayılar",
    aciklama: "Rakamları farklı 4 basamaklı çift sayılar iki ayrık durumda sayılır: son basamak 0 iken önce son sonra ilk basamak doldurularak 9 çarpı 8 çarpı 7 çarpı 1 eşittir 504, son basamak 2, 4, 6 veya 8 iken 8 çarpı 8 çarpı 7 çarpı 4 eşittir 1792 bulunur; toplam 2296'dır.",
    en: 420,
    boy: 356,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="136" rx="14" class="g-yonga"/>
  <text x="24" y="34" class="g-metin g-kalin g-renk-a" font-size="14">Durum 1: Son basamak 0</text>
  <text x="396" y="34" text-anchor="end" class="g-metin g-kalin g-renk-a" font-size="14.5">= 504</text>

  <text x="72" y="54" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">2.</text>
  <text x="164" y="54" text-anchor="middle" class="g-metin g-soluk" font-size="13">3.</text>
  <text x="256" y="54" text-anchor="middle" class="g-metin g-soluk" font-size="13">4.</text>
  <text x="348" y="54" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">1.</text>

  <rect x="42" y="62" width="60" height="44" rx="9" class="g-kutu"/>
  <text x="72" y="90" text-anchor="middle" class="g-metin g-kalin" font-size="16">9</text>
  <text x="118" y="89" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="134" y="62" width="60" height="44" rx="9" class="g-kutu"/>
  <text x="164" y="90" text-anchor="middle" class="g-metin g-kalin" font-size="16">8</text>
  <text x="210" y="89" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="226" y="62" width="60" height="44" rx="9" class="g-kutu"/>
  <text x="256" y="90" text-anchor="middle" class="g-metin g-kalin" font-size="16">7</text>
  <text x="302" y="89" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="318" y="62" width="60" height="44" rx="9" class="g-prog"/>
  <text x="348" y="90" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="16">1</text>

  <text x="72" y="128" text-anchor="middle" class="g-metin g-soluk" font-size="13">1–9</text>
  <text x="164" y="128" text-anchor="middle" class="g-metin g-soluk" font-size="13">kalan 8</text>
  <text x="256" y="128" text-anchor="middle" class="g-metin g-soluk" font-size="13">kalan 7</text>
  <text x="348" y="128" text-anchor="middle" class="g-metin g-renk-a" font-size="13">sadece 0</text>

  <rect x="10" y="158" width="400" height="136" rx="14" class="g-yonga"/>
  <text x="24" y="182" class="g-metin g-kalin g-renk-c" font-size="14">Durum 2: Son basamak 2, 4, 6, 8</text>
  <text x="396" y="182" text-anchor="end" class="g-metin g-kalin g-renk-c" font-size="14.5">= 1792</text>

  <text x="72" y="202" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">2.</text>
  <text x="164" y="202" text-anchor="middle" class="g-metin g-soluk" font-size="13">3.</text>
  <text x="256" y="202" text-anchor="middle" class="g-metin g-soluk" font-size="13">4.</text>
  <text x="348" y="202" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">1.</text>

  <rect x="42" y="210" width="60" height="44" rx="9" class="g-uyari"/>
  <text x="72" y="238" text-anchor="middle" class="g-metin g-kalin" font-size="16">8</text>
  <text x="118" y="237" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="134" y="210" width="60" height="44" rx="9" class="g-kutu"/>
  <text x="164" y="238" text-anchor="middle" class="g-metin g-kalin" font-size="16">8</text>
  <text x="210" y="237" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="226" y="210" width="60" height="44" rx="9" class="g-kutu"/>
  <text x="256" y="238" text-anchor="middle" class="g-metin g-kalin" font-size="16">7</text>
  <text x="302" y="237" text-anchor="middle" class="g-metin g-soluk" font-size="15">×</text>
  <rect x="318" y="210" width="60" height="44" rx="9" class="g-kutu g-renk-c-cizgi"/>
  <text x="348" y="238" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="16">4</text>

  <text x="72" y="276" text-anchor="middle" class="g-metin g-renk-d" font-size="13">≠0, ≠son</text>
  <text x="164" y="276" text-anchor="middle" class="g-metin g-soluk" font-size="13">0 dahil 8</text>
  <text x="256" y="276" text-anchor="middle" class="g-metin g-soluk" font-size="13">kalan 7</text>
  <text x="348" y="276" text-anchor="middle" class="g-metin g-renk-c" font-size="13">{2,4,6,8}</text>

  <rect x="10" y="306" width="400" height="38" rx="10" class="g-dolu"/>
  <text x="210" y="330" text-anchor="middle" class="g-metin g-kalin" font-size="14">Toplam: 504 + 1792 = 2296  (önce kısıtlı kutu!)</text>
</g>`,
  },
  {
    kod: "G-H13-03",
    baslik: "Tümleyen ilkesi",
    aciklama: "Büyük dikdörtgen tüm olasılıkları temsil eder, içindeki kırmızı kutu hiç yok durumudur; dışarıda kalan mavi bölge en az bir durumunu verir ve hepsi eksi hiç yok olarak hesaplanır.",
    en: 420,
    boy: 244,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="24" y="26" class="g-metin g-kalin" font-size="14">Evrensel küme: Hepsi</text>
  <rect x="18" y="36" width="384" height="148" rx="14" class="g-prog"/>
  <text x="116" y="102" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="16">En az bir</text>
  <text x="116" y="124" text-anchor="middle" class="g-metin g-soluk" font-size="13">(istenen bölge)</text>

  <rect x="218" y="56" width="164" height="108" rx="12" class="g-hata"/>
  <text x="300" y="104" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15.5">Hiç yok</text>
  <text x="300" y="126" text-anchor="middle" class="g-metin g-soluk" font-size="13">(sayması kolay)</text>

  <rect x="18" y="198" width="384" height="36" rx="10" class="g-yonga"/>
  <text x="210" y="221" text-anchor="middle" class="g-metin g-kalin" font-size="14.5"><tspan class="g-renk-a">En az bir</tspan>  =  Hepsi  −  <tspan class="g-renk-b">Hiç yok</tspan></text>
</g>`,
  },
  {
    kod: "G-H14-01",
    baslik: "Sayma karar tablosu (2×2)",
    aciklama: "Sıranın önemli olup olmadığı ve tekrara izin verilip verilmediğine göre dört sayma formülü ve {A,B,C} kümesinden 2 eleman seçiminin gerçek listeleri gösterilir: tekrarlı permütasyon 9, permütasyon 6, tekrarlı kombinasyon 6 ve kombinasyon 3 tanedir.",
    en: 420,
    boy: 354,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="334" rx="14" class="g-yonga"/>
  <text x="210" y="34" text-anchor="middle" class="g-metin g-kalin" font-size="14">{A, B, C} içinden k = 2 seçim (n = 3)</text>

  <text x="172" y="58" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Tekrar var</text>
  <text x="332" y="58" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Tekrar yok</text>

  <text x="50" y="128" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Sıra</text>
  <text x="50" y="146" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">önemli</text>

  <rect x="92" y="68" width="156" height="132" rx="10" class="g-prog"/>
  <text x="170" y="92" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">nᵏ = 9</text>
  <text x="170" y="111" text-anchor="middle" class="g-metin g-soluk" font-size="13">tekrarlı perm.</text>
  <text x="170" y="138" text-anchor="middle" class="g-metin g-kod" font-size="13">AA  AB  AC</text>
  <text x="170" y="158" text-anchor="middle" class="g-metin g-kod" font-size="13">BA  BB  BC</text>
  <text x="170" y="178" text-anchor="middle" class="g-metin g-kod" font-size="13">CA  CB  CC</text>

  <rect x="256" y="68" width="144" height="132" rx="10" class="g-dolu"/>
  <text x="328" y="92" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">P(n, k) = 6</text>
  <text x="328" y="111" text-anchor="middle" class="g-metin g-soluk" font-size="13">permütasyon</text>
  <text x="328" y="146" text-anchor="middle" class="g-metin g-kod" font-size="13">AB  AC  BA</text>
  <text x="328" y="168" text-anchor="middle" class="g-metin g-kod" font-size="13">BC  CA  CB</text>

  <text x="50" y="264" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">Sıra</text>
  <text x="50" y="282" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">önemsiz</text>

  <rect x="92" y="208" width="156" height="124" rx="10" class="g-io"/>
  <text x="170" y="232" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">C(n+k−1, k) = 6</text>
  <text x="170" y="251" text-anchor="middle" class="g-metin g-soluk" font-size="13">tekrarlı komb.</text>
  <text x="170" y="282" text-anchor="middle" class="g-metin g-kod" font-size="13">AA  AB  AC</text>
  <text x="170" y="304" text-anchor="middle" class="g-metin g-kod" font-size="13">BB  BC  CC</text>

  <rect x="256" y="208" width="144" height="124" rx="10" class="g-uyari"/>
  <text x="328" y="232" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">C(n, k) = 3</text>
  <text x="328" y="251" text-anchor="middle" class="g-metin g-soluk" font-size="13">kombinasyon</text>
  <text x="328" y="292" text-anchor="middle" class="g-metin g-kod" font-size="13">AB  AC  BC</text>
</g>`,
  },
  {
    kod: "G-H14-02",
    baslik: "Blok ve boşluk yöntemleri",
    aciklama: "Üst bölümde yan yana olması istenen K1 ve K2 tek blok kutusuna alınarak 3 E ile birlikte 4 faktöriyel çarpı 2 faktöriyel eşittir 48 diziliş elde edilir. Alt bölümde yan yana olmaması için önce 3 E dizilir, aralarındaki ve uçlardaki 4 boşluğa K1 ve K2 yerleştirilerek 3 faktöriyel çarpı P(4,2) eşittir 72 diziliş bulunur.",
    en: 420,
    boy: 304,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="130" rx="14" class="g-yonga"/>
  <text x="24" y="34" class="g-metin g-kalin g-renk-a" font-size="14">1. Yan yana olma → Blok yöntemi</text>

  <rect x="28" y="48" width="108" height="46" rx="10" class="g-prog"/>
  <rect x="36" y="56" width="42" height="30" rx="6" class="g-kutu"/>
  <text x="57" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">K₁</text>
  <rect x="86" y="56" width="42" height="30" rx="6" class="g-kutu"/>
  <text x="107" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">K₂</text>

  <rect x="156" y="52" width="48" height="38" rx="8" class="g-sabit"/>
  <text x="180" y="76" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₁</text>
  <rect x="220" y="52" width="48" height="38" rx="8" class="g-sabit"/>
  <text x="244" y="76" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₂</text>
  <rect x="284" y="52" width="48" height="38" rx="8" class="g-sabit"/>
  <text x="308" y="76" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₃</text>

  <text x="82" y="114" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">1 blok (2!)</text>
  <text x="268" y="122" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">4 nesne → 4! · 2! = 48</text>

  <rect x="10" y="152" width="400" height="142" rx="14" class="g-yonga"/>
  <text x="24" y="176" class="g-metin g-kalin g-renk-c" font-size="14">2. Yan yana olmama → Boşluk yöntemi</text>

  <rect x="34" y="194" width="38" height="34" rx="7" class="g-io"/>
  <text x="53" y="216" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">K₁</text>

  <rect x="82" y="192" width="46" height="38" rx="8" class="g-sabit"/>
  <text x="105" y="216" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₁</text>

  <rect x="138" y="194" width="38" height="34" rx="7" class="g-cerceve"/>
  <text x="157" y="216" text-anchor="middle" class="g-metin g-soluk" font-size="14">·</text>

  <rect x="186" y="192" width="46" height="38" rx="8" class="g-sabit"/>
  <text x="209" y="216" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₂</text>

  <rect x="242" y="194" width="38" height="34" rx="7" class="g-io"/>
  <text x="261" y="216" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">K₂</text>

  <rect x="290" y="192" width="46" height="38" rx="8" class="g-sabit"/>
  <text x="313" y="216" text-anchor="middle" class="g-metin g-kalin" font-size="14">E₃</text>

  <rect x="346" y="194" width="38" height="34" rx="7" class="g-cerceve"/>
  <text x="365" y="216" text-anchor="middle" class="g-metin g-soluk" font-size="14">·</text>

  <text x="210" y="256" text-anchor="middle" class="g-metin g-soluk" font-size="13">3 E dizilir (3!), 4 boşluğa 2 K yerleşir: P(4, 2)</text>
  <text x="210" y="278" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Toplam: 3! · P(4, 2) = 6 · 12 = 72</text>
</g>`,
  },
  {
    kod: "G-H14-03",
    baslik: "Yuvarlak masa ve dönme denkliği",
    aciklama: "A, B, C, D kişilerinin yuvarlak masa etrafındaki dört dönmüş hâli (ABCD, DABC, CDAB, BCDA) aynı oturuşu temsil eder; bu yüzden farklı oturuş sayısı 4 faktöriyel bölü 4 eşittir 3 faktöriyel eşittir 6 olur.",
    en: 420,
    boy: 272,
    dar: true,
    icerik: cizG_K14_03(),
  },
  {
    kod: "G-H14-04",
    baslik: "Kombinasyon ile permütasyon ilişkisi",
    aciklama: "{A,B,C} kümesi tek bir kombinasyon seçimidir; elemanları kendi içinde 3 faktöriyel eşittir 6 farklı permütasyon (ABC, ACB, BAC, BCA, CAB, CBA) üretir ve C(n,k) çarpı k faktöriyel eşittir P(n,k) bağıntısını gösterir.",
    en: 420,
    boy: 268,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="248" rx="14" class="g-yonga"/>
  <text x="210" y="32" text-anchor="middle" class="g-metin g-soluk" font-size="13">1 seçim (kombinasyon)</text>
  <rect x="135" y="40" width="150" height="40" rx="12" class="g-prog"/>
  <text x="210" y="66" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="16">{ A, B, C }</text>

  <line x1="210" y1="80" x2="50" y2="128" class="g-bag"/>
  <line x1="210" y1="80" x2="114" y2="128" class="g-bag"/>
  <line x1="210" y1="80" x2="178" y2="128" class="g-bag"/>
  <line x1="210" y1="80" x2="242" y2="128" class="g-bag"/>
  <line x1="210" y1="80" x2="306" y2="128" class="g-bag"/>
  <line x1="210" y1="80" x2="370" y2="128" class="g-bag"/>

  <rect x="140" y="90" width="140" height="28" rx="14" class="g-yonga"/>
  <rect x="142" y="92" width="136" height="24" rx="12" class="g-hata"/>
  <text x="210" y="109" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">× 3! = 6 sıralama</text>

  <rect x="22" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="50" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">ABC</text>
  <rect x="86" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="114" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">ACB</text>
  <rect x="150" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="178" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">BAC</text>
  <rect x="214" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="242" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">BCA</text>
  <rect x="278" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="306" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">CAB</text>
  <rect x="342" y="130" width="56" height="36" rx="8" class="g-kutu"/>
  <text x="370" y="153" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">CBA</text>

  <text x="210" y="188" text-anchor="middle" class="g-metin g-soluk" font-size="13">6 farklı sıralama (permütasyon)</text>

  <rect x="24" y="202" width="372" height="42" rx="10" class="g-dolu"/>
  <text x="210" y="228" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">C(n, k) · k! = P(n, k)   ⇒   C(n, k) = P(n, k) / k!</text>
</g>`,
  },
  {
    kod: "G-H15-01",
    baslik: "Yıldız ve çubuk yöntemi",
    aciklama: "x + y + z = 7 denkleminin (2,4,1) ve (0,5,2) çözümleri 7 yıldız ve 2 çubukla 9 konumluk diziler olarak gösterilir; 9 yerden 2 çubuk seçimi C(9,2) eşittir 36 çözümü verir.",
    en: 420,
    boy: 298,
    dar: true,
    icerik: cizG_K15_01(),
  },
  {
    kod: "G-H15-02",
    baslik: "Kafes yolu ve harf dizisi eşlemesi",
    aciklama: "4 sağ ve 3 yukarı adımlık ızgarada (0,0)'dan (4,3)'e giden bir yol renklendirilir ve altındaki S S Y S Y Y S harf dizisiyle bire bir eşlenir; toplam yol sayısı C(7,3) eşittir 35'tir.",
    en: 420,
    boy: 324,
    dar: true,
    icerik: cizG_K15_02(),
  },
  {
    kod: "G-H15-03",
    baslik: "Özdeş harfli permütasyonlar",
    aciklama: "A1, A2, B harflerinin etiketli 6 dizilişi etiketler kaldırıldığında ikişer ikişer aynı olup AAB, ABA ve BAA olmak üzere 3 farklı dizilişe iner; sonuç 3 faktöriyel bölü 2 faktöriyel eşittir 3'tür.",
    en: 420,
    boy: 292,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="272" rx="14" class="g-yonga"/>
  <text x="122" y="36" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">Etiketli (3! = 6)</text>
  <text x="334" y="36" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">Etiketsiz (3)</text>

  <rect x="24" y="50" width="196" height="44" rx="10" class="g-prog"/>
  <text x="72" y="77" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">A₁A₂B</text>
  <text x="122" y="77" text-anchor="middle" class="g-metin g-soluk" font-size="14">≡</text>
  <text x="172" y="77" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">A₂A₁B</text>
  <line x1="226" y1="72" x2="264" y2="72" class="g-cizgi"/>
  <polygon points="272,72 262,67 262,77" class="g-uc"/>
  <rect x="278" y="52" width="112" height="40" rx="10" class="g-io"/>
  <text x="334" y="77" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="15">AAB</text>

  <rect x="24" y="108" width="196" height="44" rx="10" class="g-prog"/>
  <text x="72" y="135" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">A₁BA₂</text>
  <text x="122" y="135" text-anchor="middle" class="g-metin g-soluk" font-size="14">≡</text>
  <text x="172" y="135" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">A₂BA₁</text>
  <line x1="226" y1="130" x2="264" y2="130" class="g-cizgi"/>
  <polygon points="272,130 262,125 262,135" class="g-uc"/>
  <rect x="278" y="110" width="112" height="40" rx="10" class="g-io"/>
  <text x="334" y="135" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="15">ABA</text>

  <rect x="24" y="166" width="196" height="44" rx="10" class="g-prog"/>
  <text x="72" y="193" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">BA₁A₂</text>
  <text x="122" y="193" text-anchor="middle" class="g-metin g-soluk" font-size="14">≡</text>
  <text x="172" y="193" text-anchor="middle" class="g-metin g-kod g-kalin" font-size="14">BA₂A₁</text>
  <line x1="226" y1="188" x2="264" y2="188" class="g-cizgi"/>
  <polygon points="272,188 262,183 262,193" class="g-uc"/>
  <rect x="278" y="168" width="112" height="40" rx="10" class="g-io"/>
  <text x="334" y="193" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="15">BAA</text>

  <rect x="24" y="226" width="372" height="42" rx="10" class="g-dolu"/>
  <text x="210" y="252" text-anchor="middle" class="g-metin g-kalin" font-size="14">Her diziliş 2! kez sayılır  ⇒  3! / 2! = 3</text>
</g>`,
  },
  {
    kod: "G-H16-01",
    baslik: "Adsız gruplara bölme (2! bölümü)",
    aciklama: "Dört kişiyi adlı iki takıma ayırmanın 6 yolu, takım adları kaldırıldığında ikişer ikişer eşleşerek 3 adsız çift bölmesine iner; bu nedenle sonuç 2 faktöriyele bölünür.",
    en: 420,
    boy: 320,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="300" rx="14" class="g-yonga"/>
  <text x="122" y="34" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Adlı: Takım 1 | Takım 2 (6)</text>
  <text x="332" y="34" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">Adsız çiftler (3)</text>

  <rect x="22" y="48" width="200" height="60" rx="10" class="g-prog"/>
  <text x="122" y="72" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{A,B}  |  {C,D}</text>
  <text x="122" y="96" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{C,D}  |  {A,B}</text>
  <line x1="228" y1="78" x2="256" y2="78" class="g-cizgi"/>
  <polygon points="264,78 254,73 254,83" class="g-uc"/>
  <rect x="268" y="56" width="128" height="44" rx="10" class="g-io"/>
  <text x="332" y="83" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="13.5">{A,B}, {C,D}</text>

  <rect x="22" y="118" width="200" height="60" rx="10" class="g-prog"/>
  <text x="122" y="142" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{A,C}  |  {B,D}</text>
  <text x="122" y="166" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{B,D}  |  {A,C}</text>
  <line x1="228" y1="148" x2="256" y2="148" class="g-cizgi"/>
  <polygon points="264,148 254,143 254,153" class="g-uc"/>
  <rect x="268" y="126" width="128" height="44" rx="10" class="g-io"/>
  <text x="332" y="153" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="13.5">{A,C}, {B,D}</text>

  <rect x="22" y="188" width="200" height="60" rx="10" class="g-prog"/>
  <text x="122" y="212" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{A,D}  |  {B,C}</text>
  <text x="122" y="236" text-anchor="middle" class="g-metin g-kod" font-size="13.5">{B,C}  |  {A,D}</text>
  <line x1="228" y1="218" x2="256" y2="218" class="g-cizgi"/>
  <polygon points="264,218 254,213 254,223" class="g-uc"/>
  <rect x="268" y="196" width="128" height="44" rx="10" class="g-io"/>
  <text x="332" y="223" text-anchor="middle" class="g-metin g-kod g-kalin g-renk-c" font-size="13.5">{A,D}, {B,C}</text>

  <rect x="22" y="262" width="376" height="36" rx="10" class="g-dolu"/>
  <text x="210" y="285" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">C(4,2) · C(2,2) / 2! = 6 / 2 = 3 bölme</text>
</g>`,
  },
  {
    kod: "G-H17-01",
    baslik: "Güvercin yuvası ilkesi",
    aciklama: "Üstte 5 güvercin 4 yuvaya en dengeli şekilde 2, 1, 1, 1 olarak dağılır ve en az bir yuvada tavan(5/4) eşittir 2 güvercin bulunur. Altta 10 güvercin 4 yuvaya 3, 3, 2, 2 olarak dağılır ve en az bir yuvada tavan(10/4) eşittir 3 güvercin bulunur.",
    en: 420,
    boy: 324,
    dar: true,
    icerik: cizG_K17_01(),
  },
  {
    kod: "G-H17-02",
    baslik: "Eşkenar üçgende 5 nokta",
    aciklama: "Kenarı 2 olan eşkenar üçgen, kenarı 1 olan 4 eş küçük eşkenar üçgene bölünür; 5 nokta yerleştirildiğinde güvercin yuvası ilkesiyle ikisi aynı küçük üçgene düşer ve aralarındaki uzaklık en çok 1 olur.",
    en: 420,
    boy: 324,
    dar: true,
    icerik: cizG_K17_02(),
  },
  {
    kod: "G-H17-03",
    baslik: "En kötü durum analizi",
    aciklama: "3 kırmızı, 4 mavi ve 5 yeşil top bulunan torbadan aynı renkten 2 top garantilemek için en kötü durumda ilk 3 çekilişin hepsi farklı renk gelir; 4. çekiliş mecburen ilk üç renkten biriyle eşleşir.",
    en: 420,
    boy: 288,
    dar: true,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="10" y="10" width="400" height="268" rx="14" class="g-yonga"/>

  <rect x="24" y="22" width="372" height="40" rx="10" class="g-kutu"/>
  <text x="38" y="47" class="g-metin g-kalin" font-size="13.5">Torba:</text>
  <circle cx="102" cy="42" r="7" class="g-renk-b"/>
  <text x="115" y="47" class="g-metin g-renk-b" font-size="13.5">3 Kırmızı</text>
  <circle cx="204" cy="42" r="7" class="g-renk-a"/>
  <text x="217" y="47" class="g-metin g-renk-a" font-size="13.5">4 Mavi</text>
  <circle cx="294" cy="42" r="7" class="g-renk-c"/>
  <text x="307" y="47" class="g-metin g-renk-c" font-size="13.5">5 Yeşil</text>

  <text x="210" y="84" text-anchor="middle" class="g-metin g-soluk" font-size="13">En kötü durum (şanssız çekiliş sırası)</text>

  <rect x="24" y="96" width="78" height="88" rx="10" class="g-hata"/>
  <text x="63" y="116" text-anchor="middle" class="g-metin g-soluk" font-size="13">1. çekiş</text>
  <circle cx="63" cy="144" r="14" class="g-renk-b"/>
  <text x="63" y="175" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">Kırmızı</text>

  <rect x="114" y="96" width="78" height="88" rx="10" class="g-prog"/>
  <text x="153" y="116" text-anchor="middle" class="g-metin g-soluk" font-size="13">2. çekiş</text>
  <circle cx="153" cy="144" r="14" class="g-renk-a"/>
  <text x="153" y="175" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">Mavi</text>

  <rect x="204" y="96" width="78" height="88" rx="10" class="g-io"/>
  <text x="243" y="116" text-anchor="middle" class="g-metin g-soluk" font-size="13">3. çekiş</text>
  <circle cx="243" cy="144" r="14" class="g-renk-c"/>
  <text x="243" y="175" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">Yeşil</text>

  <line x1="295" y1="94" x2="295" y2="190" class="g-kesik"/>

  <rect x="308" y="96" width="88" height="88" rx="10" class="g-uyari"/>
  <text x="352" y="116" text-anchor="middle" class="g-metin g-kalin" font-size="13">4. çekiş</text>
  <circle cx="352" cy="144" r="14" class="g-dolu"/>
  <text x="352" y="150" text-anchor="middle" class="g-metin g-kalin" font-size="15">?</text>
  <text x="352" y="175" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">Eşleşir!</text>

  <text x="153" y="208" text-anchor="middle" class="g-metin g-soluk" font-size="13">3 farklı renk (eşleşme yok)</text>

  <rect x="24" y="224" width="372" height="40" rx="10" class="g-dolu"/>
  <text x="210" y="249" text-anchor="middle" class="g-metin g-kalin" font-size="14">2 aynı renk garantisi: 3 + 1 = 4 çekiliş</text>
</g>`,
  },
];

// --- Bölüm 2 (G-H18-01 .. G-H11-01) ---

function ok(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cizgiCls = "g-cizgi",
  ucCls = "g-uc",
  ucBoy = 8,
  ucYariEn = 4.2,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const px = -uy;
  const py = ux;
  const bx = x2 - ux * ucBoy;
  const by = y2 - uy * ucBoy;
  const p1x = bx + px * ucYariEn;
  const p1y = by + py * ucYariEn;
  const p2x = bx - px * ucYariEn;
  const p2y = by - py * ucYariEn;
  return (
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" class="${cizgiCls}"/>` +
    `<polygon points="${f(x2)},${f(y2)} ${f(p1x)},${f(p1y)} ${f(p2x)},${f(p2y)}" class="${ucCls}"/>`
  );
}

function ciftOk(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cizgiCls = "g-cizgi",
  ucCls = "g-uc",
  ucBoy = 7.5,
  ucYariEn = 4,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const px = -uy;
  const py = ux;
  const ax = x1 + ux * ucBoy;
  const ay = y1 + uy * ucBoy;
  const bx = x2 - ux * ucBoy;
  const by = y2 - uy * ucBoy;
  const t1 = `${f(x1)},${f(y1)} ${f(ax + px * ucYariEn)},${f(ay + py * ucYariEn)} ${f(ax - px * ucYariEn)},${f(ay - py * ucYariEn)}`;
  const t2 = `${f(x2)},${f(y2)} ${f(bx + px * ucYariEn)},${f(by + py * ucYariEn)} ${f(bx - px * ucYariEn)},${f(by - py * ucYariEn)}`;
  return (
    `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" class="${cizgiCls}"/>` +
    `<polygon points="${t1}" class="${ucCls}"/>` +
    `<polygon points="${t2}" class="${ucCls}"/>`
  );
}

function binom(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    r = (r * (n - i + 1)) / i;
  }
  return Math.round(r);
}

// ============================================================================
// 15. G-H18-01 — Pascal üçgeni (n = 0…6)
// ============================================================================
function pascalUcgeniSvg(): string {
  const cx = 228;
  const dx = 48;
  const dy = 38;
  const y0 = 34;
  const hucreEn = 36;
  const hucreBoy = 26;
  const parcalar: string[] = [];

  const pos = (n: number, k: number) => ({
    x: cx + (k - n / 2) * dx,
    y: y0 + n * dy,
  });

  // Satır etiketleri ve hücreler
  for (let n = 0; n <= 6; n++) {
    const y = y0 + n * dy;
    parcalar.push(
      `<text x="16" y="${f(y + 5)}" class="g-metin g-soluk g-kod" font-size="13">n=${n}</text>`,
    );
    for (let k = 0; k <= n; k++) {
      const { x, y: cy } = pos(n, k);
      const ustIkili = n === 4 && (k === 1 || k === 2);
      const toplam = n === 5 && k === 2;
      const kutuCls = toplam ? "g-prog" : ustIkili ? "g-uyari" : "g-kutu";
      const yaziCls = toplam
        ? "g-metin g-kalin g-renk-a"
        : ustIkili
          ? "g-metin g-kalin g-renk-d"
          : "g-metin";
      parcalar.push(
        `<rect x="${f(x - hucreEn / 2)}" y="${f(cy - hucreBoy / 2)}" width="${hucreEn}" height="${hucreBoy}" rx="6" class="${kutuCls}"/>`,
      );
      parcalar.push(
        `<text x="${f(x)}" y="${f(cy + 5)}" text-anchor="middle" class="${yaziCls}" font-size="14">${binom(n, k)}</text>`,
      );
    }
  }

  // 4 + 6 -> 10 okları
  const p4 = pos(4, 1);
  const p6 = pos(4, 2);
  const p10 = pos(5, 2);
  parcalar.push(
    ok(p4.x + 6, p4.y + hucreBoy / 2 + 1, p10.x - 8, p10.y - hucreBoy / 2 - 1, "g-seri-a g-ince", "g-renk-a", 7, 3.6),
  );
  parcalar.push(
    ok(p6.x - 6, p6.y + hucreBoy / 2 + 1, p10.x + 8, p10.y - hucreBoy / 2 - 1, "g-seri-a g-ince", "g-renk-a", 7, 3.6),
  );

  // Alt özet kutusu
  parcalar.push(`<rect x="16" y="290" width="388" height="32" rx="6" class="g-yonga"/>`);
  parcalar.push(
    `<text x="210" y="311" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">C(5,2) = C(4,1) + C(4,2)  →  4 + 6 = 10</text>`,
  );

  return parcalar.join("\n");
}

// ============================================================================
// 16. G-H18-02 — Hokey sopası: 1 + 3 + 6 + 10 = 20
// ============================================================================
function hokeySopasiSvg(): string {
  const cx = 228;
  const dx = 48;
  const dy = 38;
  const y0 = 34;
  const hucreEn = 36;
  const hucreBoy = 26;
  const parcalar: string[] = [];

  const pos = (n: number, k: number) => ({
    x: cx + (k - n / 2) * dx,
    y: y0 + n * dy,
  });

  const sap = [
    [2, 2],
    [3, 2],
    [4, 2],
    [5, 2],
  ] as const;
  const ucu = [6, 3] as const;

  // Arka planda hokey sopası gövde çizgisi
  const pBas = pos(2, 2);
  const pBukum = pos(5, 2);
  const pUc = pos(6, 3);
  parcalar.push(
    `<line x1="${f(pBas.x)}" y1="${f(pBas.y)}" x2="${f(pBukum.x)}" y2="${f(pBukum.y)}" class="g-seri-d"/>`,
  );
  parcalar.push(
    `<line x1="${f(pBukum.x)}" y1="${f(pBukum.y)}" x2="${f(pUc.x)}" y2="${f(pUc.y)}" class="g-seri-a"/>`,
  );

  for (let n = 0; n <= 6; n++) {
    const y = y0 + n * dy;
    parcalar.push(
      `<text x="16" y="${f(y + 5)}" class="g-metin g-soluk g-kod" font-size="13">n=${n}</text>`,
    );
    for (let k = 0; k <= n; k++) {
      const { x, y: cy } = pos(n, k);
      const sapta = sap.some(([sn, sk]) => sn === n && sk === k);
      const ucta = n === ucu[0] && k === ucu[1];
      const kutuCls = ucta ? "g-prog" : sapta ? "g-uyari" : "g-kutu";
      const yaziCls = ucta
        ? "g-metin g-kalin g-renk-a"
        : sapta
          ? "g-metin g-kalin g-renk-d"
          : "g-metin g-soluk";
      parcalar.push(
        `<rect x="${f(x - hucreEn / 2)}" y="${f(cy - hucreBoy / 2)}" width="${hucreEn}" height="${hucreBoy}" rx="6" class="${kutuCls}"/>`,
      );
      parcalar.push(
        `<text x="${f(x)}" y="${f(cy + 5)}" text-anchor="middle" class="${yaziCls}" font-size="14">${binom(n, k)}</text>`,
      );
    }
  }

  // Bükülme oku (10 -> 20)
  parcalar.push(
    ok(pBukum.x + 8, pBukum.y + hucreBoy / 2 + 1, pUc.x - 8, pUc.y - hucreBoy / 2 - 1, "g-seri-a g-ince", "g-renk-a", 7, 3.6),
  );

  // Alt özet kutusu
  parcalar.push(`<rect x="16" y="290" width="388" height="36" rx="6" class="g-yonga"/>`);
  parcalar.push(
    `<text x="210" y="313" text-anchor="middle" class="g-metin g-kalin" font-size="14"><tspan class="g-renk-d">1 + 3 + 6 + 10</tspan> = <tspan class="g-renk-a">20</tspan>  <tspan class="g-soluk" font-size="13">(C(6,3))</tspan></text>`,
  );

  return parcalar.join("\n");
}

// ============================================================================
// 17. G-H18-03 — (x + y)^3 açılımında x^2 y terimi
// ============================================================================
function binomKubuSvg(): string {
  const parcalar: string[] = [];
  parcalar.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="15">(x + y)³ = (x + y) · (x + y) · (x + y)</text>`,
  );
  parcalar.push(
    `<text x="210" y="45" text-anchor="middle" class="g-metin g-soluk" font-size="13">x²y için üç çarpandan tam birinden y, ikisinden x seçilir</text>`,
  );

  const satirlar = [
    { no: "1.", yIndeks: 0, sonuc: "y·x·x" },
    { no: "2.", yIndeks: 1, sonuc: "x·y·x" },
    { no: "3.", yIndeks: 2, sonuc: "x·x·y" },
  ];

  satirlar.forEach((s, idx) => {
    const ry = 60 + idx * 68;
    parcalar.push(`<rect x="14" y="${ry}" width="392" height="58" rx="8" class="g-yonga"/>`);
    parcalar.push(
      `<text x="28" y="${ry + 34}" class="g-metin g-soluk g-kalin" font-size="13.5">${s.no}</text>`,
    );

    for (let c = 0; c < 3; c++) {
      const fx = 50 + c * 92;
      const ySecili = c === s.yIndeks;
      // Çarpan çerçevesi
      parcalar.push(
        `<rect x="${fx}" y="${ry + 11}" width="80" height="36" rx="6" class="g-kutu"/>`,
      );
      // x kutusu
      parcalar.push(
        `<rect x="${fx + 5}" y="${ry + 15}" width="30" height="28" rx="4" class="${ySecili ? "g-sabit" : "g-prog"}"/>`,
      );
      parcalar.push(
        `<text x="${fx + 20}" y="${ry + 34}" text-anchor="middle" class="g-metin ${ySecili ? "g-soluk" : "g-kalin g-renk-a"}" font-size="14">x</text>`,
      );
      // + işareti
      parcalar.push(
        `<text x="${fx + 40}" y="${ry + 34}" text-anchor="middle" class="g-metin g-soluk" font-size="13">+</text>`,
      );
      // y kutusu
      parcalar.push(
        `<rect x="${fx + 45}" y="${ry + 15}" width="30" height="28" rx="4" class="${ySecili ? "g-uyari" : "g-sabit"}"/>`,
      );
      parcalar.push(
        `<text x="${fx + 60}" y="${ry + 34}" text-anchor="middle" class="g-metin ${ySecili ? "g-kalin g-renk-d" : "g-soluk"}" font-size="14">y</text>`,
      );
    }

    parcalar.push(
      `<text x="330" y="${ry + 34}" class="g-metin g-kalin" font-size="13.5">→ ${s.sonuc}</text>`,
    );
  });

  // Alt özet kutusu
  parcalar.push(`<rect x="14" y="272" width="392" height="36" rx="8" class="g-prog"/>`);
  parcalar.push(
    `<text x="210" y="295" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">C(3, 1) = 3 farklı seçim  ⇒  terim 3x²y</text>`,
  );

  return parcalar.join("\n");
}

// ============================================================================
// 18. G-H19-01 — İki küme Venn (Dahil Etme–Dışlama)
// ============================================================================
function ikiKumeVennSvg(): string {
  const p: string[] = [];

  // 1. Adım kartı
  p.push(`<rect x="12" y="10" width="396" height="134" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="26" y="32" class="g-metin g-kalin" font-size="14">1. Adım: |A| + |B| toplanır</text>`,
  );
  // İki daire (merkezler 150, 214, y=88, r=44)
  p.push(`<circle cx="150" cy="88" r="44" class="g-dolgu-a"/>`);
  p.push(`<circle cx="214" cy="88" r="44" class="g-dolgu-b"/>`);
  p.push(`<circle cx="150" cy="88" r="44" class="g-seri-a g-ince"/>`);
  p.push(`<circle cx="214" cy="88" r="44" class="g-seri-b g-ince"/>`);
  p.push(`<text x="94" y="56" class="g-metin g-kalin g-renk-a" font-size="14">A</text>`);
  p.push(`<text x="262" y="56" class="g-metin g-kalin g-renk-b" font-size="14">B</text>`);
  // Sayılma sayıları: 1, 2, 1
  p.push(`<text x="128" y="93" text-anchor="middle" class="g-metin g-kalin" font-size="15">1</text>`);
  p.push(`<circle cx="182" cy="88" r="14" class="g-hata"/>`);
  p.push(`<text x="182" y="93" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">2</text>`);
  p.push(`<text x="236" y="93" text-anchor="middle" class="g-metin g-kalin" font-size="15">1</text>`);
  // Sağ açıklama
  p.push(`<text x="292" y="82" class="g-metin g-kalin g-renk-b" font-size="13.5">A ∩ B bölgesi</text>`);
  p.push(`<text x="292" y="102" class="g-metin g-renk-b" font-size="13">2 kez sayıldı!</text>`);

  // Geçiş oku
  p.push(ok(182, 146, 182, 178, "g-seri-b g-ince", "g-renk-b", 8, 4.2));
  p.push(
    `<text x="196" y="167" class="g-metin g-kalin g-renk-b" font-size="13.5">− |A ∩ B| çıkarılır</text>`,
  );

  // 2. Adım kartı
  p.push(`<rect x="12" y="182" width="396" height="136" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="26" y="204" class="g-metin g-kalin" font-size="14">2. Adım: |A ∪ B| = |A| + |B| − |A ∩ B|</text>`,
  );
  p.push(`<circle cx="150" cy="260" r="44" class="g-dolgu-a"/>`);
  p.push(`<circle cx="214" cy="260" r="44" class="g-dolgu-b"/>`);
  p.push(`<circle cx="150" cy="260" r="44" class="g-seri-a g-ince"/>`);
  p.push(`<circle cx="214" cy="260" r="44" class="g-seri-b g-ince"/>`);
  p.push(`<text x="94" y="228" class="g-metin g-kalin g-renk-a" font-size="14">A</text>`);
  p.push(`<text x="262" y="228" class="g-metin g-kalin g-renk-b" font-size="14">B</text>`);
  // Sayılma sayıları: 1, 1, 1
  p.push(`<text x="128" y="265" text-anchor="middle" class="g-metin g-kalin" font-size="15">1</text>`);
  p.push(`<circle cx="182" cy="260" r="14" class="g-io"/>`);
  p.push(`<text x="182" y="265" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="15">1</text>`);
  p.push(`<text x="236" y="265" text-anchor="middle" class="g-metin g-kalin" font-size="15">1</text>`);
  // Sağ açıklama
  p.push(`<text x="292" y="254" class="g-metin g-kalin g-renk-c" font-size="13.5">Her bölge</text>`);
  p.push(`<text x="292" y="274" class="g-metin g-renk-c" font-size="13">tam 1 kez!</text>`);

  return p.join("\n");
}

// ============================================================================
// 19. G-H19-02 — Üç küme Venn, üç adımda sayılma sayısı (en: 640)
// ============================================================================
function ucKumeVennSvg(): string {
  const p: string[] = [];
  const adimlar = [
    {
      x: 12,
      baslik: "1. + Tekliler",
      alt: "+|A| + |B| + |C|",
      sayilar: { a: "1", b: "1", c: "1", ab: "2", ac: "2", bc: "2", abc: "3" },
      ikiliCls: "g-renk-d",
      ortaKutu: "g-hata",
      ortaCls: "g-renk-b",
      dipnot: "ikililer 2, orta 3 kez",
      dipCls: "g-renk-b",
    },
    {
      x: 222,
      baslik: "2. − İkililer",
      alt: "−|A∩B| − |A∩C| − |B∩C|",
      sayilar: { a: "1", b: "1", c: "1", ab: "1", ac: "1", bc: "1", abc: "0" },
      ikiliCls: "g-renk-c",
      ortaKutu: "g-hata",
      ortaCls: "g-renk-b",
      dipnot: "orta 3 − 3 = 0 oldu!",
      dipCls: "g-renk-b",
    },
    {
      x: 432,
      baslik: "3. + Üçlü",
      alt: "+ |A ∩ B ∩ C|",
      sayilar: { a: "1", b: "1", c: "1", ab: "1", ac: "1", bc: "1", abc: "1" },
      ikiliCls: "g-renk-c",
      ortaKutu: "g-io",
      ortaCls: "g-renk-c",
      dipnot: "her bölge tam 1 kez ✓",
      dipCls: "g-renk-c",
    },
  ];

  for (const a of adimlar) {
    const cx = a.x + 98;
    p.push(`<rect x="${a.x}" y="10" width="196" height="250" rx="8" class="g-yonga"/>`);
    p.push(
      `<text x="${cx}" y="33" text-anchor="middle" class="g-metin g-kalin" font-size="14">${a.baslik}</text>`,
    );
    p.push(
      `<text x="${cx}" y="52" text-anchor="middle" class="g-metin g-soluk" font-size="13">${a.alt}</text>`,
    );

    const ax = cx - 24;
    const ay = 124;
    const bx = cx + 24;
    const by = 124;
    const ccx = cx;
    const ccy = 164;
    const r = 44;

    p.push(`<circle cx="${ax}" cy="${ay}" r="${r}" class="g-dolgu-a"/>`);
    p.push(`<circle cx="${bx}" cy="${by}" r="${r}" class="g-dolgu-b"/>`);
    p.push(`<circle cx="${ccx}" cy="${ccy}" r="${r}" class="g-dolgu-c"/>`);
    p.push(`<circle cx="${ax}" cy="${ay}" r="${r}" class="g-seri-a g-ince"/>`);
    p.push(`<circle cx="${bx}" cy="${by}" r="${r}" class="g-seri-b g-ince"/>`);
    p.push(`<circle cx="${ccx}" cy="${ccy}" r="${r}" class="g-seri-c g-ince"/>`);

    // Küme harfleri
    p.push(`<text x="${cx - 72}" y="88" class="g-metin g-kalin g-renk-a" font-size="13.5">A</text>`);
    p.push(`<text x="${cx + 62}" y="88" class="g-metin g-kalin g-renk-b" font-size="13.5">B</text>`);
    p.push(`<text x="${cx + 46}" y="208" class="g-metin g-kalin g-renk-c" font-size="13.5">C</text>`);

    // 7 bölge sayıları (doğrulanmış merkez koordinatları)
    p.push(`<text x="${cx - 42}" y="120" text-anchor="middle" class="g-metin g-kalin" font-size="14">${a.sayilar.a}</text>`);
    p.push(`<text x="${cx + 42}" y="120" text-anchor="middle" class="g-metin g-kalin" font-size="14">${a.sayilar.b}</text>`);
    p.push(`<text x="${cx}" y="192" text-anchor="middle" class="g-metin g-kalin" font-size="14">${a.sayilar.c}</text>`);

    p.push(`<text x="${cx}" y="110" text-anchor="middle" class="g-metin g-kalin ${a.ikiliCls}" font-size="14">${a.sayilar.ab}</text>`);
    p.push(`<text x="${cx - 25}" y="160" text-anchor="middle" class="g-metin g-kalin ${a.ikiliCls}" font-size="14">${a.sayilar.ac}</text>`);
    p.push(`<text x="${cx + 25}" y="160" text-anchor="middle" class="g-metin g-kalin ${a.ikiliCls}" font-size="14">${a.sayilar.bc}</text>`);

    p.push(`<circle cx="${cx}" cy="140" r="12" class="${a.ortaKutu}"/>`);
    p.push(`<text x="${cx}" y="145" text-anchor="middle" class="g-metin g-kalin ${a.ortaCls}" font-size="14">${a.sayilar.abc}</text>`);

    p.push(
      `<text x="${cx}" y="246" text-anchor="middle" class="g-metin g-kalin ${a.dipCls}" font-size="13">${a.dipnot}</text>`,
    );
  }

  return p.join("\n");
}

// ============================================================================
// 20. G-H19-03 — Düzensizlik n = 3 (6 permütasyon, 2 düzensizlik)
// ============================================================================
function duzensizlikSvg(): string {
  const p: string[] = [];
  p.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="14">3 zarf ve 3 mektup: 3! = 6 permütasyon</text>`,
  );

  const kolX = [44, 126, 208];
  kolX.forEach((kx, i) => {
    p.push(
      `<text x="${kx + 30}" y="48" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">Zarf ${i + 1}</text>`,
    );
  });
  p.push(
    `<text x="342" y="48" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">Durum</text>`,
  );

  const permler: [number, number, number][] = [
    [1, 2, 3],
    [1, 3, 2],
    [2, 1, 3],
    [3, 2, 1],
    [2, 3, 1],
    [3, 1, 2],
  ];

  permler.forEach((perm, rIdx) => {
    const ry = 58 + rIdx * 43;
    const sabitSayisi = perm.filter((v, i) => v === i + 1).length;
    const duzensiz = sabitSayisi === 0;

    p.push(
      `<rect x="14" y="${ry}" width="392" height="36" rx="6" class="${duzensiz ? "g-io" : "g-yonga"}"/>`,
    );

    perm.forEach((mektup, cIdx) => {
      const ex = kolX[cIdx];
      const ey = ry + 4;
      const sabit = mektup === cIdx + 1;
      const zarfCls = sabit ? "g-hata" : "g-kutu";
      const yaziCls = sabit
        ? "g-metin g-kalin g-renk-b"
        : duzensiz
          ? "g-metin g-kalin g-renk-c"
          : "g-metin";
      p.push(`<rect x="${ex}" y="${ey}" width="60" height="28" rx="4" class="${zarfCls}"/>`);
      p.push(
        `<polyline points="${ex + 2},${ey + 2} ${ex + 30},${ey + 11} ${ex + 58},${ey + 2}" class="g-bag"/>`,
      );
      p.push(
        `<text x="${ex + 30}" y="${ey + 23}" text-anchor="middle" class="${yaziCls}" font-size="13.5">${mektup}</text>`,
      );
    });

    if (duzensiz) {
      p.push(
        `<text x="342" y="${ry + 23}" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">✓ Düzensizlik</text>`,
      );
    } else {
      p.push(
        `<text x="342" y="${ry + 23}" text-anchor="middle" class="g-metin g-renk-b" font-size="13">${sabitSayisi} sabit</text>`,
      );
    }
  });

  p.push(`<rect x="14" y="320" width="392" height="32" rx="6" class="g-io"/>`);
  p.push(
    `<text x="210" y="341" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">D₃ = 2  (hiçbir mektup kendi zarfında değil)</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 21. G-H20-01 — Doğrular: 1, 2, 3, 4 doğru -> 2, 4, 7, 11 bölge (genel konum)
// ============================================================================
interface Nokta {
  x: number;
  y: number;
}
interface Dogru {
  a: number;
  b: number;
  c: number; // a*x + b*y + c = 0
}

function dogruYap(m: number, k: number): Dogru {
  // y = m*x + k  =>  m*x - y + k = 0
  return { a: m, b: -1, c: k };
}

function kesisim(d1: Dogru, d2: Dogru): Nokta | null {
  const det = d1.a * d2.b - d2.a * d1.b;
  if (Math.abs(det) < 1e-9) return null;
  return {
    x: (d1.b * d2.c - d2.b * d1.c) / det,
    y: (d2.a * d1.c - d1.a * d2.c) / det,
  };
}

function cokgenKes(poly: Nokta[], d: Dogru, isaret: 1 | -1): Nokta[] {
  const deger = (pt: Nokta) => isaret * (d.a * pt.x + d.b * pt.y + d.c);
  const sonuc: Nokta[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = deger(a);
    const db = deger(b);
    if (da >= -1e-9) sonuc.push(a);
    if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) {
      const t = da / (da - db);
      sonuc.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) });
    }
  }
  return sonuc;
}

function cokgenAlaniVeMerkezi(poly: Nokta[]): { alan: number; x: number; y: number } {
  let ikiAlan = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const cross = a.x * b.y - b.x * a.y;
    ikiAlan += cross;
    cx += (a.x + b.x) * cross;
    cy += (a.y + b.y) * cross;
  }
  const alan = Math.abs(ikiAlan) / 2;
  if (Math.abs(ikiAlan) < 1e-6) return { alan: 0, x: 0, y: 0 };
  return { alan, x: cx / (3 * ikiAlan), y: cy / (3 * ikiAlan) };
}

function dogruKutuKesimi(d: Dogru, W: number, H: number): [Nokta, Nokta] {
  const kenarlar: Dogru[] = [
    { a: 1, b: 0, c: 0 }, // x = 0
    { a: 1, b: 0, c: -W }, // x = W
    { a: 0, b: 1, c: 0 }, // y = 0
    { a: 0, b: 1, c: -H }, // y = H
  ];
  const uclar: Nokta[] = [];
  for (const k of kenarlar) {
    const pt = kesisim(d, k);
    if (
      pt &&
      pt.x >= -1e-5 &&
      pt.x <= W + 1e-5 &&
      pt.y >= -1e-5 &&
      pt.y <= H + 1e-5 &&
      !uclar.some((u) => Math.hypot(u.x - pt.x, u.y - pt.y) < 1e-3)
    ) {
      uclar.push(pt);
    }
  }
  return [uclar[0], uclar[1]];
}

function dogrularBolgeSvg(): string {
  const W = 176;
  const H = 120;
  // 4 doğru genel konumda: 6 kesişim de çerçeve içinde, üçü bir noktadan geçmez
  const dogrular: Dogru[] = [
    dogruYap(0.33, 17.22), // L1: üstten sağa inen
    dogruYap(-0.33, 107.85), // L2: alttan sağa yükselen
    dogruYap(1.09, -11.46), // L3: soldan sağa dik inen
    dogruYap(-1.8, 187.77), // L4: sağdan sola dik inen
  ];

  const paneller = [
    { n: 1, bolge: 2, px: 12, py: 10 },
    { n: 2, bolge: 4, px: 216, py: 10 },
    { n: 3, bolge: 7, px: 12, py: 174 },
    { n: 4, bolge: 11, px: 216, py: 174 },
  ];

  const p: string[] = [];

  for (const panel of paneller) {
    p.push(`<rect x="${panel.px}" y="${panel.py}" width="192" height="154" rx="8" class="g-yonga"/>`);
    p.push(
      `<text x="${panel.px + 96}" y="${panel.py + 21}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">${panel.n} doğru → <tspan class="g-renk-a">${panel.bolge} bölge</tspan></text>`,
    );

    const ox = panel.px + 8;
    const oy = panel.py + 28;
    p.push(`<rect x="${ox}" y="${oy}" width="${W}" height="${H}" rx="4" class="g-kutu"/>`);

    // Bölgeleri Sutherland-Hodgman ile hesapla
    let bolgeler: Nokta[][] = [
      [
        { x: 0, y: 0 },
        { x: W, y: 0 },
        { x: W, y: H },
        { x: 0, y: H },
      ],
    ];
    for (let i = 0; i < panel.n; i++) {
      const yeni: Nokta[][] = [];
      for (const poly of bolgeler) {
        const poz = cokgenKes(poly, dogrular[i], 1);
        const neg = cokgenKes(poly, dogrular[i], -1);
        if (poz.length >= 3 && cokgenAlaniVeMerkezi(poz).alan > 1) yeni.push(poz);
        if (neg.length >= 3 && cokgenAlaniVeMerkezi(neg).alan > 1) yeni.push(neg);
      }
      bolgeler = yeni;
    }

    // Bölgeleri soldan sağa, yukarıdan aşağı sırala
    const merkezler = bolgeler
      .map((poly) => cokgenAlaniVeMerkezi(poly))
      .sort((a, b) => Math.round(a.y / 28) - Math.round(b.y / 28) || a.x - b.x);

    // Doğruları çiz (en son eklenen mavi vurgulu)
    for (let i = 0; i < panel.n; i++) {
      const [u1, u2] = dogruKutuKesimi(dogrular[i], W, H);
      const cls = i === panel.n - 1 ? "g-seri-a g-ince" : "g-cizgi";
      p.push(
        `<line x1="${f(ox + u1.x)}" y1="${f(oy + u1.y)}" x2="${f(ox + u2.x)}" y2="${f(oy + u2.y)}" class="${cls}"/>`,
      );
    }

    // Kesişim noktaları
    for (let i = 0; i < panel.n; i++) {
      for (let j = i + 1; j < panel.n; j++) {
        const pt = kesisim(dogrular[i], dogrular[j]);
        if (pt && pt.x > 0 && pt.x < W && pt.y > 0 && pt.y < H) {
          p.push(`<circle cx="${f(ox + pt.x)}" cy="${f(oy + pt.y)}" r="2.8" class="g-renk-b"/>`);
        }
      }
    }

    // Bölge numaraları
    merkezler.forEach((m, idx) => {
      p.push(
        `<text x="${f(ox + m.x)}" y="${f(oy + m.y + 4.5)}" text-anchor="middle" class="g-metin g-kalin" font-size="13">${idx + 1}</text>`,
      );
    });
  }

  p.push(`<rect x="12" y="336" width="396" height="30" rx="6" class="g-prog"/>`);
  p.push(
    `<text x="210" y="356" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">d(n) = d(n−1) + n   →   2, 4, 7, 11, …</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 22. G-H20-02 — Hanoi Kuleleri: 3 adımda özyineleme (en: 640)
// ============================================================================
function hanoiSvg(): string {
  const p: string[] = [];
  const diskEn = [46, 36, 26, 18]; // 0 = en büyük, 3 = en küçük
  const diskBoy = 12;

  const paneller = [
    {
      x: 12,
      baslik: "1. Üst n−1 → B",
      maliyet: "h(n−1)",
      // her çubukta alttan üste disk indeksleri
      cubuklar: [[0], [1, 2, 3], []] as number[][],
      okBas: 0,
      okBit: 1,
      okCls: "g-seri-a g-ince",
      ucCls: "g-renk-a",
      okYaziCls: "g-renk-a",
    },
    {
      x: 222,
      baslik: "2. En büyük → C",
      maliyet: "1 hamle",
      cubuklar: [[], [1, 2, 3], [0]] as number[][],
      okBas: 0,
      okBit: 2,
      okCls: "g-seri-d g-ince",
      ucCls: "g-renk-d",
      okYaziCls: "g-renk-d",
    },
    {
      x: 432,
      baslik: "3. Üst n−1 → C",
      maliyet: "h(n−1)",
      cubuklar: [[], [], [0, 1, 2, 3]] as number[][],
      okBas: 1,
      okBit: 2,
      okCls: "g-seri-a g-ince",
      ucCls: "g-renk-a",
      okYaziCls: "g-renk-a",
    },
  ];

  const etiketler = ["A", "B", "C"];

  for (const panel of paneller) {
    const cx = panel.x + 98;
    p.push(`<rect x="${panel.x}" y="10" width="196" height="166" rx="8" class="g-yonga"/>`);
    p.push(
      `<text x="${cx}" y="32" text-anchor="middle" class="g-metin g-kalin" font-size="14">${panel.baslik}</text>`,
    );

    const tabanY = 144;
    const pegX = [panel.x + 38, panel.x + 98, panel.x + 158];

    // Taban ve çubuklar
    p.push(`<line x1="${panel.x + 14}" y1="${tabanY}" x2="${panel.x + 182}" y2="${tabanY}" class="g-cizgi"/>`);
    pegX.forEach((px, i) => {
      p.push(`<line x1="${px}" y1="78" x2="${px}" y2="${tabanY}" class="g-eksen"/>`);
      p.push(
        `<text x="${px}" y="164" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">${etiketler[i]}</text>`,
      );
    });

    // Diskler
    panel.cubuklar.forEach((yigin, cIdx) => {
      yigin.forEach((diskIdx, seviye) => {
        const w = diskEn[diskIdx];
        const dx = pegX[cIdx] - w / 2;
        const dy = tabanY - (seviye + 1) * (diskBoy + 1);
        const cls = diskIdx === 0 ? "g-uyari" : "g-prog";
        p.push(`<rect x="${f(dx)}" y="${f(dy)}" width="${w}" height="${diskBoy}" rx="3" class="${cls}"/>`);
      });
    });

    // Üst taşıma oku
    const x1 = pegX[panel.okBas];
    const x2 = pegX[panel.okBit];
    const yOk = 64;
    p.push(ok(x1, yOk, x2, yOk, panel.okCls, panel.ucCls, 7.5, 4));
    p.push(
      `<text x="${f((x1 + x2) / 2)}" y="56" text-anchor="middle" class="g-metin g-kalin ${panel.okYaziCls}" font-size="13">${panel.maliyet}</text>`,
    );
  }

  // Alt formül bandı
  p.push(`<rect x="12" y="186" width="616" height="34" rx="8" class="g-prog"/>`);
  p.push(
    `<text x="320" y="208" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">Toplam hamle:  h(n) = h(n−1) + 1 + h(n−1) = 2·h(n−1) + 1</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 23. G-H20-03 — Merdiven / 2×n domino kaplama
// ============================================================================
function dominoKaplamaSvg(): string {
  const p: string[] = [];
  const hucre = 26;
  const sutunSay = 7;

  p.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="14">2 × n şeridi 1 × 2 dominolarla kaplama</text>`,
  );

  // Yardımcı: 2 x 7 ızgara çiz
  const izgaraCiz = (x0: number, y0: number, doluSutun: number) => {
    for (let c = doluSutun; c < sutunSay; c++) {
      for (let r = 0; r < 2; r++) {
        p.push(
          `<rect x="${x0 + c * hucre}" y="${y0 + r * hucre}" width="${hucre}" height="${hucre}" class="g-kutu"/>`,
        );
      }
    }
  };

  // Durum 1: Sol dik domino
  p.push(`<rect x="14" y="38" width="392" height="106" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="28" y="60" class="g-metin g-kalin g-renk-a" font-size="13.5">1. Sol uçta 1 dik domino</text>`,
  );
  const gx = 28;
  const gy1 = 72;
  izgaraCiz(gx, gy1, 1);
  p.push(`<rect x="${gx}" y="${gy1}" width="${hucre}" height="${hucre * 2}" rx="4" class="g-prog"/>`);
  p.push(`<line x1="${gx + 4}" y1="${gy1 + hucre}" x2="${gx + hucre - 4}" y2="${gy1 + hucre}" class="g-kesik"/>`);
  // Kalan parantez etiketi (opak zeminli rozet)
  const k1x = gx + hucre + (6 * hucre) / 2;
  p.push(`<rect x="${k1x - 40}" y="${gy1 + hucre - 11}" width="80" height="22" rx="6" class="g-kutu"/>`);
  p.push(
    `<text x="${k1x}" y="${gy1 + hucre + 5}" text-anchor="middle" class="g-metin g-kalin" font-size="13">2 × (n−1)</text>`,
  );
  p.push(`<text x="234" y="92" class="g-metin g-soluk" font-size="13">Kalan şerit:</text>`);
  p.push(`<text x="234" y="114" class="g-metin g-kalin g-renk-a" font-size="15">t(n−1) yol</text>`);

  // Durum 2: Sol iki yatık domino
  p.push(`<rect x="14" y="152" width="392" height="106" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="28" y="174" class="g-metin g-kalin g-renk-d" font-size="13.5">2. Sol uçta 2 yatık domino</text>`,
  );
  const gy2 = 186;
  izgaraCiz(gx, gy2, 2);
  p.push(`<rect x="${gx}" y="${gy2}" width="${hucre * 2}" height="${hucre}" rx="4" class="g-uyari"/>`);
  p.push(`<line x1="${gx + hucre}" y1="${gy2 + 4}" x2="${gx + hucre}" y2="${gy2 + hucre - 4}" class="g-kesik"/>`);
  p.push(`<rect x="${gx}" y="${gy2 + hucre}" width="${hucre * 2}" height="${hucre}" rx="4" class="g-uyari"/>`);
  p.push(`<line x1="${gx + hucre}" y1="${gy2 + hucre + 4}" x2="${gx + hucre}" y2="${gy2 + hucre * 2 - 4}" class="g-kesik"/>`);
  const k2x = gx + 2 * hucre + (5 * hucre) / 2;
  p.push(`<rect x="${k2x - 40}" y="${gy2 + hucre - 11}" width="80" height="22" rx="6" class="g-kutu"/>`);
  p.push(
    `<text x="${k2x}" y="${gy2 + hucre + 5}" text-anchor="middle" class="g-metin g-kalin" font-size="13">2 × (n−2)</text>`,
  );
  p.push(`<text x="234" y="206" class="g-metin g-soluk" font-size="13">Kalan şerit:</text>`);
  p.push(`<text x="234" y="228" class="g-metin g-kalin g-renk-d" font-size="15">t(n−2) yol</text>`);

  // Alt formül
  p.push(`<rect x="14" y="266" width="392" height="32" rx="8" class="g-prog"/>`);
  p.push(
    `<text x="210" y="287" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">Toplam:  t(n) = t(n−1) + t(n−2)</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 24. G-H20-04 — Bit dizgisi (ardışık 00 yok)
// ============================================================================
function bitDizgisiSvg(): string {
  const p: string[] = [];

  p.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="14">Ardışık 00 içermeyen bit dizgileri: a(n)</text>`,
  );

  // Üst iki kural kartı
  // Sol kart: Sonu 1
  p.push(`<rect x="14" y="38" width="188" height="88" rx="8" class="g-yonga"/>`);
  p.push(`<text x="108" y="59" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Sonu 1 ile biterse</text>`);
  p.push(`<rect x="28" y="70" width="112" height="26" rx="5" class="g-kutu"/>`);
  p.push(`<text x="84" y="88" text-anchor="middle" class="g-metin" font-size="13">önü: n−1 bit</text>`);
  p.push(`<rect x="144" y="70" width="44" height="26" rx="5" class="g-prog"/>`);
  p.push(`<text x="166" y="88" text-anchor="middle" class="g-metin g-kalin g-renk-a g-kod" font-size="14">1</text>`);
  p.push(`<text x="108" y="116" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">a(n−1) dizgi</text>`);

  // Sağ kart: Sonu 10
  p.push(`<rect x="218" y="38" width="188" height="88" rx="8" class="g-yonga"/>`);
  p.push(`<text x="312" y="59" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">Sonu 0 (⇒ 10) ise</text>`);
  p.push(`<rect x="232" y="70" width="102" height="26" rx="5" class="g-kutu"/>`);
  p.push(`<text x="283" y="88" text-anchor="middle" class="g-metin" font-size="13">önü: n−2 bit</text>`);
  p.push(`<rect x="338" y="70" width="54" height="26" rx="5" class="g-uyari"/>`);
  p.push(`<text x="365" y="88" text-anchor="middle" class="g-metin g-kalin g-renk-d g-kod" font-size="14">10</text>`);
  p.push(`<text x="312" y="116" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">a(n−2) dizgi</text>`);

  // Alt örnek paneli: n = 3 (5 dizgi)
  p.push(`<rect x="14" y="138" width="392" height="160" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="210" y="160" text-anchor="middle" class="g-metin g-kalin" font-size="14">Örnek: n = 3 için toplam 5 geçerli dizgi</text>`,
  );
  p.push(`<line x1="210" y1="170" x2="210" y2="288" class="g-kesik"/>`);

  // Sol grup: sonu 1 (3 adet)
  p.push(`<text x="112" y="184" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">Sonu 1 (3 adet)</text>`);
  const sonu1 = ["11", "10", "01"];
  sonu1.forEach((on, i) => {
    const y = 196 + i * 31;
    p.push(`<rect x="52" y="${y}" width="64" height="24" rx="4" class="g-kutu"/>`);
    p.push(`<text x="84" y="${y + 17}" text-anchor="middle" class="g-metin g-kod" font-size="14">${on}</text>`);
    p.push(`<rect x="120" y="${y}" width="44" height="24" rx="4" class="g-prog"/>`);
    p.push(`<text x="142" y="${y + 17}" text-anchor="middle" class="g-metin g-kalin g-renk-a g-kod" font-size="14">1</text>`);
  });

  // Sağ grup: sonu 10 (2 adet)
  p.push(`<text x="308" y="184" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">Sonu 10 (2 adet)</text>`);
  const sonu10 = ["1", "0"];
  sonu10.forEach((on, i) => {
    const y = 196 + i * 31;
    p.push(`<rect x="252" y="${y}" width="46" height="24" rx="4" class="g-kutu"/>`);
    p.push(`<text x="275" y="${y + 17}" text-anchor="middle" class="g-metin g-kod" font-size="14">${on}</text>`);
    p.push(`<rect x="302" y="${y}" width="58" height="24" rx="4" class="g-uyari"/>`);
    p.push(`<text x="331" y="${y + 17}" text-anchor="middle" class="g-metin g-kalin g-renk-d g-kod" font-size="14">10</text>`);
  });
  p.push(`<text x="308" y="278" text-anchor="middle" class="g-metin g-soluk" font-size="13">000, 001, 100 yasak</text>`);

  // Alt formül
  p.push(`<rect x="14" y="306" width="392" height="32" rx="8" class="g-prog"/>`);
  p.push(
    `<text x="210" y="327" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">a(n) = a(n−1) + a(n−2)   →   a(3) = 3 + 2 = 5</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 25. G-H1-01 — p → q doğruluk tablosu ve karşıt/ters/zıt-pozitif haritası
// ============================================================================
function kosulluOnermeSvg(): string {
  const p: string[] = [];

  // Üst bölüm: Doğruluk tablosu
  p.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="14">p → q doğruluk tablosu</text>`,
  );
  const tx = 18;
  const ty = 34;
  const rw = 384;
  const rh = 27;

  // Başlık satırı
  p.push(`<rect x="${tx}" y="${ty}" width="${rw}" height="${rh}" rx="4" class="g-sabit"/>`);
  p.push(`<text x="54" y="${ty + 18}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">p</text>`);
  p.push(`<text x="114" y="${ty + 18}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">q</text>`);
  p.push(`<text x="190" y="${ty + 18}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">p → q</text>`);
  p.push(`<text x="316" y="${ty + 18}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Açıklama</text>`);

  const satirlar = [
    { pv: "D", qv: "D", sv: "D", not: "doğru", yanlis: false },
    { pv: "D", qv: "Y", sv: "Y", not: "tek yanlış satır!", yanlis: true },
    { pv: "Y", qv: "D", sv: "D", not: "hipotez yanlış → D", yanlis: false },
    { pv: "Y", qv: "Y", sv: "D", not: "hipotez yanlış → D", yanlis: false },
  ];

  satirlar.forEach((s, i) => {
    const y = ty + (i + 1) * rh;
    p.push(
      `<rect x="${tx}" y="${y}" width="${rw}" height="${rh}" class="${s.yanlis ? "g-hata" : "g-kutu"}"/>`,
    );
    const yCls = s.yanlis ? "g-metin g-kalin g-renk-b" : "g-metin";
    const sCls = s.yanlis ? "g-metin g-kalin g-renk-b" : "g-metin g-kalin g-renk-c";
    p.push(`<text x="54" y="${y + 18}" text-anchor="middle" class="${yCls}" font-size="13.5">${s.pv}</text>`);
    p.push(`<text x="114" y="${y + 18}" text-anchor="middle" class="${yCls}" font-size="13.5">${s.qv}</text>`);
    p.push(`<text x="190" y="${y + 18}" text-anchor="middle" class="${sCls}" font-size="13.5">${s.sv}</text>`);
    p.push(
      `<text x="316" y="${y + 18}" text-anchor="middle" class="${s.yanlis ? "g-metin g-kalin g-renk-b" : "g-metin g-soluk"}" font-size="13">${s.not}</text>`,
    );
  });

  // Dikey tablo çizgileri
  for (const vx of [84, 144, 236]) {
    p.push(`<line x1="${vx}" y1="${ty}" x2="${vx}" y2="${ty + 5 * rh}" class="g-bag"/>`);
  }

  // Alt bölüm: Denklik haritası
  p.push(
    `<text x="210" y="196" text-anchor="middle" class="g-metin g-kalin" font-size="14">Karşıt, ters ve zıt-pozitif denklik haritası</text>`,
  );

  // Üst denk çifti: Önerme ≡ Zıt-pozitif (mavi)
  p.push(`<rect x="18" y="210" width="144" height="52" rx="8" class="g-prog"/>`);
  p.push(`<text x="90" y="231" text-anchor="middle" class="g-metin g-soluk" font-size="13">Önerme</text>`);
  p.push(`<text x="90" y="251" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">p → q</text>`);

  p.push(ciftOk(164, 236, 256, 236, "g-seri-a g-ince", "g-renk-a"));
  p.push(`<text x="210" y="229" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">≡</text>`);
  p.push(`<text x="210" y="254" text-anchor="middle" class="g-metin g-renk-a" font-size="13">denk</text>`);

  p.push(`<rect x="258" y="210" width="144" height="52" rx="8" class="g-prog"/>`);
  p.push(`<text x="330" y="231" text-anchor="middle" class="g-metin g-soluk" font-size="13">Zıt-pozitif</text>`);
  p.push(`<text x="330" y="251" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">¬q → ¬p</text>`);

  // İki satır arası denk değil çizgisi
  p.push(`<line x1="90" y1="264" x2="90" y2="300" class="g-kesik"/>`);
  p.push(`<line x1="330" y1="264" x2="330" y2="300" class="g-kesik"/>`);
  p.push(`<text x="210" y="287" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">birbirine denk değil</text>`);

  // Alt denk çifti: Karşıt ≡ Ters (amber)
  p.push(`<rect x="18" y="302" width="144" height="52" rx="8" class="g-uyari"/>`);
  p.push(`<text x="90" y="323" text-anchor="middle" class="g-metin g-soluk" font-size="13">Karşıt</text>`);
  p.push(`<text x="90" y="343" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">q → p</text>`);

  p.push(ciftOk(164, 328, 256, 328, "g-seri-d g-ince", "g-renk-d"));
  p.push(`<text x="210" y="321" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14">≡</text>`);
  p.push(`<text x="210" y="346" text-anchor="middle" class="g-metin g-renk-d" font-size="13">denk</text>`);

  p.push(`<rect x="258" y="302" width="144" height="52" rx="8" class="g-uyari"/>`);
  p.push(`<text x="330" y="323" text-anchor="middle" class="g-metin g-soluk" font-size="13">Ters</text>`);
  p.push(`<text x="330" y="343" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">¬p → ¬q</text>`);

  return p.join("\n");
}

// ============================================================================
// 26. G-H4-01 — ∀ ve ∃ niceleyicileri ve değilleri
// ============================================================================
function niceleyicilerSvg(): string {
  const p: string[] = [];
  p.push(
    `<text x="210" y="24" text-anchor="middle" class="g-metin g-kalin" font-size="14">6 elemanlı kümede ∀x P(x) ve ∃x P(x)</text>`,
  );

  // 1. Kart: ∀x P(x)
  p.push(`<rect x="14" y="36" width="392" height="108" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="26" y="58" class="g-metin g-kalin" font-size="13.5">∀x P(x): Hepsi sağlamalı (tek karşı örnek çürütür)</text>`,
  );
  const herDurum = [true, true, true, false, true, true];
  herDurum.forEach((okMu, i) => {
    const bx = 26 + i * 62;
    p.push(`<rect x="${bx}" y="68" width="52" height="36" rx="6" class="${okMu ? "g-io" : "g-hata"}"/>`);
    p.push(
      `<text x="${bx + 26}" y="84" text-anchor="middle" class="g-metin g-soluk" font-size="13">x${i + 1}</text>`,
    );
    p.push(
      `<text x="${bx + 26}" y="100" text-anchor="middle" class="g-metin g-kalin ${okMu ? "g-renk-c" : "g-renk-b"}" font-size="14">${okMu ? "✓" : "✗"}</text>`,
    );
  });
  p.push(
    `<text x="210" y="128" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">x4 karşı örnek  ⇒  ∀x P(x) YANLIŞ</text>`,
  );

  // 2. Kart: ∃x P(x)
  p.push(`<rect x="14" y="152" width="392" height="108" rx="8" class="g-yonga"/>`);
  p.push(
    `<text x="26" y="174" class="g-metin g-kalin" font-size="13.5">∃x P(x): En az biri sağlamalı (tek örnek yeter)</text>`,
  );
  const baziDurum = [false, false, true, false, false, false];
  baziDurum.forEach((okMu, i) => {
    const bx = 26 + i * 62;
    p.push(`<rect x="${bx}" y="184" width="52" height="36" rx="6" class="${okMu ? "g-io" : "g-sabit"}"/>`);
    p.push(
      `<text x="${bx + 26}" y="200" text-anchor="middle" class="g-metin g-soluk" font-size="13">x${i + 1}</text>`,
    );
    p.push(
      `<text x="${bx + 26}" y="216" text-anchor="middle" class="g-metin g-kalin ${okMu ? "g-renk-c" : "g-soluk"}" font-size="14">${okMu ? "✓" : "✗"}</text>`,
    );
  });
  p.push(
    `<text x="210" y="244" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">x3 sağlıyor (örnek)  ⇒  ∃x P(x) DOĞRU</text>`,
  );

  // 3. Kart: Değilleme kuralları
  p.push(`<rect x="14" y="270" width="392" height="68" rx="8" class="g-prog"/>`);
  p.push(
    `<text x="210" y="294" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">¬∀x P(x) ≡ ∃x ¬P(x)   (hepsi değil ⇔ biri yanlış)</text>`,
  );
  p.push(
    `<text x="210" y="320" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">¬∃x P(x) ≡ ∀x ¬P(x)   (hiçbiri yok ⇔ hepsi yanlış)</text>`,
  );

  return p.join("\n");
}

// ============================================================================
// 27. G-H10-01 — Dört Venn: A∪B, A∩B, A−B, A'
// ============================================================================
function dortVennSvg(): string {
  const p: string[] = [];
  const r = 34;
  const d = 20;
  const h = Math.sqrt(r * r - d * d); // ~27.495

  const paneller = [
    { tip: "birlesim", baslik: "A ∪ B (Birleşim)", px: 12, py: 10 },
    { tip: "kesisim", baslik: "A ∩ B (Kesişim)", px: 216, py: 10 },
    { tip: "fark", baslik: "A − B (Fark)", px: 12, py: 168 },
    { tip: "tumleyen", baslik: "Aᶜ (Tümleyen)", px: 216, py: 168 },
  ] as const;

  for (const panel of paneller) {
    p.push(`<rect x="${panel.px}" y="${panel.py}" width="192" height="148" rx="8" class="g-yonga"/>`);
    p.push(
      `<text x="${panel.px + 96}" y="${panel.py + 23}" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">${panel.baslik}</text>`,
    );

    const ux = panel.px + 14;
    const uy = panel.py + 34;
    const uw = 164;
    const uh = 102;
    const cx = ux + uw / 2;
    const cy = uy + uh / 2 + 2;
    const ax = cx - d;
    const bx = cx + d;
    const yt = cy - h;
    const yb = cy + h;

    // Evrensel küme U çerçevesi
    p.push(`<rect x="${ux}" y="${uy}" width="${uw}" height="${uh}" rx="5" class="g-kutu"/>`);

    if (panel.tip === "birlesim") {
      const yol = `M ${f(cx)} ${f(yt)} A ${r} ${r} 0 1 0 ${f(cx)} ${f(yb)} A ${r} ${r} 0 1 0 ${f(cx)} ${f(yt)} Z`;
      p.push(`<path d="${yol}" class="g-ton0"/>`);
      p.push(`<path d="${yol}" class="g-dolgu-a"/>`);
    } else if (panel.tip === "kesisim") {
      const yol = `M ${f(cx)} ${f(yt)} A ${r} ${r} 0 0 1 ${f(cx)} ${f(yb)} A ${r} ${r} 0 0 1 ${f(cx)} ${f(yt)} Z`;
      p.push(`<path d="${yol}" class="g-ton0"/>`);
      p.push(`<path d="${yol}" class="g-dolgu-a"/>`);
    } else if (panel.tip === "fark") {
      const yol = `M ${f(cx)} ${f(yt)} A ${r} ${r} 0 1 0 ${f(cx)} ${f(yb)} A ${r} ${r} 0 0 1 ${f(cx)} ${f(yt)} Z`;
      p.push(`<path d="${yol}" class="g-ton0"/>`);
      p.push(`<path d="${yol}" class="g-dolgu-a"/>`);
    } else {
      // Tümleyen A': evrensel küme içi, A dairesi hariç (evenodd)
      const acx = cx;
      const ar = 34;
      const yol =
        `M ${ux} ${uy} H ${ux + uw} V ${uy + uh} H ${ux} Z ` +
        `M ${f(acx - ar)} ${f(cy)} A ${ar} ${ar} 0 1 0 ${f(acx + ar)} ${f(cy)} A ${ar} ${ar} 0 1 0 ${f(acx - ar)} ${f(cy)} Z`;
      p.push(`<path d="${yol}" fill-rule="evenodd" class="g-ton0"/>`);
      p.push(`<path d="${yol}" fill-rule="evenodd" class="g-dolgu-a"/>`);
      p.push(`<circle cx="${f(acx)}" cy="${f(cy)}" r="${ar}" class="g-seri-a g-ince"/>`);
      p.push(`<text x="${f(acx)}" y="${f(cy + 5)}" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">A</text>`);
      p.push(`<text x="${ux + 10}" y="${uy + 18}" class="g-metin g-soluk g-kalin" font-size="13">U</text>`);
      continue;
    }

    // Daire sınırları ve A, B etiketleri
    p.push(`<circle cx="${f(ax)}" cy="${f(cy)}" r="${r}" class="g-seri-a g-ince"/>`);
    p.push(`<circle cx="${f(bx)}" cy="${f(cy)}" r="${r}" class="g-seri-b g-ince"/>`);
    p.push(`<text x="${f(ax - 14)}" y="${f(cy + 5)}" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">A</text>`);
    p.push(`<text x="${f(bx + 14)}" y="${f(cy + 5)}" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">B</text>`);
    p.push(`<text x="${ux + 10}" y="${uy + 18}" class="g-metin g-soluk g-kalin" font-size="13">U</text>`);
  }

  return p.join("\n");
}

// ============================================================================
// 28. G-H11-01 — Ok diyagramları (4 fonksiyon durumu)
// ============================================================================
function okDiyagramlariSvg(): string {
  const p: string[] = [];

  interface Kart {
    px: number;
    py: number;
    baslik: string;
    dipnot: string;
    dipCls: string;
    sol: string[];
    sag: string[];
    oklar: { s: number; t: number; cizgi: string; uc: string }[];
  }

  const kartlar: Kart[] = [
    {
      px: 12,
      py: 10,
      baslik: "Bire-bir, örten değil",
      dipnot: "c açıkta kaldı",
      dipCls: "g-renk-a",
      sol: ["1", "2"],
      sag: ["a", "b", "c"],
      oklar: [
        { s: 0, t: 0, cizgi: "g-seri-a g-ince", uc: "g-renk-a" },
        { s: 1, t: 1, cizgi: "g-seri-a g-ince", uc: "g-renk-a" },
      ],
    },
    {
      px: 216,
      py: 10,
      baslik: "Örten, bire-bir değil",
      dipnot: "1 ve 2 → a çakıştı",
      dipCls: "g-renk-d",
      sol: ["1", "2", "3"],
      sag: ["a", "b"],
      oklar: [
        { s: 0, t: 0, cizgi: "g-seri-d g-ince", uc: "g-renk-d" },
        { s: 1, t: 0, cizgi: "g-seri-d g-ince", uc: "g-renk-d" },
        { s: 2, t: 1, cizgi: "g-seri-a g-ince", uc: "g-renk-a" },
      ],
    },
    {
      px: 12,
      py: 188,
      baslik: "Bire-bir ve örten",
      dipnot: "Tersi f⁻¹ vardır ✓",
      dipCls: "g-renk-c",
      sol: ["1", "2", "3"],
      sag: ["a", "b", "c"],
      oklar: [
        { s: 0, t: 0, cizgi: "g-seri-c g-ince", uc: "g-renk-c" },
        { s: 1, t: 1, cizgi: "g-seri-c g-ince", uc: "g-renk-c" },
        { s: 2, t: 2, cizgi: "g-seri-c g-ince", uc: "g-renk-c" },
      ],
    },
    {
      px: 216,
      py: 188,
      baslik: "Fonksiyon değil",
      dipnot: "1 iki yere gitti ✗",
      dipCls: "g-renk-b",
      sol: ["1", "2"],
      sag: ["a", "b", "c"],
      oklar: [
        { s: 0, t: 0, cizgi: "g-seri-b g-ince", uc: "g-renk-b" },
        { s: 0, t: 1, cizgi: "g-seri-b g-ince", uc: "g-renk-b" },
        { s: 1, t: 2, cizgi: "g-cizgi", uc: "g-uc" },
      ],
    },
  ];

  const yKonumlari = (adet: number, ortaY: number): number[] => {
    if (adet === 2) return [ortaY - 18, ortaY + 18];
    return [ortaY - 26, ortaY, ortaY + 26];
  };

  for (const k of kartlar) {
    p.push(`<rect x="${k.px}" y="${k.py}" width="192" height="168" rx="8" class="g-yonga"/>`);
    p.push(
      `<text x="${k.px + 96}" y="${k.py + 22}" text-anchor="middle" class="g-metin g-kalin" font-size="13">${k.baslik}</text>`,
    );

    const solCx = k.px + 42;
    const sagCx = k.px + 150;
    const ortaY = k.py + 90;

    p.push(`<text x="${solCx}" y="${k.py + 40}" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">A</text>`);
    p.push(`<text x="${sagCx}" y="${k.py + 40}" text-anchor="middle" class="g-metin g-soluk g-kalin" font-size="13">B</text>`);

    p.push(`<ellipse cx="${solCx}" cy="${ortaY}" rx="22" ry="44" class="g-kutu"/>`);
    p.push(`<ellipse cx="${sagCx}" cy="${ortaY}" rx="22" ry="44" class="g-kutu"/>`);

    const solY = yKonumlari(k.sol.length, ortaY);
    const sagY = yKonumlari(k.sag.length, ortaY);

    // Oklar
    for (const o of k.oklar) {
      p.push(ok(solCx + 15, solY[o.s], sagCx - 15, sagY[o.t], o.cizgi, o.uc, 7, 3.6));
    }

    // Sol elemanlar
    k.sol.forEach((el, i) => {
      p.push(`<circle cx="${solCx + 10}" cy="${solY[i]}" r="3.2" class="g-pin"/>`);
      p.push(
        `<text x="${solCx - 3}" y="${solY[i] + 4.5}" text-anchor="middle" class="g-metin g-kalin" font-size="13">${el}</text>`,
      );
    });

    // Sağ elemanlar
    k.sag.forEach((el, i) => {
      p.push(`<circle cx="${sagCx - 10}" cy="${sagY[i]}" r="3.2" class="g-pin"/>`);
      p.push(
        `<text x="${sagCx + 4}" y="${sagY[i] + 4.5}" text-anchor="middle" class="g-metin g-kalin" font-size="13">${el}</text>`,
      );
    });

    p.push(
      `<text x="${k.px + 96}" y="${k.py + 155}" text-anchor="middle" class="g-metin g-kalin ${k.dipCls}" font-size="13">${k.dipnot}</text>`,
    );
  }

  return p.join("\n");
}

// ============================================================================
// Dışa aktarım: 15–28 arası 14 çizim
// ============================================================================
const CIZIMLER_2: Gorsel[] = [
  {
    kod: "G-H18-01",
    baslik: "Pascal üçgeni ve toplama kuralı",
    aciklama:
      "Sıfırıncı satırdan altıncı satıra kadar Pascal üçgeni gösteriliyor; dördüncü satırdaki 4 ve 6 sayılarından beşinci satırdaki 10 sayısına inen oklar, her sayının üstündeki iki sayının toplamı olduğunu vurguluyor.",
    en: 420,
    boy: 332,
    dar: true,
    icerik: pascalUcgeniSvg(),
  },
  {
    kod: "G-H18-02",
    baslik: "Pascal üçgeninde hokey sopası özdeşliği",
    aciklama:
      "Pascal üçgeninde 1, 3, 6 ve 10 sayıları bir çapraz boyunca hokey sopasının sapı gibi vurgulanıyor; bu dört sayının toplamının bükülme ucundaki 20 sayısına eşit olduğu gösteriliyor.",
    en: 420,
    boy: 336,
    dar: true,
    icerik: hokeySopasiSvg(),
  },
  {
    kod: "G-H18-03",
    baslik: "(x + y)³ açılımında x²y katsayısı",
    aciklama:
      "Üç (x + y) çarpanından birer terim seçilerek x²y elde etmenin üç farklı yolu satır satır gösteriliyor; her satırda hangi çarpandan y, hangi ikisinden x seçildiği vurgulanarak katsayının C(3,1) = 3 olduğu açıklanıyor.",
    en: 420,
    boy: 320,
    dar: true,
    icerik: binomKubuSvg(),
  },
  {
    kod: "G-H19-01",
    baslik: "İki kümede içerme–dışlama ilkesi",
    aciklama:
      "Üstteki Venn şemasında |A| + |B| toplamında A ∩ B kesişiminin 2 kez sayıldığı (bölgelerde 1, 2, 1), alttaki şemada ise |A ∩ B| çıkarıldıktan sonra her bölgenin tam 1 kez sayıldığı (1, 1, 1) gösteriliyor.",
    en: 420,
    boy: 328,
    dar: true,
    icerik: ikiKumeVennSvg(),
  },
  {
    kod: "G-H19-02",
    baslik: "Üç kümede içerme–dışlama adımları",
    aciklama:
      "Yan yana üç Venn şemasında üç kümenin birleşimi adım adım hesaplanıyor: önce tekliler eklenince bölgeler 1, 2 ve 3 kez sayılıyor; ikili kesişimler çıkarılınca orta bölge 0 oluyor; son adımda üçlü kesişim eklenerek tüm bölgeler tam 1 kez sayılıyor.",
    en: 640,
    boy: 270,
    icerik: ucKumeVennSvg(),
  },
  {
    kod: "G-H19-03",
    baslik: "n = 3 için düzensizlik (zarf–mektup problemi)",
    aciklama:
      "Üç mektubun üç zarfa 6 farklı yerleştirmesi listeleniyor; kendi zarfına giren sabit mektuplar kırmızıyla işaretleniyor ve hiçbir mektubun kendi zarfında olmadığı 2 düzensizlik (2,3,1 ve 3,1,2) yeşille vurgulanıyor.",
    en: 420,
    boy: 362,
    dar: true,
    icerik: duzensizlikSvg(),
  },
  {
    kod: "G-H20-01",
    baslik: "Genel konumdaki doğruların düzlemi bölmesi",
    aciklama:
      "Dört panelde sırasıyla 1, 2, 3 ve 4 genel konumdaki doğrunun düzlemi 2, 4, 7 ve 11 numaralı bölgeye ayırdığı gösteriliyor; hiçbir üç doğru bir noktadan geçmiyor ve yeni eklenen n'inci doğru bölge sayısını n artırıyor.",
    en: 420,
    boy: 376,
    dar: true,
    icerik: dogrularBolgeSvg(),
  },
  {
    kod: "G-H20-02",
    baslik: "Hanoi kuleleri özyineleme adımları",
    aciklama:
      "Üç karede Hanoi kulelerinin özyinelemeli çözümü gösteriliyor: üstteki n−1 disk h(n−1) hamlede yardımcı B çubuğuna taşınır, en büyük disk 1 hamlede C çubuğuna konur ve n−1 disk h(n−1) hamlede üstüne taşınarak toplam 2·h(n−1) + 1 hamle elde edilir.",
    en: 640,
    boy: 230,
    icerik: hanoiSvg(),
  },
  {
    kod: "G-H20-03",
    baslik: "2×n şeridini dominolarla kaplama özyinelemesi",
    aciklama:
      "2×n boyutundaki şeridin sol ucuna ya bir dik domino konup geriye 2×(n−1) şerit kaldığı ya da iki yatık domino konup geriye 2×(n−2) şerit kaldığı gösterilerek t(n) = t(n−1) + t(n−2) bağıntısı açıklanıyor.",
    en: 420,
    boy: 308,
    dar: true,
    icerik: dominoKaplamaSvg(),
  },
  {
    kod: "G-H20-04",
    baslik: "Ardışık 00 içermeyen bit dizgileri",
    aciklama:
      "Ardışık 00 içermeyen bit dizgileri sonu 1 ile bitenler (önü n−1 uzunluklu) ve sonu 10 ile bitenler (önü n−2 uzunluklu) olarak ikiye ayrılıyor; n = 3 için 5 geçerli dizgi (111, 101, 011 ve 110, 010) gruplanarak a(n) = a(n−1) + a(n−2) gösteriliyor.",
    en: 420,
    boy: 348,
    dar: true,
    icerik: bitDizgisiSvg(),
  },
  {
    kod: "G-H1-01",
    baslik: "Şartlı ifade: doğruluk tablosu ve denklik haritası",
    aciklama:
      "Üstte p → q önermesinin doğruluk tablosunda yalnızca p doğru ve q yanlış satırının yanlış olduğu vurgulanıyor; altta p → q ile zıt-pozitifi ¬q → ¬p'nin ve karşıtı q → p ile tersi ¬p → ¬q'nun birbirine denk olduğu gösteriliyor.",
    en: 420,
    boy: 366,
    dar: true,
    icerik: kosulluOnermeSvg(),
  },
  {
    kod: "G-H4-01",
    baslik: "Evrensel (∀) ve varoluşsal (∃) niceleyiciler",
    aciklama:
      "Altı elemanlı aynı kümede ∀x P(x) önermesini çürütmek için tek bir karşı örneğin (x4) yettiği, ∃x P(x) önermesini doğrulamak için tek bir örneğin (x3) yettiği ve değilleme denklikleri gösteriliyor.",
    en: 420,
    boy: 348,
    dar: true,
    icerik: niceleyicilerSvg(),
  },
  {
    kod: "G-H10-01",
    baslik: "Temel küme işlemlerinin Venn şemaları",
    aciklama:
      "Dört Venn şemasında evrensel küme U içinde A ∪ B birleşimi, A ∩ B kesişimi, A − B farkı ve Aᶜ tümleyeni taralı bölgelerle gösteriliyor.",
    en: 420,
    boy: 326,
    dar: true,
    icerik: dortVennSvg(),
  },
  {
    kod: "G-H11-01",
    baslik: "Fonksiyon türleri ok diyagramları",
    aciklama:
      "Dört ok diyagramında sırasıyla bire-bir ama örten olmayan, örten ama bire-bir olmayan, hem bire-bir hem örten (tersi olan) bağıntılar ile bir elemanın iki yere gitmesi nedeniyle fonksiyon olmayan bağıntı karşılaştırılıyor.",
    en: 420,
    boy: 366,
    dar: true,
    icerik: okDiyagramlariSvg(),
  },
];

export const CIZIMLER: Gorsel[] = [...CIZIMLER_1, ...CIZIMLER_2];
