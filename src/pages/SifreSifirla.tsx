import { useRef, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { navigate, tabanaEkle } from "../lib/router";
import { useOturum } from "../lib/oturum";
import { KOD_HANE, parolaGucu } from "../../shared/hesap";
import { Alan, FormHatasi, KodAlani, ParolaGucuCubugu, useGeriSayim } from "../components/Form";
import { AdimCubugu } from "../components/AdimCubugu";

const SIFIRLA_ADIMLARI = ["Hesabı bul", "Yeni parola"] as const;

function YeniParola({ id, kimlik, tekrarSn }: { id: string; kimlik: string; tekrarSn: number }) {
  const { setMe } = useOturum();
  const [kodId, setKodId] = useState(id);
  const [kod, setKod] = useState("");
  const [parola, setParola] = useState("");
  const [tekrar, setTekrar] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const [kodHata, setKodHata] = useState<string | null>(null);
  const [bilgi, setBilgi] = useState<string | null>(null);
  const [kalan, setKalan] = useGeriSayim(tekrarSn);
  const [gonderiliyor, setGonderiliyor] = useState(false);

  const kodRef = useRef<HTMLInputElement>(null);
  const parolaRef = useRef<HTMLInputElement>(null);
  const mesgulRef = useRef(false);

  const ilgili = [kimlik.split("@")[0] ?? ""];
  const parolaHazir = parolaGucu(parola, ilgili).seviye > 0 && parola === tekrar;
  const hazir = kod.length === KOD_HANE && parolaHazir;

  const dogrula = async (girilenKod: string) => {
    if (mesgulRef.current) return;
    if (girilenKod.length !== KOD_HANE) {
      setKodHata(`E-postana gelen ${KOD_HANE} haneli kodu yaz.`);
      kodRef.current?.focus();
      return;
    }
    if (!parolaHazir) {
      parolaRef.current?.focus();
      return;
    }
    mesgulRef.current = true;
    setGonderiliyor(true);
    setHata(null);
    setKodHata(null);
    const r = await api.hesap.sifreDogrula(kodId, girilenKod, parola);
    mesgulRef.current = false;
    setGonderiliyor(false);
    if (!r.ok) {
      if (r.hata.alan === "kod") {
        setKod("");
        kodRef.current?.focus();
        return setKodHata(r.hata.error);
      }
      return setHata(r.hata.error);
    }
    setMe(r.data);
    navigate("/sorular", { replace: true });
  };

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    void dogrula(kod);
  };

  const yeniden = async () => {
    setHata(null);
    const r = await api.hesap.sifreIste(kimlik);
    if (!r.ok) return setHata(r.hata.error);
    setKodId(r.data.id);
    setBilgi("Yeni kod gönderildi.");
    setKalan(r.data.tekrarSaniye);
  };

  return (
    <div className="hesap-sayfa">
      <form className="hesap-kart" onSubmit={gonder} noValidate>
        <AdimCubugu adimlar={SIFIRLA_ADIMLARI} etkin={1} ariaLabel="Parola sıfırlama adımları" />
        <h1 className="sayfa-h1">Yeni parola</h1>
        <p>
          Bu bilgilerle kayıtlı bir hesap varsa, doğrulanmış e-posta adresine {KOD_HANE} haneli bir kod gönderdik. Kod 15 dakika
          geçerli.
        </p>
        <KodAlani
          kod={kod}
          setKod={(v) => { setKod(v); if (kodHata) setKodHata(null); }}
          hata={kodHata}
          inputRef={kodRef}
          disabled={gonderiliyor}
          onTamamla={(k) => {
            if (parolaHazir) void dogrula(k);
            else parolaRef.current?.focus();
          }}
        />
        <Alan
          etiket="Yeni parola"
          type="password"
          inputRef={parolaRef}
          value={parola}
          onDeger={setParola}
          autoComplete="new-password"
          not={!parola ? "En az 10 karakter." : undefined}
        />
        <ParolaGucuCubugu parola={parola} ilgili={ilgili} />
        <Alan
          etiket="Yeni parola tekrarı"
          type="password"
          value={tekrar}
          onDeger={setTekrar}
          autoComplete="new-password"
          hata={tekrar && tekrar !== parola ? "Parolalar eşleşmiyor." : null}
        />
        {bilgi && <p className="hint" role="status" aria-live="polite">{bilgi}</p>}
        <FormHatasi hata={hata} />
        <div className="form-dugmeler" data-tur="form-gonder">
          <button className="il-dugme birincil" type="submit" disabled={!hazir || gonderiliyor}>
            {gonderiliyor ? "Kaydediliyor…" : "Parolayı değiştir"}
          </button>
          <button type="button" className="il-dugme" onClick={yeniden} disabled={kalan > 0}>
            {kalan > 0 ? `Yeniden gönder (${kalan} sn)` : "Kodu yeniden gönder"}
          </button>
        </div>
        <p className="hint">Parola değişince tüm cihazlardaki oturumların kapanır.</p>
      </form>
    </div>
  );
}

export function SifreSifirla() {
  const { epostaAcik, yuklendi } = useOturum();
  const [kimlik, setKimlik] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const [adim, setAdim] = useState<{ id: string; tekrar: number } | null>(null);
  const [gonderiliyor, setGonderiliyor] = useState(false);

  if (!yuklendi) return <p className="empty">Yükleniyor…</p>;
  if (!epostaAcik) {
    return (
      <div className="hesap-sayfa">
        <div className="hesap-kart">
          <h1 className="sayfa-h1">Parolamı unuttum</h1>
          <p className="uyari">Parola sıfırlama şu an kapalı, çünkü e-posta gönderimi henüz kurulmadı.</p>
        </div>
      </div>
    );
  }
  if (adim) return <YeniParola id={adim.id} kimlik={kimlik.trim().toLowerCase()} tekrarSn={adim.tekrar} />;

  const gonder = async (e: FormEvent) => {
    e.preventDefault();
    setGonderiliyor(true);
    setHata(null);
    const r = await api.hesap.sifreIste(kimlik.trim().toLowerCase());
    setGonderiliyor(false);
    if (!r.ok) return setHata(r.hata.error);
    setAdim({ id: r.data.id, tekrar: r.data.tekrarSaniye });
  };

  return (
    <div className="hesap-sayfa">
      <form className="hesap-kart" onSubmit={gonder} noValidate>
        <AdimCubugu adimlar={SIFIRLA_ADIMLARI} etkin={0} ariaLabel="Parola sıfırlama adımları" />
        <h1 className="sayfa-h1">Parolamı unuttum</h1>
        <p className="hint">Kullanıcı adını ya da kayıtlı e-posta adresini yaz; doğrulama kodu gönderelim.</p>
        <Alan etiket="Kullanıcı adı ya da e-posta" value={kimlik} onDeger={setKimlik} autoComplete="username" autoFocus />
        <FormHatasi hata={hata} />
        <div className="form-dugmeler" data-tur="form-gonder">
          <button className="il-dugme birincil" type="submit" disabled={!kimlik.trim() || gonderiliyor}>
            {gonderiliyor ? "Gönderiliyor…" : "Kod gönder"}
          </button>
          <a href={tabanaEkle("/giris")}>Girişe dön</a>
        </div>
      </form>
    </div>
  );
}
