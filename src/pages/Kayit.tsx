import { useEffect, useRef, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { navigate, tabanaEkle } from "../lib/router";
import { uye, useOturum } from "../lib/oturum";
import { KOD_HANE, epostaHatasi, kullaniciAdiHatasi, parolaGucu } from "../../shared/hesap";
import { Alan, FormHatasi, HesapFaydalari, KodAlani, ParolaGucuCubugu, useGeriSayim } from "../components/Form";
import { AdimCubugu } from "../components/AdimCubugu";

const KAYIT_ADIMLARI = ["Hesap bilgileri", "E-posta doğrulama"] as const;

function KodAdimi({ id, eposta, tekrar }: { id: string; eposta: string; tekrar: number }) {
  const { setMe } = useOturum();
  const [kod, setKod] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const [bilgi, setBilgi] = useState<string | null>(null);
  const [kalan, setKalan] = useGeriSayim(tekrar);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const kodRef = useRef<HTMLInputElement>(null);
  const mesgulRef = useRef(false);

  const dogrulaKod = async (girilen: string) => {
    if (mesgulRef.current) return;
    if (girilen.length !== KOD_HANE) {
      setHata(`E-postana gelen ${KOD_HANE} haneli kodu yaz.`);
      kodRef.current?.focus();
      return;
    }
    mesgulRef.current = true;
    setGonderiliyor(true);
    setHata(null);
    const r = await api.hesap.kayitDogrula(id, girilen);
    mesgulRef.current = false;
    setGonderiliyor(false);
    if (!r.ok) {
      setKod("");
      kodRef.current?.focus();
      return setHata(r.hata.error);
    }
    setMe(r.data);
    navigate(`/profil/${r.data.username}`, { replace: true });
  };

  const dogrula = (e: FormEvent) => {
    e.preventDefault();
    void dogrulaKod(kod);
  };

  const yeniden = async () => {
    setHata(null);
    const r = await api.hesap.kayitYeniden(id);
    if (!r.ok) return setHata(r.hata.error);
    setBilgi("Yeni kod gönderildi.");
    setKalan(r.data.tekrarSaniye);
  };

  return (
    <div className="hesap-sayfa">
      <form className="hesap-kart" onSubmit={dogrula} noValidate>
        <AdimCubugu adimlar={KAYIT_ADIMLARI} etkin={1} ariaLabel="Kayıt adımları" />
        <h1 className="sayfa-h1">E-postanı doğrula</h1>
        <p>
          <strong>{eposta}</strong> adresine {KOD_HANE} haneli bir kod gönderdik. Kod 15 dakika geçerli.
        </p>
        <KodAlani
          kod={kod}
          setKod={(v) => { setKod(v); if (hata) setHata(null); }}
          hata={hata}
          inputRef={kodRef}
          disabled={gonderiliyor}
          onTamamla={(k) => void dogrulaKod(k)}
        />
        {bilgi && <p className="hint" role="status" aria-live="polite">{bilgi}</p>}
        <div className="form-dugmeler" data-tur="form-gonder">
          <button className="il-dugme birincil" type="submit" disabled={gonderiliyor}>
            {gonderiliyor ? "Kontrol ediliyor…" : "Hesabı aç"}
          </button>
          <button type="button" className="il-dugme" onClick={yeniden} disabled={kalan > 0}>
            {kalan > 0 ? `Yeniden gönder (${kalan} sn)` : "Kodu yeniden gönder"}
          </button>
        </div>
        <p className="hint">E-posta gelmediyse gereksiz (spam) klasörüne de bak.</p>
      </form>
    </div>
  );
}

export function Kayit() {
  const { me, epostaAcik, yuklendi } = useOturum();
  const [ad, setAd] = useState("");
  const [parola, setParola] = useState("");
  const [tekrar, setTekrar] = useState("");
  const [eposta, setEposta] = useState("");
  const [adDurumu, setAdDurumu] = useState<{ ad: string; sebep: string | null } | null>(null);
  const [alanHata, setAlanHata] = useState<Record<string, string>>({});
  const [hata, setHata] = useState<string | null>(null);
  const [kodAdimi, setKodAdimi] = useState<{ id: string; tekrar: number } | null>(null);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [dokunuldu, setDokunuldu] = useState<Record<string, boolean>>({});

  const adRef = useRef<HTMLInputElement>(null);
  const parolaRef = useRef<HTMLInputElement>(null);
  const tekrarRef = useRef<HTMLInputElement>(null);
  const epostaRef = useRef<HTMLInputElement>(null);

  const adK = ad.trim().toLowerCase();
  const yerelAdHata = adK ? kullaniciAdiHatasi(adK) : null;

  // Kullanıcı adı yazılırken uygunluğu sorulur (yazmayı bıraktıktan kısa süre sonra)
  useEffect(() => {
    if (!adK || yerelAdHata) return;
    const t = setTimeout(() => {
      api.hesap.adUygun(adK).then(
        (r) => setAdDurumu({ ad: adK, sebep: r.sebep }),
        () => setAdDurumu(null),
      );
    }, 350);
    return () => clearTimeout(t);
  }, [adK, yerelAdHata]);

  if (!yuklendi) return <p className="empty">Yükleniyor…</p>;
  if (uye(me)) {
    return (
      <div className="hesap-sayfa">
        <div className="hesap-kart">
          <h1 className="sayfa-h1">Kayıt ol</h1>
          <p>
            Zaten <strong>{me.username}</strong> olarak giriş yaptın.
          </p>
          <div className="form-dugmeler">
            <a className="il-dugme birincil" href={tabanaEkle("/")}>Devam et</a>
          </div>
        </div>
      </div>
    );
  }
  if (!epostaAcik) {
    return (
      <div className="hesap-sayfa">
        <div className="hesap-kart">
          <h1 className="sayfa-h1">Kayıt ol</h1>
          <p className="uyari">
            Kayıt şu an kapalı, çünkü doğrulama e-postası gönderimi henüz kurulmadı. Soruları ve karma testi giriş
            yapmadan kullanabilirsin; ilerlemen bu tarayıcıda saklanır.
          </p>
          <div className="form-dugmeler" data-tur="form-gonder">
            <a className="il-dugme birincil" href={tabanaEkle("/")}>Hesapsız devam et</a>
            <a href={tabanaEkle("/giris")}>Hesabın varsa giriş yap</a>
          </div>
        </div>
        <HesapFaydalari />
      </div>
    );
  }
  if (kodAdimi) return <KodAdimi id={kodAdimi.id} eposta={eposta.trim().toLowerCase()} tekrar={kodAdimi.tekrar} />;

  const ilgili = [adK, eposta.split("@")[0] ?? ""];
  const adHata = yerelAdHata ?? (adDurumu?.ad === adK ? adDurumu.sebep : null) ?? alanHata.username ?? null;
  const adUygun = !!adK && !yerelAdHata && adDurumu?.ad === adK && !adDurumu.sebep;
  const guc = parolaGucu(parola, ilgili);
  const tekrarHata = (tekrar && tekrar !== parola ? "Parolalar eşleşmiyor." : null) ?? alanHata.tekrar ?? null;
  const epHata = (dokunuldu.email && eposta ? epostaHatasi(eposta.trim()) : null) ?? alanHata.email ?? null;

  const temizle = (k: string) => {
    if (alanHata[k]) setAlanHata((eski) => { const y = { ...eski }; delete y[k]; return y; });
  };

  const gonder = async (e: FormEvent) => {
    e.preventDefault();
    setHata(null);
    if (!adK) {
      setAlanHata({ username: "Kullanıcı adı yaz." });
      adRef.current?.focus();
      return;
    }
    if (yerelAdHata) {
      setAlanHata({ username: yerelAdHata });
      adRef.current?.focus();
      return;
    }
    if (adDurumu?.ad === adK && adDurumu.sebep) {
      setAlanHata({ username: adDurumu.sebep });
      adRef.current?.focus();
      return;
    }
    if (!parola) {
      setAlanHata({ password: "En az 10 karakterlik bir parola yaz." });
      parolaRef.current?.focus();
      return;
    }
    if (guc.seviye === 0) {
      setAlanHata({ password: guc.ipucu ?? "Daha güçlü bir parola seç." });
      parolaRef.current?.focus();
      return;
    }
    if (tekrar !== parola) {
      setAlanHata({ tekrar: "Parolalar eşleşmiyor." });
      tekrarRef.current?.focus();
      return;
    }
    if (!eposta.trim()) {
      setAlanHata({ email: "E-posta adresini yaz." });
      epostaRef.current?.focus();
      return;
    }
    const eh = epostaHatasi(eposta.trim());
    if (eh) {
      setAlanHata({ email: eh });
      epostaRef.current?.focus();
      return;
    }

    setAlanHata({});
    setGonderiliyor(true);
    const r = await api.hesap.kayit({ username: adK, password: parola, email: eposta.trim().toLowerCase() });
    setGonderiliyor(false);
    if (!r.ok) {
      if (r.hata.alan) {
        setAlanHata({ [r.hata.alan]: r.hata.error });
        if (r.hata.alan === "username") adRef.current?.focus();
        else if (r.hata.alan === "password") parolaRef.current?.focus();
        else if (r.hata.alan === "email") epostaRef.current?.focus();
      } else {
        setHata(r.hata.error);
      }
      return;
    }
    setKodAdimi({ id: r.data.id, tekrar: r.data.tekrarSaniye });
  };

  return (
    <div className="hesap-sayfa">
      <form className="hesap-kart" onSubmit={gonder} noValidate>
        <AdimCubugu adimlar={KAYIT_ADIMLARI} etkin={0} ariaLabel="Kayıt adımları" />
        <h1 className="sayfa-h1">Kayıt ol</h1>
        <p className="hint">Misafirken çözdüğün sorular yeni hesabına taşınır.</p>
        <Alan
          etiket="Kullanıcı adı"
          inputRef={adRef}
          value={ad}
          onDeger={(v) => { setAd(v.toLowerCase()); temizle("username"); }}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={20}
          hata={adHata}
          not={adUygun ? <span className="ok">Bu ad uygun.</span> : "3-20 karakter: a-z, 0-9 ve _"}
          autoFocus
        />
        <Alan
          etiket="Parola"
          type="password"
          inputRef={parolaRef}
          value={parola}
          onDeger={(v) => { setParola(v); temizle("password"); }}
          autoComplete="new-password"
          hata={alanHata.password}
          not={!parola ? "En az 10 karakter." : undefined}
        />
        <ParolaGucuCubugu parola={parola} ilgili={ilgili} />
        <Alan
          etiket="Parola tekrarı"
          type="password"
          inputRef={tekrarRef}
          value={tekrar}
          onDeger={(v) => { setTekrar(v); temizle("tekrar"); }}
          autoComplete="new-password"
          hata={tekrarHata}
        />
        <Alan
          etiket="E-posta"
          type="email"
          inputRef={epostaRef}
          value={eposta}
          onDeger={(v) => { setEposta(v); temizle("email"); }}
          onBlur={() => setDokunuldu({ ...dokunuldu, email: true })}
          autoComplete="email"
          hata={epHata}
          not="Sadece doğrulama ve parolanı unutursan kullanılır."
        />
        <FormHatasi hata={hata} />
        <div className="form-dugmeler" data-tur="form-gonder">
          <button className="il-dugme birincil" type="submit" disabled={gonderiliyor}>
            {gonderiliyor ? "Gönderiliyor…" : "Kayıt ol"}
          </button>
        </div>
        <p className="hint">
          Kayıt olarak <a href={tabanaEkle("/gizlilik")}>gizlilik metnini</a> okuduğunu kabul edersin. Zaten hesabın var mı?{" "}
          <a href={tabanaEkle("/giris")}>Giriş yap</a>
        </p>
      </form>
      <HesapFaydalari />
    </div>
  );
}
