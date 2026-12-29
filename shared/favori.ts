// Çatı sayfasındaki favori dersler; hesapta users.favoriler'de tutulur.

export interface Favoriler {
  // Sabitlenen pratikler, kişinin dizdiği sırayla
  sabit: string[];
  // Favori olmayan dersler gizlensin mi
  gizli: boolean;
}

// Bozuk kaydı düzeltir: bilinmeyen ve yinelenen pratikler atılır
export function favoriDuzelt(v: unknown, gecerli: (id: string) => boolean): Favoriler {
  const f = (v && typeof v === "object" ? v : {}) as Partial<Record<keyof Favoriler, unknown>>;
  const idler = Array.isArray(f.sabit) ? f.sabit.filter((x): x is string => typeof x === "string" && gecerli(x)) : [];
  return { sabit: [...new Set(idler)], gizli: f.gizli === true };
}

// Dersi listede yer'inci (0'dan) sıraya koyar; listede yoksa ekler
export function yerlestir(liste: string[], id: string, yer: number): string[] {
  const kalan = liste.filter((x) => x !== id);
  kalan.splice(yer, 0, id);
  return kalan;
}
