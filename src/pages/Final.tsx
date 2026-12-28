// /final: Final çalışma. Konuları öncelik sırasıyla verir; anlatım tekrarlanmaz,
// okunacak ders bölümüne ve o konunun sorularına götürür.

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { PRATIK } from "../lib/pratik";
import { OZELLIKLER } from "../lib/icerik";
import { href, tabanaEkle } from "../lib/router";
import { Serit } from "../components/Serit";
import { BosDurum } from "../components/BosDurum";
import { IlerlemeIskeleti } from "../components/Iskelet";
import { bolumId } from "../dersler/bolumBul";
import { dersBul } from "../dersler";
import { benzerleriAyikla } from "../../shared/benzerler";
import type { Question, SoruDurumlari } from "../../shared/api";

export function Final() {
  const [sorular, setSorular] = useState<Question[] | null>(null);
  const [durumlar, setDurumlar] = useState<SoruDurumlari>({});
  const [hata, setHata] = useState<string | null>(null);
  useEffect(() => {
    api.questions().then((l) => setSorular(l.filter((q) => q.etiketler.includes("final"))), (e) => setHata(String(e)));
    api.soruDurumlari().then(setDurumlar, () => {});
  }, []);
  const final = OZELLIKLER.final;
  if (!final) {
    return (
      <BosDurum
        baslik="Bu pratikte final çalışma sayfası yok"
        aciklama="Konu anlatımları ya da karma testle çalışmaya devam edebilirsin."
        eylem={{ etiket: "Karma teste git", href: href({ page: "pratik" }) }}
      />
    );
  }
  if (hata) {
    return (
      <BosDurum
        baslik="Sorular yüklenemedi"
        aciklama={hata}
        eylem={{ etiket: "Sayfayı yenile", onClick: () => location.reload() }}
      />
    );
  }
  if (!sorular) return <div className="karma"><h1 className="sayfa-h1">Finale {final.konular.length} konuda hazırlan</h1><IlerlemeIskeleti satir={Math.min(5, final.konular.length)} /></div>;

  const cozulen = (l: Question[]) => l.filter((q) => durumlar[q.id] === "dogru").length;
  const tekil = (l: Question[]) => benzerleriAyikla(l, (id) => durumlar[id] !== undefined, PRATIK.benzerler);
  const hepsi = tekil(sorular);
  const konular = final.konular.map((k) => tekil(sorular.filter((q) => k.kavramlar.includes(q.kavram ?? ""))));
  // Sıradaki konu: soruları bitmemiş ilk konu; hepsi bittiyse bütün sorular baştan çözülür
  const siradaki = konular.findIndex((l) => l.length > 0 && cozulen(l) < l.length);
  return (
    <div className="karma">
      <h1 className="sayfa-h1">Finale {final.konular.length} konuda hazırlan</h1>
      <p className="final-giris">{final.giris}</p>
      {hepsi.length > 0 && (
        <section className="il-bugun" aria-labelledby="final-sirada">
          <div className="il-bugun-metin">
            <h2 id="final-sirada">{siradaki < 0 ? "Bütün konuları bitirdin" : `Sıradaki: ${siradaki + 1}. ${final.konular[siradaki]!.baslik}`}</h2>
            <p className="hint">{hepsi.length} final sorusunun {cozulen(hepsi)} tanesini doğru çözdün.</p>
          </div>
          <div className="karma-hazir-dugmeler">
            <a className="il-dugme birincil" href={tabanaEkle(`/pratik?final=${siradaki < 0 ? "hepsi" : siradaki}`)}>
              {siradaki < 0 ? `${hepsi.length} soruyu baştan çöz` : `${konular[siradaki]!.length} soruyu çöz`}
            </a>
            {siradaki >= 0 && <a href={tabanaEkle("/pratik?final=hepsi")}>Bütün final sorularını karışık çöz</a>}
          </div>
        </section>
      )}
      <section className="karma-bolum" aria-labelledby="final-sira">
        <h2 id="final-sira">Çalışma sırası</h2>
        <ol className="il-liste" data-tur="final-konu">
          {final.konular.map((k, i) => {
            const l = konular[i]!;
            const bolum = dersBul(k.hafta)?.bolumler[k.bolum];
            return (
              <li key={k.baslik} className="final-konu">
                <div>
                  <h3><span className="il-no">{i + 1}.</span> {k.baslik}</h3>
                  <p className="hint">{k.neden}</p>
                  {l.length > 0 && (
                    <div className="final-durum">
                      <Serit sonuclar={l.map((q) => (durumlar[q.id] === undefined ? undefined : durumlar[q.id] === "dogru"))} />
                      <span className="il-sayi">{cozulen(l)} / {l.length} çözüldü</span>
                    </div>
                  )}
                </div>
                <div className="il-bugun-dugmeler">
                  {bolum && <a className="il-dugme" href={`${href({ page: "ders", hafta: k.hafta })}#${bolumId(k.bolum)}`} title={bolum.baslik} aria-label={`Konuyu oku: ${k.baslik}`}>Konuyu oku</a>}
                  {l.length > 0 && <a className="il-dugme" href={tabanaEkle(`/pratik?final=${i}`)} aria-label={`${l.length} soruyu çöz: ${k.baslik}`}>{l.length} soruyu çöz</a>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
