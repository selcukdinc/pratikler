// /mesajlar: üyenin yöneticiyle yazışmaları. Yazışmalar önce gelir; "Yeni mesaj" düğmesi formu açar.

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { href, navigate, tabanaEkle } from "../lib/router";
import { uye, useOturum } from "../lib/oturum";
import { FormHatasi } from "../components/Form";
import { YazismaGorunumu, YazismaListesi } from "../components/Yazisma";
import { KONU_SINIRI, MESAJ_SINIRI, konuHatasi, mesajHatasi, type YazismaOzeti } from "../../shared/sosyal";

function YeniMesaj({ kapat }: { kapat: () => void }) {
  const [konu, setKonu] = useState("");
  const [metin, setMetin] = useState("");
  const [konuHata, setKonuHata] = useState<string | null>(null);
  const [metinHata, setMetinHata] = useState<string | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const [mesgul, setMesgul] = useState(false);
  const k = useId();
  const m = useId();
  const konuRef = useRef<HTMLInputElement>(null);
  const metinRef = useRef<HTMLTextAreaElement>(null);

  const gonder = async (e: FormEvent) => {
    e.preventDefault();
    setHata(null);
    const kh = konuHatasi(konu);
    if (kh) {
      setKonuHata(kh);
      setMetinHata(null);
      konuRef.current?.focus();
      return;
    }
    const mh = mesajHatasi(metin);
    if (mh) {
      setKonuHata(null);
      setMetinHata(mh);
      metinRef.current?.focus();
      return;
    }
    setKonuHata(null);
    setMetinHata(null);
    setMesgul(true);
    const r = await api.uye.yeniYazisma(konu, metin);
    setMesgul(false);
    if (!r.ok) return setHata(r.hata.error);
    navigate({ page: "mesajlar", id: r.data.id });
  };

  return (
    <form className="mesaj-form mesaj-yeni-kart" onSubmit={gonder} noValidate>
      <h2>Yöneticiye yaz</h2>
      <p className="hint">
        Bir soruyla ilgili itirazın, hesabınla ilgili bir sorun ya da önerin varsa buraya yaz. Cevap gelince bu sayfada ve
        menüde görünür; istersen <a href={tabanaEkle("/ayarlar")}>Ayarlar</a>'dan e-postayla da haber alabilirsin.
      </p>
      <label htmlFor={k}>Konu</label>
      <input
        id={k}
        ref={konuRef}
        maxLength={KONU_SINIRI}
        value={konu}
        aria-invalid={konuHata ? true : undefined}
        onChange={(e) => { setKonu(e.target.value); if (konuHata) setKonuHata(null); }}
        autoFocus
      />
      {konuHata && <div className="alan-hata" role="alert">{konuHata}</div>}
      <label htmlFor={m}>Mesaj</label>
      <textarea
        id={m}
        ref={metinRef}
        rows={6}
        maxLength={MESAJ_SINIRI}
        value={metin}
        aria-invalid={metinHata ? true : undefined}
        onChange={(e) => { setMetin(e.target.value); if (metinHata) setMetinHata(null); }}
      />
      {metinHata && <div className="alan-hata" role="alert">{metinHata}</div>}
      <FormHatasi hata={hata} />
      <div className="form-dugmeler">
        <button className="il-dugme birincil" type="submit" disabled={mesgul}>
          {mesgul ? "Gönderiliyor…" : "Gönder"}
        </button>
        <button type="button" className="il-dugme" onClick={kapat}>Vazgeç</button>
      </div>
    </form>
  );
}

export function Mesajlar({ id }: { id?: string }) {
  const { me, yuklendi } = useOturum();
  const [liste, setListe] = useState<YazismaOzeti[] | null>(null);
  const [formAcik, setFormAcik] = useState(false);
  const giris = uye(me);

  useEffect(() => {
    if (giris && !id) api.uye.yazismalar().then(setListe, () => setListe([]));
  }, [giris, id]);

  if (!yuklendi) return null;
  if (!giris) {
    return (
      <div className="hesap-sayfa">
        <div className="hesap-kart">
          <h1 className="sayfa-h1">Mesajlar</h1>
          <p>Yöneticiye yazmak için <a href={href({ page: "giris", sonra: "/mesajlar" })}>giriş yap</a>.</p>
        </div>
      </div>
    );
  }

  if (id) {
    return (
      <div className="mesajlar-sayfa">
        <h1 className="sayfa-h1">Mesajlar</h1>
        <YazismaGorunumu key={id} yukle={() => api.uye.yazisma(id)} gonder={(b) => api.uye.yaz(id, b)} geri="/mesajlar" />
      </div>
    );
  }

  const bos = liste !== null && liste.length === 0;

  return (
    <div className="mesajlar-sayfa">
      <div className="mesaj-ust-bar">
        <h1 className="sayfa-h1">Mesajlar</h1>
        <button
          type="button"
          className="il-dugme birincil"
          data-tur="mesaj-yaz"
          aria-expanded={formAcik}
          onClick={() => setFormAcik((x) => !x)}
        >
          {formAcik ? "Vazgeç" : "Yeni mesaj"}
        </button>
      </div>

      {formAcik && <YeniMesaj kapat={() => setFormAcik(false)} />}

      <section>
        <h2 data-tur="mesaj-liste">Yazışmalarım</h2>
        {bos && !formAcik ? (
          <div className="mesaj-bos">
            <p>Henüz bir yazışman yok.</p>
            <p className="hint">
              Bir soruda hata fark ettiysen, yeni bir ders önermek istiyorsan ya da hesabınla ilgili bir sorun varsa
              yöneticiye buradan yazabilirsin.
            </p>
            <button type="button" className="il-dugme birincil" onClick={() => setFormAcik(true)}>
              İlk mesajını yaz
            </button>
          </div>
        ) : (
          <YazismaListesi liste={liste} bag={(y) => href({ page: "mesajlar", id: y })} bos="Henüz bir yazışman yok." />
        )}
      </section>
    </div>
  );
}
