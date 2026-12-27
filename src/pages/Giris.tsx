import { useRef, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { navigate, tabanaEkle } from "../lib/router";
import { uye, useOturum } from "../lib/oturum";
import { Alan, FormHatasi, HesapFaydalari } from "../components/Form";

export function Giris({ sonra }: { sonra?: string }) {
  const { me, setMe, epostaAcik } = useOturum();
  const [kimlik, setKimlik] = useState("");
  const [parola, setParola] = useState("");
  const [alanHata, setAlanHata] = useState<{ kimlik?: string; parola?: string }>({});
  const [hata, setHata] = useState<string | null>(null);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const kimlikRef = useRef<HTMLInputElement>(null);
  const parolaRef = useRef<HTMLInputElement>(null);

  if (uye(me)) {
    return (
      <div className="hesap-sayfa">
        <div className="hesap-kart">
          <h1 className="sayfa-h1">Giriş</h1>
          <p>
            <strong>{me.username}</strong> olarak giriş yaptın.
          </p>
          <div className="form-dugmeler">
            <a className="il-dugme birincil" href={tabanaEkle("/sorular")}>Sorulara dön</a>
          </div>
        </div>
      </div>
    );
  }

  const gonder = async (e: FormEvent) => {
    e.preventDefault();
    setHata(null);
    if (!kimlik.trim()) {
      setAlanHata({ kimlik: "Kullanıcı adını ya da e-posta adresini yaz." });
      kimlikRef.current?.focus();
      return;
    }
    if (!parola) {
      setAlanHata({ parola: "Parolanı yaz." });
      parolaRef.current?.focus();
      return;
    }
    setAlanHata({});
    setGonderiliyor(true);
    const r = await api.hesap.giris(kimlik, parola);
    setGonderiliyor(false);
    if (!r.ok) return setHata(r.hata.error);
    setMe(r.data);
    navigate(sonra ?? "/sorular", { replace: true });
  };

  return (
    <div className="hesap-sayfa">
      <form className="hesap-kart" onSubmit={gonder} noValidate>
        <h1 className="sayfa-h1">Giriş</h1>
        <p className="hint">Giriş yapmadan da soruları çözebilirsin.</p>
        <Alan
          etiket="Kullanıcı adı ya da e-posta"
          inputRef={kimlikRef}
          value={kimlik}
          onDeger={(v) => { setKimlik(v); if (alanHata.kimlik) setAlanHata({}); }}
          hata={alanHata.kimlik}
          autoComplete="username"
          autoFocus
        />
        <Alan
          etiket="Parola"
          type="password"
          inputRef={parolaRef}
          value={parola}
          onDeger={(v) => { setParola(v); if (alanHata.parola) setAlanHata({}); }}
          hata={alanHata.parola}
          autoComplete="current-password"
        />
        <FormHatasi hata={hata} />
        <div className="form-dugmeler" data-tur="form-gonder">
          <button className="il-dugme birincil" type="submit" disabled={gonderiliyor}>
            {gonderiliyor ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
          {epostaAcik && <a href={tabanaEkle("/sifre-sifirla")}>Parolamı unuttum</a>}
        </div>
        {epostaAcik ? (
          <p className="hint">
            Hesabın yok mu? <a href={tabanaEkle("/kayit")}>Kayıt ol</a>
          </p>
        ) : (
          <p className="hint">
            Yeni kayıt şu an kapalı. <a href={tabanaEkle("/")}>Hesapsız devam et</a>
          </p>
        )}
      </form>
      <HesapFaydalari />
    </div>
  );
}
