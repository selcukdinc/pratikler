// Dar ekranda (<=700px) araç panelleri arasında sekme çubuğu (Simülasyon, MatStudio).
// Masaüstünde gizlenir; DuzenAlani'nin sürükleme ve boyutlandırmasına dokunmaz.

export interface AracSekmesi<T extends string> {
  id: T;
  etiket: string;
  sayac?: number;
}

export function MobilAracSekme<T extends string>({
  sekmeler,
  aktif,
  sec,
  ad = "Görünüm",
}: {
  sekmeler: AracSekmesi<T>[];
  aktif: T;
  sec: (id: T) => void;
  ad?: string;
}) {
  return (
    <div className="mobil-arac-sekmeler" role="tablist" aria-label={ad}>
      {sekmeler.map((s) => (
        <button
          key={s.id}
          type="button"
          role="tab"
          aria-selected={aktif === s.id}
          className={aktif === s.id ? "secili" : undefined}
          onClick={() => sec(s.id)}
        >
          {s.etiket}
          {s.sayac ? <span className="mobil-sekme-sayac">{s.sayac}</span> : null}
        </button>
      ))}
    </div>
  );
}
