// "Nereden başlamalıyım?" seviye testi. Ders listesinin başında küçük bir kart
// (SeviyeKarti) durur; test kendi ekranında (SeviyeTestiEkrani) çözülür. Sorular
// pratiğin istemci içeriğinden gelir (seviyeTesti), her biri bir ünite grubuna
// (kademeye) aittir. Değerlendirme tarayıcıda yapılır, sunucuya istek atılmaz;
// sonuç yalnızca bu tarayıcıda hatırlanır.
import { useEffect, useState } from "react";
import { inline } from "./Markdown";
import { Sik } from "./Sik";
import { PRATIK } from "../lib/pratik";
import { href } from "../lib/router";

export interface SeviyeSorusu {
  // Ünite grubunun sırası (0'dan; meta.uniteGruplari)
  grup: number;
  soru: string;
  secenekler: string[];
  // Doğru şıkkın sırası
  dogru: number;
}

export interface SeviyeTestiTanimi {
  sorular: SeviyeSorusu[];
  // Bir grubu geçmiş saymak için o grubun sorularından en az kaç doğru gerekir
  gecme: number;
  // Hepsini geçene öneri (ör. sandbox'ın son kademesi)
  hepsiGectiNotu?: string;
}

const BILMIYORUM = -1;

function anahtar() {
  return `pratik:seviye:${PRATIK.id}`;
}

// Ders listesi testin ekranını adresin #seviye-testi parçasıyla açar; geri tuşu listeye döner
export const SEVIYE_PARCASI = "#seviye-testi";

export function kayitliSeviye(): number | null {
  try {
    const v = localStorage.getItem(anahtar());
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

// Sonuç: geçilemeyen ilk grup (hepsi geçildiyse grup sayısı)
export function seviyeHesapla(t: SeviyeTestiTanimi, cevaplar: Record<number, number>): { baslangic: number; dogrular: number[] } {
  const grupSayisi = Math.max(...t.sorular.map((s) => s.grup)) + 1;
  const dogrular = Array.from({ length: grupSayisi }, () => 0);
  t.sorular.forEach((s, i) => {
    if (cevaplar[i] === s.dogru) dogrular[s.grup]!++;
  });
  const baslangic = dogrular.findIndex((d) => d < t.gecme);
  return { baslangic: baslangic < 0 ? grupSayisi : baslangic, dogrular };
}

// Ders listesindeki kart: test çözülmediyse başlatma çağrısı, çözüldüyse tek satırlık özet
export function SeviyeKarti({ tanim, seviye, ac }: { tanim: SeviyeTestiTanimi; seviye: number | null; ac: () => void }) {
  const gruplar = PRATIK.uniteGruplari ?? [];
  if (seviye === null)
    return (
      <div className="seviye-kart" data-tur="seviye">
        <div>
          <strong>Nereden başlamalıyım?</strong>
          <span className="hint"> {tanim.sorular.length} soruluk seviye testi, yaklaşık 3 dakika.</span>
        </div>
        <button type="button" className="il-dugme birincil" onClick={ac}>Seviye testini başlat</button>
      </div>
    );
  const g = gruplar[seviye];
  return (
    <div className="seviye-kart seviye-ozet">
      <span>
        <span aria-hidden="true">✓ </span>Seviye testini çözdün:{" "}
        <strong>{g ? `önerilen başlangıç ${seviye + 1}. ${g.ad}` : "bütün kademeleri geçtin"}</strong>
      </span>
      <button type="button" className="bagli-dugme" onClick={ac}>Yeniden çöz</button>
    </div>
  );
}

// Testin kendi ekranı: sorular, sonra sonuç. kapat ders listesine döner.
export function SeviyeTestiEkrani({ tanim, onSonuc, kapat }: { tanim: SeviyeTestiTanimi; onSonuc: (grup: number) => void; kapat: () => void }) {
  const [cevaplar, setCevaplar] = useState<Record<number, number>>({});
  const [sonuc, setSonuc] = useState<ReturnType<typeof seviyeHesapla> | null>(null);
  const gruplar = PRATIK.uniteGruplari ?? [];
  const eksik = tanim.sorular.length - Object.keys(cevaplar).length;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [sonuc]);

  const bitir = () => {
    const s = seviyeHesapla(tanim, cevaplar);
    setSonuc(s);
    onSonuc(s.baslangic);
    try {
      localStorage.setItem(anahtar(), String(s.baslangic));
    } catch {
      // gizli pencere: sonuç yalnızca bu oturumda görünür
    }
  };

  const ust = (
    <div className="seviye-ust">
      <button type="button" className="bagli-dugme" onClick={kapat}>← Konu anlatımları</button>
      <h1 className="sayfa-h1">Nereden başlamalıyım?</h1>
    </div>
  );

  if (sonuc) {
    const g = gruplar[sonuc.baslangic];
    const ilkUnite = g?.uniteler[0];
    return (
      <div className="ders-sayfa seviye-ekran">
        {ust}
        <div className="seviye-kart seviye-sonuc" aria-live="polite">
          <div>
            <strong>{g ? `Önerilen başlangıç: ${sonuc.baslangic + 1}. ${g.ad}` : "Bütün kademeleri geçtin"}</strong>
            <ul className="seviye-dokum">
              {gruplar.map((x, i) => (
                <li key={x.ad} className={sonuc.dogrular[i]! >= tanim.gecme ? "seviye-gecti" : undefined}>
                  {x.ad}: {sonuc.dogrular[i]}/{tanim.sorular.filter((s) => s.grup === i).length}
                </li>
              ))}
            </ul>
            <span className="hint">
              {g
                ? sonuc.baslangic === 0
                  ? "En baştan başlamak en sağlamı; ilk üniteler hızlı geçer."
                  : "Önceki kademelerin sorularını bildin. Takıldığın bir konu olursa o üniteye dönebilirsin."
                : tanim.hepsiGectiNotu ?? "Her ünitenin sonundaki testle eksiklerini yoklayabilirsin."}
            </span>
          </div>
          <div className="seviye-dugmeler">
            {ilkUnite !== undefined && <a className="il-dugme birincil" href={href({ page: "ders", hafta: ilkUnite })}>{ilkUnite}. üniteye git</a>}
            <button type="button" className="il-dugme" onClick={kapat}>Ünite listesine dön</button>
            <button type="button" className="il-dugme" onClick={() => { setSonuc(null); setCevaplar({}); }}>Yeniden çöz</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ders-sayfa seviye-ekran">
      {ust}
      <p className="hint">
        {tanim.sorular.length} soru, her kademeden {tanim.sorular.length / Math.max(1, gruplar.length)}. Bilmediğin soruda "Bilmiyorum" de; tahmin
        etme. Sonuç yalnızca bu tarayıcıda saklanır.
      </p>
      <div className="seviye-kart seviye-acik">
        <ol className="seviye-sorular">
          {tanim.sorular.map((s, i) => (
            <li key={i}>
              <div className="seviye-soru" role="group" aria-labelledby={`seviye-soru-${i}`}>
                <div className="seviye-soru-metin" id={`seviye-soru-${i}`}>{inline(s.soru)}</div>
                {[...s.secenekler.map((x, j) => [x, j] as const), ["Bilmiyorum", BILMIYORUM] as const].map(([x, j]) => (
                  <Sik key={j} name={`seviye-${i}`} harf={j === BILMIYORUM ? "?" : String.fromCharCode(65 + j)} harfGizli={j === BILMIYORUM} secili={cevaplar[i] === j} sec={() => setCevaplar({ ...cevaplar, [i]: j })}>
                    {inline(x)}
                  </Sik>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="seviye-dugmeler">
          <button type="button" className="il-dugme birincil" disabled={eksik > 0} onClick={bitir}>
            {eksik > 0 ? `${eksik} soru kaldı` : "Sonucu gör"}
          </button>
          <button type="button" className="il-dugme" onClick={kapat}>Vazgeç</button>
        </div>
      </div>
    </div>
  );
}
