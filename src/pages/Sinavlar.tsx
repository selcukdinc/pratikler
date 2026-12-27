// /sinavlar: akademisyenin bu pratikteki sınavları. Yeni sınav, kopyalama ve silme.
// Sınavlar sunucuda saklanır; başka cihazdan girince aynı liste görünür.

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { href, navigate, tabanaEkle } from "../lib/router";
import { useOturum } from "../lib/oturum";
import { PRATIK, pratikBaglantisi } from "../lib/pratik";
import { alanDisiAkademisyen, sinavYetkisi } from "../lib/yetki";
import { pratikBul } from "../../icerik/index";
import { FormHatasi } from "../components/Form";
import { Iskelet } from "../components/Iskelet";
import { havuzBaglantisi } from "../lib/havuz";
import type { HavuzOzeti, SinavOzeti } from "../../shared/sinav";

const tarih = (ms: number) => new Date(ms).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });


export function Sinavlar() {
  const { me, yuklendi } = useOturum();
  const [liste, setListe] = useState<SinavOzeti[] | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const [mesgul, setMesgul] = useState(false);
  const [havuzlar, setHavuzlar] = useState<HavuzOzeti[]>([]);
  const yetkili = sinavYetkisi(me);

  const yukle = () => {
    api.havuz.liste().then(setHavuzlar, () => setHavuzlar([]));
    return api.sinav.liste().then(setListe, (e) => setHata(String(e)));
  };
  useEffect(() => {
    if (yetkili) void yukle();
  }, [yetkili]);

  if (!yuklendi) return <Iskelet />;
  if (!yetkili && alanDisiAkademisyen(me)) {
    // Akademisyen ama bu ders alanında değil: alanlarını göster
    const alanlar = (me?.alanlar ?? []).flatMap((a) => pratikBul(a) ?? []);
    return (
      <div className="sinavlar">
        <h1 className="sayfa-h1">Sınav hazırla</h1>
        <p>
          {PRATIK.ad} senin alanında değil; burada sınav hazırlayamaz ve soru havuzu açamazsın.
          Bu dersin alanlarına eklenmesini istiyorsan <a href={tabanaEkle("/mesajlar")}>yöneticiye yaz</a>.
        </p>
        {alanlar.length > 0 ? (
          <>
            <p>Sınav hazırlayabildiğin dersler:</p>
            <ul>{alanlar.map((p) => <li key={p.id}><a href={pratikBaglantisi(p, "/sinavlar")}>{p.ad}</a></li>)}</ul>
          </>
        ) : (
          <p className="soluk">Hesabına henüz bir alan atanmamış.</p>
        )}
      </div>
    );
  }
  if (!yetkili) {
    return (
      <div className="sinavlar">
        <h1 className="sayfa-h1">Sınav hazırla</h1>
        <p>
          Bu bölüm öğretim üyeleri içindir: sitedeki sorulardan seçip kendi sınav kağıdını hazırlar, PDF olarak indirirsin.
          Akademisyen hesabı için <a href={tabanaEkle("/mesajlar")}>yöneticiye yaz</a>.
        </p>
      </div>
    );
  }

  const yeni = async (kopya?: string) => {
    setMesgul(true);
    const r = await api.sinav.yeni(kopya);
    setMesgul(false);
    if (!r.ok) return setHata(r.hata.error);
    navigate({ page: "sinavlar", id: r.data.id });
  };
  const sil = async (s: SinavOzeti) => {
    if (!confirm(`"${s.ad}" silinsin mi? Bu geri alınamaz.`)) return;
    const r = await api.sinav.sil(s.id);
    if (!r.ok) return setHata(r.hata.error);
    void yukle();
  };

  return (
    <div className="sinavlar">
      <div className="sinavlar-ust">
        <div>
          <h1 className="sayfa-h1">Sınavlarım · {PRATIK.ad}</h1>
          <p className="soluk">Sorulardan seç, kağıdın üzerinde düzenle, PDF olarak indir. Değişiklikler kendiliğinden kaydedilir.</p>
        </div>
        <button className="primary" data-tur="sinav-yeni" onClick={() => yeni()} disabled={mesgul}>Yeni sınav</button>
      </div>
      <FormHatasi hata={hata} />
      {!liste ? <Iskelet satir={4} /> : liste.length === 0 ? (
        <div className="sinav-bos">
          <div className="sinav-ornek-kagit" aria-hidden="true">
            <div className="sinav-ornek-ust">
              <span>ÜNİVERSİTE · FAKÜLTE / BÖLÜM</span>
              <span>{PRATIK.ad} · Vize Sınavı</span>
            </div>
            <div className="sinav-ornek-kimlik">
              <span>Adı Soyadı: ________</span>
              <span>No: ______</span>
            </div>
            <ol className="sinav-ornek-sorular">
              <li>
                <span className="sinav-ornek-satir" />
                <span className="sinav-ornek-siklar">A) …  B) …  C) …  D) …</span>
              </li>
              <li>
                <span className="sinav-ornek-satir kisa" />
                <span className="sinav-ornek-siklar">A) …  B) …  C) …  D) …</span>
              </li>
            </ol>
          </div>
          <div className="sinav-bos-metin">
            <p>Henüz sınavın yok. Sorulardan seçip A/B grupları ve cevap anahtarıyla basıma hazır sınav kağıdı oluşturabilirsin.</p>
            <button className="primary" onClick={() => yeni()} disabled={mesgul}>Yeni sınav oluştur</button>
          </div>
        </div>
      ) : (
        <ul className="sinav-listesi">
          {liste.map((s) => (
            <li key={s.id} data-tur="sinav-satiri">
              <a href={href({ page: "sinavlar", id: s.id })}>
                <strong>{s.ad || "Adsız sınav"}</strong>
                <span className="soluk">{s.soruSayisi} soru · son değişiklik {tarih(s.guncellendi)}</span>
              </a>
              <span className="sinav-listesi-dugmeler">
                <button onClick={() => yeni(s.id)} disabled={mesgul}>Kopyala</button>
                <button onClick={() => sil(s)}>Sil</button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {havuzlar.length > 0 && (
        <section className="havuz-listesi">
          <h2>Öğrencilere açtığın soru havuzları</h2>
          <ul className="sinav-listesi">
            {havuzlar.map((h) => (
              <li key={h.kod}>
                <a href={href({ page: "havuz", kod: h.kod })}>
                  <strong>{h.ad}</strong>
                  <span className="soluk">{h.soruSayisi} soru · {havuzBaglantisi(h.kod)}</span>
                </a>
                <span className="sinav-listesi-dugmeler">
                  <button onClick={() => void navigator.clipboard?.writeText(havuzBaglantisi(h.kod))}>Bağlantıyı kopyala</button>
                  <button onClick={async () => {
                    if (!confirm(`"${h.ad}" havuzu kaldırılsın mı? Bağlantı artık açılmaz.`)) return;
                    const r = await api.havuz.sil(h.kod);
                    if (!r.ok) return setHata(r.hata.error);
                    void yukle();
                  }}>Kaldır</button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
