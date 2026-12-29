// Çatı sitesi (pratikler.selcukdinc.dev): önce iş, sonra anlatım. Açılışta ders araması,
// hemen altında giriş yapmış kişinin kaldığı dersler ve alanlara göre süzülen ders rafı;
// sitenin kime ne kazandırdığı en altta sekmeli olarak anlatılır. Hesap bütün pratiklerde ortaktır.

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { KatalogPratik, PratikIlerlemesi } from "../../shared/api";
import { KADEMELER, PRATIKLER, kademeBul, kademeninPratikleri, pratiginKademesi } from "../../icerik/index";
import { api } from "../lib/api";
import { pratikBaglantisi } from "../lib/pratik";
import { href, tabanaEkle } from "../lib/router";
import { useOturum } from "../lib/oturum";
import { Daktilo, hareketAzaltilmis, useDaktilo } from "../components/Daktilo";
import { KartIskeleti } from "../components/Iskelet";
import { Sayac } from "../components/Sayilar";
import { SabitleDugmesi, Tutamac, useFavoriler, useTasima } from "../components/Favoriler";
import { KITLELER, Vitrin } from "../components/Vitrin";
import { dersAra, vurguParcalari } from "../lib/ders-arama";
import "../cati.css";
import { BAGIMSIZLIK_BASLIK, BAGIMSIZLIK_KISA, BAGIMSIZLIK_METNI } from "../lib/bagimsizlik";

// Pratiğin logosu; logosu yoksa adın baş harfi
function KartLogosu({ id }: { id: string }) {
  const p = PRATIKLER.find((x) => x.id === id)!;
  return p.logo
    ? <img className="raf-logo" src={p.logo} alt="" width={44} height={44} loading="lazy" />
    : <span className="raf-logo raf-harf" aria-hidden="true">{p.ad.charAt(0)}</span>;
}

const tarih = (ms: number) => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
const sayi = (n: number) => n.toLocaleString("tr-TR");
const ilerlemeMetni = (r: PratikIlerlemesi) =>
  `${r.denenen} soru denedin, %${r.denenen ? Math.round((100 * r.dogru) / r.denenen) : 0} doğru. Son çalışma ${tarih(r.son)}.`;

// Sorguyla eşleşen harfleri fosforlu kalemle işaretler
function Vurgulu({ metin, sorgu }: { metin: string; sorgu: string }) {
  return <>{vurguParcalari(metin, sorgu).map((p, i) => (p.vurgu ? <mark key={i}>{p.metin}</mark> : p.metin))}</>;
}

const FAYDALAR = [
  {
    id: "ogrenci",
    oz: "Sınavdan önce ezber değil, soru kalıplarını öğrenirsin.",
    maddeler: [
      "Karma testte üniteleri ve kaynağı seçersin; sorular da şıklar da her seferinde yer değiştirir.",
      "Her cevaptan sonra ders notuna ya da kitaba dayanan kısa bir açıklama görürsün.",
      "Yanlış yaptığın soru ertesi gün Tekrar sayfana düşer; doğru bildikçe 3, 7, 14 ve 30 gün arayla geri gelir.",
      "İlerlemem sayfası hangi kavramda zayıf olduğunu gösterir.",
    ],
    bag: { metin: "Bir ders seç", adres: "#pratikler" },
  },
  {
    id: "akademisyen",
    oz: "Sınav kağıdını sitedeki sorulardan seçerek hazırlarsın.",
    maddeler: [
      "Soruları ünite, kavram ve kaynağa göre seçersin; kağıdı canlı önizlemede yerinde düzenlersin.",
      "A, B, C ve D grupları kurarsın; cevap anahtarı kendiliğinden çıkar.",
      "Kağıdı Word dosyası olarak indirir ya da PDF basarsın.",
      "Öğrencilerine \"sınav bu sorulardan gelecek\" bağlantısı verirsin. Vermediğin sürece öğrencilere sınavın buradan geleceği söylenmez.",
    ],
    bag: { metin: "Akademisyen erişimi iste", adres: "/mesajlar" },
    not: "Hesap açtıktan sonra Mesajlarım'dan hangi derslerin sorumlusu olduğunu yazman yeterli.",
  },
  {
    id: "ogretmen",
    oz: "Derste ve dersler arasında tekrar yaptırırsın.",
    maddeler: [
      "Seçtiğin sorulardan bir soru havuzu bağlantısı açar, ödev ya da tekrar listesi olarak paylaşırsın.",
      "Konu anlatımlarını, Sanal Lab'ı ve tarayıcıda çalışan MatStudio ile VHDL simülatörünü derste yansıtırsın.",
      "Kendi dersin için yeni bir pratik istersin: ders notlarını gönder, sorular birlikte hazırlanır.",
    ],
    bag: { metin: "Yöneticiye yaz", adres: "/mesajlar" },
  },
] as const;

// Nasıl çalışır: kitleye göre sekmeler. Solda o kitlenin kısa gösterimi, sağda kazandırdıkları.
// Sekme yalnızca ziyaretçi seçince değişir; okurken metin kendiliğinden kaymaz.
function NasilCalisir() {
  const [secili, setSecili] = useState(0);
  const f = FAYDALAR[secili]!;
  const okla = (e: React.KeyboardEvent) => {
    const yon = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!yon) return;
    e.preventDefault();
    const yeni = (secili + yon + KITLELER.length) % KITLELER.length;
    setSecili(yeni);
    document.getElementById(`kitle-sekme-${yeni}`)?.focus();
  };
  return (
    <section className="nasil" aria-labelledby="nasil-baslik">
      <h2 id="nasil-baslik">Nasıl çalışır?</h2>
      <div className="nasil-sekmeler" role="tablist" aria-label="Kime göre anlat" onKeyDown={okla}>
        {KITLELER.map((k, i) => (
          <button
            key={k.ad} id={`kitle-sekme-${i}`} type="button" role="tab"
            aria-selected={i === secili} aria-controls="kitle-pano" tabIndex={i === secili ? 0 : -1}
            onClick={() => setSecili(i)}
          >
            {k.ad}
          </button>
        ))}
      </div>
      <div className="nasil-pano" id="kitle-pano" role="tabpanel" aria-labelledby={`kitle-sekme-${secili}`}>
        <Vitrin sahne={secili} />
        <div className="nasil-metin">
          <p className="nasil-oz">{f.oz}</p>
          <ul>
            {f.maddeler.map((m) => <li key={m}>{m}</li>)}
          </ul>
          <p className="nasil-bag">
            <a href={f.bag.adres.startsWith("#") ? f.bag.adres : tabanaEkle(f.bag.adres)}>{f.bag.metin}</a>
            {"not" in f && <span>{f.not}</span>}
          </p>
        </div>
      </div>
    </section>
  );
}

const TUMU = "Tümü";
const OKUL = "Okul";
const ARAMA_ORNEKLERI = ["Fourier", "başabaş noktası", "rebase"] as const;

type AcilisIsaret =
  | { tur: "logo"; id: string; x: number; y: number; boy: number; uzak: -30 | -70 | -120 }
  | { tur: "sik"; harf: string; dolu?: boolean; x: number; y: number; boy: number; uzak: -30 | -70 | -120 };

// Açılışın sağ boşluğunda üç derinlikte 9 durağan daire (>=1100 px, yalnızca görsel)
const ACILIS_ISARETLER: readonly AcilisIsaret[] = [
  { tur: "logo", id: "fpga", x: 18, y: 14, boy: 56, uzak: -70 },
  { tur: "sik", harf: "A", dolu: true, x: 64, y: 8, boy: 42, uzak: -30 },
  { tur: "logo", id: "kimya", x: 78, y: 30, boy: 60, uzak: -120 },
  { tur: "sik", harf: "B", x: 42, y: 36, boy: 44, uzak: -30 },
  { tur: "logo", id: "dsp", x: 10, y: 54, boy: 58, uzak: -120 },
  { tur: "sik", harf: "C", dolu: true, x: 56, y: 60, boy: 46, uzak: -70 },
  { tur: "logo", id: "git", x: 82, y: 68, boy: 52, uzak: -70 },
  { tur: "sik", harf: "D", x: 30, y: 80, boy: 40, uzak: -30 },
  { tur: "logo", id: "fizik", x: 62, y: 86, boy: 54, uzak: -120 },
];

// Katalog arama kutusunda 1,2 sn bekleyip 3 gerçek örneği daktilo ile gösterir, sonra durur (<5 sn, WCAG 2.2.2)
function useAramaOrnekleri(aktif: boolean): { metin: string; gorunur: boolean } {
  const [faz, setFaz] = useState<"bekle" | "yaz" | "sil" | "bitti">(() =>
    hareketAzaltilmis() ? "bitti" : "bekle",
  );
  const [indeks, setIndeks] = useState(0);

  useEffect(() => {
    if (!aktif && faz !== "bitti") setFaz("bitti");
  }, [aktif, faz]);

  useEffect(() => {
    if (faz === "bitti") return;
    const basla = setTimeout(() => setFaz((f) => (f === "bekle" ? "yaz" : f)), 1200);
    const sinir = setTimeout(() => setFaz("bitti"), 4800);
    return () => {
      clearTimeout(basla);
      clearTimeout(sinir);
    };
  }, []);

  const hedef = faz === "yaz" ? ARAMA_ORNEKLERI[indeks]! : "";
  const { metin, bitti } = useDaktilo(hedef, { hiz: 30, silmeHizi: 14 });

  useEffect(() => {
    if (faz === "yaz" && bitti && metin === ARAMA_ORNEKLERI[indeks]) {
      const t = setTimeout(() => {
        if (indeks + 1 < ARAMA_ORNEKLERI.length) setIndeks((i) => i + 1);
        else setFaz("sil");
      }, 420);
      return () => clearTimeout(t);
    }
    if (faz === "sil" && bitti && metin === "") {
      setFaz("bitti");
    }
  }, [faz, bitti, metin, indeks]);

  return { metin, gorunur: aktif && (faz === "yaz" || faz === "sil") };
}

export function Katalog() {
  const { me, yuklendi } = useOturum();
  const [liste, setListe] = useState<KatalogPratik[] | null>(null);
  const [ilerleme, setIlerleme] = useState<PratikIlerlemesi[]>([]);
  const [sorgu, setSorgu] = useState("");
  const [odakli, setOdakli] = useState(false);
  const [suzgec, setSuzgec] = useState(TUMU);
  const kutu = useRef<HTMLInputElement>(null);
  const ornek = useAramaOrnekleri(!odakli && sorgu === "");

  useEffect(() => {
    api.katalog().then(setListe, () =>
      // API yoksa (statik önizleme) meta bilgisinden çizilir, soru sayısı bilinmez
      setListe(PRATIKLER.filter((p) => p.yayinda).map((p) => ({ id: p.id, alt: p.alt, ad: p.ad, alan: p.alan, aciklama: p.aciklama, unite: p.uniteler.length, soru: 0 }))),
    );
  }, []);
  useEffect(() => {
    if (me) api.katalogIlerleme().then(setIlerleme, () => setIlerleme([]));
    else setIlerleme([]);
  }, [me?.id]);

  const meta = (id: string) => PRATIKLER.find((p) => p.id === id)!;
  const hepsi = liste ?? [];
  // Kademe dersleri (6. sınıf Türkçe) rafta tek tek değil, kademe kartıyla görünür;
  // aramada ise her ders kendi adıyla bulunur
  const raf = hepsi.filter((p) => !pratiginKademesi(meta(p.id)));
  const alanlar = [...new Set(raf.map((p) => p.alan))];
  const kademeler = KADEMELER.filter((k) => hepsi.some((p) => pratiginKademesi(meta(p.id))?.id === k.id));
  const suzgecler = [TUMU, ...alanlar, ...(kademeler.length > 0 ? [OKUL] : [])];
  const toplamSoru = hepsi.reduce((a, p) => a + p.soru, 0);

  const araniyor = sorgu.trim() !== "";
  const bulunan = araniyor
    ? dersAra(hepsi.map((p) => ({ ...p, digerAdlar: meta(p.id).digerAdlar, uniteler: meta(p.id).uniteler.map((u) => u.baslik) })), sorgu)
    : [];

  // Favoriler yalnızca hesapta tutulur; girişsiz ziyaretçide düğmeler çıkmaz
  const { acik, favoriler: { sabit, gizli: gizliSecili }, degistir, hata } = useFavoriler();
  // Favori kalmayınca gizleme de anlamsızdır, sayfa boş kalmasın
  const gizli = gizliSecili && sabit.length > 0;
  const { alan, tasima, duyuru, tutamac, cizgi } = useTasima({
    liste: sabit, ad: (id) => meta(id).ad, birak: (yeni) => degistir({ sabit: yeni, gizli }),
  });
  const sabitle = (id: string) => {
    degistir({ sabit: sabit.includes(id) ? sabit.filter((x) => x !== id) : [...sabit, id], gizli });
    // Kart bölüm değiştirince odak kaybolmasın
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) document.querySelector<HTMLElement>(`[data-ders="${id}"] .sabitle`)?.focus({ preventScroll: true });
    });
  };
  const sabitleDugmesi = (id: string) => acik && <SabitleDugmesi ad={meta(id).ad} sabit={sabit.includes(id)} degistir={() => sabitle(id)} />;
  const kartDugmeleri = (id: string) => acik && (
    <span className="kart-dugmeleri">
      {sabitleDugmesi(id)}
      <Tutamac ad={meta(id).ad} alindi={tasima?.id === id} {...tutamac(id)} />
    </span>
  );

  const dersKarti = (k: KatalogPratik, unite?: string) => (
    <li key={k.id} data-ders={k.id} className={acik ? "sabitlenir" : undefined}>
      <a href={pratikBaglantisi(meta(k.id))}>
        <KartLogosu id={k.id} />
        <span className="raf-govde">
          <strong>
            <Vurgulu metin={k.ad} sorgu={sorgu} />
            {me?.role === "akademisyen" && me.alanlar?.includes(k.id) && (
              <span className="alan-etiketi" title="Bu ders senin alanında: sınav hazırlayabilirsin">Alanın</span>
            )}
          </strong>
          <span className="raf-aciklama"><Vurgulu metin={k.aciklama} sorgu={sorgu} /></span>
          {unite && <span className="raf-unite">Konu: <Vurgulu metin={unite} sorgu={sorgu} /></span>}
          <span className="raf-sayilar">
            {k.unite} {meta(k.id).uniteAdi}{k.soru ? `, ${sayi(k.soru)} soru` : ""}
          </span>
        </span>
      </a>
      {sabitleDugmesi(k.id)}
    </li>
  );
  const kademeKartlari = (
    <ul className="raf-liste">
      {kademeler.map((k) => {
        const dersler = hepsi.filter((p) => pratiginKademesi(meta(p.id))?.id === k.id);
        return (
          <li key={k.id}>
            <a href={href({ page: "kademe", id: k.id })}>
              <span className="raf-logo raf-harf" aria-hidden="true">{k.ad.charAt(0)}</span>
              <span className="raf-govde">
                <strong>{k.ad}</strong>
                <span className="raf-aciklama">{k.aciklama}</span>
                <span className="raf-sayilar">{dersler.map((d) => d.ad.replace(`${k.ad} `, "")).join(", ")}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
  const dersIste = (
    <p className="raf-iste">
      <strong>Dersin burada yok mu?</strong> Ders notunu ya da kitabını gönder, soruları birlikte hazırlayalım.{" "}
      <a href={tabanaEkle("/mesajlar")}>Ders iste</a>
    </p>
  );

  const sabitOlmayan = ilerleme.filter((r) => !sabit.includes(r.id));
  const tekrarBekleyen = sabitOlmayan.find((r) => r.bekleyen > 0) ?? null;
  const digerIlerleme = sabitOlmayan.filter((r) => r !== tekrarBekleyen);

  // Favorilerdeki ve "Kaldığın yerden devam et"teki kart
  const kisiselKart = (id: string, sinif: string) => {
    const p = meta(id);
    const r = ilerleme.find((x) => x.id === id);
    const k = hepsi.find((x) => x.id === id);
    return (
      <li key={id} data-ders={id} className={`kisisel${sinif}`}>
        <a href={pratikBaglantisi(p)}>
          <KartLogosu id={id} />
          <span className="raf-govde">
            <strong>{p.ad}</strong>
            <span className="raf-sayilar">
              {r ? ilerlemeMetni(r) : `${p.uniteler.length} ${p.uniteAdi}${k?.soru ? `, ${sayi(k.soru)} soru` : ""}`}
            </span>
          </span>
        </a>
        {r && r.bekleyen > 0 && (
          <a className="devam-tekrar" href={pratikBaglantisi(p, "/tekrar")}>Bugün {r.bekleyen} soru tekrarını bekliyor</a>
        )}
        {kartDugmeleri(id)}
      </li>
    );
  };

  return (
    <div className="katalog">
      <section className="acilis" aria-labelledby="acilis-baslik">
        <div className="acilis-isaretler" aria-hidden="true">
          {ACILIS_ISARETLER.map((isaret, i) => {
            const stil = {
              left: `${isaret.x}%`,
              top: `${isaret.y}%`,
              width: `${isaret.boy}px`,
              height: `${isaret.boy}px`,
              marginLeft: `${-isaret.boy / 2}px`,
              marginTop: `${-isaret.boy / 2}px`,
              "--uzak": `${isaret.uzak}px`,
            } as CSSProperties;
            if (isaret.tur === "logo") {
              const p = meta(isaret.id);
              return (
                <span key={i} className="acilis-isaret acilis-isaret-logo" style={stil}>
                  {p.logo ? <img src={p.logo} alt="" width={34} height={34} loading="lazy" /> : p.ad.charAt(0)}
                </span>
              );
            }
            return (
              <span key={i} className={`acilis-isaret acilis-isaret-sik${isaret.dolu ? " dolu" : ""}`} style={stil}>
                {isaret.harf}
              </span>
            );
          })}
        </div>

        <div className="acilis-icerik">
          <h1 id="acilis-baslik">Bugün hangi dersi çalışacaksın?</h1>

          {acik && liste && (
            <section className={`favoriler${tasima ? " birakilabilir" : ""}${tasima && tasima.yer !== null ? " ustunde" : ""}`} ref={alan} aria-labelledby="favoriler">
              <div className="favori-ust">
                <h2 id="favoriler">Favorilerim</h2>
                {sabit.length > 0 && (
                  <button type="button" className="favori-gizle" aria-pressed={gizli} onClick={() => degistir({ sabit, gizli: !gizli })}>
                    {gizli ? "Diğer dersleri göster" : "Diğer dersleri gizle"}
                  </button>
                )}
              </div>
              {sabit.length > 0 ? (
                <ul className="devam-liste">
                  {sabit.map((id, i) => kisiselKart(id, `${tasima?.id === id ? " tasinan" : ""}${cizgi(i)}`))}
                </ul>
              ) : (
                <p className="favori-bos">Bir dersin iğnesine bas ya da dersi noktalı tutamacından buraya sürükle.</p>
              )}
              {hata && <p className="favori-hata" role="alert">{hata}</p>}
            </section>
          )}
          <p className="sr-only" role="status" aria-live="assertive">{duyuru}</p>

          {!gizli && digerIlerleme.length + (tekrarBekleyen ? 1 : 0) > 0 && (
            <section className="devam" aria-labelledby="devam">
              <h2 id="devam">Kaldığın yerden devam et</h2>
              {tekrarBekleyen && (() => {
                const p = meta(tekrarBekleyen.id);
                return (
                  <div className={`devam-birincil${tasima?.id === p.id ? " tasinan" : ""}`} data-ders={p.id}>
                    <a className="devam-birincil-bilgi" href={pratikBaglantisi(p)}>
                      <KartLogosu id={p.id} />
                      <span className="raf-govde">
                        <strong>{p.ad}</strong>
                        <span className="raf-sayilar">{ilerlemeMetni(tekrarBekleyen)}</span>
                        <span className="devam-tekrar">Bugün {tekrarBekleyen.bekleyen} soru tekrarını bekliyor</span>
                      </span>
                    </a>
                    <a className="il-dugme birincil" href={pratikBaglantisi(p, "/tekrar")}>Tekrara başla</a>
                    {kartDugmeleri(p.id)}
                  </div>
                );
              })()}
              {digerIlerleme.length > 0 && (
                <ul className="devam-liste">
                  {digerIlerleme.map((r) => kisiselKart(r.id, tasima?.id === r.id ? " tasinan" : ""))}
                </ul>
              )}
            </section>
          )}
          {tasima && !tasima.klavye && (
            <div className="tasima-onizleme" aria-hidden="true" style={{ left: tasima.x, top: tasima.y }}>
              <KartLogosu id={tasima.id} />
              <strong>{meta(tasima.id).ad}</strong>
            </div>
          )}

          <form
            className={`ara${ornek.gorunur ? " ornek-acik" : ""}`} role="search" data-tur="ders-ara"
            onSubmit={(e) => {
              e.preventDefault();
              // Enter ilk sonucu açar
              const ilk = bulunan[0];
              if (ilk) location.href = pratikBaglantisi(meta(ilk.ders.id));
            }}
          >
            <label className="sr-only" htmlFor="ders-ara">Ders ara</label>
            <svg className="ara-simge" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="ara-alan">
              <input
                id="ders-ara" ref={kutu} type="search" value={sorgu} autoComplete="off" spellCheck={false} enterKeyHint="search"
                placeholder="Dersin ya da konunun adını yaz"
                onFocus={() => setOdakli(true)}
                onBlur={() => setOdakli(false)}
                onChange={(e) => { setSorgu(e.target.value); setSuzgec(TUMU); }}
                onKeyDown={(e) => { if (e.key === "Escape" && sorgu) { e.preventDefault(); setSorgu(""); } }}
              />
              {ornek.gorunur && <Daktilo className="ara-ornek" metin={ornek.metin} />}
            </span>
            {sorgu && (
              <button type="button" className="ara-sil" onClick={() => { setSorgu(""); kutu.current?.focus(); }}>
                Temizle
              </button>
            )}
          </form>
          <p className="acilis-giris">
            {liste && toplamSoru > 0 && (
              <>{liste.length} derste <Sayac deger={toplamSoru} sonek=" soru" anahtar="katalog-soru" bicimle={sayi} />. </>
            )}
            Ücretsiz ve reklamsız; hesap açmadan hemen çözmeye başlayabilirsin.
          </p>
        </div>
      </section>

      <section id="pratikler" className="raf" aria-labelledby="raf-baslik">
        <div className="raf-ust">
          <h2 id="raf-baslik">{araniyor ? "Arama sonuçları" : "Dersler"}</h2>
          {!araniyor && !gizli && suzgecler.length > 2 && (
            <div className="raf-suzgec" data-tur="ders-suzgec" role="group" aria-label="Alana göre göster">
              {suzgecler.map((s) => (
                <button key={s} type="button" aria-pressed={s === suzgec} onClick={() => setSuzgec(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>
        <p className="sr-only" role="status">
          {araniyor && liste ? (bulunan.length > 0 ? `${bulunan.length} ders bulundu` : "Ders bulunamadı") : ""}
        </p>
        {liste === null || !yuklendi ? (
          <KartIskeleti />
        ) : araniyor ? (
          bulunan.length > 0 ? (
            <ul className="raf-liste">{bulunan.map((b) => dersKarti(b.ders, b.unite))}</ul>
          ) : (
            <div className="raf-bos">
              <p><strong>"{sorgu.trim()}" için bir ders bulunamadı.</strong> Yazımı kontrol et ya da bütün derslere göz at.</p>
              <button type="button" className="cati-dugme" onClick={() => { setSorgu(""); kutu.current?.focus(); }}>Bütün dersleri göster</button>
            </div>
          )
        ) : gizli ? (
          <div className="raf-bos">
            <p>Yalnızca favorilerin görünüyor. Aradığın ders yine de aramada çıkar.</p>
            <button type="button" className="cati-dugme" onClick={() => degistir({ sabit, gizli: false })}>Diğer dersleri göster</button>
          </div>
        ) : (
          <>
            {(suzgec === TUMU ? alanlar : alanlar.filter((a) => a === suzgec)).map((alan) => (
              <section key={alan} className="raf-alan" aria-labelledby={`alan-${alan}`}>
                <h3 id={`alan-${alan}`}>{alan}</h3>
                <ul className="raf-liste">{raf.filter((p) => p.alan === alan).map((k) => dersKarti(k))}</ul>
              </section>
            ))}
            {kademeler.length > 0 && (suzgec === TUMU || suzgec === OKUL) && (
              <section className="raf-alan" aria-labelledby="alan-okul">
                <h3 id="alan-okul">{OKUL}</h3>
                {kademeKartlari}
              </section>
            )}
          </>
        )}
        {liste !== null && dersIste}
      </section>

      <NasilCalisir />

      <div className="bagimsizlik-kap">
        <p className="bagimsizlik">
          <strong>{BAGIMSIZLIK_BASLIK}</strong> {BAGIMSIZLIK_METNI}
        </p>
      </div>

      <footer className="cati-alt">
        <p>
          Pratikler açık kaynaklıdır ve ücretsizdir. Reklam ve takip çerezi kullanılmaz; kaynak kodu GPL lisansıyla
          GitHub'da yayımlanır. {BAGIMSIZLIK_KISA}
        </p>
        <nav aria-label="Alt bağlantılar">
          <a href={href({ page: "gizlilik" })}>Gizlilik</a>
          <a href="https://github.com/selcukdinc/pratikler" target="_blank" rel="noreferrer">Kaynak kodu</a>
          <a href={tabanaEkle("/mesajlar")}>Yöneticiye yaz</a>
        </nav>
      </footer>
    </div>
  );
}

// Bir kademenin (6. sınıf) sayfası: /sinif6. Dersler pratiklerin yolunda açılır.
export function KademeSayfasi({ id }: { id: string }) {
  const k = kademeBul(id)!;
  const [liste, setListe] = useState<KatalogPratik[] | null>(null);
  useEffect(() => {
    const yolda = new Set(kademeninPratikleri(id).map((p) => p.id));
    api.katalog().then(
      (l) => setListe(l.filter((p) => yolda.has(p.id))),
      () => setListe(kademeninPratikleri(id).filter((p) => p.yayinda).map((p) => ({ id: p.id, alt: p.alt, ad: p.ad, alan: p.alan, aciklama: p.aciklama, unite: p.uniteler.length, soru: 0 }))),
    );
  }, [id]);
  const meta = (pid: string) => PRATIKLER.find((p) => p.id === pid)!;
  return (
    <div className="katalog">
      <section className="raf" aria-labelledby="kademe-baslik">
        <div className="raf-ust">
          <h1 id="kademe-baslik">{k.ad}</h1>
        </div>
        {liste === null ? (
          <KartIskeleti />
        ) : liste.length === 0 ? (
          <p className="empty">Bu sınıfın dersleri hazırlanıyor.</p>
        ) : liste.length === 1 ? (() => {
          const d = liste[0]!;
          const p = meta(d.id);
          return (
            <div className="kademe-tek" data-tur="kademe-ders">
              <KartLogosu id={d.id} />
              <div className="raf-govde">
                <strong>{d.ad}</strong>
                <span className="raf-aciklama">{d.aciklama}</span>
                <span className="raf-sayilar">
                  {d.unite} {p.uniteAdi}{d.soru ? `, ${sayi(d.soru)} soru` : ""}
                </span>
              </div>
              <a className="il-dugme birincil" href={pratikBaglantisi(p)}>Çöz</a>
            </div>
          );
        })() : (
          <ul className="raf-liste">
            {liste.map((d) => (
              <li key={d.id} data-tur="kademe-ders">
                <a href={pratikBaglantisi(meta(d.id))}>
                  <KartLogosu id={d.id} />
                  <span className="raf-govde">
                    <strong>{d.ad}</strong>
                    <span className="raf-aciklama">{d.aciklama}</span>
                    <span className="raf-sayilar">
                      {d.unite} {meta(d.id).uniteAdi}{d.soru ? `, ${sayi(d.soru)} soru` : ""}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
