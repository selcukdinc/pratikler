// /tekrar: aralıklı tekrar. Yanlış yapılan sorular ve aynı kavramdan henüz
// çözülmemiş sorular Leitner kutularında artan aralıklarla yeniden sorulur.

import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { href } from "../lib/router";
import { useGunlukTekrar } from "../lib/tekrarAyar";
import { QuestionCard } from "./Questions";
import { Odometre, Sayac } from "../components/Sayilar";
import { Serit } from "../components/Serit";
import { PRATIK, uniteYazi } from "../lib/pratik";
import {
  ARALIKLAR, EK_TEKRAR, GUNLUK_SECENEKLERI, GUNLUK_TEKRAR, TAKVIM_GUN, sonrakiKutu,
  type TakvimSorusu, type TekrarCevabi, type TekrarSorusu,
} from "../../shared/tekrar";
import type { Question } from "../../shared/api";
import { TekrarIskeleti } from "../components/Iskelet";

const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

// Bugünden gun gün sonrası
function tarih(gun: number) {
  const d = new Date();
  d.setDate(d.getDate() + gun);
  return d;
}

// "yarın", "Cuma (3 gün sonra)", "12 Kasım (14 gün sonra)"
function gunMetni(gun: number) {
  if (gun === 1) return "yarın";
  const d = tarih(gun);
  const ad = gun < 7 ? GUNLER[d.getDay()]! : `${d.getDate()} ${AYLAR[d.getMonth()]}`;
  return `${ad} (${gun} gün sonra)`;
}

const gunlukAdi = (n: number) => (n === 0 ? "Sınırsız" : String(n));
const tahminiDakika = (n: number) => Math.max(1, Math.round((n * 45) / 60));

function Etiket({ t, biliyorum }: { t: TekrarSorusu; biliyorum: () => void }) {
  const kavram = t.kavram ? PRATIK.kavramlar[t.kavram]?.ad : null;
  const dogruysa = sonrakiKutu(t.kutu, true);
  return (
    <div className="tekrar-etiket">
      <p>
        {t.kaynak === "iliskili" ? (
          <>
            <span className="tag tekrar-yeni">Yeni</span> Daha önce görmediğin bir soru{kavram ? `, ${kavram} kavramından` : ""}
          </>
        ) : (
          <>
            <span className="tag">{t.kutu}. kutu</span> Daha önce yanlış yaptığın soru{kavram ? ` · ${kavram}` : ""}
          </>
        )}
      </p>
      <p className="hint">
        Doğru cevaplarsan{" "}
        {dogruysa.gun === null ? "öğrenildi sayılır ve bir daha sorulmaz" : `bir sonraki tekrar ${gunMetni(dogruysa.gun)}`}; yanlışsa yarın.{" "}
        <button type="button" className="bagli-dugme" onClick={biliyorum}>Biliyorum, artık sorma</button>
      </p>
    </div>
  );
}

// Yarından başlayan 30 günlük takvim; bir güne basınca o günün soruları listelenir
function Takvim({ d }: { d: TekrarCevabi }) {
  const [secili, setSecili] = useState<number | null>(null);
  if (!d.takvim.some((n) => n)) return <p className="hint">Önümüzdeki {TAKVIM_GUN} günde planlanmış soru yok.</p>;
  // Izgara haftanın gününe hizalansın diye ilk günden önce boş hücreler (Pazartesi başlar)
  const bosluk = (tarih(1).getDay() + 6) % 7;
  const gununSorulari = secili === null ? [] : d.takvimSorular.filter((s) => s.gun === secili);
  return (
    <div className="tekrar-takvim">
      <div className="tekrar-izgara" role="group" aria-label="Tekrar takvimi">
        {["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map((g) => <span key={g} className="takvim-baslik">{g}</span>)}
        {Array.from({ length: bosluk }, (_, i) => <span key={`b${i}`} />)}
        {d.takvim.map((n, i) => {
          const gun = i + 1;
          const t = tarih(gun);
          return (
            <button
              key={gun}
              type="button"
              className={`takvim-gun${n ? " dolu" : ""}`}
              aria-pressed={secili === gun}
              disabled={!n}
              aria-label={`${t.getDate()} ${AYLAR[t.getMonth()]} ${GUNLER[t.getDay()]}: ${n} soru`}
              onClick={() => setSecili(secili === gun ? null : gun)}
            >
              <span className="takvim-tarih">{t.getDate() === 1 || gun === 1 ? `${t.getDate()} ${AYLAR[t.getMonth()]!.slice(0, 3)}` : t.getDate()}</span>
              {n > 0 && <strong>{n}</strong>}
            </button>
          );
        })}
      </div>
      {secili !== null && (
        <div className="takvim-liste">
          <h3>
            {(() => { const t = tarih(secili); return `${t.getDate()} ${AYLAR[t.getMonth()]} ${GUNLER[t.getDay()]}`; })()}:{" "}
            {gununSorulari.length} soru
          </h3>
          <ul>
            {gununSorulari.map((s: TakvimSorusu) => (
              <li key={s.id}>
                <span className="tag">{s.kutu}. kutu</span> <span className="tag">{PRATIK.uniteKisa}{s.hafta}</span>{" "}
                <a href={`${href({ page: "sorular", topic: s.topicId })}?durum=tumu#soru-${encodeURIComponent(s.id)}`}>{s.ozet || s.id}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface Oturum {
  no: number;
  sorular: Question[];
  bilgiler: TekrarSorusu[];
}

export function Tekrar() {
  const [gunluk, gunlukSec] = useGunlukTekrar();
  const [ek, setEk] = useState(0);
  const [hafta, setHafta] = useState<number | null>(null);
  const [yanlis, setYanlis] = useState(false);
  const [d, setD] = useState<TekrarCevabi | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const [yenileme, setYenileme] = useState(0);

  // Karma testle aynı tek soruluk tekrar akışı
  const [oturum, setOturum] = useState<Oturum | null>(null);
  const [sira, setSira] = useState(0);
  const [yon, setYon] = useState<1 | -1>(1);
  const [sonuclar, setSonuclar] = useState<Map<string, boolean>>(new Map());
  const odak = useRef<HTMLDivElement & HTMLHeadingElement>(null);
  const sonraki = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    api.tekrar({ gunluk, ek, hafta, yanlis }).then(setD, (e) => setHata(String(e)));
  }, [yenileme, gunluk, ek, hafta, yanlis]);

  useEffect(() => {
    if (!oturum) return;
    odak.current?.focus({ preventScroll: true });
    odak.current?.closest(".workspace-body")?.scrollTo(0, 0);
  }, [oturum?.no, sira]); // eslint-disable-line react-hooks/exhaustive-deps

  if (hata) return <p className="empty">Tekrar listesi yüklenemedi: {hata}</p>;
  if (!d) return <div className="tekrar"><TekrarIskeleti /></div>;

  const kutudaki = d.kutular.reduce((a, b) => a + b, 0);
  const kalan = d.bekleyen - d.bugun.length;
  const suzgecli = hafta !== null || yanlis;
  const toplamKutu = kutudaki + d.ogrenilen;

  const basla = () => {
    setOturum({ no: (oturum?.no ?? 0) + 1, sorular: d.sorular, bilgiler: d.bugun });
    setSira(0);
    setYon(1);
    setSonuclar(new Map());
  };

  const git = (i: number) => {
    setYon(i < sira ? -1 : 1);
    setSira(i);
  };

  const oturumdanDon = () => {
    setOturum(null);
    setYenileme((n) => n + 1);
  };

  const biliyorum = async (id: string) => {
    const r = await api.tekrarBiliyorum(id);
    if (!r.ok) return;
    if (oturum) {
      setSonuclar((m) => (m.has(id) ? m : new Map(m).set(id, true)));
      git(sira + 1);
    } else {
      setYenileme((n) => n + 1);
    }
  };

  const sifirla = async () => {
    if (!confirm("Tekrar kutularındaki bütün sorular silinecek ve tekrar takvimi baştan başlayacak. Çözdüğün sorular ve istatistiklerin kalır. Emin misin?")) return;
    const r = await api.tekrarSifirla();
    if (r.ok) setYenileme((n) => n + 1);
  };

  if (oturum) {
    const { sorular, bilgiler } = oturum;
    const dogru = [...sonuclar.values()].filter(Boolean).length;
    const yanlisSayisi = [...sonuclar.values()].filter((v) => !v).length;
    const cevaplanan = dogru + yanlisSayisi;
    const bitti = sira >= sorular.length;
    const q = sorular[sira];
    const cizgiler = sorular.map((x) => sonuclar.get(x.id));

    return (
      <div className="karma tekrar-oturum">
        {bitti ? (
          <section className="karma-sonuc">
            <h1 className="karma-puan" ref={odak} tabIndex={-1}>
              {cevaplanan ? <>{cevaplanan} sorudan <Sayac deger={dogru} /> doğru</> : "Tekrar bitti"}
            </h1>
            <Serit sonuclar={cizgiler} sirali />
            <p className="hint">
              Cevapladığın sorular kutularına göre ileri tarihe taşındı.
              {yanlisSayisi > 0 ? ` Yanlış yaptığın ${yanlisSayisi} soru yarın yeniden sorulacak.` : ""}
            </p>
            <div className="karma-adimlar">
              <button type="button" className="il-dugme birincil" onClick={oturumdanDon}>Tekrar sayfasına dön</button>
            </div>
          </section>
        ) : (
          <div className="karma-ust">
            <span>
              Soru <strong><Odometre n={sira + 1} /></strong> / {sorular.length}
              <span className="sr-only">, {dogru} doğru, {yanlisSayisi} yanlış</span>
            </span>
            <button type="button" className="bagli-dugme" onClick={() => git(sorular.length)}>Tekrarı bitir</button>
            <Serit sonuclar={cizgiler} simdi={sira} canli />
          </div>
        )}
        {!bitti && sorular.map((x, i) =>
          (i === sira || sonuclar.has(x.id)) && (
            <div
              key={`${oturum.no}:${x.id}`}
              className="karma-soru"
              data-yon={yon}
              role="group"
              aria-label={`Soru ${i + 1} / ${sorular.length}`}
              ref={i === sira ? odak : undefined}
              tabIndex={-1}
              hidden={i !== sira}
            >
              <Etiket t={bilgiler[i]!} biliyorum={() => void biliyorum(x.id)} />
              <QuestionCard
                q={x}
                n={i + 1}
                arkada={i !== sira}
                onSonuc={(dogruMu) => {
                  setSonuclar((m) => (m.has(x.id) ? m : new Map(m).set(x.id, dogruMu)));
                  if (x.type !== "code") sonraki.current?.focus({ preventScroll: true });
                }}
              />
            </div>
          ))}
        {!bitti && (
          <div className="karma-gezinti">
            <button type="button" className="il-dugme" onClick={() => git(sira - 1)} disabled={sira === 0}>Önceki</button>
            <button
              ref={sonraki}
              type="button"
              className={`il-dugme${sonuclar.has(q!.id) ? " birincil" : ""}`}
              onClick={() => git(sira + 1)}
              onKeyDown={(e) => { if (e.repeat && e.key === "Enter") e.preventDefault(); }}
            >
              {sira + 1 === sorular.length ? "Sonucu gör" : sonuclar.has(q!.id) ? "Sonraki soru" : "Boş geç"}
            </button>
          </div>
        )}
      </div>
    );
  }

  const ayarOzeti = [
    `Günde ${gunlukAdi(gunluk)} soru`,
    ...(hafta !== null ? [uniteYazi(hafta)] : []),
    ...(yanlis ? ["yalnız yanlışlar"] : []),
  ].join(" · ");

  return (
    <div className="tekrar">
      <h1 className="sayfa-h1">Tekrar</h1>

      {d.bugun.length > 0 ? (
        <section className="il-bugun" aria-labelledby="tekrar-baslik">
          <div className="il-bugun-metin">
            <h2 id="tekrar-baslik">Bugün {d.bugun.length} soru, yaklaşık {tahminiDakika(d.bugun.length)} dakika</h2>
            {kalan > 0 && (
              <p className="hint">Günlük sınırın {gunlukAdi(d.gunluk)}; {kalan} soru sonraki günlere kalıyor.</p>
            )}
          </div>
          <div className="il-bugun-dugmeler">
            <button type="button" className="il-dugme birincil" onClick={basla}>Tekrara başla</button>
            {kalan > 0 && (
              <button type="button" className="il-dugme" onClick={() => setEk((n) => n + EK_TEKRAR)}>
                +{Math.min(EK_TEKRAR, kalan)} soru ekle
              </button>
            )}
          </div>
        </section>
      ) : kutudaki > 0 || suzgecli ? (
        <section className="il-bugun tamam" aria-labelledby="tekrar-baslik">
          <div className="il-bugun-metin">
            <h2 id="tekrar-baslik">{suzgecli ? "Bu seçimde bugün sorulacak soru yok" : "Bugünlük tekrar bitti"}</h2>
            <p className="hint">
              {d.yapilan ? `Bugün ${d.yapilan} soruyu tekrar ettin. ` : ""}
              {kalan > 0 ? `${kalan} soru günlük sınırın yüzünden sonraki günlere kaldı. ` : ""}
              {d.takvim[0] ? `Yarın ${d.takvim[0]} soru var.` : "Yarın sorulacak soru yok."}
            </p>
          </div>
          <div className="il-bugun-dugmeler">
            {kalan > 0 ? (
              <button type="button" className="il-dugme birincil" onClick={() => setEk((n) => n + EK_TEKRAR)}>
                Biraz daha tekrar et (+{Math.min(EK_TEKRAR, kalan)})
              </button>
            ) : (
              <a className="il-dugme birincil" href={href({ page: "pratik" })}>Karma test çöz</a>
            )}
          </div>
        </section>
      ) : (
        <section className="il-bugun" aria-labelledby="tekrar-baslik">
          <div className="il-bugun-metin">
            <h2 id="tekrar-baslik">Yanlış yaptığın sorular burada birikir</h2>
            <p className="hint">
              Yanlış yaptığın her soru ertesi gün burada yeniden sorulur; doğru bildikçe tekrar aralığı uzar.
            </p>
          </div>
          <div className="il-bugun-dugmeler">
            <a className="il-dugme birincil" href={href({ page: "pratik" })}>Karma test çöz</a>
          </div>
        </section>
      )}

      {toplamKutu > 0 && (
        <section className="tekrar-kutular-alan" aria-label="Leitner kutuları">
          <ol className="tekrar-kutular" data-tur="tekrar-kutular">
            {d.kutular.map((n, i) => (
              <li key={i} className={n ? "dolu" : undefined} title={`${i + 1}. kutu: ${ARALIKLAR[i]} gün sonra`}>
                <span className="tekrar-kutu-ad">{i + 1}. kutu</span>
                <strong>{n}</strong>
              </li>
            ))}
            <li className={`ogrenildi${d.ogrenilen ? " dolu" : ""}`} title="Öğrenildi: artık sorulmaz">
              <span className="tekrar-kutu-ad">Öğrenildi</span>
              <strong>{d.ogrenilen}</strong>
            </li>
          </ol>
        </section>
      )}

      <div className="tekrar-detaylar">
        {toplamKutu > 0 && (
          <details className="tekrar-detay">
            <summary data-tur="tekrar-takvim">
              <strong>Önümüzdeki {TAKVIM_GUN} gün</strong>
              <span className="hint">
                {d.takvim.reduce((a, b) => a + b, 0) ? `${d.takvim.reduce((a, b) => a + b, 0)} soru planlı` : "planlı soru yok"}
              </span>
            </summary>
            <div className="tekrar-detay-ic">
              <Takvim d={d} />
            </div>
          </details>
        )}

        <details className="tekrar-detay">
          <summary>
            <strong>Ayarlar{kutudaki > 0 || suzgecli ? " ve süzgeç" : ""}</strong>
            <span className="hint">{ayarOzeti}</span>
          </summary>
          <div className="tekrar-detay-ic">
            <div className="tekrar-ayarlar">
              <div className="secici-satir" role="group" aria-label="Günlük tekrar sayısı" data-tur="tekrar-gunluk">
                <span className="secici-etiket">Günde</span>
                {GUNLUK_SECENEKLERI.map((n) => (
                  <button key={n} type="button" className="cip" aria-pressed={gunluk === n} onClick={() => (setEk(0), gunlukSec(n))}>
                    {gunlukAdi(n)}
                  </button>
                ))}
                <span className="hint">soru{gunluk === GUNLUK_TEKRAR ? " (varsayılan)" : ""}</span>
              </div>
              {(kutudaki > 0 || suzgecli) && (
                <div className="secici-satir">
                  {(d.haftalar.length > 1 || hafta !== null) && (
                    <label>
                      <span className="secici-etiket">Ünite</span>{" "}
                      <select value={hafta ?? ""} onChange={(e) => (setEk(0), setHafta(e.target.value ? Number(e.target.value) : null))}>
                        <option value="">Hepsi</option>
                        {d.haftalar.map((h) => <option key={h.hafta} value={h.hafta}>{uniteYazi(h.hafta)} ({h.n})</option>)}
                      </select>
                    </label>
                  )}
                  <label className="tekrar-yanlis">
                    <input type="checkbox" checked={yanlis} onChange={(e) => (setEk(0), setYanlis(e.target.checked))} /> Yalnız yanlış yaptıklarım
                  </label>
                </div>
              )}
            </div>
            {toplamKutu > 0 && (
              <p className="tekrar-sifirla">
                <button type="button" className="bagli-dugme" onClick={() => void sifirla()}>Tekrar ilerlemesini sıfırla</button>
              </p>
            )}
          </div>
        </details>

        <details className="tekrar-nasil">
          <summary>Nasıl çalışır?</summary>
          <p>
            Bir soruyu yanlış yaptığında soru 1. kutuya girer ve ertesi gün sorulur. Tekrarda doğru cevaplarsan bir sonraki
            kutuya geçer: 2. kutudaki soru 3 gün, 3. kutudaki 7 gün, 4. kutudaki 14 gün, 5. kutudaki 30 gün sonra yeniden
            sorulur. 5. kutuda da doğru cevaplarsan öğrenilmiş sayılır. Yanlış cevap soruyu her zaman 1. kutuya döndürür.
          </p>
          <p>
            Bu günler her sorunun <strong>kendi son cevabından</strong> itibaren sayılır; bütün sorular aynı gün sorulmaz. Pazartesi
            yanlış yaptığın soru Salı, Çarşamba yanlış yaptığın soru Perşembe gelir. Hangi gün kaç soru geleceğini yukarıdaki
            takvimde görebilir, bir güne basıp o günün sorularını listeleyebilirsin. Her sorunun altında, doğru cevaplarsan
            bir sonraki tekrarının ne zaman olacağı yazar.
          </p>
          <p>
            Bir soruyu ilk kez yanlış yaptığında, aynı kavramdan henüz hiç denemediğin en çok iki soru da ertesi günün
            tekrarına eklenir. Böylece aynı konuyu farklı bir sorudan da sınarsın.
          </p>
          <p>
            Günde kaç soru tekrar edeceğini ayarlardan seçebilirsin (varsayılan {GUNLUK_TEKRAR}). Sınıra sığmayan sorular
            kaybolmaz, sonraki günlere kalır; istersen <strong>+{EK_TEKRAR} soru ekle</strong> ile bugün de çözebilirsin. Bir
            soruyu artık bildiğini düşünüyorsan <strong>Biliyorum, artık sorma</strong> onu öğrenildi kutusuna taşır.
          </p>
        </details>
      </div>
    </div>
  );
}
