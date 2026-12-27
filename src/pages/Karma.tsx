// /: Karma test. Seçilen ünitelerden ve kaynaklardan rastgele sorular, karışık
// sırayla ve karışık şıklarla tek tek gelir. Puan her sorudaki ilk cevaba göre
// hesaplanır; cevaplar soru havuzundaki gibi ilerlemeye ve tekrara işlenir.

import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../lib/api";
import { href } from "../lib/router";
import { KAYNAKLAR, QuestionCard, kaynagaUyar, karistir, type KaynakSecimi } from "./Questions";
import { PRATIK } from "../lib/pratik";
import { OZELLIKLER } from "../lib/icerik";
import { BUGUNLER, bugunSay, bugunSuz, useBugun, type BugunSecimi } from "../lib/bugun";
import type { Question, SoruDurumlari, Topic } from "../../shared/api";
import { KarmaIskeleti } from "../components/Iskelet";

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

// Cevap şeridi: her soru bir çizgi. Doğru tam boy, yanlış yarım boy, boş yalnızca taban
// (renk ayırt edilemese de okunur). Sayılar yanındaki metinde yazdığı için ekran okuyucuya kapalı.
function Serit({ sonuclar, simdi }: { sonuclar: (boolean | undefined)[]; simdi?: number }) {
  return (
    <span className={`serit${sonuclar.length > 120 ? " sik" : ""}`} aria-hidden="true">
      {sonuclar.map((d, i) => (
        <i key={i} className={`${d === undefined ? "" : d ? "dogru" : "yanlis"}${i === simdi ? " simdi" : ""}`} />
      ))}
    </span>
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
  const uniteSayilari = useMemo(() => {
    const m = new Map<number, number>();
    for (const q of tekil) m.set(q.week, (m.get(q.week) ?? 0) + 1);
    return m;
  }, [tekil]);
  const uygunSayi = tekil.filter(seciliUnite(ayar)).length;
  const acikUniteler = PRATIK.uniteler.filter((u) => topics.length === 0 || topics.some((t) => t.week === u.no));

  const kur = (sorular: Question[], a: Ayar) => {
    setTest({ no: (test?.no ?? 0) + 1, sorular, ayar: a });
    setSira(0);
    setSonuclar(new Map());
  };
  // Durumlar yeniden alınır: az önce biten testte çözülenler yeni testin başına gelmesin
  const baslat = (a: Ayar) =>
    api.soruDurumlari().catch(() => durumlar).then((d) => {
      setDurumlar(d);
      kur(testKur(suz(a, d).filter(seciliUnite(a)), d, a), a);
    });
  // /pratik?final=<konu sırası>: Final çalışma sayfasındaki düğme testi doğrudan başlatır
  useEffect(() => {
    if (!havuz) return;
    const konu = OZELLIKLER.final?.konular[Number(new URLSearchParams(location.search).get("final") ?? NaN)];
    if (!konu) return;
    history.replaceState(history.state, "", location.pathname);
    void baslat({ uniteler: [], kaynak: "final", sayi: 0, oncelik: true, bugun: "", kavramlar: konu.kavramlar });
  }, [havuz]); // eslint-disable-line react-hooks/exhaustive-deps
  const yenidenCoz = (sorular: Question[]) => kur(karistir(sorular.length).map((i) => sorular[i]!), test!.ayar);

  const bitir = () => {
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
    return (
      <div className="karma">
        {say.toplam > 0 && (
          <section className="karma-bugun" aria-labelledby="karma-bugun-baslik">
            <div>
              <h2 id="karma-bugun-baslik">Bugün {say.toplam} soru cevapladın</h2>
              <p><span className="ok">{say.dogru} doğru</span>, <span className={say.yanlis ? "bad" : undefined}>{say.yanlis} yanlış</span></p>
            </div>
            {yanlisSayisi > 0 && <button className="il-dugme" onClick={() => void baslat(bugunYanlis)}>Bugünkü {yanlisSayisi} yanlışı çöz</button>}
          </section>
        )}
        {hazirlar.map((e) => {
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
              <button className="il-dugme birincil" onClick={() => void baslat(hazir)}>
                {!bakilan ? `${sorular.length} soruyu çözmeye başla` : kalan ? `Kalan ${kalan} soruyla devam et` : `${sorular.length} soruyu baştan çöz`}
              </button>
            </section>
          );
        })}
        <section className="karma-bolum" aria-labelledby="karma-kur">
          <h2 id="karma-kur">{hazirlar.length ? "Kendi testini kur" : "Testini kur"}</h2>
          <p className="hint">Sorular karışık sırayla gelir, şıkların yeri de her seferinde değişir.</p>
          <div className="secici-satir" role="group" aria-label="Üniteler" data-tur="karma-unite">
            <span className="secici-etiket">Ünite</span>
            <button className="cip" aria-pressed={ayar.uniteler.length === 0} onClick={() => degistir({ uniteler: [] })}>Hepsi</button>
            {acikUniteler.map((u) => (
              <button key={u.no} className="cip" aria-pressed={ayar.uniteler.includes(u.no)} onClick={() => uniteSec(u.no)} title={u.baslik}>
                {u.no}
                <span className="cip-sayi">{uniteSayilari.get(u.no) ?? 0}</span>
              </button>
            ))}
          </div>
          <div className="secici-satir" role="group" aria-label="Kaynak" data-tur="karma-kaynak">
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
          <div className="form-dugmeler" data-tur="karma-basla">
            <button className={`il-dugme${hazirlar.length ? "" : " birincil"}`} onClick={() => void baslat(ayar)} disabled={uygunSayi === 0}>
              Testi başlat ({ayar.sayi ? Math.min(ayar.sayi, uygunSayi) : uygunSayi} soru)
            </button>
            <span className="hint">Seçimlere uyan {uygunSayi} soru var.</span>
          </div>
        </section>
        <section className="karma-bolum" aria-labelledby="karma-uniteler">
          <h2 id="karma-uniteler">Ünite ünite çalış</h2>
          <ul className="il-liste">
            {acikUniteler.map((u) => {
              const sorular = hepsi.filter((q) => q.week === u.no);
              return (
                <li key={u.no} className="il-konu">
                  <a className="il-ad" href={href({ page: "sorular", hafta: u.no })}><span className="il-no">{u.no}.</span> {u.baslik}</a>
                  <span className="il-sayi">{sorular.filter((q) => durumlar[q.id] === "dogru").length} / {sorular.length} çözüldü</span>
                </li>
              );
            })}
          </ul>
        </section>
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
  const serit = <Serit sonuclar={sorular.map((x) => sonuclar.get(x.id))} simdi={sira} />;
  // Sonuç ekranında sıradaki en yararlı adım tek birincil düğmedir
  const adimlar: [string, () => void][] = [
    ...(yanlislar.length ? [[`Yanlışlarını yeniden çöz (${yanlislar.length})`, () => yenidenCoz(yanlislar)] as [string, () => void]] : []),
    ...(boslar.length ? [[`Boş kalan ${boslar.length} soruyla devam et`, () => yenidenCoz(boslar)] as [string, () => void]] : []),
    ...(yeniSayi ? [["Aynı ayarlarla yeni test", () => void baslat(test.ayar)] as [string, () => void]] : []),
    ["Başa dön", bitir],
  ];

  return (
    <div className="karma">
      {bitti ? (
        <section className="karma-sonuc">
          <h2 data-tur="karma-sonuc" ref={odak} tabIndex={-1}>
            {dogru + yanlislar.length === 0 ? "Hiç soru cevaplamadın" : `${dogru + yanlislar.length} sorudan ${dogru} doğru`}
          </h2>
          {serit}
          <p>
            <span className="ok">{dogru} doğru</span>, <span className={yanlislar.length ? "bad" : undefined}>{yanlislar.length} yanlış</span>
            {boslar.length > 0 && `, ${boslar.length} boş`}.
            {boslar.length === 0 && ` Başarın %${Math.round((dogru / sorular.length) * 100)}.`}
          </p>
          <div className="il-bugun-dugmeler">
            {adimlar.map(([ad, f], i) => <button key={ad} className={`il-dugme${i ? "" : " birincil"}`} onClick={f}>{ad}</button>)}
          </div>
          {yanlislar.length > 0 && (
            <>
              <h3>Yanlış yaptıkların</h3>
              <p className="hint">Bunlar yarın Tekrar sayfasında yeniden sorulacak.</p>
            </>
          )}
        </section>
      ) : (
        <div className="karma-ust" data-tur="karma-durum">
          <span>Soru <strong>{sira + 1}</strong> / {sorular.length}</span>
          <span className="karma-ust-sayi">
            <span className="ok">{dogru} doğru</span>, <span className={yanlislar.length ? "bad" : undefined}>{yanlislar.length} yanlış</span>
          </span>
          <button className="bagli-dugme" onClick={() => setSira(sorular.length)}>Testi bitir</button>
          {serit}
        </div>
      )}
      {/* Görülen kartlar açık kalır: geri dönünce verilen cevap ve açıklaması yerindedir,
          sonuç ekranında yanlışlar aynı kartlarla listelenir */}
      {sorular.map((x, i) =>
        (i === sira || sonuclar.has(x.id)) && (
          <div
            key={`${test.no}:${x.id}`}
            className={bitti ? undefined : "karma-soru"}
            role="group"
            aria-label={`Soru ${i + 1} / ${sorular.length}`}
            ref={i === sira ? odak : undefined}
            tabIndex={-1}
            hidden={bitti ? sonuclar.get(x.id) !== false : i !== sira}
          >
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
        ))}
      {!bitti && (
        <div className="karma-gezinti" data-tur="karma-gezinti">
          <button className="il-dugme" onClick={() => setSira(sira - 1)} disabled={sira === 0}>Önceki</button>
          <button ref={sonraki} className={`il-dugme${sonuclar.has(q!.id) ? " birincil" : ""}`} onClick={() => setSira(sira + 1)}
            onKeyDown={(e) => { if (e.repeat && e.key === "Enter") e.preventDefault(); }}>
            {sira + 1 === sorular.length ? "Sonucu gör" : sonuclar.has(q!.id) ? "Sonraki soru" : "Boş geç"}
          </button>
        </div>
      )}
    </div>
  );
}
