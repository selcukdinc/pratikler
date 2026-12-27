// /: Karma test. Seçilen ünitelerden ve kaynaklardan rastgele sorular, karışık
// sırayla ve karışık şıklarla tek tek gelir. Puan her sorudaki ilk cevaba göre
// hesaplanır; cevaplar soru havuzundaki gibi ilerlemeye ve tekrara işlenir.

import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../lib/api";
import { href, navigate } from "../lib/router";
import { KAYNAKLAR, QuestionCard, kaynagaUyar, karistir, type KaynakSecimi } from "./Questions";
import { PRATIK, uniteYazi } from "../lib/pratik";
import { dersBul } from "../dersler";
import { inline } from "../components/Markdown";
import { useSayac } from "../components/Sayilar";
import { Serit } from "../components/Serit";
import { OZELLIKLER } from "../lib/icerik";
import { BUGUNLER, bugunSay, bugunSuz, useBugun, type BugunSecimi } from "../lib/bugun";
import type { Question, SoruDurumlari, Topic } from "../../shared/api";
import { KarmaIskeleti } from "../components/Iskelet";
import { DersSelami } from "../components/DersSelami";

const SAYILAR = [10, 20, 30, 50, 0] as const;
const AYAR = "pratik:karma-ayar";

interface Ayar {
  uniteler: number[];
  kaynak: KaynakSecimi;
  sayi: number;
  // true: önce hiç denenmemiş ve yanlış yapılan sorular gelir
  oncelik: boolean;
  // Bugün çözülenler, çözülemeyenler ya da bakılmayanlar; kaydedilmez, ertesi gün anlamı kalmaz
  bugun: BugunSecimi | "";
  // Final çalışma sayfasından açılan konu testi; kaydedilen ayarlara girmez
  kavramlar?: string[];
  // Bitince karma test yerine Final çalışma sayfasına dönülür
  finalden?: true;
}

const VARSAYILAN: Ayar = { uniteler: [], kaynak: "", sayi: 20, oncelik: true, bugun: "" };

function ayarOku(): Ayar {
  try {
    const a = JSON.parse(localStorage.getItem(AYAR) ?? "null") as Partial<Ayar> | null;
    if (!a) return VARSAYILAN;
    return {
      uniteler: Array.isArray(a.uniteler) ? a.uniteler.filter((x) => typeof x === "number") : [],
      kaynak: KAYNAKLAR.some(([k]) => k === a.kaynak) ? a.kaynak! : "",
      sayi: SAYILAR.includes(a.sayi as (typeof SAYILAR)[number]) ? a.sayi! : 20,
      oncelik: a.oncelik !== false,
      bugun: "",
    };
  } catch {
    return VARSAYILAN;
  }
}

function ayarYaz(a: Ayar) {
  try {
    localStorage.setItem(AYAR, JSON.stringify({ ...a, bugun: undefined }));
  } catch {
    // gizli pencerede kayıt olmayabilir
  }
}

// Seçilen sorulardan testi kurar: karışık sıra, istenirse çözülmemişler önde
function testKur(uygun: Question[], durumlar: SoruDurumlari, a: Ayar): Question[] {
  let liste = karistir(uygun.length).map((i) => uygun[i]!);
  if (a.oncelik) {
    const puan = (q: Question) => (durumlar[q.id] === undefined ? 0 : durumlar[q.id] === "yanlis" ? 1 : 2);
    liste = liste.map((q, i) => ({ q, i })).sort((x, y) => puan(x.q) - puan(y.q) || x.i - y.i).map((x) => x.q);
  }
  return a.sayi ? liste.slice(0, a.sayi) : liste;
}

const seciliUnite = (a: Ayar) => (q: Question) => a.uniteler.length === 0 || a.uniteler.includes(q.week);

// Yanlışlar listesindeki kapalı satır: soru metninin ilk satırı (kod ve şekil olmadan)
const ilkSatir = (q: Question) =>
  q.prompt.replace(/```[\s\S]*?(```|$)/g, "").replace(/\[\[[^\]]+\]\]/g, "").split("\n").find((x) => x.trim()) ?? q.id;

// Sonuç: ünitelere göre döküm, en zayıfı önce
function UniteDokumu({ sorular, sonuclar }: { sorular: Question[]; sonuclar: Map<string, boolean> }) {
  const uniteler = [...new Set(sorular.filter((q) => sonuclar.has(q.id)).map((q) => q.week))].map((no) => {
    const cevaplar = sorular.filter((q) => q.week === no && sonuclar.has(q.id)).map((q) => sonuclar.get(q.id)!);
    return { no, cevaplar, dogru: cevaplar.filter(Boolean).length };
  }).sort((a, b) => a.dogru / a.cevaplar.length - b.dogru / b.cevaplar.length || b.cevaplar.length - a.cevaplar.length || a.no - b.no);
  if (!uniteler.length) return null;
  return (
    <>
      <h2>Ünitelere göre{uniteler.length > 1 ? ", en zayıfı önce" : ""}</h2>
      <ul className="il-liste">
        {uniteler.map((u) => {
          const ders = dersBul(u.no);
          return (
            <li key={u.no} className="il-konu karma-dokum">
              <span className="il-ad"><span className="il-no">{u.no}.</span> {PRATIK.uniteler.find((x) => x.no === u.no)?.baslik ?? uniteYazi(u.no)}</span>
              <span className="il-sayi">{u.dogru} / {u.cevaplar.length} doğru</span>
              <Serit sonuclar={u.cevaplar} />
              {u.dogru < u.cevaplar.length && (
                <a href={ders ? href({ page: "ders", hafta: u.no }) : href({ page: "sorular", hafta: u.no })}>{ders ? "Konuyu oku" : "Sorularını aç"}</a>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Puan({ cevaplanan, dogru }: { cevaplanan: number; dogru: number }) {
  const n = useSayac(dogru);
  if (!cevaplanan) return <>Hiç soru cevaplamadın</>;
  return (
    <>
      <span className="sr-only">{cevaplanan} sorudan {dogru} doğru</span>
      <span aria-hidden="true">{cevaplanan} sorudan {n} doğru</span>
    </>
  );
}

export function Karma({ topics }: { topics: Topic[] }) {
  const [havuz, setHavuz] = useState<Question[] | null>(null);
  const [durumlar, setDurumlar] = useState<SoruDurumlari>({});
  const bugun = useBugun();
  const [hata, setHata] = useState<string | null>(null);
  const [ayar, setAyar] = useState<Ayar>(ayarOku);
  // no: her testte artar; aynı soru yeni testte boş kartla gelsin
  const [test, setTest] = useState<{ no: number; sorular: Question[]; ayar: Ayar } | null>(null);
  const [sira, setSira] = useState(0);
  // Yeni soru gidilen yönden kayarak gelir
  const [yon, setYon] = useState<1 | -1>(1);
  const git = (i: number) => {
    setYon(i < sira ? -1 : 1);
    setSira(i);
  };
  // Sonuç ekranında açılan yanlışlar
  const [acik, setAcik] = useState<Set<string>>(new Set());
  // Her sorudaki ilk cevap
  const [sonuclar, setSonuclar] = useState<Map<string, boolean>>(new Map());
  const odak = useRef<HTMLDivElement & HTMLHeadingElement>(null);
  const sonraki = useRef<HTMLButtonElement>(null);

  const yukle = () => {
    api.questions().then(setHavuz, (e) => setHata(String(e)));
    api.soruDurumlari().then(setDurumlar, () => setDurumlar({}));
  };
  useEffect(yukle, []);

  // Soru değişince ya da test bitince sayfa başa döner, klavye ve ekran okuyucu yeni içeriğe geçer
  useEffect(() => {
    if (!test) return;
    odak.current?.focus({ preventScroll: true });
    odak.current?.closest(".workspace-body")?.scrollTo(0, 0);
  }, [test?.no, sira]); // eslint-disable-line react-hooks/exhaustive-deps

  const degistir = (yeni: Partial<Ayar>) => {
    const a = { ...ayar, ...yeni };
    setAyar(a);
    ayarYaz(a);
  };

  // Kaynağa ve bugünkü duruma uyan sorular; aynı bilgiyi soran ikizlerden biri kalır
  // (kaynağa göre süzdükten sonra: ikizin öbür kaynaktaki eşi seçilen kaynağın sorusunu düşürmesin)
  const suz = (a: Pick<Ayar, "kaynak" | "bugun" | "kavramlar">, d = durumlar) =>
    bugunSuz((havuz ?? []).filter((q) => kaynagaUyar(q, a.kaynak) && (!a.kavramlar || a.kavramlar.includes(q.kavram ?? ""))), a.bugun, bugun, (id) => d[id] !== undefined, PRATIK.benzerler);
  const tekil = useMemo(() => suz(ayar), [havuz, durumlar, bugun, ayar.kaynak, ayar.bugun]); // eslint-disable-line react-hooks/exhaustive-deps
  const uygunSayi = tekil.filter(seciliUnite(ayar)).length;
  const acikUniteler = PRATIK.uniteler.filter((u) => topics.length === 0 || topics.some((t) => t.week === u.no));

  const kur = (sorular: Question[], a: Ayar) => {
    setTest({ no: (test?.no ?? 0) + 1, sorular, ayar: a });
    setSira(0);
    setYon(1);
    setAcik(new Set());
    setSonuclar(new Map());
  };
  // Durumlar yeniden alınır: az önce biten testte çözülenler yeni testin başına gelmesin
  const baslat = (a: Ayar) =>
    api.soruDurumlari().catch(() => durumlar).then((d) => {
      setDurumlar(d);
      kur(testKur(suz(a, d).filter(seciliUnite(a)), d, a), a);
    });
  // /pratik?final=<konu sırası ya da "hepsi">: Final çalışma sayfasındaki düğme testi doğrudan başlatır
  useEffect(() => {
    if (!havuz) return;
    const istek = new URLSearchParams(location.search).get("final");
    const konu = OZELLIKLER.final?.konular[Number(istek ?? NaN)];
    if (!konu && !(istek === "hepsi" && OZELLIKLER.final)) return;
    history.replaceState(history.state, "", location.pathname);
    void baslat({ uniteler: [], kaynak: "final", sayi: 0, oncelik: true, bugun: "", kavramlar: konu?.kavramlar, finalden: true });
  }, [havuz]); // eslint-disable-line react-hooks/exhaustive-deps
  const yenidenCoz = (sorular: Question[]) => kur(karistir(sorular.length).map((i) => sorular[i]!), test!.ayar);

  const bitir = () => {
    if (test?.ayar.finalden) return navigate({ page: "final" });
    setTest(null);
    yukle();
  };

  if (hata) return <p className="empty">Sorular yüklenemedi: {hata}</p>;
  if (!havuz) return <div className="karma"><KarmaIskeleti /></div>;

  if (!test) {
    const uniteSec = (no: number) =>
      degistir({ uniteler: ayar.uniteler.includes(no) ? ayar.uniteler.filter((x) => x !== no) : [...ayar.uniteler, no].sort((a, b) => a - b) });
    const say = bugunSay(bugun);
    const bugunYanlis: Ayar = { uniteler: [], kaynak: "", sayi: 0, oncelik: false, bugun: "bugun-yanlis" };
    const yanlisSayisi = suz(bugunYanlis).length;
    const hazirlar = PRATIK.etiketler.filter((e) => e.hazirTest);
    const hepsi = suz({ kaynak: "", bugun: "" });
    const testSayisi = ayar.sayi ? Math.min(ayar.sayi, uygunSayi) : uygunSayi;
    const seciliVar = ayar.uniteler.length > 0;
    // Ekranda tek birincil düğme: seçili ünite varsa alttaki çubuk, yoksa hazır test, o da yoksa hızlı başlatma
    const birincil = (kosul: boolean) => (kosul ? " birincil" : "");
    const ozet = [
      seciliVar ? `${ayar.uniteler.map((n) => `${n}.`).join(", ")} ünite` : "Bütün üniteler",
      ayar.kaynak ? `kaynak: ${KAYNAKLAR.find(([k]) => k === ayar.kaynak)![1]}` : "her kaynaktan",
      ...(ayar.bugun ? [BUGUNLER.find(([b]) => b === ayar.bugun)![1].toLocaleLowerCase("tr")] : []),
    ].join(", ");
    return (
      <div className="karma">
        <DersSelami />
        <h1 className="sayfa-h1">Karma test</h1>
        {hazirlar.map((e, sirasi) => {
          const sorular = suz({ kaynak: e.id, bugun: "" });
          const bakilan = sorular.filter((q) => bugun[q.id] !== undefined).length;
          const kalan = sorular.length - bakilan;
          // Bugün hepsine bakıldıysa test baştan başlar
          const hazir: Ayar = { uniteler: [], kaynak: e.id, sayi: 0, oncelik: true, bugun: kalan ? "bugun-yok" : "" };
          return (
            <section key={e.id} className="il-bugun" aria-label={e.ad}>
              <div className="il-bugun-metin">
                <h2>{e.ad}</h2>
                <p>{e.aciklama}.</p>
                <Serit sonuclar={sorular.map((q) => (bugun[q.id] === undefined ? undefined : bugun[q.id] === "dogru"))} />
                <p className="hint">
                  {!bakilan
                    ? `Bugün henüz başlamadın.${sorular.some((q) => durumlar[q.id] === "dogru") ? " Daha önce doğru çözdüklerin sona kalır." : ""}`
                    : kalan ? `Bugün ${bakilan} soruya baktın, ${kalan} soru kaldı.` : `Bugün ${sorular.length} sorunun hepsine baktın.`}
                </p>
              </div>
              <div className="karma-hazir-dugmeler">
                <button className={`il-dugme${birincil(!seciliVar && sirasi === 0)}`} onClick={() => void baslat(hazir)}>
                  {!bakilan ? `${sorular.length} soruyu çözmeye başla` : kalan ? `Kalan ${kalan} soruyla devam et` : `${sorular.length} soruyu baştan çöz`}
                </button>
                {e.id === "final" && OZELLIKLER.final && <a href={href({ page: "final" })}>Konu konu çalış</a>}
              </div>
            </section>
          );
        })}
        <section className="karma-hizli" aria-labelledby="karma-kur">
          <h2 id="karma-kur">{hazirlar.length ? "Kendi testini kur" : "Karışık sorularla başla"}</h2>
          <div className="form-dugmeler" data-tur="karma-basla">
            <button className={`il-dugme${birincil(!seciliVar && !hazirlar.length)}`} onClick={() => void baslat(ayar)} disabled={uygunSayi === 0}>
              {uygunSayi ? `${testSayisi} soruluk testi başlat` : "Seçimlere uyan soru yok"}
            </button>
            {yanlisSayisi > 0 && <button className="il-dugme" onClick={() => void baslat(bugunYanlis)}>Bugünkü {yanlisSayisi} yanlışı çöz</button>}
          </div>
          <details className="karma-degistir" data-tur="karma-kaynak">
            <summary><strong>Testi değiştir</strong> <span className="hint">{ozet}</span></summary>
            <div className="karma-degistir-ic">
              <div className="secici-satir" role="group" aria-label="Kaynak">
                <span className="secici-etiket">Kaynak</span>
                {KAYNAKLAR.map(([k, ad]) => (
                  <button key={k} className="cip" aria-pressed={ayar.kaynak === k} onClick={() => degistir({ kaynak: k })}>{ad}</button>
                ))}
              </div>
              {say.toplam > 0 && (
                <div className="secici-satir" role="group" aria-label="Bugün">
                  <span className="secici-etiket">Bugün</span>
                  {([["", "Fark etmez"], ...BUGUNLER] as [Ayar["bugun"], string][]).map(([b, ad]) => (
                    <button key={b} className="cip" aria-pressed={ayar.bugun === b} onClick={() => degistir({ bugun: b })}>{ad}</button>
                  ))}
                </div>
              )}
              <div className="secici-satir" role="group" aria-label="Soru sayısı">
                <span className="secici-etiket">Soru</span>
                {SAYILAR.map((n) => (
                  <button key={n} className="cip" aria-pressed={ayar.sayi === n} onClick={() => degistir({ sayi: n })}>{n || "Tümü"}</button>
                ))}
              </div>
              <label className="karma-oncelik">
                <input type="checkbox" checked={ayar.oncelik} onChange={(e) => degistir({ oncelik: e.target.checked })} />
                Önce hiç çözmediğim ve yanlış yaptığım sorular gelsin
              </label>
              <span className="hint" role="status">Seçimlere uyan {uygunSayi} soru var. Sorular ve şıklar her seferinde karışır.</span>
            </div>
          </details>
        </section>
        <section className="karma-bolum" aria-labelledby="karma-uniteler">
          <h2 id="karma-uniteler">Ünite seç</h2>
          <ul className="il-liste" data-tur="karma-unite">
            {acikUniteler.map((u) => {
              const sorular = hepsi.filter((q) => q.week === u.no);
              return (
                <li key={u.no} className="karma-unite">
                  <label>
                    <input className="sr-only" type="checkbox" checked={ayar.uniteler.includes(u.no)} onChange={() => uniteSec(u.no)} />
                    <span className={`kabarcik${ayar.uniteler.includes(u.no) ? " dolu" : ""}`}>{u.no}</span>
                    <span className="il-ad">{u.baslik}</span>
                    <span className="il-sayi">{sorular.filter((q) => durumlar[q.id] === "dogru").length} / {sorular.length} çözüldü</span>
                  </label>
                  <a href={href({ page: "sorular", hafta: u.no })} aria-label={`${uniteYazi(u.no)} soruları`}>Sorular</a>
                </li>
              );
            })}
          </ul>
        </section>
        {seciliVar && (
          <div className="karma-gezinti">
            <button className="bagli-dugme" onClick={() => degistir({ uniteler: [] })}>Seçimi temizle</button>
            <button className="il-dugme birincil" onClick={() => void baslat(ayar)} disabled={uygunSayi === 0}>
              {uygunSayi ? `Seçili ${ayar.uniteler.length} üniteden ${testSayisi} soru çöz` : "Seçimlere uyan soru yok"}
            </button>
          </div>
        )}
      </div>
    );
  }

  const { sorular } = test;
  const dogru = [...sonuclar.values()].filter(Boolean).length;
  const yanlislar = sorular.filter((q) => sonuclar.get(q.id) === false);
  const boslar = sorular.filter((q) => !sonuclar.has(q.id));
  const bitti = sira >= sorular.length;
  const q = sorular[sira];
  const yeniSayi = bitti ? suz(test.ayar).filter(seciliUnite(test.ayar)).length : 0;
  const cizgiler = sorular.map((x) => sonuclar.get(x.id));
  // Sonuç ekranında sıradaki en yararlı adım tek birincil düğmedir
  const adimlar: [string, () => void][] = [
    ...(yanlislar.length ? [[`Yanlışlarını yeniden çöz (${yanlislar.length})`, () => yenidenCoz(yanlislar)] as [string, () => void]] : []),
    ...(boslar.length ? [[`Boş kalan ${boslar.length} soruyla devam et`, () => yenidenCoz(boslar)] as [string, () => void]] : []),
    ...(yeniSayi ? [["Aynı ayarlarla yeni test", () => void baslat(test.ayar)] as [string, () => void]] : []),
    [test.ayar.finalden ? "Konu listesine dön" : "Başa dön", bitir],
  ];

  return (
    <div className="karma">
      {bitti ? (
        <section className="karma-sonuc">
          <h1 className="karma-puan" data-tur="karma-sonuc" ref={odak} tabIndex={-1}>
            <Puan cevaplanan={dogru + yanlislar.length} dogru={dogru} />
          </h1>
          <Serit sonuclar={cizgiler} sirali />
          <p className="hint">
            {yanlislar.length} yanlış{boslar.length > 0 && `, ${boslar.length} boş`}.
            {boslar.length === 0 && ` Başarın %${Math.round((dogru / sorular.length) * 100)}.`}
          </p>
          <div className="karma-adimlar">
            <button className="il-dugme birincil" onClick={adimlar[0]![1]}>{adimlar[0]![0]}</button>
            {adimlar.length > 1 && (
              <details>
                <summary>Başka seçenekler</summary>
                <div className="il-bugun-dugmeler">
                  {adimlar.slice(1).map(([ad, f]) => <button key={ad} className="il-dugme" onClick={f}>{ad}</button>)}
                </div>
              </details>
            )}
          </div>
          <UniteDokumu sorular={sorular} sonuclar={sonuclar} />
          {yanlislar.length > 0 && (
            <>
              <h2>Yanlış yaptıkların</h2>
              <p className="hint">Açıklamasını görmek için soruya bas. Bunlar yarın Tekrar sayfasında yeniden sorulacak.</p>
            </>
          )}
        </section>
      ) : (
        <div className="karma-ust" data-tur="karma-durum">
          <span>Soru <strong>{sira + 1}</strong> / {sorular.length}<span className="sr-only">, {dogru} doğru, {yanlislar.length} yanlış</span></span>
          <button className="bagli-dugme" onClick={() => git(sorular.length)}>Testi bitir</button>
          <Serit sonuclar={cizgiler} simdi={sira} canli />
        </div>
      )}
      {/* Görülen kartlar açık kalır: geri dönünce verilen cevap ve açıklaması yerindedir,
          sonuç ekranında yanlışlar kapalı satırlardır, basınca aynı kart açılır */}
      {sorular.map((x, i) =>
        (i === sira || sonuclar.has(x.id)) && (
          <div
            key={`${test.no}:${x.id}`}
            className={bitti ? "karma-yanlis" : "karma-soru"}
            data-yon={yon}
            role="group"
            aria-label={`Soru ${i + 1} / ${sorular.length}`}
            ref={i === sira ? odak : undefined}
            tabIndex={-1}
            hidden={bitti ? sonuclar.get(x.id) !== false : i !== sira}
          >
            {bitti && (
              <button className="karma-yanlis-ac" aria-expanded={acik.has(x.id)}
                onClick={() => setAcik((a) => { const y = new Set(a); if (!y.delete(x.id)) y.add(x.id); return y; })}>
                <span>{inline(ilkSatir(x))}</span>
              </button>
            )}
            <div hidden={bitti && !acik.has(x.id)}>
            <QuestionCard
              q={x}
              n={i + 1}
              durum={durumlar[x.id]}
              onSonuc={(d) => {
                setSonuclar((m) => (m.has(x.id) ? m : new Map(m).set(x.id, d)));
                // Kod sorusunda öğrenci düzeltmeye devam eder; öbürlerinde Enter sıradaki soruya geçirir
                if (x.type !== "code") sonraki.current?.focus({ preventScroll: true });
              }}
            />
            </div>
          </div>
        ))}
      {!bitti && (
        <div className="karma-gezinti" data-tur="karma-gezinti">
          <button className="il-dugme" onClick={() => git(sira - 1)} disabled={sira === 0}>Önceki</button>
          <button ref={sonraki} className={`il-dugme${sonuclar.has(q!.id) ? " birincil" : ""}`} onClick={() => git(sira + 1)}
            onKeyDown={(e) => { if (e.repeat && e.key === "Enter") e.preventDefault(); }}>
            {sira + 1 === sorular.length ? "Sonucu gör" : sonuclar.has(q!.id) ? "Sonraki soru" : "Boş geç"}
          </button>
        </div>
      )}
    </div>
  );
}
