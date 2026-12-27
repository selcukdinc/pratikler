// /ders: ünitelerin konu anlatımları, Sanal Lab deneylerine bağlantılar ve soru
// havuzundan seçilmiş konu sonu testi. Anlatımı olmayan üniteler "Yakında"
// etiketiyle görünür; ünitelerin dönemi varsa liste vize ve final diye ayrılır.

import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { href, tabanaEkle } from "../lib/router";
import { Markdown, inline } from "../components/Markdown";
import { PRATIK, uniteBul, uniteYazi as uniteNo } from "../lib/pratik";
import { QuestionCard } from "./Questions";
import { GitIskeleti, SoruIskeleti } from "../components/Iskelet";
import { DersSelami } from "../components/DersSelami";
import { bolumId } from "../dersler/bolumBul";
import { DERSLER, dersBul, doneminiBul, donemliMi } from "../dersler";
import { DONEM_ADI, DONEMLER } from "../dersler/tipler";
import { DENEYLER, deneyBul } from "../lab/deneyler";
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

// Listede bir ünite: anlatımı varsa ders sayfasına, yoksa ünitenin sorularına gider
function UniteSatiri({ no, ilerleme }: { no: number; ilerleme: DersIlerleme }) {
  const d = dersBul(no);
  const baslik = d?.baslik ?? uniteBul(no)?.baslik ?? uniteYazi(no);
  if (!d || d.bolumler.length === 0) {
    return (
      <li data-tur="ders-satiri">
        <a href={d ? href({ page: "ders", hafta: no }) : href({ page: "sorular", hafta: no })}>
          <span className="ders-hafta">{uniteYazi(no)}</span>
          <strong>{baslik}</strong>
          {d && <span className="hint">{d.ozet}</span>}
          <span className="ders-etiketler">
            <span className="tag yakinda">{d ? "Hazırlanıyor" : "Yakında"}</span>
            {!d && <span className="hint">Konu anlatımı hazırlanıyor; şimdilik ünitenin sorularına git →</span>}
          </span>
        </a>
      </li>
    );
  }
  const lab = d.bolumler.filter((b) => b.lab).length;
  const biten = bitenSayisi(ilerleme, d);
  return (
    <li data-tur="ders-satiri">
      <a href={href({ page: "ders", hafta: no })}>
        <span className="ders-hafta">{uniteYazi(no)}</span>
        <strong>{baslik}</strong>
        <span className="hint">{d.ozet}</span>
        <span className="ders-etiketler">
          <span className="tag">{d.bolumler.length} bölüm</span>
          {lab > 0 && <span className="tag">{lab} lab deneyi</span>}
          {d.bolumler.some((b) => b.matlab) && <span className="tag">{d.bolumler.filter((b) => b.matlab).length} MatStudio örneği</span>}
          {d.bolumler.some((b) => b.sim) && <span className="tag">{d.bolumler.filter((b) => b.sim).length} benzetim</span>}
          {d.bolumler.some((b) => b.git) && <span className="tag">{d.bolumler.filter((b) => b.git).length} terminal alıştırması</span>}
          {d.test.length > 0 && <span className="tag">{d.test.length} soruluk test</span>}
        </span>
        {biten > 0 && <IlerlemeCubugu biten={biten} toplam={d.bolumler.length} />}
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
  const hazir = DERSLER.some((d) => d.bolumler.length > 0);
  const [testAcik, testiKapat] = useSeviyeEkrani();
  const seviyeTesti = PRATIK.uniteGruplari ? OZELLIKLER.seviyeTesti : undefined;
  if (seviyeTesti && testAcik)
    return <SeviyeTestiEkrani tanim={seviyeTesti} onSonuc={setOnerilen} kapat={testiKapat} />;
  return (
    <div className="ders-sayfa">
      <DersSelami />
      <h1 className="sayfa-h1">Konu anlatımları</h1>
      <p className="ders-giris">
        {hazir ? (
          <>
            Her ünite konuyu kısaca anlatır{DENEYLER.length > 0 && ", Sanal Lab'daki deneylerle pekiştirir"} ve sonunda soru
            havuzundan seçilmiş kısa bir testle biter. Bir bölümü bitirince sonundaki <strong>Bu bölümü bitirdim</strong>{" "}
            düğmesine bas; ilerlemen burada görünür.
          </>
        ) : (
          <>
            Her ünitenin konu anlatımı hazırlanıyor. Anlatım gelene kadar her ünitenin sorularına aşağıdan geçebilir ya da{" "}
            <a href={href({ page: "pratik" })}>karma test</a> çözebilirsin.
          </>
        )}
      </p>
      {son && sonDers && sonBolum && (
        <a className="ders-devam" data-tur="ders-devam" href={`${href({ page: "ders", hafta: son.hafta })}#${bolumId(son.bolum)}`}>
          <span className="ders-hafta">Kaldığın yer</span>
          <strong>{uniteYazi(son.hafta)}: {sonBolum.baslik}</strong>
          <span className="ders-devam-ok">Devam et →</span>
        </a>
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

function KendiniDene({ ids, sorular, durumlar }: { ids: string[]; sorular: SoruDurumu; durumlar: SoruDurumlari }) {
  if (!(sorular instanceof Map)) return null;
  const liste = ids.map((id) => sorular.get(id)).filter((q): q is Question => !!q);
  if (!liste.length) return null;
  return (
    <div className="kendini-dene">
      <h3>Kendini dene</h3>
      {liste.map((q, i) => (
        <QuestionCard key={q.id} q={q} n={i + 1} dersBagi={false} durum={durumlar[q.id]} />
      ))}
    </div>
  );
}

function KonuSonuTesti({ ders, sorular: hepsi, durumlar }: { ders: DersVerisi; sorular: SoruDurumu; durumlar: SoruDurumlari }) {
  if (hepsi === "hata") return <p className="bad">Sorular yüklenemedi.</p>;
  if (!hepsi) return <SoruIskeleti adet={2} />;
  const sorular = ders.test.map((id) => hepsi.get(id)).filter((q): q is Question => !!q);
  if (sorular.length === 0) return <p className="empty">Bu ünitenin soruları henüz açılmadı.</p>;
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

function DersSayfasi({ ders }: { ders: DersVerisi }) {
  const [sorular, durumlar] = useSorular(ders);
  // /ders/3#bolum-2 gibi bir adresle gelindiyse o bölüme kaydırılır; bölüm içi sorular gelince
  // sayfa uzadığı için bir kez daha
  const sorularGeldi = sorular !== null;
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }, [sorularGeldi]);
  const { ilerleme, isaretle, sonYer } = useDersIlerleme();
  useSonBolum(ders.hafta, sonYer);
  const biten = bitenSayisi(ilerleme, ders);
  const onceki = dersBul(ders.hafta - 1);
  const sonraki = dersBul(ders.hafta + 1);
  const testVar = ders.test.length > 0;
  return (
    <div className="ders-sayfa">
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
      {(ders.bolumler.length > 0 || testVar) && <nav className="ders-icindekiler" data-tur="ders-icindekiler" aria-label="Bu ünitede">
        <ol>
          {ders.bolumler.map((b, i) => {
            const bitti = bolumBittiMi(ilerleme, ders.hafta, i);
            return (
              <li key={b.baslik} className={bitti ? "bitti" : undefined}>
                <a href={`#${bolumId(i)}`}>{b.baslik}</a>
                {bitti && <span className="bitti-isareti" aria-label="bitirdin"> ✓</span>}
              </li>
            );
          })}
          {testVar && <li><a href="#test">Konu sonu testi</a></li>}
        </ol>
      </nav>}

      {ders.bolumler.map((b, i) => (
        <section key={b.baslik} id={bolumId(i)} className="ders-bolum">
          <h2>{inline(b.baslik, true)}</h2>
          <Markdown text={b.metin} terim />
          {b.matlab && (
            <Suspense fallback={<p className="hint">MatStudio örneği yükleniyor…</p>}>
              <MiniMatlab key={`${ders.hafta}-${i}`} veri={b.matlab} />
            </Suspense>
          )}
          {b.sim && (
            <Suspense fallback={<p className="hint">Simülasyon yükleniyor…</p>}>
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
        {onceki ? <a href={href({ page: "ders", hafta: onceki.hafta })}>← {uniteYazi(onceki.hafta)}: {onceki.baslik}</a> : <span />}
        {sonraki && <a href={href({ page: "ders", hafta: sonraki.hafta })}>{uniteYazi(sonraki.hafta)}: {sonraki.baslik} →</a>}
      </nav>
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
          <button className="bagli-dugme" onClick={() => degistir(false)}>Geri al</button>
        </>
      ) : (
        <button className="primary" onClick={() => degistir(true)}>Bu bölümü bitirdim</button>
      )}
    </div>
  );
}

// Ekranın üst kısmındaki bölüm "kaldığın yer" olarak kaydedilir
function useSonBolum(hafta: number, sonYer: (hafta: number, bolum: number) => void) {
  const kaydet = useRef(sonYer);
  kaydet.current = sonYer;
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const bolumler = [...document.querySelectorAll<HTMLElement>(".ders-bolum[id^='bolum-']")];
    const g = new IntersectionObserver(
      (girdiler) => {
        for (const e of girdiler) {
          if (!e.isIntersecting) continue;
          const sira = Number((e.target as HTMLElement).id.slice("bolum-".length)) - 1;
          if (sira >= 0) kaydet.current(hafta, sira);
        }
      },
      // Bölüm ekranın üstten %20-40'lık şeridine girince okunuyor sayılır
      { rootMargin: "-20% 0px -60% 0px" },
    );
    bolumler.forEach((b) => g.observe(b));
    return () => g.disconnect();
  }, [hafta]);
}

export function Ders({ hafta }: { hafta?: number }) {
  if (hafta === undefined) return <DersListesi />;
  const ders = dersBul(hafta);
  if (!ders) return <p className="empty">Bu ünitenin konu anlatımı yakında. <a href={href({ page: "sorular", hafta })}>Ünitenin sorularına git</a> · <a href={tabanaEkle("/ders")}>Tüm üniteler</a></p>;
  return <DersSayfasi key={hafta} ders={ders} />;
}
