// Çok adımlı formlarda ilerleme göstergesi (Stepper / Steps).
// Kayıt ve parola sıfırlama akışlarında kullanıcının hangi adımda olduğunu netleştirir.

interface Props {
  adimlar: readonly string[];
  etkin: number; // 0-tabanlı
  ariaLabel?: string;
}

export function AdimCubugu({ adimlar, etkin, ariaLabel = "Adımlar" }: Props) {
  return (
    <ol className="adim-cubugu" aria-label={ariaLabel}>
      {adimlar.map((ad, i) => {
        const durum = i < etkin ? "tamam" : i === etkin ? "etkin" : "bekleyen";
        return (
          <li key={ad} className={`adim-oge adim-${durum}`} aria-current={i === etkin ? "step" : undefined}>
            <span className="adim-no" aria-hidden="true">
              {i < etkin ? "✓" : i + 1}
            </span>
            <span className="adim-ad">{ad}</span>
          </li>
        );
      })}
    </ol>
  );
}
