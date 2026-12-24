// Senaryo deneylerinin ortak parçaları: skor, seçenek düğmeleri, ton seçimi.
import { useState, type ReactNode } from "react";
import "../../../../src/armoni/armoni.css";

export function useSkor() {
  const [s, set] = useState({ dogru: 0, toplam: 0, seri: 0 });
  return {
    ...s,
    ekle: (d: boolean) => set((x) => ({ dogru: x.dogru + (d ? 1 : 0), toplam: x.toplam + 1, seri: d ? x.seri + 1 : 0 })),
  };
}

export function Skor({ s }: { s: { dogru: number; toplam: number; seri: number } }) {
  if (!s.toplam) return null;
  return (
    <span className="ar-skor" aria-live="polite">
      {s.dogru}/{s.toplam} doğru{s.seri >= 3 ? ` · ${s.seri} doğru üst üste` : ""}
    </span>
  );
}

// Tek doğru cevaplı seçenekler: cevap verilince doğru yeşil, seçilen yanlış kırmızı
export function Secenekler<T extends string>({ secenekler, dogru, cevap, sec }: { secenekler: [T, string][]; dogru: T; cevap: T | null; sec: (v: T) => void }) {
  return (
    <div className="ar-secenekler" role="group" aria-label="Cevap">
      {secenekler.map(([v, yazi]) => (
        <button
          key={v}
          type="button"
          className={`cip${cevap !== null && v === dogru ? " ar-dogru" : ""}${cevap === v && v !== dogru ? " ar-yanlis" : ""}`}
          disabled={cevap !== null}
          onClick={() => sec(v)}
        >
          {yazi}
        </button>
      ))}
    </div>
  );
}

export function Sonuc({ dogru, children }: { dogru: boolean; children: ReactNode }) {
  return (
    <p className={`ar-sonuc ${dogru ? "ar-iyi" : "ar-kotu"}`} aria-live="polite">
      <strong>{dogru ? "✓ Doğru." : "✗ Yanlış."}</strong> {children}
    </p>
  );
}

export function Gorev({ children }: { children: ReactNode }) {
  return <p className="ar-gorev">{children}</p>;
}
