// /terimler: pratiğin kaynaklarında geçen kavramlar, İngilizceleri ve kısa anlamları
import { useState } from "react";
import { PRATIK } from "../lib/pratik";
import { BosDurum } from "../components/BosDurum";

const sade = (s: string) => s.toLocaleLowerCase("tr");
const basHarf = (s: string) => {
  const ilk = s.trim()[0];
  return ilk ? ilk.toLocaleUpperCase("tr") : "#";
};

export function Terimler() {
  const [ara, setAra] = useState("");
  const a = sade(ara.trim());
  const liste = [...PRATIK.terimler]
    .sort((x, y) => x.tr.localeCompare(y.tr, "tr"))
    .filter((t) => !a || sade(t.tr).includes(a) || sade(t.en).includes(a) || (t.aciklama ? sade(t.aciklama).includes(a) : false));

  const gruplar: { harf: string; ogeler: typeof liste }[] = [];
  for (const t of liste) {
    const h = basHarf(t.tr);
    const son = gruplar.at(-1);
    if (son && son.harf === h) son.ogeler.push(t);
    else gruplar.push({ harf: h, ogeler: [t] });
  }

  return (
    <div className="terimler">
      <h1 className="sayfa-h1">Terimler</h1>
      <p className="hint">
        {PRATIK.kaynakAdi} içinde geçen temel kavramlar ve İngilizce karşılıkları. İngilizcesi kaynak ararken işine yarar.
      </p>
      <div className="bilgi-ara">
        <input
          data-tur="terim-ara"
          type="search"
          aria-label="Terimlerde ara"
          placeholder="Türkçe ya da İngilizce ara"
          value={ara}
          onChange={(e) => setAra(e.target.value)}
        />
        <span className="bilgi-sayi" aria-live="polite">{liste.length} terim</span>
      </div>
      {gruplar.map((g) => (
        <section key={g.harf} className="terim-grup" aria-labelledby={`harf-${g.harf}`}>
          <h2 id={`harf-${g.harf}`} className="terim-harf">{g.harf}</h2>
          <dl className="terim-listesi">
            {g.ogeler.map((t) => (
              <div key={t.tr} className="terim-satir">
                <dt>
                  <span className="terim-tr">{t.tr}</span>
                  {t.en && <span className="terim-en" lang="en">{t.en}</span>}
                </dt>
                {t.aciklama && <dd>{t.aciklama}</dd>}
              </div>
            ))}
          </dl>
        </section>
      ))}
      {!liste.length && (
        <BosDurum
          canli
          baslik="Bu aramaya uyan terim yok"
          aciklama="Farklı bir Türkçe ya da İngilizce anahtar sözcük dene."
          eylem={ara ? { etiket: "Aramayı temizle", onClick: () => setAra("") } : undefined}
        />
      )}
    </div>
  );
}
