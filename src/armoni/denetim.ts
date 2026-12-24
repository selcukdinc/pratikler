// Dört sesli yazımın ses yürütme denetimi (Kostka & Payne, 5. bölüm; katlama kuralları
// 6. bölümden). Her kural bir kimlik, bir seviye (hata ya da uyarı) ve öğrencinin
// okuyacağı Türkçe bir açıklama üretir. Arayüz (Sanal Lab) ve soru testleri aynı
// denetimi kullanır; bir kural değişirse ikisi birlikte değişir.

import { aralik, aralikAdi, dizek, midi, nota, notaGoster, perdeGoster, type Nota } from "./nota.ts";
import { akorPerdeleri, akorTani, romaOku, ton as tonOku, uyeIndeksi, yeden, UYE_ADI, type RomaRakami, type Ton } from "./ton.ts";

export type Ses = "S" | "A" | "T" | "B";
export const SESLER: Ses[] = ["S", "A", "T", "B"];
export const SES_ADI: Record<Ses, string> = { S: "soprano", A: "alto", T: "tenor", B: "bas" };

// Kostka & Payne'deki ses aralıkları (5. bölüm)
export const SES_ARALIGI: Record<Ses, [string, string]> = { S: ["C4", "G5"], A: ["G3", "D5"], T: ["C3", "G4"], B: ["E2", "C4"] };

export type Akor = Partial<Record<Ses, Nota>>;

export type KuralId =
  | "aralik-disi"
  | "gecisme"
  | "ortusme"
  | "genis-aralik"
  | "paralel-5"
  | "paralel-8"
  | "zit-5"
  | "zit-8"
  | "gizli-5"
  | "gizli-8"
  | "esitsiz-5"
  | "artik-aralik"
  | "buyuk-sicrama"
  | "akor-disi"
  | "eksik-ucu"
  | "eksik-kok"
  | "eksik-besli"
  | "yeden-katlama"
  | "katlama"
  | "yanlis-bas";

export type Seviye = "hata" | "uyari";

export const KURALLAR: Record<KuralId, { ad: string; seviye: Seviye }> = {
  "aralik-disi": { ad: "Ses aralığı dışında", seviye: "hata" },
  gecisme: { ad: "Seslerin geçişmesi", seviye: "hata" },
  ortusme: { ad: "Seslerin örtüşmesi", seviye: "hata" },
  "genis-aralik": { ad: "Komşu üst sesler arasında oktavdan geniş aralık", seviye: "hata" },
  "paralel-5": { ad: "Paralel 5'li", seviye: "hata" },
  "paralel-8": { ad: "Paralel 8'li ya da aynı ses", seviye: "hata" },
  "zit-5": { ad: "Zıt hareketle ardışık 5'li", seviye: "hata" },
  "zit-8": { ad: "Zıt hareketle ardışık 8'li", seviye: "hata" },
  "gizli-5": { ad: "Gizli (doğrudan) 5'li", seviye: "uyari" },
  "gizli-8": { ad: "Gizli (doğrudan) 8'li", seviye: "uyari" },
  "esitsiz-5": { ad: "Eksik 5'liden tam 5'liye (basla)", seviye: "uyari" },
  "artik-aralik": { ad: "Artık aralıkla melodik hareket", seviye: "hata" },
  "buyuk-sicrama": { ad: "Oktavdan büyük sıçrama", seviye: "hata" },
  "akor-disi": { ad: "Akorda olmayan nota", seviye: "hata" },
  "eksik-ucu": { ad: "Üçlüsü eksik akor", seviye: "hata" },
  "eksik-kok": { ad: "Kökü eksik akor", seviye: "hata" },
  "eksik-besli": { ad: "Beşlisi eksik akor", seviye: "uyari" },
  "yeden-katlama": { ad: "Yeden katlanmış", seviye: "hata" },
  katlama: { ad: "Kök durumunda kök katlanmamış", seviye: "uyari" },
  "yanlis-bas": { ad: "Bas, roman rakamının istediği akor üyesi değil", seviye: "hata" },
};

export interface Sorun {
  kural: KuralId;
  seviye: Seviye;
  // Akorun sırası (0'dan); iki akor arasındaki sorunlarda ikinci akor
  akor: number;
  // Hareketten doğan sorunlarda ilk akor
  onceki?: number;
  sesler: Ses[];
  mesaj: string;
}

const ses = (s: Ses) => SES_ADI[s];
const sesCifti = (a: Ses, b: Ses) => `${ses(a)} ile ${ses(b)}`;
const yaz = (n: Nota) => notaGoster(n);

export function araliktaMi(s: Ses, n: Nota) {
  const [alt, ust] = SES_ARALIGI[s].map(nota) as [Nota, Nota];
  return midi(n) >= midi(alt) && midi(n) <= midi(ust);
}

// Kostka: soprano ile tenor arası bir oktavdan azsa yakın (close), oktav ya da daha
// fazlaysa açık (open) yapı. Tenor ya da soprano yoksa null.
export type Yapi = "yakin" | "acik";
export function yapi(a: Akor): Yapi | null {
  if (!a.S || !a.T) return null;
  return dizek(a.S) - dizek(a.T) < 7 ? "yakin" : "acik";
}
export const YAPI_ADI: Record<Yapi, string> = { yakin: "yakın yapı (close)", acik: "açık yapı (open)" };

// İki ses arasındaki hareket türü (Örnek 5-13)
export type Hareket = "duragan" | "egik" | "zit" | "benzer" | "paralel";
export const HAREKET_ADI: Record<Hareket, string> = {
  duragan: "durağan (static)",
  egik: "eğik (oblique)",
  zit: "zıt (contrary)",
  benzer: "benzer (similar)",
  paralel: "paralel (parallel)",
};

// ust1/alt1 birinci akordaki, ust2/alt2 ikinci akordaki üst ve alt ses
export function hareket(ust1: Nota, alt1: Nota, ust2: Nota, alt2: Nota): Hareket {
  const du = Math.sign(midi(ust2) - midi(ust1));
  const da = Math.sign(midi(alt2) - midi(alt1));
  if (du === 0 && da === 0) return "duragan";
  if (du === 0 || da === 0) return "egik";
  if (du !== da) return "zit";
  return dizek(ust1) - dizek(alt1) === dizek(ust2) - dizek(alt2) ? "paralel" : "benzer";
}

const CIFTLER: [Ses, Ses][] = [
  ["S", "A"],
  ["S", "T"],
  ["S", "B"],
  ["A", "T"],
  ["A", "B"],
  ["T", "B"],
];

export interface DenetimSecenekleri {
  ton?: Ton;
  // Her akorun roman rakamı (yazıyla); verilirse akor üyeleri, katlama ve bas denetlenir
  roma?: (string | undefined)[];
  // Katlama ve eksik beşli uyarılarını kapat (5. bölüm alıştırmaları katlamayı sormaz)
  katlamaYok?: boolean;
}

// Tek akorun kendi içindeki sorunları
function akorSorunlari(a: Akor, i: number, sec: DenetimSecenekleri): Sorun[] {
  const out: Sorun[] = [];
  for (const s of SESLER) {
    const n = a[s];
    if (n && !araliktaMi(s, n)) {
      const [alt, ust] = SES_ARALIGI[s];
      out.push({ kural: "aralik-disi", seviye: "hata", akor: i, sesler: [s], mesaj: `${i + 1}. akorda ${ses(s)} ${yaz(n)}, ${ses(s)} aralığının (${alt.replace("#", "♯")}–${ust}) dışında.` });
    }
  }
  for (let k = 0; k < 3; k++) {
    const ust = SESLER[k]!;
    const alt = SESLER[k + 1]!;
    const u = a[ust];
    const l = a[alt];
    if (!u || !l) continue;
    if (midi(l) > midi(u))
      out.push({ kural: "gecisme", seviye: "hata", akor: i, sesler: [ust, alt], mesaj: `${i + 1}. akorda ${ses(alt)} (${yaz(l)}) ${ses(ust)} sesinin (${yaz(u)}) üstüne çıkmış: sesler geçişiyor.` });
    // Kostka: S-A ve A-T arası oktavı geçmez; T-B arası serbesttir
    if (k < 2 && midi(u) - midi(l) > 12)
      out.push({ kural: "genis-aralik", seviye: "hata", akor: i, sesler: [ust, alt], mesaj: `${i + 1}. akorda ${sesCifti(ust, alt)} arası bir oktavdan geniş (${aralikAdi(aralik(l, u))}). Soprano-alto ve alto-tenor arası en çok bir oktav olur; tenor ile bas arası serbesttir.` });
  }
  const r = sec.ton && sec.roma?.[i] ? romaOku(sec.roma[i]!) : null;
  if (sec.ton && r) out.push(...akorUyeSorunlari(sec.ton, r, a, i, sec));
  return out;
}

function akorUyeSorunlari(t: Ton, r: RomaRakami, a: Akor, i: number, sec: DenetimSecenekleri): Sorun[] {
  const out: Sorun[] = [];
  const uyeler = akorPerdeleri(t, r);
  const say = [0, 0, 0, 0];
  for (const s of SESLER) {
    const n = a[s];
    if (!n) continue;
    const k = uyeIndeksi(uyeler, n);
    if (k < 0) out.push({ kural: "akor-disi", seviye: "hata", akor: i, sesler: [s], mesaj: `${i + 1}. akorda ${ses(s)} ${yaz(n)} akorda yok.` });
    else say[k]!++;
  }
  if (out.length) return out;
  const tam = SESLER.every((s) => a[s]);
  if (!tam) return out;
  if (!say[1]) out.push({ kural: "eksik-ucu", seviye: "hata", akor: i, sesler: [], mesaj: `${i + 1}. akorda üçlü yok; akorun majör mü minör mü olduğunu üçlü belirler, atlanmaz.` });
  if (!say[0]) out.push({ kural: "eksik-kok", seviye: "hata", akor: i, sesler: [], mesaj: `${i + 1}. akorda kök yok.` });
  if (!sec.katlamaYok && !say[2] && !r.yedili && say[0] < 3)
    out.push({ kural: "eksik-besli", seviye: "uyari", akor: i, sesler: [], mesaj: `${i + 1}. akorda beşli yok. Beşli atlanabilir ama o zaman kök üç kez yazılır (üç kök, bir üçlü).` });
  const yd = yeden(t);
  const yedenler = SESLER.filter((s) => a[s] && a[s]!.harf === yd.harf && a[s]!.degisim === yd.degisim);
  if (yedenler.length > 1) out.push({ kural: "yeden-katlama", seviye: "hata", akor: i, sesler: yedenler, mesaj: `${i + 1}. akorda yeden (${perdeGoster(yd)}) iki kez yazılmış; yeden çözülmek ister, katlanınca paralel 8'liye gider.` });
  const bas = a.B!;
  const basUye = uyeIndeksi(uyeler, bas);
  if (basUye !== r.cevrim)
    out.push({ kural: "yanlis-bas", seviye: "hata", akor: i, sesler: ["B"], mesaj: `${i + 1}. akorda basta ${UYE_ADI[basUye] ?? "akor dışı nota"} var; roman rakamı basta ${UYE_ADI[r.cevrim]} istiyor.` });
  if (!sec.katlamaYok && basUye === r.cevrim && r.cevrim === 0 && !r.yedili && say[0] === 1 && (say[1]! >= 2 || say[2]! >= 2))
    out.push({ kural: "katlama", seviye: "uyari", akor: i, sesler: [], mesaj: `${i + 1}. akor kök durumunda ama katlanan ses kök değil. Kök durumundaki üçlülerde genellikle kök katlanır.` });
  return out;
}

const tamMi = (x: ReturnType<typeof aralik>, sinif: 1 | 5) => x.basit === sinif && x.nitelik === "P";

// Ardışık iki akor arasındaki sorunlar
function gecisSorunlari(a: Akor, b: Akor, i: number): Sorun[] {
  const out: Sorun[] = [];
  const no = `${i}-${i + 1}. akorlar arasında`;
  // Melodik çizgi: artık aralık ve oktavdan büyük sıçrama
  for (const s of SESLER) {
    const x = a[s];
    const y = b[s];
    if (!x || !y) continue;
    const m = aralik(x, y);
    if (m.nitelik === "A" || m.nitelik === "AA")
      out.push({ kural: "artik-aralik", seviye: "hata", akor: i, onceki: i - 1, sesler: [s], mesaj: `${no} ${ses(s)} ${yaz(x)}'ten ${yaz(y)}'ye ${aralikAdi(m)} ile gidiyor; artık aralıklar söylemesi zor olduğu için kullanılmaz.` });
    else if (m.sayi > 8)
      out.push({ kural: "buyuk-sicrama", seviye: "hata", akor: i, onceki: i - 1, sesler: [s], mesaj: `${no} ${ses(s)} oktavdan büyük sıçrıyor (${aralikAdi(m)}).` });
  }
  // Örtüşme: komşu seslerden biri ötekinin bir önceki notasını aşıyor
  for (let k = 0; k < 3; k++) {
    const ust = SESLER[k]!;
    const alt = SESLER[k + 1]!;
    const u1 = a[ust], l1 = a[alt], u2 = b[ust], l2 = b[alt];
    if (!u1 || !l1 || !u2 || !l2) continue;
    if (midi(l2) > midi(u1))
      out.push({ kural: "ortusme", seviye: "hata", akor: i, onceki: i - 1, sesler: [alt, ust], mesaj: `${no} ${ses(alt)} (${yaz(l2)}), ${ses(ust)} sesinin bir önceki notasının (${yaz(u1)}) üstüne çıkıyor: örtüşme.` });
    else if (midi(u2) < midi(l1))
      out.push({ kural: "ortusme", seviye: "hata", akor: i, onceki: i - 1, sesler: [ust, alt], mesaj: `${no} ${ses(ust)} (${yaz(u2)}), ${ses(alt)} sesinin bir önceki notasının (${yaz(l1)}) altına iniyor: örtüşme.` });
  }
  // Paralel, zıt ve gizli 5'li/8'liler
  for (const [ust, alt] of CIFTLER) {
    const u1 = a[ust], l1 = a[alt], u2 = b[ust], l2 = b[alt];
    if (!u1 || !l1 || !u2 || !l2) continue;
    const h = hareket(u1, l1, u2, l2);
    if (h === "duragan" || h === "egik") continue;
    const x1 = aralik(l1, u1);
    const x2 = aralik(l2, u2);
    for (const sinif of [5, 1] as const) {
      const adi = sinif === 5 ? "5'li" : "8'li";
      if (tamMi(x1, sinif) && tamMi(x2, sinif)) {
        if (h === "zit") out.push({ kural: sinif === 5 ? "zit-5" : "zit-8", seviye: "hata", akor: i, onceki: i - 1, sesler: [ust, alt], mesaj: `${no} ${sesCifti(ust, alt)} zıt yönde hareket ederek tam ${adi}den tam ${adi}ye gidiyor (${yaz(l1)}-${yaz(u1)} → ${yaz(l2)}-${yaz(u2)}). Zıt hareket de iki sesin bağımsızlığını bozar.` });
        else out.push({ kural: sinif === 5 ? "paralel-5" : "paralel-8", seviye: "hata", akor: i, onceki: i - 1, sesler: [ust, alt], mesaj: `${no} ${sesCifti(ust, alt)} paralel ${adi} yapıyor (${yaz(l1)}-${yaz(u1)} → ${yaz(l2)}-${yaz(u2)}).` });
      } else if (tamMi(x2, sinif) && (h === "benzer" || h === "paralel") && ust === "S" && alt === "B" && Math.abs(dizek(u2) - dizek(u1)) > 1) {
        out.push({ kural: sinif === 5 ? "gizli-5" : "gizli-8", seviye: "uyari", akor: i, onceki: i - 1, sesler: [ust, alt], mesaj: `${no} dış sesler aynı yönde giderek tam ${adi}ye varıyor ve soprano sıçrıyor: gizli ${adi}. Soprano adımla gitseydi sorun olmazdı.` });
      }
    }
    if (alt === "B" && x1.basit === 5 && x1.nitelik === "d" && tamMi(x2, 5) && h !== "zit")
      out.push({ kural: "esitsiz-5", seviye: "uyari", akor: i, onceki: i - 1, sesler: [ust, alt], mesaj: `${no} ${sesCifti(ust, alt)} eksik 5'liden tam 5'liye gidiyor; bas ile bir ses arasında bu geçişten kaçınılır.` });
  }
  return out;
}

// Bir akor dizisini baştan sona denetler; sorunlar akor sırasıyla döner
export function denetle(akorlar: Akor[], sec: DenetimSecenekleri = {}): Sorun[] {
  const out: Sorun[] = [];
  akorlar.forEach((a, i) => {
    out.push(...akorSorunlari(a, i, sec));
    if (i > 0) out.push(...gecisSorunlari(akorlar[i - 1]!, a, i));
  });
  return out;
}

export const hatalar = (s: Sorun[]) => s.filter((x) => x.seviye === "hata");

// ---- Kısa yazım: soru, ders ve deney dosyaları akorları metinle yazar ----
//
// "F3 A3 C4 F4" dört sesi alttan üste (B T A S) verir; "-" o sesin olmadığını
// söyler. Akorlar virgülle, ölçüler | ile ayrılır. Sona ":2" (ikilik), ":4"
// (dörtlük), ":1" (birlik), ":2." (noktalı ikilik) yazılır; yazılmazsa birlik.
export interface PasajAkoru extends Akor {
  sure: number; // 1 birlik, 2 ikilik, 4 dörtlük, 8 sekizlik
  noktali?: boolean;
  olcuSonu?: boolean;
}

export function akorOku(yazi: string): PasajAkoru {
  const [govde, sureYazi = "1"] = yazi.trim().split(":");
  const parcalar = govde!.trim().split(/\s+/);
  if (parcalar.length < 1 || parcalar.length > 4) throw new Error(`akor 1-4 ses olmalı: ${yazi}`);
  const a: PasajAkoru = { sure: Number(sureYazi.replace(".", "")), noktali: sureYazi.endsWith(".") };
  // 3 ses: tek portede üçlü (T, A, S); 2 ses: üst porte iki ses (A, S); 1 ses: yalnız soprano
  const sesler: Ses[] = (
    { 4: ["B", "T", "A", "S"], 3: ["T", "A", "S"], 2: ["A", "S"], 1: ["S"] } as Record<number, Ses[]>
  )[parcalar.length]!;
  parcalar.forEach((p, k) => {
    if (p !== "-") a[sesler[k]!] = nota(p);
  });
  return a;
}

export function pasajOku(yazi: string): PasajAkoru[] {
  const out: PasajAkoru[] = [];
  for (const olcu of yazi.split("|")) {
    const akorlar = olcu.split(",").map((x) => x.trim()).filter(Boolean).map(akorOku);
    if (akorlar.length) akorlar[akorlar.length - 1]!.olcuSonu = true;
    out.push(...akorlar);
  }
  if (out.length) out[out.length - 1]!.olcuSonu = true;
  return out;
}

// Sesleri alttan üste kısa yazıma çevirir (B T A S)
export function akorYazi(a: Akor): string {
  return (["B", "T", "A", "S"] as Ses[]).map((s) => (a[s] ? notaGoster(a[s]!).replace("♯", "#").replace("♭", "b") : "-")).join(" ");
}

// ---- Melodi denetimi (Kostka & Payne 5. bölüm, "melodik çizgi") ----

export type MelodiKuralId = "akor-disi" | "artik-aralik" | "buyuk-sicrama" | "yedili-sicrama" | "sicrama-sonrasi" | "tepe" | "son-nota" | "son-adim" | "aralik-disi" | "ard-sicrama";

export interface MelodiSorunu {
  kural: MelodiKuralId;
  seviye: Seviye;
  nota: number;
  mesaj: string;
}

export function melodiDenetle(t: Ton, notalar: (Nota | undefined)[], roma: string[]): MelodiSorunu[] {
  const out: MelodiSorunu[] = [];
  notalar.forEach((n, i) => {
    if (!n) return;
    const r = roma[i] ? romaOku(roma[i]!) : null;
    if (r && uyeIndeksi(akorPerdeleri(t, r), n) < 0) out.push({ kural: "akor-disi", seviye: "hata", nota: i, mesaj: `${i + 1}. nota (${yaz(n)}) ${roma[i]} akorunda yok.` });
    if (!araliktaMi("S", n)) out.push({ kural: "aralik-disi", seviye: "hata", nota: i, mesaj: `${i + 1}. nota (${yaz(n)}) soprano aralığının (C4–G5) dışında.` });
  });
  const dolu = notalar.map((n, i) => [n, i] as const).filter((x): x is readonly [Nota, number] => !!x[0]);
  for (let k = 1; k < dolu.length; k++) {
    const [x, i0] = dolu[k - 1]!;
    const [y, i] = dolu[k]!;
    if (i !== i0 + 1) continue;
    const m = aralik(x, y);
    if (m.nitelik === "A" || m.nitelik === "AA") out.push({ kural: "artik-aralik", seviye: "hata", nota: i, mesaj: `${i}. ve ${i + 1}. notalar arasında ${aralikAdi(m)} var; artık aralıklar kullanılmaz.` });
    else if (m.sayi > 8) out.push({ kural: "buyuk-sicrama", seviye: "hata", nota: i, mesaj: `${i}. ve ${i + 1}. notalar arasında oktavdan büyük sıçrama var.` });
    else if (m.sayi === 7) out.push({ kural: "yedili-sicrama", seviye: "uyari", nota: i, mesaj: `${i}. ve ${i + 1}. notalar arasında 7'li sıçrama var; basit melodilerde kaçınılır.` });
    // Büyük sıçramadan (4'lü ve üstü) sonra genellikle zıt yönde adım gelir
    const sonraki = dolu[k + 1];
    if (m.sayi >= 4 && sonraki && sonraki[1] === i + 1) {
      const yon1 = Math.sign(dizek(y) - dizek(x));
      const fark2 = dizek(sonraki[0]) - dizek(y);
      if (!(Math.abs(fark2) === 1 && Math.sign(fark2) === -yon1))
        out.push({ kural: "sicrama-sonrasi", seviye: "uyari", nota: i + 1, mesaj: `${i + 1}. notaya ${aralikAdi(m)} sıçramayla gelindi; ardından genellikle zıt yönde bir adım gelir.` });
      if (Math.abs(fark2) > 1 && Math.sign(fark2) === yon1)
        out.push({ kural: "ard-sicrama", seviye: "uyari", nota: i + 1, mesaj: `${i}-${i + 2}. notalar arasında aynı yönde art arda iki sıçrama var.` });
    }
  }
  // Tek tepe noktası
  if (dolu.length >= 4) {
    const enYuksek = Math.max(...dolu.map(([n]) => midi(n)));
    const tepeler = dolu.filter(([n]) => midi(n) === enYuksek).map(([, i]) => i);
    if (tepeler.length > 1 && tepeler.some((x, k) => k > 0 && x !== tepeler[k - 1]! + 1))
      out.push({ kural: "tepe", seviye: "uyari", nota: tepeler[1]!, mesaj: `Melodinin en yüksek notası birden fazla yerde geçiyor; güçlü bir melodinin tek bir tepe noktası olur.` });
  }
  // Son: tonik, adımla
  const son = notalar[notalar.length - 1];
  const onceki = notalar[notalar.length - 2];
  if (son && notalar.every(Boolean)) {
    if (son.harf !== t.tonik.harf || son.degisim !== t.tonik.degisim) out.push({ kural: "son-nota", seviye: "hata", nota: notalar.length - 1, mesaj: "Melodi toniğe varmıyor; kapanışta son nota tonik olur." });
    else if (onceki && Math.abs(dizek(son) - dizek(onceki)) !== 1) out.push({ kural: "son-adim", seviye: "uyari", nota: notalar.length - 1, mesaj: "Son toniğe sıçrayarak gelindi; kapanışta 2→1 ya da 7→1 adımı daha doğaldır." });
  }
  return out;
}

// Roman rakamı analizi cevabı: öğrencinin yazdığı ile akordan tanınan aynı mı
export function analizDenetle(tonYazi: string, a: Akor, cevap: string): { dogru: boolean; beklenen: RomaRakami | null } {
  const t = tonOku(tonYazi);
  const beklenen = akorTani(t, SESLER.map((s) => a[s]).filter((n): n is Nota => !!n));
  const r = romaOku(cevap);
  if (!beklenen || !r) return { dogru: false, beklenen };
  const sekilVar = /\d/.test(cevap);
  const ayni = r.derece === beklenen.derece && r.tur === beklenen.tur && r.yedili === beklenen.yedili;
  return { dogru: ayni && (!sekilVar || r.cevrim === beklenen.cevrim), beklenen };
}
