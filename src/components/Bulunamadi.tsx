// 404 / Bulunamadı sayfası: yazılan yolu gösterir, pratiğin üç ana bağlantısını
// ve ders/pratik aramasını sunar.
import { useState } from "react";
import { PRATIKLER } from "../../icerik/index";
import { DERSLER } from "../dersler";
import { PRATIK, catiBaglantisi, pratikBaglantisi } from "../lib/pratik";
import { href } from "../lib/router";

const sade = (s: string) => s.toLocaleLowerCase("tr");

export function Bulunamadi({ katalog = false }: { katalog?: boolean }) {
  const [ara, setAra] = useState("");
  const yol = typeof location !== "undefined" ? location.pathname : "/";
  const a = sade(ara.trim());

  const dersSonuclari = !katalog && a
    ? (DERSLER.length > 0
        ? DERSLER.filter((d) => sade(d.baslik).includes(a) || String(d.hafta).includes(a)).map((d) => ({
            ad: `${d.hafta}. ${PRATIK.uniteAdi}: ${d.baslik}`,
            href: href({ page: "ders", hafta: d.hafta }),
          }))
        : PRATIK.uniteler
            .filter((u) => sade(u.baslik).includes(a) || String(u.no).includes(a))
            .map((u) => ({
              ad: `${u.no}. ${PRATIK.uniteAdi}: ${u.baslik}`,
              href: href({ page: "sorular", hafta: u.no }),
            })))
    : [];

  const pratikSonuclari = a
    ? PRATIKLER.filter(
        (p) => p.yayinda && (sade(p.ad).includes(a) || sade(p.alan).includes(a) || sade(p.aciklama).includes(a)),
      )
    : [];

  const toplam = dersSonuclari.length + pratikSonuclari.length;

  return (
    <div className="bulunamadi">
      <h1 className="sayfa-h1">Bu adreste bir sayfa yok</h1>
      <p className="bulunamadi-yol">
        Aranan yol: <code>{yol}</code>
      </p>

      {katalog ? (
        <div className="bulunamadi-baglar">
          <a className="il-dugme birincil" href="/">Kataloğa dön</a>
        </div>
      ) : (
        <div className="bulunamadi-baglar">
          <a className="il-dugme birincil" href={href({ page: "pratik" })}>Karma test</a>
          <a className="il-dugme" href={href({ page: "ders" })}>Konu anlatımları</a>
          <a className="il-dugme" href={href({ page: "sorular" })}>Soru havuzu</a>
          <a className="bulunamadi-katalog" href={catiBaglantisi()}>Tüm pratikler</a>
        </div>
      )}

      <div className="bulunamadi-ara">
        <label htmlFor="bulunamadi-girdi" className="hint">
          {katalog ? "Bir pratik ara:" : "Başka bir ders ya da pratik ara:"}
        </label>
        <input
          id="bulunamadi-girdi"
          type="search"
          placeholder={katalog ? "Ders adı yaz (ör. FPGA, Kimya, Git)" : "Ünite ya da pratik adı yaz"}
          value={ara}
          onChange={(e) => setAra(e.target.value)}
        />
        {a && (
          <div className="bulunamadi-sonuclar" aria-live="polite">
            {toplam === 0 ? (
              <p className="empty">Bu aramaya uyan ders ya da pratik yok.</p>
            ) : (
              <ul>
                {dersSonuclari.map((d) => (
                  <li key={d.href}>
                    <a href={d.href}>
                      <span>{d.ad}</span>
                      <span className="bulunamadi-tur">{PRATIK.ad}</span>
                    </a>
                  </li>
                ))}
                {pratikSonuclari.map((p) => (
                  <li key={p.id}>
                    <a href={pratikBaglantisi(p)}>
                      <span>{p.ad}</span>
                      <span className="bulunamadi-tur">{p.alan}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
