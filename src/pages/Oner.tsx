// /oner: üyeler soru önerir; önerileri ve yöneticinin kararını aşağıda görür.

import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { api } from "../lib/api";
import { PRATIK } from "../lib/pratik";
import { href, tabanaEkle } from "../lib/router";
import { uye, useOturum } from "../lib/oturum";
import { FormHatasi } from "../components/Form";
import { Markdown, inline } from "../components/Markdown";
import { MetinAlani } from "../components/MetinAlani";
import { SoruOnizleme } from "../components/SoruOnizleme";
import { SecimCubugu, type Secenek } from "../components/SecimCubugu";
import { BosDurum } from "../components/BosDurum";
import { Iskelet } from "../components/Iskelet";
import { Bildirim, type BildirimMesaji } from "../components/Bildirim";
import { BilgiIpuclari } from "../components/BilgiIpuclari";
import { GUNLUK_ONERI, oneriHatasi, type Oneri, type OneriDurumu, type OneriGirdi, type OneriTipi } from "../../shared/sosyal";
import type { Topic } from "../../shared/api";
import { sikUyarilari } from "../lib/sik-denetimi";

const TUR_ADI: Record<OneriTipi, string> = {
  tf: "Doğru / yanlış",
  mcq: "Çoktan seçmeli",
  fill: "Boşluk doldurma",
  code: "Kod yazma",
};

const TUR_SECENEKLERI: readonly Secenek<OneriTipi>[] = [
  { deger: "mcq", etiket: "Çoktan seçmeli" },
  { deger: "tf", etiket: "Doğru / yanlış" },
  { deger: "fill", etiket: "Boşluk doldurma" },
  { deger: "code", etiket: "Kod yazma" },
];

const GORUNUM_SECENEKLERI: readonly Secenek<"yaz" | "onizle">[] = [
  { deger: "yaz", etiket: "Yaz" },
  { deger: "onizle", etiket: "Önizle" },
];

const DURUM_ADI: Record<OneriDurumu, string> = {
  pending: "İnceleniyor",
  accepted: "Kabul edildi",
  rejected: "Kabul edilmedi",
};

const METIN_SINIRI = 4000;
const SIK_SINIRI = 500;
const EN_AZ_SIK = 2;
const EN_COK_SIK = 6;

const BOS: OneriGirdi = {
  topicId: "",
  type: "mcq",
  prompt: "",
  choices: ["", "", "", ""],
  answer: { index: 0 },
  explanation: "",
  showName: true,
};

function KarakterSayaci({ uzunluk, sinir }: { uzunluk: number; sinir: number }) {
  const oran = uzunluk / sinir;
  const sinif = oran >= 1 ? "bad" : oran >= 0.9 ? "uyari-yazi" : "hint";
  return (
    <span className={`karakter-sayac ${sinif}`} aria-live={oran >= 0.9 ? "polite" : undefined}>
      {uzunluk.toLocaleString("tr-TR")} / {sinir.toLocaleString("tr-TR")}
    </span>
  );
}

function Alan({
  etiket,
  sag,
  not,
  hata,
  children,
}: {
  etiket: string;
  sag?: ReactNode;
  not?: ReactNode;
  hata?: string | null;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={`etiketli tam${hata ? " alan-hatali" : ""}`}>
      <div className="alan-baslik-satir">
        <label htmlFor={id}>{etiket}</label>
        {sag}
      </div>
      {children(id)}
      {hata ? <span className="alan-hata" role="alert">{hata}</span> : not && <span className="hint">{not}</span>}
    </div>
  );
}

function turDegistir(g: OneriGirdi, type: OneriTipi): OneriGirdi {
  if (type === "tf") return { ...g, type, answer: { value: true } };
  if (type === "mcq") {
    const siklar = g.choices.length >= EN_AZ_SIK && g.choices.length <= EN_COK_SIK ? g.choices : ["", "", "", ""];
    return { ...g, type, choices: siklar, answer: { index: 0 } };
  }
  if (type === "fill") return { ...g, type, answer: { blanks: [[""]] } };
  return { ...g, type, answer: {} };
}

const tarih = (ms: number) =>
  new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });

function bugunGonderilenSayisi(liste: Oneri[] | null): number {
  if (!liste) return 0;
  const bugun = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });
  return liste.filter((o) => new Date(o.createdAt).toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" }) === bugun).length;
}

interface AlanHatalari {
  topicId?: string;
  prompt?: string;
  choices?: string;
  blanks?: string;
  explanation?: string;
}

function alanHatalariniBul(g: OneriGirdi): AlanHatalari {
  const h: AlanHatalari = {};
  if (!g.topicId.trim()) h.topicId = "Bir konu seçmelisin.";
  if (!g.prompt.trim()) h.prompt = "Soru metnini yaz.";
  else if (g.prompt.length > METIN_SINIRI) h.prompt = `Soru metni en fazla ${METIN_SINIRI} karakter olabilir.`;

  if (g.type === "mcq") {
    const bos = g.choices.findIndex((c) => !c.trim());
    const uzun = g.choices.findIndex((c) => c.length > SIK_SINIRI);
    if (g.choices.length < EN_AZ_SIK || g.choices.length > EN_COK_SIK) {
      h.choices = `${EN_AZ_SIK} ile ${EN_COK_SIK} arasında şık olmalı.`;
    } else if (bos >= 0) {
      h.choices = `${String.fromCharCode(65 + bos)} şıkkı boş bırakılamaz.`;
    } else if (uzun >= 0) {
      h.choices = `${String.fromCharCode(65 + uzun)} şıkkı en fazla ${SIK_SINIRI} karakter olabilir.`;
    } else if (new Set(g.choices.map((x) => x.trim())).size !== g.choices.length) {
      h.choices = "Aynı şık iki kez yazılmış.";
    }
  } else if (g.type === "fill") {
    const blanks = "blanks" in g.answer ? g.answer.blanks : [];
    const eksik = blanks.findIndex((b) => !b.some((x) => x.trim()));
    if (blanks.length < 1) h.blanks = "En az bir boşluk eklemelisin.";
    else if (eksik >= 0) h.blanks = `Boşluk ${eksik + 1} için kabul edilen bir cevap yaz.`;
  }

  if (!g.explanation.trim()) {
    h.explanation = g.type === "code" ? "Beklenen davranışı ya da çözüm fikrini yaz." : "Cevaptan sonra görünecek açıklamayı yaz.";
  } else if (g.explanation.length > METIN_SINIRI) {
    h.explanation = `Açıklama en fazla ${METIN_SINIRI} karakter olabilir.`;
  }
  return h;
}

// Her öneri kartında sürece göre küçük zaman çizgisi (Status Timeline)
function OneriZamanCizgisi({ o }: { o: Oneri }) {
  const kararEtiketi = o.status === "accepted" ? "Kabul edildi" : o.status === "rejected" ? "Kabul edilmedi" : "Karar";
  const adimlar = [
    { ad: "Gönderildi", durum: "tamam", tarih: tarih(o.createdAt) },
    { ad: "İnceleniyor", durum: o.status === "pending" ? "etkin" : "tamam", tarih: null },
    {
      ad: kararEtiketi,
      durum: o.status === "accepted" ? "tamam" : o.status === "rejected" ? "red" : "bekleyen",
      tarih: o.decidedAt ? tarih(o.decidedAt) : null,
    },
  ] as const;

  return (
    <ol className="zaman-cizgisi zaman-kompakt" aria-label="Öneri süreci">
      {adimlar.map((a) => (
        <li key={a.ad} className={`zaman-oge zaman-${a.durum}`}>
          <span className="zaman-nokta" aria-hidden="true" />
          <span className="zaman-metin">
            {a.ad}
            {a.tarih && <span className="zaman-tarih"> · {a.tarih}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Oner() {
  const { me, yuklendi } = useOturum();
  const [konular, setKonular] = useState<Topic[]>([]);
  const [g, setG] = useState<OneriGirdi>(BOS);
  const [hata, setHata] = useState<string | null>(null);
  const [mesgul, setMesgul] = useState(false);
  const [oneriler, setOneriler] = useState<Oneri[] | null>(null);
  const [gorunum, setGorunum] = useState<"yaz" | "onizle">("yaz");
  const [denendi, setDenendi] = useState(false);
  const [dokunuldu, setDokunuldu] = useState<Record<string, boolean>>({});
  const [bildirim, setBildirim] = useState<BildirimMesaji | null>(null);
  const bildirimId = useRef(1);

  const bildir = useCallback(
    (metin: string, ton: BildirimMesaji["ton"] = "bilgi", eylem?: BildirimMesaji["eylem"]) => {
      bildirimId.current += 1;
      setBildirim({ id: bildirimId.current, metin, ton, eylem });
    },
    [],
  );

  const listele = useCallback(
    () =>
      api.uye.oneriler().then(
        (o) => {
          setOneriler(o);
          if (o.some((x) => x.unread)) void api.uye.oneriOkundu();
        },
        () => setOneriler([]),
      ),
    [],
  );

  useEffect(() => {
    api.topics().then(
      (r) => {
        setKonular(r.topics);
        setG((x) => (x.topicId ? x : { ...x, topicId: r.topics.at(-1)?.id ?? "" }));
      },
      () => {},
    );
  }, []);

  useEffect(() => {
    if (uye(me)) void listele();
  }, [me, listele]);

  const bugunSayisi = useMemo(() => bugunGonderilenSayisi(oneriler), [oneriler]);

  if (!yuklendi) return <Iskelet satir={4} />;
  if (!uye(me)) {
    return (
      <div className="form-sayfa">
        <h1 className="sayfa-h1">Soru öner</h1>
        <BosDurum
          baslik="Soru önermek için giriş yapmalısın"
          aciklama="Önerdiğin sorular yönetici incelemesinden sonra soru havuzuna eklenir; istersen altında kullanıcı adın görünür."
          eylem={{ etiket: "Giriş yap", href: href({ page: "giris", sonra: "/oner" }) }}
          ikincil={{ etiket: "Hesap aç", href: tabanaEkle("/kayit") }}
        />
      </div>
    );
  }

  const susturuldu = !!me.mutedUntil && me.mutedUntil > Date.now();
  const sinirDoldu = bugunSayisi >= GUNLUK_ONERI;
  const ayarla = (p: Partial<OneriGirdi>) => {
    setHata(null);
    setG((eski) => ({ ...eski, ...p }));
  };
  const dokun = (k: string) => setDokunuldu((d) => (d[k] ? d : { ...d, [k]: true }));

  const alanHatalari = alanHatalariniBul(g);
  const goster = (k: keyof AlanHatalari) => (denendi || dokunuldu[k] ? alanHatalari[k] : undefined);
  const yerelHata = oneriHatasi(g);
  const blanks = "blanks" in g.answer ? g.answer.blanks : [];
  const dogruIndeks = "index" in g.answer ? g.answer.index : 0;

  const doluMu =
    !!g.prompt.trim() ||
    !!g.explanation.trim() ||
    (g.type === "mcq" && g.choices.some((c) => c.trim())) ||
    (g.type === "fill" && blanks.some((b) => b.some((x) => x.trim())));

  const sikEkle = () => {
    if (g.choices.length >= EN_COK_SIK) return;
    ayarla({ choices: [...g.choices, ""] });
  };

  const sikSil = (i: number) => {
    if (g.choices.length <= EN_AZ_SIK) return;
    const onceki = g;
    const silinen = g.choices[i] ?? "";
    const yeniSiklar = g.choices.filter((_, j) => j !== i);
    const yeniDogru = dogruIndeks === i ? Math.max(0, i - 1) : dogruIndeks > i ? dogruIndeks - 1 : dogruIndeks;
    ayarla({ choices: yeniSiklar, answer: { index: Math.min(yeniDogru, yeniSiklar.length - 1) } });
    if (silinen.trim()) {
      bildir(`${String.fromCharCode(65 + i)} şıkkı silindi.`, "bilgi", {
        etiket: "Geri al",
        onClick: () => setG(onceki),
      });
    }
  };

  const formuTemizle = () => {
    const onceki = g;
    setG({ ...BOS, topicId: g.topicId, type: g.type, showName: g.showName });
    setDenendi(false);
    setDokunuldu({});
    setHata(null);
    bildir("Form temizlendi.", "bilgi", {
      etiket: "Geri al",
      onClick: () => setG(onceki),
    });
  };

  const gonder = async (e: FormEvent) => {
    e.preventDefault();
    setDenendi(true);
    if (yerelHata || susturuldu || sinirDoldu) {
      if (sinirDoldu) setHata(`Bugün en fazla ${GUNLUK_ONERI} soru önerebilirsin. Yarın yeniden deneyebilirsin.`);
      return;
    }
    setMesgul(true);
    setHata(null);
    const r = await api.uye.oner(g);
    setMesgul(false);
    if (!r.ok) return setHata(r.hata.error);
    setG({ ...BOS, topicId: g.topicId, type: g.type, showName: g.showName });
    setDenendi(false);
    setDokunuldu({});
    bildir("Önerin alındı! Yönetici incelediğinde aşağıdan görebilirsin.", "ok");
    void listele();
  };

  const eksikSayisi = Object.keys(alanHatalari).length;

  return (
    <div className="oner-sayfa">
      <div className="oner-baslik-satir">
        <div>
          <h1 className="sayfa-h1">Soru öner</h1>
          <p className="oner-giris">
            Aklına gelen bir soruyu paylaş. Yönetici inceler; uygun bulursa düzenleyip soru havuzuna ekler.
          </p>
        </div>
        <div className="gunluk-sinir" aria-label={`Günlük öneri hakkı: ${bugunSayisi} / ${GUNLUK_ONERI}`}>
          <div className="gunluk-sinir-ust">
            <span className={`gunluk-rozet${sinirDoldu ? " dolu" : ""}`}>
              Bugün {bugunSayisi} / {GUNLUK_ONERI}
            </span>
            <BilgiIpuclari etiket="Günlük öneri sınırı hakkında bilgi">
              Her gün en fazla {GUNLUK_ONERI} soru önerebilirsin. Önerin kabul edilip yayımlanırsa istersen altında kullanıcı
              adın görünür.
            </BilgiIpuclari>
          </div>
          <div className="gunluk-cubuk" aria-hidden="true">
            <span style={{ width: `${Math.min(100, (bugunSayisi / GUNLUK_ONERI) * 100)}%` }} />
          </div>
        </div>
      </div>

      <ol className="zaman-cizgisi oner-surec" aria-label="Öneri inceleme süreci">
        <li className="zaman-oge zaman-etkin">
          <span className="zaman-nokta" aria-hidden="true" />
          <span className="zaman-metin"><strong>1. Gönder</strong> · Formu doldurup önizle</span>
        </li>
        <li className="zaman-oge zaman-bekleyen">
          <span className="zaman-nokta" aria-hidden="true" />
          <span className="zaman-metin"><strong>2. İnceleme</strong> · Yönetici soruyu gözden geçirir</span>
        </li>
        <li className="zaman-oge zaman-bekleyen">
          <span className="zaman-nokta" aria-hidden="true" />
          <span className="zaman-metin"><strong>3. Karar</strong> · Havuzda yayımlanır ya da notla döner</span>
        </li>
      </ol>

      <div className="gorunum-secici-kap" data-tur="oner-gorunum">
        <SecimCubugu
          etiket="Görünüm"
          secenekler={GORUNUM_SECENEKLERI}
          deger={gorunum}
          onDegistir={setGorunum}
          ariaLabel="Yazma ve önizleme görünümü"
        />
      </div>

      <div className={`oner-duzen gorunum-${gorunum}`}>
        <form className="soru-form" onSubmit={gonder} noValidate>
          {susturuldu && (
            <p className="bad" role="alert">
              Hesabın şu an öneri gönderemiyor. Bir yanlışlık olduğunu düşünüyorsan{" "}
              <a href={tabanaEkle("/mesajlar")}>yöneticiye yaz</a>.
            </p>
          )}
          {sinirDoldu && (
            <p className="uyari" role="status">
              Bugünkü {GUNLUK_ONERI} öneri hakkını doldurdun. Yarın yeni soru önerebilirsin.
            </p>
          )}

          <div className="oner-konu">
            <Alan etiket="Konu" hata={goster("topicId")}>
              {(id) => (
                <select
                  id={id}
                  value={g.topicId}
                  onBlur={() => dokun("topicId")}
                  onChange={(e) => ayarla({ topicId: e.target.value })}
                >
                  {konular.map((k) => (
                    <option key={k.id} value={k.id}>
                      {PRATIK.uniteKisa}{k.week} · {k.title}
                    </option>
                  ))}
                </select>
              )}
            </Alan>
          </div>

          <div className="oner-tur-secici">
            <SecimCubugu
              etiket="Tür"
              secenekler={TUR_SECENEKLERI}
              deger={g.type}
              onDegistir={(t) => {
                setHata(null);
                setG((eski) => turDegistir(eski, t));
              }}
              ariaLabel="Soru türü"
            />
          </div>

          <Alan
            etiket="Soru metni"
            sag={<KarakterSayaci uzunluk={g.prompt.length} sinir={METIN_SINIRI} />}
            hata={goster("prompt")}
          >
            {(id) => (
              <div onBlur={() => dokun("prompt")}>
                <MetinAlani
                  id={id}
                  rows={7}
                  maxLength={METIN_SINIRI}
                  value={g.prompt}
                  onChange={(v) => ayarla({ prompt: v })}
                />
              </div>
            )}
          </Alan>

          {g.type === "tf" && "value" in g.answer && (
            <fieldset className="cevap-alani">
              <legend>Doğru cevap</legend>
              <div className="tf-secenekler">
                {[true, false].map((v) => (
                  <label key={String(v)} className="onay">
                    <input
                      type="radio"
                      name="tf"
                      checked={(g.answer as { value: boolean }).value === v}
                      onChange={() => ayarla({ answer: { value: v } })}
                    />
                    {v ? "Doğru" : "Yanlış"}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {g.type === "mcq" && "index" in g.answer && (
            <fieldset className="cevap-alani">
              <legend>
                Şıklar ({g.choices.length} / {EN_COK_SIK} · doğru olanı işaretle)
              </legend>
              {g.choices.map((c, i) => {
                const harf = String.fromCharCode(65 + i);
                return (
                  <div key={i} className="sik-satiri">
                    <input
                      type="radio"
                      name="dogru"
                      aria-label={`${harf} şıkkı doğru`}
                      checked={dogruIndeks === i}
                      onChange={() => ayarla({ answer: { index: i } })}
                    />
                    <span className="choice-letter">{harf})</span>
                    <input
                      aria-label={`${harf} şıkkı`}
                      maxLength={SIK_SINIRI}
                      value={c}
                      onBlur={() => dokun("choices")}
                      onChange={(e) =>
                        ayarla({ choices: g.choices.map((x, j) => (j === i ? e.target.value : x)) })
                      }
                    />
                    {c.length > 350 && <KarakterSayaci uzunluk={c.length} sinir={SIK_SINIRI} />}
                    <button
                      type="button"
                      className="icon sik-sil"
                      aria-label={`${harf} şıkkını sil`}
                      title={g.choices.length <= EN_AZ_SIK ? `En az ${EN_AZ_SIK} şık olmalı` : `${harf} şıkkını sil`}
                      disabled={g.choices.length <= EN_AZ_SIK}
                      onClick={() => sikSil(i)}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
              <div className="sik-ekle-satir">
                {g.choices.length < EN_COK_SIK && (
                  <button type="button" className="il-dugme" onClick={sikEkle}>
                    + Şık ekle
                  </button>
                )}
                <span className="hint">{EN_AZ_SIK}–{EN_COK_SIK} şık ekleyebilirsin.</span>
              </div>
              {goster("choices") && <p className="alan-hata" role="alert">{goster("choices")}</p>}
              {sikUyarilari(g.choices, dogruIndeks).map((u) => (
                <p key={u} className="hint uyari">{u}</p>
              ))}
            </fieldset>
          )}

          {g.type === "fill" && (
            <fieldset className="cevap-alani">
              <legend>Boşlukların cevabı (kabul edilen yazımları | ile ayır)</legend>
              {blanks.map((b, i) => (
                <div key={i} className="sik-satiri">
                  <span className="choice-letter">Boşluk {i + 1}</span>
                  <input
                    className="mono"
                    aria-label={`Boşluk ${i + 1} cevabı`}
                    value={b.join(" | ")}
                    onBlur={() => dokun("blanks")}
                    onChange={(e) =>
                      ayarla({
                        answer: {
                          blanks: blanks.map((x, j) =>
                            j === i ? e.target.value.split("|").map((y) => y.trim()) : x,
                          ),
                        },
                      })
                    }
                  />
                  <button
                    type="button"
                    className="icon sik-sil"
                    aria-label={`Boşluk ${i + 1} sil`}
                    disabled={blanks.length <= 1}
                    onClick={() => ayarla({ answer: { blanks: blanks.filter((_, j) => j !== i) } })}
                  >
                    ✕
                  </button>
                </div>
              ))}
              {blanks.length < 6 && (
                <div className="sik-ekle-satir">
                  <button
                    type="button"
                    className="il-dugme"
                    onClick={() => ayarla({ answer: { blanks: [...blanks, [""]] } })}
                  >
                    + Boşluk ekle
                  </button>
                </div>
              )}
              {goster("blanks") && <p className="alan-hata" role="alert">{goster("blanks")}</p>}
              {blanks.length > 1 && (
                <p className="hint">
                  Hangi kutunun neyi sorduğunu metnin sonunda "Boşluk 1: S, Boşluk 2: CO" diye yaz; öğrenci bu adları
                  kutuların üstünde görür.
                </p>
              )}
            </fieldset>
          )}

          <Alan
            etiket={g.type === "code" ? "Beklenen davranış ya da çözüm fikri" : "Açıklama (cevaptan sonra görünür)"}
            sag={<KarakterSayaci uzunluk={g.explanation.length} sinir={METIN_SINIRI} />}
            hata={goster("explanation")}
          >
            {(id) => (
              <div onBlur={() => dokun("explanation")}>
                <MetinAlani
                  id={id}
                  rows={4}
                  maxLength={METIN_SINIRI}
                  value={g.explanation}
                  onChange={(v) => ayarla({ explanation: v })}
                />
              </div>
            )}
          </Alan>

          <label className="onay">
            <input
              type="checkbox"
              checked={g.showName}
              onChange={(e) => ayarla({ showName: e.target.checked })}
            />
            Soru yayımlanırsa altında "Öneren: @{me.username}" yazsın
          </label>

          <FormHatasi hata={hata} />
          {denendi && eksikSayisi > 0 && !hata && (
            <p className="form-hata" role="alert">
              Göndermeden önce yukarıdaki {eksikSayisi} eksik alanı tamamla.
            </p>
          )}

          <div className="form-dugmeler" data-tur="oner-gonder">
            <button
              className="il-dugme birincil"
              type="submit"
              disabled={mesgul || susturuldu || sinirDoldu}
            >
              {mesgul ? "Gönderiliyor…" : "Öneriyi gönder"}
            </button>
            {doluMu && (
              <button type="button" className="il-dugme" onClick={formuTemizle} disabled={mesgul}>
                Temizle
              </button>
            )}
          </div>
        </form>

        <aside className="onizleme" aria-label="Önizleme">
          <div className="panel-title" data-tur="oner-onizleme">ÖĞRENCİ ÖNİZLEMESİ</div>
          <SoruOnizleme
            type={g.type}
            prompt={g.prompt}
            choices={g.choices}
            dogruSik={"index" in g.answer ? g.answer.index : undefined}
            bosluk={blanks.length}
            explanation={g.explanation}
            aciklamaBasligi={g.type === "code" ? "Beklenen davranış" : "Cevaptan sonra görünen açıklama"}
            ust={<span className="tag">{TUR_ADI[g.type]}</span>}
          />
        </aside>
      </div>

      <section className="onerilerim">
        <h2 data-tur="onerilerim">
          Önerilerim{oneriler && oneriler.length > 0 ? ` (${oneriler.length})` : ""}
        </h2>
        {oneriler === null ? (
          <Iskelet satir={3} />
        ) : oneriler.length === 0 ? (
          <BosDurum
            baslik="Henüz bir öneri göndermedin"
            aciklama="Yukarıdaki formu doldurup ilk sorunu önerebilirsin. Gönderdiklerin burada durum çizgisiyle listelenir."
          />
        ) : (
          <ul className="oneri-listesi">
            {oneriler.map((o) => (
              <li key={o.id} className={o.unread ? "yeni" : undefined}>
                <div className="oneri-ust">
                  <span className={`tag durum-${o.status}`}>{DURUM_ADI[o.status]}</span>
                  <span className="tag">{TUR_ADI[o.type]}</span>
                  <span className="hint">{o.topicTitle} · {tarih(o.createdAt)}</span>
                  {o.unread && <span className="tag yeni-rozet">yeni</span>}
                </div>
                <div className="oneri-metni">
                  {inline(o.prompt.replace(/```[\s\S]*?```/g, "[kod]").slice(0, 200))}
                </div>
                <OneriZamanCizgisi o={o} />
                {o.adminNote && (
                  <div className="oneri-not">
                    <strong>Yöneticinin notu</strong>
                    <Markdown text={o.adminNote} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <Bildirim mesaj={bildirim} onKapat={() => setBildirim(null)} />
    </div>
  );
}
