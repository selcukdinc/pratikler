// /lab: Sanal Lab. Deney kataloğu ve seçilen deneyin düzeneği.

import { Suspense } from "react";
import { href, tabanaEkle } from "../lib/router";
import { DENEYLER, deneyBul } from "../lab/deneyler";
import { dersBul } from "../dersler";
import { DONEM_ADI } from "../dersler/tipler";
import { uniteYazi } from "../lib/pratik";
import { DersSelami } from "../components/DersSelami";

function DeneyOnizleme({ indeks }: { indeks: number }) {
  // Her hazır deney için durağan, kompakt şematik önizleme
  const tur = indeks % 3;
  return (
    <span className="lab-onizleme" aria-hidden="true">
      <svg viewBox="0 0 64 44" width="64" height="44">
        {tur === 0 ? (
          <>
            <path d="M18 8h28M24 8v12l-9 16a3 3 0 0 0 2.6 4.5h28.8A3 3 0 0 0 49 36l-9-16V8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M19 31h26l4 5a2 2 0 0 1-1.6 3H16.6A2 2 0 0 1 15 36z" fill="currentColor" opacity="0.18" />
            <circle cx="29" cy="34" r="2" fill="currentColor" opacity="0.55" />
            <circle cx="36" cy="36" r="1.5" fill="currentColor" opacity="0.55" />
          </>
        ) : tur === 1 ? (
          <>
            <line x1="8" y1="22" x2="56" y2="22" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
            <line x1="32" y1="6" x2="32" y2="38" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
            <ellipse cx="32" cy="22" rx="18" ry="8" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="1.8" />
            <ellipse cx="32" cy="22" rx="8" ry="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx="32" cy="22" r="2.5" fill="currentColor" />
          </>
        ) : (
          <>
            <rect x="26" y="6" width="12" height="24" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="34" r="6" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="2" />
            <line x1="32" y1="14" x2="32" y2="34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="42" y1="12" x2="48" y2="12" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
            <line x1="42" y1="18" x2="46" y2="18" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
            <line x1="42" y1="24" x2="48" y2="24" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
          </>
        )}
      </svg>
    </span>
  );
}

function Katalog() {
  const hazir = DENEYLER.filter((d) => d.bilesen);
  const yakinda = DENEYLER.filter((d) => !d.bilesen);
  return (
    <div className="ders-sayfa">
      <DersSelami />
      <h1 className="sayfa-h1">Sanal Lab</h1>
      <p className="ders-giris">
        Sanal Lab'daki deneyler tarayıcında çalışır; hiçbir şey kurman gerekmez. Her deney bir üniteye bağlıdır.
        Düzenekle oynadıktan sonra o ünitenin sorularıyla kendini dene.
      </p>
      {hazir.length > 0 && (
        <ol className="lab-hazir-listesi">
          {hazir.map((d, i) => {
            const ders = dersBul(d.unite);
            return (
              <li key={d.id} data-tur="lab-deney">
                <a href={href({ page: "lab", deney: d.id })} className="lab-hazir-kart">
                  <DeneyOnizleme indeks={i} />
                  <span className="lab-hazir-bilgi">
                    <span className="ders-hafta">
                      {uniteYazi(d.unite)}{ders?.donem ? ` · ${DONEM_ADI[ders.donem]}` : ""}
                    </span>
                    <strong>{d.ad}</strong>
                    <span className="hint">{d.ozet}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      )}
      {yakinda.length > 0 && (
        <section className="lab-yakinda-bolum" aria-labelledby="lab-yakinda-baslik">
          <h2 id="lab-yakinda-baslik" className="donem-baslik">Yakında</h2>
          <ul className="lab-yakinda">
            {yakinda.map((d) => (
              <li key={d.id} data-tur="lab-deney">
                <span className="lab-yakinda-unite">{uniteYazi(d.unite)}</span>
                <span className="lab-yakinda-ad">{d.ad}</span>
                <span className="tag">Yakında</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export function Lab({ deney }: { deney?: string }) {
  if (!deney) return <Katalog />;
  const d = deneyBul(deney);
  if (!d) return <p className="empty">Böyle bir deney yok. <a href={tabanaEkle("/lab")}>Tüm deneyler</a></p>;
  const Bilesen = d.bilesen;
  return (
    <div className="ders-sayfa">
      <header className="ders-ust">
        <span className="ders-hafta">{uniteYazi(d.unite)}</span>
        <h1 className="sayfa-h1">{d.ad}</h1>
        <p className="hint">{d.ozet}</p>
      </header>
      {Bilesen ? (
        <div className="lab-deney-alani">
          <Suspense fallback={<p className="hint">Deney yükleniyor…</p>}>
            <Bilesen />
          </Suspense>
          <div className="lab-son-cta">
            <a className="il-dugme birincil" href={href({ page: "sorular", hafta: d.unite })}>Bu ünitenin sorularını çöz</a>
          </div>
        </div>
      ) : (
        <p className="empty">Bu deney hazırlanıyor.</p>
      )}
      <nav className="ders-gezinti" data-tur="lab-gezinti" aria-label="Deneyler">
        <a href={tabanaEkle("/lab")}>← Tüm deneyler</a>
        <a href={href({ page: "ders", hafta: d.unite })}>Üniteyi oku →</a>
      </nav>
    </div>
  );
}
