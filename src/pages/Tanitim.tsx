// /tanitim: sitenin ne işe yaradığını, kimler için olduğunu ve nasıl
// kullanılacağını anlatan sayfa. /sss: sık sorulanlar.

import { useEffect, useState, type CSSProperties } from "react";
import { PRATIK } from "../lib/pratik";
import { href } from "../lib/router";
import { Markdown } from "../components/Markdown";
import { OgrenciSahnesi } from "../components/Vitrin";
import { Serit } from "../components/Serit";
import { SSS } from "../sss";
import { TANITIM_GORULDU } from "../components/Shell";
import { BAGIMSIZLIK_BASLIK, BAGIMSIZLIK_METNI } from "../lib/bagimsizlik";
import type { TanitimSayfasi } from "../../icerik/tipler";

const KITLELER = PRATIK.tanitim.kitleler;

const GENEL_ADIMLAR: { baslik: string; metin: string; bag: { page: TanitimSayfasi }; bagMetni: string }[] = [
  {
    baslik: "1. Karma test çöz",
    metin: `Üniteleri, kaynağı (${PRATIK.etiketler.map((e) => e.ad).join(", ")}) ve soru sayısını seç. Sorular karışık sırayla, şıklar karışık yerlerde gelir; sonunda puanını ve yanlışlarını görürsün.`,
    bag: { page: "pratik" },
    bagMetni: "Karma teste git",
  },
  {
    baslik: "2. Soru havuzunda ünite ünite çalış",
    metin: "Bir ünite seç; soruları kaynak sırasıyla ya da karışık gör. Çözmediklerini, yanlış yaptıklarını ya da yalnız bugün çözemediklerini süz. Her cevaptan sonra kaynağa dayanan kısa bir açıklama çıkar.",
    bag: { page: "sorular" },
    bagMetni: "Soru havuzunu aç",
  },
  {
    baslik: "3. Yanlışlarını aralıklı tekrarla pekiştir",
    metin: "Yanlış yaptığın soru ertesi gün Tekrar sayfasına düşer; doğru bildikçe 3, 7, 14 ve 30 gün arayla yeniden gelir. Aynı kavramdan henüz görmediğin sorular da eklenir.",
    bag: { page: "tekrar" },
    bagMetni: "Tekrar sayfasını aç",
  },
  {
    baslik: "4. İlerlemeni izle",
    metin: "Hangi ünitede ne kadar soru çözdüğünü, doğru oranını ve zayıf kavramlarını İlerlemem sayfasında görürsün. Günlük hedefini Ayarlar'dan seç.",
    bag: { page: "ilerleme" },
    bagMetni: "İlerlemene bak",
  },
];

// Pratik kendi adımlarını verdiyse onlar (ör. Git: dersler, terminal, sandbox)
const ADIMLAR = PRATIK.tanitim.adimlar
  ? PRATIK.tanitim.adimlar.map((a) => ({ baslik: a.baslik, metin: a.metin, bag: { page: a.sayfa }, bagMetni: a.bagMetni }))
  : GENEL_ADIMLAR;

const ARTILAR = PRATIK.tanitim.artilar ?? [
  { baslik: "Ezber değil kalıp:", metin: "sorular ve şıklar her seferinde yer değiştirir." },
  { baslik: "Gerçek sorulara odak:", metin: "istersen türetilmiş soruları gizleyip yalnız kitap ve çıkmış sorularla çalışırsın." },
  { baslik: "Unutmadan pekiştirme:", metin: "yanlışların, unutmaya başladığın aralıklarla yeniden karşına çıkar." },
  { baslik: "Gizlilik:", metin: "reklam ve takip çerezi yok." },
];

const ORNEK_SERIT: (boolean | undefined)[] = [true, true, false, true, true, true, false, true, true, true, undefined, undefined];
const TEKRAR_KUTULARI = [
  { ad: "1 gün", sayi: 4, oran: 22 },
  { ad: "3 gün", sayi: 5, oran: 26 },
  { ad: "7 gün", sayi: 3, oran: 16 },
  { ad: "14 gün", sayi: 3, oran: 16 },
  { ad: "30 gün", sayi: 2, oran: 10 },
  { ad: "Bitti", sayi: 2, oran: 10 },
];

function HavuzOnizleme() {
  const [secim, setSecim] = useState<"tumu" | "yanlis" | "cozulmedi">("yanlis");
  const ornekler = {
    tumu: { adet: 24, baslik: "Örnekleme teoremi ve aliasing", etiket: "Çıkmış" },
    yanlis: { adet: 4, baslik: "Nyquist hızının altındaki örnekleme", etiket: "Yanlış" },
    cozulmedi: { adet: 9, baslik: "Z-dönüşümü yakınsama bölgesi", etiket: "Yeni" },
  }[secim];
  return (
    <div className="adim-mini">
      <div className="adim-mini-cipler" role="group" aria-label="Örnek süzgeç">
        <button type="button" className="cip" aria-current={secim === "tumu" ? "page" : undefined} onClick={() => setSecim("tumu")}>Tümü</button>
        <button type="button" className="cip" aria-current={secim === "yanlis" ? "page" : undefined} onClick={() => setSecim("yanlis")}>Yanlışlarım</button>
        <button type="button" className="cip" aria-current={secim === "cozulmedi" ? "page" : undefined} onClick={() => setSecim("cozulmedi")}>Çözmediklerim</button>
      </div>
      <div className="adim-mini-satir">
        <span className="adim-mini-etiket">{ornekler.etiket}</span>
        <strong>{ornekler.baslik}</strong>
        <p className="hint">{ornekler.adet} soru süzüldü; her cevaptan sonra kaynak açıklaması açılır.</p>
      </div>
    </div>
  );
}

function AdimOnizleme({ sayfa }: { sayfa: TanitimSayfasi }) {
  if (sayfa === "pratik") {
    return (
      <div className="adim-onizleme adim-onizleme-vitrin" aria-hidden="true">
        <OgrenciSahnesi />
      </div>
    );
  }
  if (sayfa === "sorular") {
    return (
      <div className="adim-onizleme">
        <HavuzOnizleme />
      </div>
    );
  }
  if (sayfa === "tekrar") {
    return (
      <div className="adim-onizleme" aria-hidden="true">
        <div className="adim-mini">
          <p className="adim-mini-baslik">Bugün 6 soru, yaklaşık 5 dakika</p>
          <div className="adim-mini-kutular">
            {TEKRAR_KUTULARI.map((k) => (
              <span key={k.ad} style={{ flexGrow: k.oran }} title={`${k.ad}: ${k.sayi}`}>
                <em>{k.ad}</em>
                <strong>{k.sayi}</strong>
              </span>
            ))}
          </div>
          <p className="hint">Doğru bildikçe aralık uzar; yanlış yaparsan ertesi gün yeniden gelir.</p>
        </div>
      </div>
    );
  }
  if (sayfa === "ilerleme") {
    return (
      <div className="adim-onizleme" aria-hidden="true">
        <div className="adim-mini">
          <div className="adim-mini-ust">
            <strong>Genel ilerleme</strong>
            <span className="adim-mini-sayi">%78</span>
          </div>
          <Serit sonuclar={ORNEK_SERIT} />
          <div className="adim-mini-cubuklar">
            <div><span>1. {PRATIK.uniteAdi}</span><span className="adim-mini-bar"><i style={{ width: "86%" }} /></span></div>
            <div><span>2. {PRATIK.uniteAdi}</span><span className="adim-mini-bar"><i style={{ width: "64%" }} /></span></div>
            <div><span>3. {PRATIK.uniteAdi}</span><span className="adim-mini-bar"><i style={{ width: "42%" }} /></span></div>
          </div>
        </div>
      </div>
    );
  }
  if (sayfa === "ders") {
    return (
      <div className="adim-onizleme" aria-hidden="true">
        <div className="adim-mini">
          <p className="adim-mini-baslik">Konu anlatımları</p>
          <ul className="adim-mini-liste">
            <li className="tamam">1. {PRATIK.uniteler[0]?.baslik ?? "Temel kavramlar"}</li>
            <li className="aktif">2. {PRATIK.uniteler[1]?.baslik ?? "Uygulama ve örnekler"}</li>
            <li>3. {PRATIK.uniteler[2]?.baslik ?? "İleri konular"}</li>
          </ul>
        </div>
      </div>
    );
  }
  return (
    <div className="adim-onizleme" aria-hidden="true">
      <div className="adim-mini">
        <p className="adim-mini-baslik">{PRATIK.ad}</p>
        <Serit sonuclar={ORNEK_SERIT} />
        <p className="hint">Etkileşimli uygulama ve anında geri bildirim.</p>
      </div>
    </div>
  );
}

export function Tanitim() {
  useEffect(() => {
    try {
      localStorage.setItem(TANITIM_GORULDU, "1");
    } catch {
      // gizli pencere
    }
  }, []);
  return (
    <div className="tanitim">
      <header className="tanitim-ust">
        <h1 className="sayfa-h1">{PRATIK.tanitim.baslik}</h1>
        <p>{PRATIK.tanitim.giris}</p>
        <p className="tanitim-bagimsizlik">
          <strong>{BAGIMSIZLIK_BASLIK}</strong> {BAGIMSIZLIK_METNI}
        </p>
        <div className="tanitim-dugmeler">
          {PRATIK.tanitim.adimlar ? (
            <>
              <a className="il-dugme birincil" href={href({ page: "ders" })}>Konu anlatımlarına başla</a>
              {PRATIK.tanitim.adimlar.some((a) => a.sayfa === "sandbox") && <a className="il-dugme" href={href({ page: "sandbox" })}>Sandbox'ı aç</a>}
            </>
          ) : (
            <>
              <a className="il-dugme birincil" href={href({ page: "pratik" })}>Karma teste başla</a>
              <a className="il-dugme" href={href({ page: "sorular" })}>Soru havuzu</a>
            </>
          )}
        </div>
      </header>

      <section>
        <h2>Kimler için?</h2>
        <div className="kitleler">
          {KITLELER.map((k) => (
            <div key={k.baslik} className="kitle">
              <strong>{k.baslik}</strong>
              <p>{k.metin}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Nasıl kullanılır?</h2>
        <ol className="adimlar">
          {ADIMLAR.map((a, i) => (
            <li key={a.baslik} style={{ "--i": i } as CSSProperties}>
              <div className="adim-kart">
                <div className="adim-metin">
                  <h3>{a.baslik}</h3>
                  <p>{a.metin}</p>
                  <a className="il-dugme" href={href(a.bag)}>{a.bagMetni}</a>
                </div>
                <AdimOnizleme sayfa={a.bag.page} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="tanitim-alt">
        <h2>Senin için ne değişir?</h2>
        <ul>
          {ARTILAR.map((a) => <li key={a.baslik}><strong>{a.baslik}</strong> {a.metin}</li>)}
        </ul>
        <p>
          Aklına takılan bir şey mi var? <a href={href({ page: "sss" })}>Sık sorulan sorulara</a> göz at.
        </p>
      </section>
    </div>
  );
}

const sade = (s: string) => s.toLocaleLowerCase("tr");

function slug(metin: string): string {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Her soru için kararlı ve tekil id
const SSS_KIMLIKLI = (() => {
  const gorulen = new Map<string, number>();
  return SSS.map((b) => ({
    baslik: b.baslik,
    sorular: b.sorular.map((s) => {
      const temel = slug(s.soru) || "soru";
      const n = gorulen.get(temel) ?? 0;
      gorulen.set(temel, n + 1);
      return { ...s, id: n ? `${temel}-${n + 1}` : temel };
    }),
  }));
})();

export function Sss() {
  const [ara, setAra] = useState("");
  const [hedefId, setHedefId] = useState(() => (typeof location !== "undefined" ? location.hash.slice(1) : ""));

  useEffect(() => {
    const guncelle = () => {
      const id = location.hash.slice(1);
      setHedefId(id);
      if (id) {
        const el = document.getElementById(id);
        if (el instanceof HTMLDetailsElement) {
          el.open = true;
          el.scrollIntoView({ block: "nearest" });
        }
      }
    };
    guncelle();
    window.addEventListener("hashchange", guncelle);
    return () => window.removeEventListener("hashchange", guncelle);
  }, []);

  const a = sade(ara.trim());
  const bolumler = SSS_KIMLIKLI.map((b) => ({
    baslik: b.baslik,
    sorular: b.sorular.filter((s) => !a || sade(s.soru).includes(a) || sade(s.cevap).includes(a)),
  })).filter((b) => b.sorular.length > 0);
  const toplam = bolumler.reduce((t, b) => t + b.sorular.length, 0);

  return (
    <div className="sss">
      <h1 className="sayfa-h1">Sık sorulan sorular</h1>
      <p className="hint">Sorunun cevabı burada yoksa giriş yapıp Mesajlarım'dan yöneticiye yazabilirsin.</p>
      <div className="bilgi-ara">
        <input
          type="search"
          aria-label="Sorularda ara"
          placeholder="Sorularda ara"
          value={ara}
          onChange={(e) => setAra(e.target.value)}
        />
        <span className="bilgi-sayi" aria-live="polite">{toplam} soru</span>
      </div>
      {bolumler.map((b) => (
        <section key={b.baslik} className="sss-bolum">
          <h2>{b.baslik}</h2>
          {b.sorular.map((s) => (
            <details key={s.id} id={s.id} className="sss-soru" data-tur="sss-soru" open={hedefId === s.id || undefined}>
              <summary>
                <span className="sss-baslik">{s.soru}</span>
                <a
                  className="sss-bag"
                  href={`#${s.id}`}
                  aria-label={`Bu soruya doğrudan bağlantı: ${s.soru}`}
                  title="Doğrudan bağlantı"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHedefId(s.id);
                  }}
                >
                  #
                </a>
              </summary>
              <div className="sss-cevap">
                <Markdown text={s.cevap} />
              </div>
            </details>
          ))}
        </section>
      ))}
      {toplam === 0 && <p className="empty">Bu aramaya uyan soru yok.</p>}
    </div>
  );
}
