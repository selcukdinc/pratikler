// Açılış ekranı: React'sız tek dosya, koşullu dinamik import ile yüklenir.
// 2B Verlet fiziğiyle düşen ders işaretleri + karakter çözülmesiyle karşılama.
import "./acilis.css";

declare global {
  interface Window {
    __pratikAcilisAcik?: boolean;
    __pratikOturum?: { yuklendi: boolean; ad: string };
  }
}

export interface Daire {
  r: number;
  x: number;
  y: number;
  px: number;
  py: number;
  a?: number;
  tur?: "logo" | "sik" | "simge";
  metin?: string;
  dolu?: boolean;
  logo?: string;
}

export interface AcilisSecenek {
  pratikId: string | null;
  pratikAd: string | null;
  logo: string;
}

const SEKIZ_SAAT = 8 * 3600 * 1000;
const HARIC_SAYFALAR = new Set(["giris", "kayit", "sifre-sifirla", "havuz", "yonetim", "sinavlar"]);
const KUME = "ABCDE0123456789+−=∑∫πΩ√";
const SIKLAR = ["A", "B", "C", "D", "E"];
const G = 3400;

const SIMGELER: Record<string, string[]> = {
  fpga: ["0", "1", "X", "Z", "LUT", "clk"],
  dsp: ["z⁻¹", "ω", "δ[n]", "FFT"],
  fizik: ["F", "v²", "ΔE", "N"],
  kimya: ["H₂O", "pH", "mol", "Na⁺"],
  ayrik: ["∀", "∃", "∈", "∅", "¬"],
  programlama: ["{", "}", ";", "&", "++"],
  git: ["HEAD", "+1", "−1", "⎇"],
  sifreleme: ["XOR", "p·q", "AES"],
  armoni: ["♯", "♭", "V⁷", "ii"],
  biyomedikal: ["QRS", "mV", "Hz"],
  "tip-elektronigi": ["QRS", "mV", "Hz"],
  "enerji-dagitimi": ["kV", "cosφ", "Ω"],
  aydinlatma: ["lm", "lx", "cd"],
  girisimcilik: ["₺", "%", "SWOT"],
  isletme: ["%", "₺", "Q"],
  "is-ingilizcesi": ["&", "?", "Re:"],
  agile: ["DoD", "5", "8", "13"],
  backlog: ["DoD", "5", "8", "13"],
  "sinif6-turkce": ["ç", "ğ", "ı", ",", "?"],
  vlsi: ["W/L", "nMOS", "λ"],
  ysa: ["w", "b", "σ", "∑"],
  kalite: ["PUKÖ", "ISO", "5S"],
};

const KATALOG_LOGOLAR = [
  "agile", "armoni", "aydinlatma", "ayrik", "backlog", "biyomedikal", "dsp",
  "enerji-dagitimi", "fizik", "fpga", "girisimcilik", "git", "is-ingilizcesi",
  "isletme", "kalite", "kimya", "programlama", "sifreleme", "sinif6-turkce",
  "tip-elektronigi", "vlsi", "ysa",
];

// Saf karar fonksiyonu (test edilir)
export function gosterilsinMi(
  anahtarDeger: string | null,
  simdi: number,
  sayfa: string,
  azalt: boolean,
  ozelAdres = false,
): boolean {
  if (azalt || ozelAdres || HARIC_SAYFALAR.has(sayfa)) return false;
  if (anahtarDeger !== null) {
    const son = Number(anahtarDeger);
    if (Number.isFinite(son) && simdi - son < SEKIZ_SAAT) return false;
  }
  return true;
}

// 2B Verlet fizik adımı (test edilir)
export function adim(
  b: Daire[],
  W: number,
  H: number,
  tutulan?: { i: number; x: number; y: number } | null,
  altAdim = 4,
): void {
  const DT = 1 / 60 / altAdim;
  for (let q = 0; q < altAdim; q++) {
    for (let i = 0; i < b.length; i++) {
      const o = b[i]!;
      if (tutulan && tutulan.i === i) {
        o.px = o.x;
        o.py = o.y;
        o.x += (tutulan.x - o.x) * 0.35;
        o.y += (tutulan.y - o.y) * 0.35;
        continue;
      }
      const vx = (o.x - o.px) * 0.998;
      const vy = (o.y - o.py) * 0.998;
      o.px = o.x;
      o.py = o.y;
      o.x += vx;
      o.y += vy + G * DT * DT;
    }
    for (let i = 0; i < b.length; i++) {
      for (let j = i + 1; j < b.length; j++) {
        const A = b[i]!;
        const B = b[j]!;
        const dx = B.x - A.x;
        const dy = B.y - A.y;
        const m = A.r + B.r;
        const d2 = dx * dx + dy * dy;
        if (d2 >= m * m || !d2) continue;
        const d = Math.sqrt(d2);
        const e = (m - d) / d / 2;
        if (tutulan && tutulan.i === i) {
          B.x += dx * e * 2;
          B.y += dy * e * 2;
        } else if (tutulan && tutulan.i === j) {
          A.x -= dx * e * 2;
          A.y -= dy * e * 2;
        } else {
          A.x -= dx * e;
          A.y -= dy * e;
          B.x += dx * e;
          B.y += dy * e;
        }
        const rx = (B.x - B.px - A.x + A.px) * 0.04;
        const ry = (B.y - B.py - A.y + A.py) * 0.04;
        A.px -= rx;
        A.py -= ry;
        B.px += rx;
        B.py += ry;
      }
    }
    for (const o of b) {
      if (o.y > H - o.r) {
        const v = o.y - o.py;
        o.y = H - o.r;
        o.py = o.y + v * 0.28;
        o.px += (o.x - o.px) * 0.08;
      }
      o.x = Math.min(W - o.r, Math.max(o.r, o.x));
      o.a = (o.a ?? 0) + (o.x - o.px) / o.r;
    }
  }
}

function karistir<T>(dizi: T[]): T[] {
  for (let i = dizi.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dizi[i], dizi[j]] = [dizi[j]!, dizi[i]!];
  }
  return dizi;
}

// Çakışmayan karıştırılmış ızgara üzerinde ekranın üstünde daireler oluşturur
export function daireleriKur(W: number, secenek: AcilisSecenek): Daire[] {
  const n = Math.max(16, Math.min(36, Math.round(W / 46)));
  const t = Math.max(0, Math.min(1, (W - 390) / (1280 - 390)));
  const rMin = 18 + 4 * t;
  const rMax = 26 + 10 * t;
  const hucre = rMax * 2 + 8;
  const sutun = Math.max(2, Math.floor((W - 16) / hucre));
  const satir = Math.ceil(n / sutun) + 1;
  const kenar = Math.max(8, (W - sutun * hucre) / 2);

  const hucreler: [number, number][] = [];
  for (let s = 0; s < satir; s++) {
    for (let c = 0; c < sutun; c++) hucreler.push([c, s]);
  }
  karistir(hucreler);

  const DT = 1 / 60 / 4;
  const simgeler = secenek.pratikId ? (SIMGELER[secenek.pratikId] ?? []) : [];
  const logolar = secenek.pratikId
    ? [secenek.logo]
    : karistir(KATALOG_LOGOLAR.map((id) => `/logolar/${id}.svg`));

  const sonuc: Daire[] = [];
  for (let i = 0; i < n; i++) {
    const [c, s] = hucreler[i]!;
    const r = rMin + Math.random() * (rMax - rMin);
    const pay = Math.max(0, hucre - r * 2);
    const x = Math.min(W - r, Math.max(r, kenar + c * hucre + r + Math.random() * pay));
    const y = -(s + 1) * hucre + Math.random() * pay;
    const mod = i % 3;
    let daire: Daire;
    if (mod === 0) {
      daire = { r, x, y, px: x, py: y - 600 * DT, a: 0, tur: "logo", logo: logolar[i % logolar.length] };
    } else if (mod === 1 || simgeler.length === 0) {
      daire = {
        r, x, y, px: x, py: y - 600 * DT, a: 0,
        tur: "sik",
        metin: SIKLAR[i % SIKLAR.length],
        dolu: i % 9 === 1, // A-E baloncuklarının yaklaşık üçte biri dolu
      };
    } else {
      daire = {
        r, x, y, px: x, py: y - 600 * DT, a: 0,
        tur: "simge",
        metin: simgeler[i % simgeler.length],
      };
    }
    sonuc.push(daire);
  }
  return sonuc;
}

interface Palet {
  window: string;
  paper: string;
  text: string;
  accent: string;
  border: string;
  fosfor: string;
}

function paletOku(): Palet {
  const cs = getComputedStyle(document.documentElement);
  const al = (ad: string, yedek: string) => cs.getPropertyValue(ad).trim() || yedek;
  return {
    window: al("--window", "#efe5d6"),
    paper: al("--paper", al("--panel", "#fbf6ee")),
    text: al("--text", "#2e2118"),
    accent: al("--accent", al("--link", "#8a4512")),
    border: al("--border", "#c7b293"),
    fosfor: al("--fosfor", "#f0d77a"),
  };
}

function rastgeleHarf(): string {
  return KUME[Math.floor(Math.random() * KUME.length)]!;
}

export function acilisBaslat(secenek: AcilisSecenek): () => void {
  window.__pratikAcilisAcik = true;

  const katman = document.createElement("div");
  katman.className = "acilis-katman";

  const tuval = document.createElement("canvas");
  tuval.className = "acilis-tuval";
  tuval.setAttribute("aria-hidden", "true");
  katman.appendChild(tuval);

  const yazi = document.createElement("p");
  yazi.className = "acilis-yazi" + (secenek.pratikAd && secenek.pratikAd.length > 20 ? " acilis-uzun" : "");
  katman.appendChild(yazi);

  const gec = document.createElement("button");
  gec.type = "button";
  gec.className = "acilis-gec";
  gec.textContent = "Geç";
  katman.appendChild(gec);

  document.body.appendChild(katman);

  const ctx = tuval.getContext("2d");
  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(2, window.devicePixelRatio || 1);
  const boyutla = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    tuval.width = Math.round(W * dpr);
    tuval.height = Math.round(H * dpr);
  };
  boyutla();

  const palet = paletOku();
  const daireler = daireleriKur(W, secenek);
  const resimler = new Map<string, HTMLImageElement>();
  for (const d of daireler) {
    if (d.logo && !resimler.has(d.logo)) {
      const img = new Image();
      img.src = d.logo;
      resimler.set(d.logo, img);
    }
  }

  let kapandi = false;
  let oynuyor = false;
  let tutulan: { i: number; x: number; y: number } | null = null;
  let rafId = 0;
  let altAdim = 4;
  let yavasKare = 0;
  let sonZaman = performance.now();
  let birikim = 0;
  const zamanlayicilar: ReturnType<typeof setTimeout>[] = [];

  const sureEkle = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    zamanlayicilar.push(id);
    return id;
  };

  let cozBasladi = false;
  let harfler: { b: HTMLElement; h: HTMLElement; son: string; kilit: number; kilitli: boolean }[] = [];
  let cozBaslangic = 0;
  let sonDegisim = 0;

  const cozulmeyiBaslat = (ad: string) => {
    if (cozBasladi || kapandi) return;
    cozBasladi = true;
    const ek = ad ? ` ${ad}` : "";
    const satirlar = secenek.pratikAd
      ? ["Pratikler", `- ${secenek.pratikAd} Pratiğine Hoş geldin${ek}`]
      : ["Pratiklere", `Hoş geldin${ek}`];
    const duz = secenek.pratikAd
      ? `Pratikler - ${secenek.pratikAd} Pratiğine Hoş geldin${ek}`
      : `Pratiklere Hoş geldin${ek}`;

    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = duz;
    const anim = document.createElement("span");
    anim.className = "acilis-anim";
    anim.setAttribute("aria-hidden", "true");

    const gecici: { b: HTMLElement; h: HTMLElement; son: string }[] = [];
    for (const s of satirlar) {
      const sEl = document.createElement("span");
      sEl.className = "acilis-satir";
      const kelimeler = s.split(" ");
      kelimeler.forEach((kelime, ki) => {
        if (ki > 0) sEl.appendChild(document.createTextNode(" "));
        const w = document.createElement("span");
        w.className = "w";
        for (const ch of kelime) {
          const h = document.createElement("span");
          h.className = "h";
          const iEl = document.createElement("i");
          iEl.textContent = ch;
          const bEl = document.createElement("b");
          bEl.textContent = rastgeleHarf();
          h.append(iEl, bEl);
          w.appendChild(h);
          gecici.push({ b: bEl, h, son: ch });
        }
        sEl.appendChild(w);
      });
      anim.appendChild(sEl);
    }
    yazi.replaceChildren(sr, anim);

    const n = Math.max(1, gecici.length - 1);
    harfler = gecici.map((g, idx) => ({
      ...g,
      kilit: (idx / n) * 550 + Math.random() * 150,
      kilitli: false,
    }));
    cozBaslangic = performance.now();
    sonDegisim = cozBaslangic;

    // +700ms kilit, +500ms bekleme, ardından sönme
    sureEkle(() => {
      if (!oynuyor) kapat(true);
    }, 1200);
  };

  let oturumAd: string | null = window.__pratikOturum?.yuklendi ? window.__pratikOturum.ad : null;
  let enErkenGecti = false;

  const deneBaslat = () => {
    if (enErkenGecti && oturumAd !== null) cozulmeyiBaslat(oturumAd);
  };

  const onOturum = (e: Event) => {
    const detail = (e as CustomEvent<{ ad?: string }>).detail;
    oturumAd = detail?.ad ?? "Ziyaretçi";
    deneBaslat();
  };
  window.addEventListener("pratik:oturum", onOturum);

  // En erken 500ms, en geç 1500ms (oturum gelmezse ad yazılmaz)
  sureEkle(() => {
    enErkenGecti = true;
    deneBaslat();
  }, 500);
  sureEkle(() => {
    if (!cozBasladi) cozulmeyiBaslat("");
  }, 1500);

  // Kesin 3 sn sınırı (kullanıcı bir işareti tutarsa iptal olur)
  const ustSinir = sureEkle(() => {
    if (!oynuyor) kapat(true);
  }, 3000);

  const ciz = () => {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (const o of daireler) {
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.rotate(o.a ?? 0);
      ctx.beginPath();
      ctx.arc(0, 0, o.r, 0, Math.PI * 2);

      if (o.tur === "sik" && o.dolu) {
        ctx.fillStyle = palet.accent;
        ctx.fill();
        ctx.fillStyle = palet.paper;
        ctx.font = `600 ${Math.round(o.r * 0.78)}px system-ui, sans-serif`;
        ctx.fillText(o.metin ?? "", 0, 1);
      } else {
        ctx.fillStyle = palet.paper;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = palet.border;
        ctx.stroke();

        if (o.tur === "logo" && o.logo) {
          const img = resimler.get(o.logo);
          if (img && img.complete && img.naturalWidth > 0) {
            const boy = o.r * 1.15;
            ctx.drawImage(img, -boy / 2, -boy / 2, boy, boy);
          }
        } else {
          ctx.fillStyle = palet.text;
          const metin = o.metin ?? "";
          const oran = metin.length >= 4 ? 0.44 : metin.length === 3 ? 0.54 : 0.72;
          ctx.font = `600 ${Math.round(o.r * oran)}px ui-monospace, SFMono-Regular, monospace`;
          ctx.fillText(metin, 0, 1);
        }
      }
      ctx.restore();
    }
  };

  const dongu = (simdi: number) => {
    if (kapandi) return;
    const dt = simdi - sonZaman;
    sonZaman = simdi;

    if (altAdim === 4) {
      if (dt > 20) {
        yavasKare++;
        if (yavasKare >= 10) {
          altAdim = 2;
          for (const o of daireler) {
            o.px = o.x - (o.x - o.px) * 2;
            o.py = o.y - (o.y - o.py) * 2;
          }
        }
      } else {
        yavasKare = 0;
      }
    }

    birikim += Math.min(dt, 50);
    let adimSay = 0;
    while (birikim >= 1000 / 60 && adimSay < 3) {
      adim(daireler, W, H, tutulan, altAdim);
      birikim -= 1000 / 60;
      adimSay++;
    }

    if (cozBasladi && harfler.length > 0) {
      const gecen = simdi - cozBaslangic;
      const degis = simdi - sonDegisim >= 40;
      if (degis) sonDegisim = simdi;
      for (const h of harfler) {
        if (h.kilitli) continue;
        if (gecen >= h.kilit) {
          h.kilitli = true;
          h.b.textContent = h.son;
          h.h.classList.add("kilit");
        } else if (degis) {
          h.b.textContent = rastgeleHarf();
        }
      }
    }

    ciz();
    rafId = requestAnimationFrame(dongu);
  };
  rafId = requestAnimationFrame(dongu);

  const onPointerDown = (e: PointerEvent) => {
    const x = e.clientX;
    const y = e.clientY;
    for (let i = daireler.length - 1; i >= 0; i--) {
      const o = daireler[i]!;
      const dx = x - o.x;
      const dy = y - o.y;
      if (dx * dx + dy * dy <= (o.r + 6) * (o.r + 6)) {
        tutulan = { i, x, y };
        if (!oynuyor) {
          oynuyor = true;
          clearTimeout(ustSinir);
          gec.textContent = secenek.pratikAd ? "Derse geç" : "Derslere geç";
        }
        tuval.classList.add("tutuluyor");
        try {
          tuval.setPointerCapture(e.pointerId);
        } catch {
          // test ya da desteklemeyen ortam
        }
        return;
      }
    }
    // Boş alana dokunma hemen kapatır (oyun modunda değilse)
    if (!oynuyor) kapat(false);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!tutulan) return;
    tutulan.x = e.clientX;
    tutulan.y = e.clientY;
  };

  const onPointerUp = () => {
    tutulan = null;
    tuval.classList.remove("tutuluyor");
  };

  const MODIFIER_TUSLAR = new Set(["Shift", "Control", "Alt", "Meta"]);
  // Tuş olayı engellenmez (preventDefault yok): Tab alttaki sayfada çalışır
  const onKeyDown = (e: KeyboardEvent) => {
    if (MODIFIER_TUSLAR.has(e.key)) return;
    if (oynuyor && e.key !== "Escape") return;
    kapat(false);
  };
  const onWheel = () => {
    if (!oynuyor) kapat(false);
  };
  const onGec = () => kapat(false);

  tuval.addEventListener("pointerdown", onPointerDown);
  tuval.addEventListener("pointermove", onPointerMove);
  tuval.addEventListener("pointerup", onPointerUp);
  tuval.addEventListener("pointercancel", onPointerUp);
  gec.addEventListener("click", onGec);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("resize", boyutla);

  function temizle() {
    cancelAnimationFrame(rafId);
    for (const id of zamanlayicilar) clearTimeout(id);
    window.removeEventListener("pratik:oturum", onOturum);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("resize", boyutla);
    tuval.removeEventListener("pointerdown", onPointerDown);
    tuval.removeEventListener("pointermove", onPointerMove);
    tuval.removeEventListener("pointerup", onPointerUp);
    tuval.removeEventListener("pointercancel", onPointerUp);
    gec.removeEventListener("click", onGec);
  }

  function kapat(sonerek: boolean) {
    if (kapandi) return;
    kapandi = true;
    temizle();
    try {
      localStorage.setItem("pratik:acilis", String(Date.now()));
    } catch {
      // depolama kapalı
    }
    const bitir = () => {
      katman.remove();
      window.__pratikAcilisAcik = false;
      window.dispatchEvent(new CustomEvent("pratik:acilis-bitti"));
    };
    if (sonerek) {
      katman.classList.add("sonuyor");
      setTimeout(bitir, 220);
    } else {
      bitir();
    }
  }

  return () => kapat(false);
}
