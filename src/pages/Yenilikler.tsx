import { useEffect, useState } from "react";
import { inline } from "../components/Markdown";
import { gorunurYenilikler, hepsiGoruldu, useSonGorulen, uyeRolu } from "../lib/yenilik";
import { useOturum } from "../lib/oturum";
import { PRATIKLER } from "../../icerik/index";
import type { Kitle } from "../yenilikler";

const tarihYaz = (t: string) =>
  new Date(`${t}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

const ayBaslik = (t: string) => {
  const ham = new Date(`${t}T12:00:00`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
  return ham ? ham[0]!.toLocaleUpperCase("tr") + ham.slice(1) : ham;
};

const PRATIK_ADLARI = new Set(
  PRATIKLER.flatMap((p) => {
    const ad = p.ad.toLocaleLowerCase("tr");
    const ilkKelime = ad.split(/[:(]/)[0]!.trim();
    return [ad, ilkKelime, p.id.toLocaleLowerCase("tr")];
  }).concat(["ayrık", "backlog", "agile", "scrum", "git", "dsp", "fpga", "vlsi", "ysa", "türkçe"]),
);

function maddeMetni(metin: string) {
  const m = metin.match(/^\*\*([^*]+)\*\*(.*)$/s);
  if (m && PRATIK_ADLARI.has(m[1]!.trim().toLocaleLowerCase("tr"))) {
    return (
      <>
        <span className="yenilik-cip">{m[1]}</span>
        {inline(m[2]!)}
      </>
    );
  }
  return inline(metin);
}

const KITLE_ADI: Record<Exclude<Kitle, "herkes">, { ad: string; aciklama: string }> = {
  akademisyen: { ad: "Akademisyen", aciklama: "Yalnızca akademisyenler ve yöneticiler görür" },
  yonetici: { ad: "Yönetici", aciklama: "Yalnızca yöneticiler görür" },
};
// Yönetici kimin neyi gördüğünü bilsin diye herkese açık olmayan kayıt ve maddelerde etiket
const KitleEtiketi = ({ k }: { k: Kitle }) =>
  k === "herkes" ? null : <span className={`tag kitle-etiketi kitle-${k}`} title={KITLE_ADI[k].aciklama}>{KITLE_ADI[k].ad}</span>;

export function Yenilikler() {
  const { me, yuklendi } = useOturum();
  // Sayfa açıldığı andaki durum: hangi kayıtlar yeni olarak işaretlenecek
  const son = useSonGorulen();
  const [acilistaGorulen] = useState(son);
  useEffect(() => {
    if (yuklendi) hepsiGoruldu(me);
  }, [yuklendi, me]);
  const rol = uyeRolu(me);
  const etiketli = rol === "admin" || rol === "akademisyen";
  const kayitlar = gorunurYenilikler(rol);

  const aylar: { anahtar: string; ad: string; kayitlar: typeof kayitlar }[] = [];
  for (const y of kayitlar) {
    const anahtar = y.tarih.slice(0, 7);
    const sonAy = aylar.at(-1);
    if (sonAy && sonAy.anahtar === anahtar) sonAy.kayitlar.push(y);
    else aylar.push({ anahtar, ad: ayBaslik(y.tarih), kayitlar: [y] });
  }
  const ilkPr = kayitlar[0]?.pr;

  return (
    <div className="yenilikler">
      <h1 className="sayfa-h1">Yenilikler</h1>
      <p className="hint">
        Sitede değişen her şey burada, en yenisi en üstte. Bir hata ya da öneri için giriş yapıp Mesajlarım'dan yazabilirsin.
      </p>
      {aylar.map((ay) => (
        <section key={ay.anahtar} className="yenilik-ay">
          <h2 className="yenilik-ay-baslik">{ay.ad}</h2>
          <ol className="yenilik-listesi">
            {ay.kayitlar.map((y) => {
              const ilk = y.pr === ilkPr;
              const yeni = y.pr > acilistaGorulen;
              const baslik = (
                <>
                  <span className="yenilik-ust">
                    <time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time>
                    {yeni && <span className="tag yeni-etiket">Yeni</span>}
                    {etiketli && <KitleEtiketi k={y.kitle} />}
                  </span>
                  <span className="yenilik-baslik">{y.baslik}</span>
                </>
              );
              const maddeler = (
                <ul>
                  {y.maddeler.map((m, i) => (
                    <li key={i}>
                      {maddeMetni(m.metin)}
                      {etiketli && m.kitle !== y.kitle && <> <KitleEtiketi k={m.kitle} /></>}
                    </li>
                  ))}
                </ul>
              );
              return (
                <li key={y.pr} data-tur="yenilik" className={yeni ? "yenilik yeni" : "yenilik"}>
                  {ilk ? (
                    <article className="yenilik-acik">
                      <header>{baslik}</header>
                      {maddeler}
                    </article>
                  ) : (
                    <details className="yenilik-detay">
                      <summary>{baslik}</summary>
                      {maddeler}
                    </details>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
