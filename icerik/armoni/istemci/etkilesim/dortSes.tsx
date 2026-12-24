// 3. ve 4. ünite deneyleri: ses aralığı ve geçişme dedektifi, yakın-açık yapı tanıma,
// soprano ve bas verilince alto ile tenoru doldurma. Rastgele alıştırmalar
// src/armoni/uretec.ts'ten gelir ve her biri kural denetiminden geçer.
import { useMemo, useState } from "react";
import { Porte } from "../../../../src/armoni/Porte";
import { NotaEditoru } from "../../../../src/armoni/NotaEditoru";
import { SorunListesi } from "../../../../src/armoni/SorunListesi";
import { denetle, hatalar, SES_ADI, SES_ARALIGI, YAPI_ADI, yapi, type Akor, type PasajAkoru, type Ses, type Sorun } from "../../../../src/armoni/denetim";
import { aralik, aralikAdi, nota, notaGoster } from "../../../../src/armoni/nota";
import { tonAdi, ton as tonOku } from "../../../../src/armoni/ton";
import { akorBoz, akorUret, dizilisler, MAJOR_AKORLAR, MAJOR_TONLAR, MINOR_AKORLAR, MINOR_TONLAR, sec } from "../../../../src/armoni/uretec";
import { cal } from "../../../../src/armoni/ses";
import { DOLDURMA_SENARYOLARI, type DoldurmaSenaryosu } from "../senaryolar";
import { Gorev, Secenekler, Skor, Sonuc, useSkor } from "./ortak";

const r = Math.random;
const rastgeleTon = () => {
  const minor = r() < 0.4;
  return { t: sec(r, minor ? MINOR_TONLAR : MAJOR_TONLAR) as string, roma: sec(r, minor ? MINOR_AKORLAR : MAJOR_AKORLAR) as string };
};
const pas = (a: Akor, sure = 1): PasajAkoru => ({ ...a, sure });

// ---------------- Ses aralığı ve geçişme dedektifi (3. ünite) ----------------

interface DedektifSorusu {
  t: string;
  akorlar: PasajAkoru[];
  // Sorunlu sesler (ikinci akorda); boşsa sorun yok
  beklenen: Ses[];
  sorunlar: Sorun[];
  no: number;
}

function dedektifUret(): DedektifSorusu {
  for (;;) {
    const { t, roma } = rastgeleTon();
    const a = akorUret(r, t, roma);
    if (!a) continue;
    const zar = r();
    if (zar < 0.2) return { t, akorlar: [pas(a)], beklenen: [], sorunlar: [], no: r() };
    if (zar < 0.7) {
      const b = akorBoz(r, a, zar < 0.45 ? "aralik-disi" : "gecisme");
      if (!b) continue;
      const s = denetle([b.akor]);
      // geçişmede iki ses de sorunlu; aralık dışında yalnız taşan ses
      return { t, akorlar: [pas(b.akor)], beklenen: b.sesler, sorunlar: s, no: r() };
    }
    // Örtüşme: aynı tonda ikinci bir akor, rastgele dizilişlerden yalnız örtüşmesi olan
    const ikinci = sec(r, (tonOku(t).minor ? MINOR_AKORLAR : MAJOR_AKORLAR).filter((x) => x !== roma));
    const adaylar = dizilisler(t, ikinci);
    for (let d = 0; d < 400; d++) {
      const b = sec(r, adaylar);
      const s = denetle([a, b], { ton: tonOku(t), roma: [roma, ikinci], katlamaYok: true });
      if (s.length && s.every((x) => x.kural === "ortusme")) return { t, akorlar: [pas(a, 2), pas(b, 2)], beklenen: [...new Set(s.map((x) => x.sesler[0]!))], sorunlar: s, no: r() };
    }
  }
}

export function AralikDedektifi() {
  const skor = useSkor();
  const [soru, setSoru] = useState(dedektifUret);
  const [secilen, setSecilen] = useState<Set<string>>(new Set());
  const [cevap, setCevap] = useState<null | boolean>(null);
  const son = soru.akorlar.length - 1;
  const iki = soru.akorlar.length === 2;
  const tikla = (akor: number, s: Ses) => {
    if (cevap !== null || akor !== son) return;
    const k = `${akor}-${s}`;
    setSecilen((x) => {
      const y = new Set(x);
      if (y.has(k)) y.delete(k);
      else y.add(k);
      return y;
    });
  };
  const denetleBas = (yok: boolean) => {
    const sec2 = yok ? [] : [...secilen].map((k) => k.split("-")[1] as Ses);
    const d = sec2.length === soru.beklenen.length && soru.beklenen.every((s) => sec2.includes(s));
    setCevap(d);
    skor.ekle(d);
  };
  const yeni = () => {
    setSoru(dedektifUret());
    setSecilen(new Set());
    setCevap(null);
  };
  const renk: Record<string, "a" | "b" | "c"> = {};
  for (const k of secilen) renk[k] = "a";
  if (cevap !== null) for (const s of soru.beklenen) renk[`${son}-${s}`] = "b";
  return (
    <div className="ar">
      <Gorev>
        {iki ? "İkinci akordaki" : "Bu akordaki"} sorunlu notalara tıkla (aralık dışına taşan ses, geçişen iki ses ya da {iki ? "bir önceki komşu notayı aşan ses" : "örtüşme"}). Sorun yoksa <strong>Sorun yok</strong>'a bas.
      </Gorev>
      <div className="ar-porte-kutu">
        <Porte akorlar={soru.akorlar} secenekler={{ ton: soru.t, renk }} etiket={`${tonAdi(tonOku(soru.t))}, ${soru.akorlar.length} akor`} olaylar={{ notaTikla: tikla }} />
      </div>
      <p className="ar-ipucu">Aralıklar: soprano Do4–Sol5, alto Sol3–Re5, tenor Do3–Sol4, bas Mi2–Do4.</p>
      <div className="ar-satir">
        <button type="button" className="cip ar-ana" disabled={cevap !== null || !secilen.size} onClick={() => denetleBas(false)}>Denetle</button>
        <button type="button" className="cip" disabled={cevap !== null} onClick={() => denetleBas(true)}>Sorun yok</button>
        <button type="button" className="cip" onClick={() => cal(soru.akorlar)}>▶ Dinle</button>
        <button type="button" className="cip" onClick={yeni}>Yeni soru →</button>
        <Skor s={skor} />
      </div>
      {cevap !== null && (
        <Sonuc dogru={cevap}>
          {soru.sorunlar.length ? soru.sorunlar.map((s) => s.mesaj).join(" ") : "Dört ses de kendi aralığında ve sıralı; sorun yok."}
        </Sonuc>
      )}
    </div>
  );
}

// ---------------- Yakın mı, açık mı? (4. ünite) ----------------

type YapiCevap = "yakin" | "acik" | "hatali";

function yapiUret() {
  for (;;) {
    const { t, roma } = rastgeleTon();
    const hedef: YapiCevap = r() < 0.22 ? "hatali" : r() < 0.5 ? "yakin" : "acik";
    const a = akorUret(r, t, roma, hedef === "hatali" ? {} : { yapi: hedef });
    if (!a) continue;
    if (hedef !== "hatali") return { t, akor: a, dogru: hedef, no: r() };
    const b = akorBoz(r, a, "genis-aralik");
    if (b) return { t, akor: b.akor, dogru: "hatali" as YapiCevap, no: r() };
  }
}

export function YapiDeneyi() {
  const skor = useSkor();
  const [soru, setSoru] = useState(yapiUret);
  const [cevap, setCevap] = useState<YapiCevap | null>(null);
  const a = soru.akor;
  const st = aralik(a.T!, a.S!);
  const aciklama =
    soru.dogru === "hatali"
      ? denetle([a]).map((s) => s.mesaj).join(" ")
      : `Soprano ${notaGoster(a.S!)}, tenor ${notaGoster(a.T!)}: aralarında ${aralikAdi(st)} var. ${soru.dogru === "yakin" ? "Bir oktavdan az olduğu için yakın yapı." : "Bir oktav ya da daha fazla olduğu için açık yapı."}`;
  return (
    <div className="ar">
      <Gorev>Akor yakın yapıda mı, açık yapıda mı? Komşu üst sesler arası bir oktavı aşıyorsa yazım hatalıdır.</Gorev>
      <div className="ar-porte-kutu">
        <Porte akorlar={[pas(a)]} secenekler={{ ton: soru.t, renk: cevap ? { "0-S": "a", "0-T": "a" } : undefined }} etiket={`${tonAdi(tonOku(soru.t))}, bir akor`} />
      </div>
      <Secenekler<YapiCevap>
        secenekler={[["yakin", "Yakın yapı"], ["acik", "Açık yapı"], ["hatali", "Komşu sesler arası çok geniş"]]}
        dogru={soru.dogru}
        cevap={cevap}
        sec={(v) => (setCevap(v), skor.ekle(v === soru.dogru))}
      />
      <div className="ar-satir">
        <button type="button" className="cip" onClick={() => cal([pas(a)])}>▶ Dinle</button>
        <button type="button" className="cip" onClick={() => (setSoru(yapiUret()), setCevap(null))}>Yeni akor →</button>
        <Skor s={skor} />
      </div>
      {cevap && <Sonuc dogru={cevap === soru.dogru}>{aciklama}</Sonuc>}
    </div>
  );
}

// ---------------- Alto ve tenoru doldur (4. ünite) ----------------

function rastgeleDoldurma(): DoldurmaSenaryosu {
  for (;;) {
    const { t, roma } = rastgeleTon();
    const yap = r() < 0.5 ? "yakin" : "acik";
    const a = akorUret(r, t, roma, { yapi: yap });
    if (a) return { ton: t, roma, S: notaGoster(a.S!).replace("♯", "#").replace("♭", "b"), B: notaGoster(a.B!).replace("♯", "#").replace("♭", "b"), yapi: yap };
  }
}

export function AltoTenorDeneyi() {
  const [liste, setListe] = useState(DOLDURMA_SENARYOLARI);
  const [k, setK] = useState(0);
  const sen = liste[k]!;
  const baslangic = (s: DoldurmaSenaryosu): PasajAkoru[] => [{ sure: 1, S: nota(s.S), B: nota(s.B) }];
  const [akorlar, setAkorlar] = useState(() => baslangic(sen));
  const [denetlendi, setDenetlendi] = useState(false);
  const [not, setNot] = useState<string | null>(null);
  const t = tonOku(sen.ton);
  const a = akorlar[0]!;
  const sorunlar = useMemo(() => denetle([a], { ton: t, roma: [sen.roma] }), [akorlar, k]);
  const yapiTutuyor = !sen.yapi || yapi(a) === sen.yapi;
  const tamam = a.A && a.T;

  const ac = (i: number, l = liste) => {
    setK(i);
    setAkorlar(baslangic(l[i]!));
    setDenetlendi(false);
    setNot(null);
  };
  const ornek = () => {
    const c = dizilisler(sen.ton, sen.roma, { S: nota(sen.S), B: nota(sen.B), yapi: sen.yapi });
    if (!c.length) return setNot("Bu senaryonun kurallara uyan bir çözümü bulunamadı.");
    const x = c[Math.floor(Math.random() * c.length)]!;
    setAkorlar([{ ...a, A: x.A, T: x.T }]);
    setDenetlendi(true);
    setNot(c.length > 1 ? `Kurallara uyan ${c.length} çözümden biri. Bir daha basarsan başkası gelir.` : "Kurallara uyan tek çözüm bu.");
  };

  return (
    <div className="ar">
      <div className="ar-senaryolar" role="group" aria-label="Senaryo">
        {liste.map((s, i) => (
          <button key={i} type="button" className="cip" aria-pressed={i === k} onClick={() => ac(i)}>
            {i + 1}
          </button>
        ))}
        <button
          type="button"
          className="cip"
          onClick={() => {
            const l = [...liste, rastgeleDoldurma()];
            setListe(l);
            ac(l.length - 1, l);
          }}
        >
          + Rastgele
        </button>
      </div>
      <Gorev>
        {tonAdi(t)}, <strong>{sen.roma}</strong>: soprano {notaGoster(nota(sen.S))} ve bas {notaGoster(nota(sen.B))} verilmiş. Alto ile tenoru{" "}
        {sen.yapi ? <strong>{YAPI_ADI[sen.yapi]}</strong> : "istediğin yapıda"} olacak biçimde yaz. Akor tam olsun, kök durumunda kökü katla.
      </Gorev>
      <NotaEditoru
        tonYazi={sen.ton}
        akorlar={akorlar}
        degistir={(x) => (setAkorlar(x), setDenetlendi(false), setNot(null))}
        sesler={["A", "T"]}
        kilitli={new Set(["0-S", "0-B"])}
        secenekler={{ alt: [sen.roma] }}
        etiket={`${tonAdi(t)} ${sen.roma} akoru, alto ve tenor doldurulacak`}
        ekDugmeler={
          <>
            <button type="button" className="cip ar-ana" disabled={!tamam} onClick={() => setDenetlendi(true)}>Denetle</button>
            <button type="button" className="cip" onClick={ornek}>Örnek çözüm</button>
            <button type="button" className="cip" onClick={() => ac(k)}>Temizle</button>
          </>
        }
      />
      <p className="ar-ipucu">
        Aralıklar: alto {SES_ARALIGI.A.join("–")}, tenor {SES_ARALIGI.T.join("–")}. Yakın yapıda soprano ile tenor arası bir oktavdan az olur.
      </p>
      {not && <p className="ar-not">{not}</p>}
      {denetlendi && tamam && (
        <SorunListesi
          sorunlar={sorunlar}
          ekHatalar={yapiTutuyor ? [] : [`İstenen ${YAPI_ADI[sen.yapi!]}; yazdığın ${yapi(a) ? YAPI_ADI[yapi(a)!] : "yapı belirsiz"}. Soprano ile tenor arası ${aralikAdi(aralik(a.T!, a.S!))}.`]}
          tamamYazi={`Doğru: akor tam, sesler aralıkta, ${yapi(a) ? YAPI_ADI[yapi(a)!] : ""}.`}
        />
      )}
      {denetlendi && !tamam && <p className="ar-not">Önce alto ve tenoru yaz.</p>}
      {denetlendi && tamam && !hatalar(sorunlar).length && yapiTutuyor && <p className="ar-not">Seslendirme: {SES_ADI.S} {notaGoster(a.S!)}, {SES_ADI.A} {notaGoster(a.A!)}, {SES_ADI.T} {notaGoster(a.T!)}, {SES_ADI.B} {notaGoster(a.B!)}.</p>}
    </div>
  );
}
