// Pratiğe özgü istemci içeriği: ders anlatımları, şekiller, Sanal Lab deneyleri
// ve çıkmış sınavlar. Her pratik bunları isterse icerik/<pratik>/istemci/index.ts
// dosyasında verir; sayfa açılmadan önce yalnızca o pratiğin dosyası (ayrı bir
// parça olarak) yüklenir, başka pratiklerin içeriği indirilmez.

import type { Ders } from "../dersler/tipler";
import type { Gorsel } from "../gorseller/tip";
import type { Deney } from "../lab/deneyler";
import type { CikmisSinav } from "../cikmis/sinavlar";
import { DERSLER } from "../dersler";
import { KAVRAM_BOLUMU } from "../dersler/bolumBul";
import { GORSELLER } from "../gorseller";
import { DENEYLER } from "../lab/deneyler";
import { SINAVLAR } from "../cikmis/sinavlar";
import type { ComponentType } from "react";
import type { Gorev } from "../gitsim/gorev";
import type { SprintIcerigi } from "../scrum/gorev";
import type { AtolyeIcerigi } from "../backlog/gorev";
import type { SeviyeTestiTanimi } from "../components/SeviyeTesti";
import { ETKILESIMLER } from "../components/etkilesim";

// Bilgi notu (cheat sheet): bir A4'ün ön ve arka yüzündeki bölümler
export interface BilgiNotuIcerigi {
  baslik: string;
  yuzler: [NotBolumu[], NotBolumu[]];
}
export interface NotBolumu {
  baslik: string;
  metin: string;
}

// Final çalışma sayfası: bilgiyi tekrar yazmaz; öncelik sırasını, okunacak dersi ve o konunun testini verir
export interface FinalCalisma {
  giris: string;
  konular: {
    baslik: string;
    // Neden öncelikli, tek cümle
    neden: string;
    // Okunacak dersin ünitesi ve bölüm sırası (0'dan)
    hafta: number;
    bolum: number;
    // Testteki "final" etiketli sorular bu kavramlardan süzülür
    kavramlar: string[];
  }[];
}

// Dersteki "Kendini dene" kartının üstüne binen benzer soru; fark: öncekinde olmayan ne var
export interface BenzerSoru {
  id: string;
  fark: string;
}

export interface PratikIstemciIcerigi {
  dersler?: Ders[];
  // Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
  kavramBolumu?: Record<number, Record<string, number>>;
  gorseller?: Gorsel[];
  deneyler?: Deney[];
  sinavlar?: CikmisSinav[];
  // Etkileşimli şekiller: Gorsel.etkilesim adı -> bileşen
  etkilesimler?: Record<string, ComponentType<{ g: Gorsel }>>;
  // MatStudio (tarayıcıda çalışan betik ortamı): menüde sayfası, derslerde örnekleri
  matstudio?: boolean;
  // VHDL simülasyon alanı ve kod soruları (FPGA): menüde Simülasyon sayfası
  vhdl?: boolean;
  // Git sandbox'ı (Git ve GitHub): menüde sayfası; görevler sayfa açılınca yüklenir
  gitSandbox?: () => Promise<Gorev[]>;
  // Mesajlaşma simülatörü (Şifreleme): menüde Simülatör sayfası (src/pages/Mesajlasma.tsx)
  mesajlasma?: boolean;
  // Sprint simülatörü (Agile ve Scrum): menüde sayfası; senaryo ve görevler sayfa açılınca yüklenir
  sprintSimulatoru?: () => Promise<SprintIcerigi>;
  // Backlog Atölyesi (Backlog): menüde sayfası; senaryo ve görevler sayfa açılınca yüklenir
  backlogAtolyesi?: () => Promise<AtolyeIcerigi>;
  // Yazdırılabilir bilgi notu: menüde sayfası; içeriği sayfa açılınca yüklenir
  bilgiNotu?: () => Promise<BilgiNotuIcerigi>;
  // Final çalışma sayfası (menüde); meta.etiketler'de "final" etiketi de olmalı
  final?: FinalCalisma;
  // "Nereden başlamalıyım?" seviye testi (ders listesinin başında; uniteGruplari gerekir)
  seviyeTesti?: SeviyeTestiTanimi;
  // "Kendini dene" sorusu -> "Benzerini çöz" ile sırayla açılan sorular (src/components/KartYigini.tsx)
  benzerSorular?: Record<string, BenzerSoru[]>;
}

// Açık pratiğin özellikleri; menü ve sayfalar buna bakar
export const OZELLIKLER: { matstudio: boolean; vhdl: boolean; gitSandbox: (() => Promise<Gorev[]>) | null; mesajlasma: boolean; sprint: (() => Promise<SprintIcerigi>) | null; atolye: (() => Promise<AtolyeIcerigi>) | null; bilgiNotu: (() => Promise<BilgiNotuIcerigi>) | null; seviyeTesti: SeviyeTestiTanimi | null; final: FinalCalisma | null; benzerSorular: Record<string, BenzerSoru[]> } = {
  matstudio: false,
  mesajlasma: false,
  sprint: null,
  atolye: null,
  vhdl: false,
  gitSandbox: null,
  bilgiNotu: null,
  seviyeTesti: null,
  final: null,
  benzerSorular: {},
};

const MODULLER = import.meta.glob<{ default: PratikIstemciIcerigi }>("../../icerik/*/istemci/index.ts");

// Listeleri yerinde doldurur (bileşenler aynı dizileri içe aktarır)
export function icerigiKur(i: PratikIstemciIcerigi) {
  DERSLER.splice(0, DERSLER.length, ...(i.dersler ?? []));
  for (const k of Object.keys(KAVRAM_BOLUMU)) delete KAVRAM_BOLUMU[Number(k)];
  Object.assign(KAVRAM_BOLUMU, i.kavramBolumu ?? {});
  GORSELLER.splice(0, GORSELLER.length, ...(i.gorseller ?? []));
  DENEYLER.splice(0, DENEYLER.length, ...(i.deneyler ?? []));
  SINAVLAR.splice(0, SINAVLAR.length, ...(i.sinavlar ?? []));
  for (const k of Object.keys(ETKILESIMLER)) delete ETKILESIMLER[k];
  Object.assign(ETKILESIMLER, i.etkilesimler ?? {});
  OZELLIKLER.matstudio = i.matstudio ?? false;
  OZELLIKLER.vhdl = i.vhdl ?? false;
  OZELLIKLER.gitSandbox = i.gitSandbox ?? null;
  OZELLIKLER.mesajlasma = i.mesajlasma ?? false;
  OZELLIKLER.sprint = i.sprintSimulatoru ?? null;
  OZELLIKLER.atolye = i.backlogAtolyesi ?? null;
  OZELLIKLER.bilgiNotu = i.bilgiNotu ?? null;
  OZELLIKLER.seviyeTesti = i.seviyeTesti ?? null;
  OZELLIKLER.final = i.final ?? null;
  OZELLIKLER.benzerSorular = i.benzerSorular ?? {};
}

export async function icerikYukle(pratikId: string | null): Promise<void> {
  const yukle = pratikId ? MODULLER[`../../icerik/${pratikId}/istemci/index.ts`] : undefined;
  if (!yukle) return;
  icerigiKur((await yukle()).default);
}
