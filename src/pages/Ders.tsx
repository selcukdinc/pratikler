// /ders: ünitelerin konu anlatımları, Sanal Lab deneylerine bağlantılar ve soru
// havuzundan seçilmiş konu sonu testi. Anlatımı olmayan üniteler "Yakında"
// etiketiyle görünür; ünitelerin dönemi varsa liste vize ve final diye ayrılır.

import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { href, tabanaEkle } from "../lib/router";
import { Markdown, inline } from "../components/Markdown";
import { PRATIK, uniteBul, uniteYazi as uniteNo } from "../lib/pratik";
import { QuestionCard } from "./Questions";
import { GitIskeleti, Iskelet, SoruIskeleti } from "../components/Iskelet";
import { KartYigini } from "../components/KartYigini";
import { benzerleriBul } from "../lib/benzer";
import { DersSelami } from "../components/DersSelami";
import { Serit } from "../components/Serit";
import { BosDurum } from "../components/BosDurum";
import { bolumId } from "../dersler/bolumBul";
import { DERSLER, dersBul, doneminiBul, donemliMi } from "../dersler";
import { DONEM_ADI, DONEMLER } from "../dersler/tipler";
import { deneyBul } from "../lab/deneyler";
import type { Ders as DersVerisi } from "../dersler/tipler";
import type { Question, SoruDurumlari } from "../../shared/api";

// Bölümdeki MatStudio örneği (DSP): editör ve yorumlayıcı ayrı parça olarak yüklenir
const MiniMatlab = lazy(() => import("../components/MiniMatlab").then((m) => ({ default: m.MiniMatlab })));
// Bölümdeki küçük VHDL benzetimi (FPGA): editör ve NVC ayrı parça olarak yüklenir
const MiniSim = lazy(() => import("../components/MiniSim").then((m) => ({ default: m.MiniSim })));
// Bölümdeki Git terminali (Git ve GitHub): sanal Git ayrı parça olarak yüklenir
const MiniGit = lazy(() => import("../components/MiniGit").then((m) => ({ default: m.MiniGit })));

// Ünitenin listede ve başlıklarda adı: "3. hafta" ya da proje haftası için "Proje"
const uniteYazi = (no: number) => (dersBul(no)?.proje ? "Proje" : uniteNo(no));
import { useDersIlerleme } from "../lib/dersIlerleme";
import { OZELLIKLER } from "../lib/icerik";
import { kayitliSeviye, SEVIYE_PARCASI, SeviyeKarti, SeviyeTestiEkrani } from "../components/SeviyeTesti";
import { bolumBittiMi, type DersIlerleme } from "../../shared/dersIlerleme";

const bitenSayisi = (i: DersIlerleme, d: DersVerisi) => d.bolumler.filter((_, k) => bolumBittiMi(i, d.hafta, k)).length;

function IlerlemeCubugu({ biten, toplam }: { biten: number; toplam: number }) {
  return (
    <span className="ders-ilerleme">
      <span className="ders-ilerleme-cubuk" aria-hidden="true"><span style={{ width: `${(biten / toplam) * 100}%` }} /></span>
      <span>{biten === toplam ? "Bitirdin" : `${biten}/${toplam} bölüm bitti`}</span>
    </span>
  );
}

// Listede bir ünite: temiz satır — numara, ad, tek cümle, sağda ilerleme şeridi
function UniteSatiri({ no, ilerleme }: { no: number; ilerleme: DersIlerleme }) {
  const d = dersBul(no);
  const baslik = d?.baslik ?? uniteBul(no)?.baslik ?? uniteYazi(no);
  if (!d || d.bolumler.length === 0) {
    return (
      <li className="ders-satir yakinda" data-tur="ders-satiri">
        <a href={d ? href({ page: "ders", hafta: no }) : href({ page: "sorular", hafta: no })}>
          <span className="ders-no">{d?.proje ? "P" : `${no}.`}</span>
          <span className="ders-satir-metin">
            <span className="ders-satir-baslik">
              <strong>{baslik}</strong>
              <span className="tag yakinda">{d ? "Hazırlanıyor" : "Yakında"}</span>
            </span>
            <span className="hint">{d ? d.ozet : "Konu anlatımı hazırlanıyor; şimdilik ünitenin sorularına geç."}</span>
          </span>
        </a>
      </li>
    );
  }
  const biten = bitenSayisi(ilerleme, d);
  const tamam = biten === d.bolumler.length;
  const etkilesimli = d.bolumler.some((b) => b.lab || b.matlab || b.sim || b.git);
  const cizgiler = d.bolumler.map((_, k) => (bolumBittiMi(ilerleme, d.hafta, k) ? true : undefined));

  return (
    <li className={`ders-satir${tamam ? " tamam" : ""}`} data-tur="ders-satiri">
      <a href={href({ page: "ders", hafta: no })}>
        <span className="ders-no" aria-hidden="true">{tamam ? "✓" : d.proje ? "P" : `${no}.`}</span>
        <span className="ders-satir-metin">
          <span className="ders-satir-baslik">
            <strong>{baslik}</strong>
            {etkilesimli && <span className="tag">etkileşimli</span>}
            {tamam && <span className="sr-only"> (bitirdin)</span>}
          </span>
          <span className="hint">{d.ozet}</span>
        </span>
        <span className="ders-satir-sag">
          <Serit sonuclar={cizgiler} />
          <span className="il-sayi">{tamam ? "Bitti" : `${biten}/${d.bolumler.length}`}</span>
        </span>
      </a>
    </li>
  );
}

// Seviye testi ekranı adresin parçasıyla açılır; tarayıcının geri tuşu listeye döner
function useSeviyeEkrani(): [boolean, () => void] {
  const [acik, setAcik] = useState(() => location.hash === SEVIYE_PARCASI);
  useEffect(() => {
    const f = () => setAcik(location.hash === SEVIYE_PARCASI);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  const kapat = () => {
    history.replaceState(history.state, "", location.pathname + location.search);
    setAcik(false);
    window.scrollTo(0, 0);
  };
  return [acik, kapat];
}

function DersListesi() {
  const { ilerleme } = useDersIlerleme();
  const [onerilen, setOnerilen] = useState<number | null>(() => (OZELLIKLER.seviyeTesti ? kayitliSeviye() : null));
  const son = ilerleme.son;
  const sonDers = son ? dersBul(son.hafta) : undefined;
  const sonBolum = son && sonDers?.bolumler[son.bolum];
  // Pratiğin üniteleri ve (ünite listesinde olmasa da) dersi yazılmış üniteler
  const uniteler = [...new Set([...PRATIK.uniteler.map((u) => u.no), ...DERSLER.map((d) => d.hafta)])].sort((a, b) => a - b);
  // Öneri, listede ilk duran üniteden başlar (gruplar ünite sırasını izlemeyebilir)
  const sirali = PRATIK.uniteGruplari?.flatMap((g) => g.uniteler) ?? uniteler;
  const ilkHazir = sirali.map((no) => dersBul(no)).find((d): d is DersVerisi => !!d && d.bolumler.length > 0);
  const [testAcik, testiKapat] = useSeviyeEkrani();
  const seviyeTesti = PRATIK.uniteGruplari ? OZELLIKLER.seviyeTesti : undefined;
  if (seviyeTesti && testAcik)
    return <SeviyeTestiEkrani tanim={seviyeTesti} onSonuc={setOnerilen} kapat={testiKapat} />;

  return (
    <div className="ders-sayfa">
      <DersSelami />
      <h1 className="sayfa-h1">Konu anlatımları</h1>
      {!ilkHazir ? (
        <p className="hint">
          Konu anlatımları hazırlanıyor. Şimdilik <a href={href({ page: "pratik" })}>karma test</a> çözebilir ya da ünite sorularına bakabilirsin.
        </p>
      ) : son && sonDers && sonBolum ? (
        <section className="il-bugun ders-oneri" data-tur="ders-devam" aria-label="Kaldığın yer">
          <div className="il-bugun-metin">
            <span className="ders-hafta">Kaldığın yer</span>
            <h2>{uniteYazi(son.hafta)}: {sonBolum.baslik}</h2>
          </div>
          <div className="il-bugun-dugmeler">
            <a className="il-dugme birincil" href={`${href({ page: "ders", hafta: son.hafta })}#${bolumId(son.bolum)}`}>Devam et</a>
          </div>
        </section>
      ) : (
        <section className="il-bugun ders-oneri" data-tur="ders-devam" aria-label="Başlangıç ünitesi">
          <div className="il-bugun-metin">
            <span className="ders-hafta">{uniteYazi(ilkHazir.hafta)}</span>
            <h2>{ilkHazir.baslik}</h2>
            <p className="hint">{ilkHazir.ozet}</p>
          </div>
          <div className="il-bugun-dugmeler">
            <a className="il-dugme birincil" href={href({ page: "ders", hafta: ilkHazir.hafta })}>Buradan başla</a>
          </div>
        </section>
      )}
      {OZELLIKLER.final && (
        <p className="hint">
          Finale mi hazırlanıyorsun? <a href={href({ page: "final" })}>Final çalışma</a> sayfasında {OZELLIKLER.final.konular.length} konu çalışma sırasıyla duruyor.
        </p>
      )}
      {seviyeTesti && <SeviyeKarti tanim={seviyeTesti} seviye={onerilen} ac={() => (location.hash = SEVIYE_PARCASI)} />}
      {PRATIK.uniteGruplari ? (
        PRATIK.uniteGruplari.map((g, i) => {
          const liste = uniteler.filter((no) => g.uniteler.includes(no));
          if (!liste.length) return null;
          return (
            <section key={g.ad} aria-labelledby={`grup-${i}`}>
              <h2 className="donem-baslik" id={`grup-${i}`}>
                {i + 1}. {g.ad}
                {onerilen === i && <span className="tag seviye-rozet">Önerilen başlangıç</span>}
              </h2>
              {g.aciklama && <p className="hint grup-aciklama">{g.aciklama}</p>}
              <ol className="ders-listesi">
                {liste.map((no) => <UniteSatiri key={no} no={no} ilerleme={ilerleme} />)}
              </ol>
            </section>
          );
        })
      ) : donemliMi() ? (
        DONEMLER.map((donem) => {
          const liste = uniteler.filter((no) => doneminiBul(no) === donem);
          if (!liste.length) return null;
          return (
            <section key={donem} aria-labelledby={`donem-${donem}`}>
              <h2 className="donem-baslik" id={`donem-${donem}`}>{DONEM_ADI[donem]} konuları</h2>
              <ol className="ders-listesi">
                {liste.map((no) => <UniteSatiri key={no} no={no} ilerleme={ilerleme} />)}
              </ol>
            </section>
          );
        })
      ) : (
        <ol className="ders-listesi">
          {uniteler.map((no) => <UniteSatiri key={no} no={no} ilerleme={ilerleme} />)}
        </ol>
      )}
    </div>
  );
}

// Ders sayfasındaki sorular (bölüm sonu "Kendini dene" ve konu sonu testi) tek
// istekle yüklenir
type SoruDurumu = Map<string, Question> | "hata" | null;

function useSorular(ders: DersVerisi): [SoruDurumu, SoruDurumlari] {
  const [sorular, setSorular] = useState<SoruDurumu>(null);
  // Daha önce çözülen sorular kartta işaretlenir; sayfa açılırken bir kez alınır
  const [durumlar, setDurumlar] = useState<SoruDurumlari>({});
  useEffect(() => {
    setSorular(null);
    api.questions().then((liste) => setSorular(new Map(liste.map((q) => [q.id, q]))), () => setSorular("hata"));
    api.soruDurumlari().then(setDurumlar, () => setDurumlar({}));
  }, [ders]);
  return [sorular, durumlar];
}

// Derslerde duran sorular (bölüm içi ve konu sonu); benzer soru olarak bir daha çıkmaz
const derstekiler = () => new Set(DERSLER.flatMap((d) => [...d.test, ...d.bolumler.flatMap((b) => b.dene ?? [])]));

function KendiniDene({ ids, sorular, durumlar }: { ids: string[]; sorular: SoruDurumu; durumlar: SoruDurumlari }) {
  if (!(sorular instanceof Map)) return null;
  const liste = ids.map((id) => sorular.get(id)).filter((q): q is Question => !!q);
  if (!liste.length) return null;
  const haric = derstekiler();
  return (
    <div className="kendini-dene">
      <h3>Kendini dene</h3>
      {liste.map((q, i) => {
        const hazir = OZELLIKLER.benzerSorular[q.id];
        const benzer = hazir
          ? hazir.flatMap(({ id, fark }) => {
              const b = sorular.get(id);
              return b ? [{ q: b, fark }] : [];
            })
          : benzerleriBul(q, sorular.values(), haric, PRATIK.benzerler);
        return benzer.length
          ? <KartYigini key={q.id} kartlar={[{ q }, ...benzer]} n={i + 1} durumlar={durumlar} />
          : <QuestionCard key={q.id} q={q} n={i + 1} dersBagi={false} durum={durumlar[q.id]} />;
      })}
    </div>
  );
}

function KonuSonuTesti({ ders, sorular: hepsi, durumlar }: { ders: DersVerisi; sorular: SoruDurumu; durumlar: SoruDurumlari }) {
  if (hepsi === "hata") return <p className="bad">Sorular yüklenemedi.</p>;
  if (!hepsi) return <SoruIskeleti adet={2} />;
  const sorular = ders.test.map((id) => hepsi.get(id)).filter((q): q is Question => !!q);
  if (sorular.length === 0) {
    return (
      <BosDurum
        baslik="Bu ünitenin konu sonu soruları henüz açılmadı"
        aciklama="Ünitenin diğer sorularına soru havuzundan ulaşabilirsin."
        eylem={{ etiket: "Ünite sorularına git", href: href({ page: "sorular", hafta: ders.hafta }) }}
      />
    );
  }
  return (
    <>
      <p className="hint">
        Cevapların ilerlemene işlenir. Daha fazlası için{" "}
        <a href={href({ page: "sorular", hafta: ders.hafta })}>{ders.hafta}. ünitenin tüm sorularına</a> bak.
      </p>
      {sorular.map((q, i) => (
        <QuestionCard key={q.id} q={q} n={i + 1} dersBagi={false} durum={durumlar[q.id]} />
      ))}
    </>
  );
}

function IcindekilerListe({
  ders,
  ilerleme,
  etkinId,
  testVar,
  onSec,
}: {
  ders: DersVerisi;
  ilerleme: DersIlerleme;
  etkinId: string;
  testVar: boolean;
  onSec?: () => void;
}) {
  return (
    <ol>
      {ders.bolumler.map((b, i) => {
        const id = bolumId(i);
        const bitti = bolumBittiMi(ilerleme, ders.hafta, i);
        const etkin = etkinId === id;
        return (
          <li key={b.baslik} className={`${bitti ? "bitti" : ""}${etkin ? " etkin" : ""}`.trim() || undefined}>
            <a href={`#${id}`} aria-current={etkin ? "location" : undefined} onClick={onSec}>
              <span className="ders-ic-no" aria-hidden="true">{i + 1}.</span>
              <span className="ders-ic-ad">{b.baslik}</span>
              {bitti && <span className="bitti-isareti" aria-label="bitirdin">✓</span>}
            </a>
          </li>
        );
      })}
      {testVar && (
        <li className={etkinId === "test" ? "etkin" : undefined}>
          <a href="#test" aria-current={etkinId === "test" ? "location" : undefined} onClick={onSec}>
            <span className="ders-ic-no" aria-hidden="true">{ders.bolumler.length + 1}.</span>
            <span className="ders-ic-ad">Konu sonu testi</span>
          </a>
        </li>
      )}
    </ol>
  );
}

function DersSayfasi({ ders }: { ders: DersVerisi }) {
  const [sorular, durumlar] = useSorular(ders);
  // /ders/3#bolum-2 gibi bir adresle gelindiyse o bölüme kaydırılır; bölüm içi sorular gelince
  // sayfa uzadığı için bir kez daha
  const sorularGeldi = sorular !== null;
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }, [sorularGeldi]);
  const { ilerleme, isaretle, sonYer } = useDersIlerleme();
  const testVar = ders.test.length > 0;
  const ilkId = ders.bolumler.length > 0 ? bolumId(0) : testVar ? "test" : "";
  const etkinId = useEtkinBolum(ders.hafta, ilkId, sonYer);
  const mobilDetay = useRef<HTMLDetailsElement>(null);

  const biten = bitenSayisi(ilerleme, ders);
  const onceki = dersBul(ders.hafta - 1);
  const sonraki = dersBul(ders.hafta + 1);
  const toplamOge = ders.bolumler.length + (testVar ? 1 : 0);
  const etkinSira = etkinId === "test"
    ? ders.bolumler.length + 1
    : Math.max(1, Number(etkinId.replace("bolum-", "")) || 1);
  const etkinBaslik = etkinId === "test"
    ? "Konu sonu testi"
    : ders.bolumler[etkinSira - 1]?.baslik ?? ders.baslik;
  const icindekilerVar = ders.bolumler.length > 0 || testVar;

  return (
    <div className={`ders-sayfa ders-okuma${icindekilerVar ? " icindekiler-var" : ""}`}>
      {icindekilerVar && (
        <details ref={mobilDetay} className="ders-mobil-icindekiler">
          <summary>
            <span className="ders-mobil-sayac">{etkinSira} / {toplamOge} bölüm</span>
            <span className="ders-mobil-baslik">{etkinBaslik}</span>
          </summary>
          <nav className="ders-icindekiler" aria-label="Bu ünitede">
            <IcindekilerListe
              ders={ders}
              ilerleme={ilerleme}
              etkinId={etkinId}
              testVar={testVar}
              onSec={() => { if (mobilDetay.current) mobilDetay.current.open = false; }}
            />
          </nav>
        </details>
      )}

      <div className="ders-govde">
        <header className="ders-ust">
          <span className="ders-hafta">{uniteYazi(ders.hafta)}{ders.donem && ` · ${DONEM_ADI[ders.donem]}`}</span>
          <h1 className="sayfa-h1">{ders.baslik}</h1>
          <p className="hint">{ders.ozet}</p>
          {ders.bolumler.length > 0 ? (
            <IlerlemeCubugu biten={biten} toplam={ders.bolumler.length} />
          ) : (
            <p className="empty">Bu ünitenin anlatımı hazırlanıyor. Bu arada <a href={href({ page: "sorular", hafta: ders.hafta })}>sorularına</a> bakabilirsin.</p>
          )}
        </header>

        {ders.bolumler.map((b, i) => (
          <section key={b.baslik} id={bolumId(i)} className="ders-bolum">
            <h2>{inline(b.baslik, true)}</h2>
            <Markdown text={b.metin} terim />
            {b.matlab && (
              <Suspense fallback={<Iskelet satir={3} />}>
                <MiniMatlab key={`${ders.hafta}-${i}`} veri={b.matlab} />
              </Suspense>
            )}
            {b.sim && (
              <Suspense fallback={<Iskelet satir={3} />}>
                <MiniSim key={`${ders.hafta}-${i}`} sim={b.sim} />
              </Suspense>
            )}
            {b.git && (
              <Suspense fallback={<GitIskeleti />}>
                <MiniGit key={`${ders.hafta}-${i}`} veri={b.git} />
              </Suspense>
            )}
            {b.lab && <LabBagi id={b.lab} />}
            {b.dene && <KendiniDene ids={b.dene} sorular={sorular} durumlar={durumlar} />}
            <BolumSonu
              bitti={bolumBittiMi(ilerleme, ders.hafta, i)}
              degistir={(bitti) => isaretle(ders.hafta, i, bitti)}
              sonraki={i + 1 < ders.bolumler.length ? { id: bolumId(i + 1), baslik: ders.bolumler[i + 1]!.baslik } : testVar ? { id: "test", baslik: "Konu sonu testi" } : null}
            />
          </section>
        ))}

        {testVar && (
          <section id="test" className="ders-bolum ders-test">
            <h2>Konu sonu testi</h2>
            <KonuSonuTesti ders={ders} sorular={sorular} durumlar={durumlar} />
          </section>
        )}

        <nav className="ders-gezinti" data-tur="ders-gezinti" aria-label="Üniteler arasında">
          {sonraki && (
            <a className="ders-sonraki-kart" href={href({ page: "ders", hafta: sonraki.hafta })}>
              <span className="ders-hafta">Sıradaki · {uniteYazi(sonraki.hafta)}</span>
              <strong>{sonraki.baslik}</strong>
              <span className="hint">{sonraki.ozet}</span>
            </a>
          )}
          {onceki && (
            <a className="ders-onceki-bag" href={href({ page: "ders", hafta: onceki.hafta })}>
              ← {uniteYazi(onceki.hafta)}: {onceki.baslik}
            </a>
          )}
        </nav>
      </div>

      {icindekilerVar && (
        <aside className="ders-yan" aria-label="İçindekiler">
          <nav className="ders-icindekiler" data-tur="ders-icindekiler" aria-label="Bu ünitede">
            <span className="ders-icindekiler-baslik">Bu ünitede</span>
            <IcindekilerListe ders={ders} ilerleme={ilerleme} etkinId={etkinId} testVar={testVar} />
          </nav>
        </aside>
      )}
    </div>
  );
}

// Bölümle ilgili Sanal Lab deneyine bağlantı
function LabBagi({ id }: { id: string }) {
  const d = deneyBul(id);
  if (!d) return null;
  return (
    <p className="lab-bagi">
      <strong>Sanal Lab:</strong> <a href={href({ page: "lab", deney: d.id })}>{d.ad}</a> ile kendin dene.
    </p>
  );
}

// Bölümün sonundaki "Bu bölümü bitirdim" düğmesi; bitirilince sonraki bölüme bağlantı da verir
function BolumSonu({ bitti, degistir, sonraki }: { bitti: boolean; degistir: (bitti: boolean) => void; sonraki: { id: string; baslik: string } | null }) {
  return (
    <div className={`bolum-sonu${bitti ? " bitti" : ""}`} data-tur="bolum-sonu">
      {bitti ? (
        <>
          <span className="bolum-sonu-durum">✓ Bu bölümü bitirdin.</span>
          {sonraki && <a href={`#${sonraki.id}`}>Sıradaki: {sonraki.baslik} →</a>}
          <button type="button" className="bagli-dugme" onClick={() => degistir(false)}>Geri al</button>
        </>
      ) : (
        <button type="button" className="il-dugme birincil" onClick={() => degistir(true)}>Bu bölümü bitirdim</button>
      )}
    </div>
  );
}

// Ekranın üst kısmındaki bölümü izler: içindekilerde vurgular ve "kaldığın yer" olarak kaydeder
function useEtkinBolum(hafta: number, baslangic: string, sonYer: (hafta: number, bolum: number) => void): string {
  const [etkin, setEtkin] = useState(baslangic);
  const kaydet = useRef(sonYer);
  kaydet.current = sonYer;
  useEffect(() => {
    setEtkin(baslangic);
    if (typeof IntersectionObserver === "undefined") return;
    const bolumler = [...document.querySelectorAll<HTMLElement>(".ders-bolum[id]")];
    const g = new IntersectionObserver(
      (girdiler) => {
        for (const e of girdiler) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).id;
          setEtkin(id);
          if (id.startsWith("bolum-")) {
            const sira = Number(id.slice("bolum-".length)) - 1;
            if (sira >= 0) kaydet.current(hafta, sira);
          }
        }
      },
      // Bölüm ekranın üstten %20-40'lık şeridine girince okunuyor sayılır
      { rootMargin: "-20% 0px -60% 0px" },
    );
    bolumler.forEach((b) => g.observe(b));
    return () => g.disconnect();
  }, [hafta, baslangic]);
  return etkin;
}

export function Ders({ hafta }: { hafta?: number }) {
  if (hafta === undefined) return <DersListesi />;
  const ders = dersBul(hafta);
  if (!ders) {
    return (
      <BosDurum
        baslik="Bu ünitenin konu anlatımı yakında"
        aciklama="Şimdilik ünitenin sorularını çözebilir ya da diğer ünitelere göz atabilirsin."
        eylem={{ etiket: "Ünitenin sorularına git", href: href({ page: "sorular", hafta }) }}
        ikincil={{ etiket: "Tüm üniteler", href: tabanaEkle("/ders") }}
      />
    );
  }
  return <DersSayfasi key={hafta} ders={ders} />;
}
