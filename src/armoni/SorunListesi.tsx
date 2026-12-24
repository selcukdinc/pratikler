// Denetimin bulduğu sorunların listesi: hatalar önce, uyarılar sonra.
import { KURALLAR, type MelodiSorunu, type Sorun } from "./denetim";

// ekHatalar: denetimin dışında senaryonun kendi şartları (istenen yapı gibi)
export function SorunListesi({ sorunlar, tamamYazi = "Kural ihlali yok.", ekHatalar = [] }: { sorunlar: (Sorun | MelodiSorunu)[]; tamamYazi?: string; ekHatalar?: string[] }) {
  const sirali = [...sorunlar].sort((a, b) => (a.seviye === b.seviye ? 0 : a.seviye === "hata" ? -1 : 1));
  if (!sirali.length && !ekHatalar.length)
    return (
      <ul className="ar-sorunlar" aria-live="polite">
        <li className="ar-tamam">✓ {tamamYazi}</li>
      </ul>
    );
  return (
    <ul className="ar-sorunlar" aria-live="polite">
      {ekHatalar.map((m, i) => (
        <li key={`e${i}`} className="ar-hata">
          <b>Hata:</b> {m}
        </li>
      ))}
      {sirali.map((s, i) => (
        <li key={i} className={s.seviye === "hata" ? "ar-hata" : "ar-uyari"}>
          <b>{s.seviye === "hata" ? "Hata" : "Uyarı"}{"kural" in s && s.kural in KURALLAR && "akor" in s ? ` · ${KURALLAR[s.kural as keyof typeof KURALLAR].ad}` : ""}:</b> {s.mesaj}
        </li>
      ))}
    </ul>
  );
}
