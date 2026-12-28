// Boş ve hata durumları için yönlendirici kart (Empty State).
// Kuru tek satırlık "<p class='empty'>" metinleri yerine ne olduğunu ve
// sıradaki adımı tek bir 44 px kurtarma eylemiyle gösterir.

import type { ReactNode } from "react";

interface Eylem {
  etiket: string;
  href?: string;
  onClick?: () => void;
}

interface Props {
  baslik: string;
  aciklama?: ReactNode;
  eylem?: Eylem;
  ikincil?: Eylem;
  canli?: boolean;
}

function EylemDugmesi({ eylem, birincil }: { eylem: Eylem; birincil?: boolean }) {
  const sinif = `il-dugme${birincil ? " birincil" : ""}`;
  if (eylem.href) return <a className={sinif} href={eylem.href}>{eylem.etiket}</a>;
  return <button type="button" className={sinif} onClick={eylem.onClick}>{eylem.etiket}</button>;
}

export function BosDurum({ baslik, aciklama, eylem, ikincil, canli }: Props) {
  return (
    <section className="bos-durum" role={canli ? "status" : undefined} aria-live={canli ? "polite" : undefined}>
      <svg className="bos-durum-ikon" width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
      <p className="bos-durum-baslik">{baslik}</p>
      {aciklama && <p className="bos-durum-metin">{aciklama}</p>}
      {(eylem || ikincil) && (
        <div className="bos-durum-eylemler">
          {eylem && <EylemDugmesi eylem={eylem} birincil />}
          {ikincil && <EylemDugmesi eylem={ikincil} />}
        </div>
      )}
    </section>
  );
}
