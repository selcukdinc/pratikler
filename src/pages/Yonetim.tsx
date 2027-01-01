// /yonetim: genel ayarlar, soru listesi, öneriler, mesajlar, kullanıcılar, ders şekilleri ve işlem kaydı

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { api } from "../lib/api";
import { href, navigate, type YonetimBolumu } from "../lib/router";
import { useOturum } from "../lib/oturum";
import { FormHatasi } from "../components/Form";
import { Markdown, inline } from "../components/Markdown";
import { YazismaGorunumu, YazismaListesi } from "../components/Yazisma";
import { SoruDuzenle } from "./SoruDuzenle";
import { GorselListesi } from "./GorselListesi";
import { SoruPanosu } from "../components/SoruPanosu";
import { SecimCubugu, type Secenek } from "../components/SecimCubugu";
import { BosDurum } from "../components/BosDurum";
import { Iskelet } from "../components/Iskelet";
import { SoruOnizleme } from "../components/SoruOnizleme";
import { Bildirim, type BildirimMesaji } from "../components/Bildirim";
import type { Topic } from "../../shared/api";
import type { PanelKayit, PanelKullanici, PanelOzet, PanelPratik, PanelSoru } from "../../shared/yonetim";
import { ClaudeIsleri } from "./YonetimClaude";
import { PRATIK, PRATIK_YA_DA_KATALOG, pratikBaglantisi } from "../lib/pratik";
import { PRATIKLER, pratikBul } from "../../icerik/index";
import type { PanelOneri, YazismaOzeti } from "../../shared/sosyal";

// Çatı adresinde (pratikler.) yalnızca pratiklerden bağımsız bölümler
const CATI_BOLUMLERI: [YonetimBolumu, string][] = [
  ["genel", "Pratikler"],
  ["oneriler", "Soru önerileri"],
  ["claude", "Claude"],
  ["mesajlar", "Mesajlar"],
  ["kullanicilar", "Kullanıcılar"],
  ["kayit", "İşlem kaydı"],
];

const PRATIK_BOLUMLERI: [YonetimBolumu, string][] = [
  ["genel", "Genel"],
  ["sorular", "Sorular"],
  ["oneriler", "Öneriler"],
  ["mesajlar", "Mesajlar"],
  ["kullanicilar", "Kullanıcılar"],
  ["gorseller", "Görseller"],
  ["kayit", "İşlem kaydı"],
];

const sayi = (n: number) => (n === 0 ? <span className="soluk">0</span> : n);

const zaman = (ms: number) =>
  new Date(ms).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function Genel() {
  const [o, setO] = useState<PanelOzet | null>(null);
  const [hafta, setHafta] = useState(1);
  const [duyuru, setDuyuru] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const [tamam, setTamam] = useState<string | null>(null);

  const yukle = () =>
    api.yonetim.ozet().then((r) => {
      setO(r);
      setHafta(r.currentWeek);
      setDuyuru(r.announcement);
    }, (e) => setHata(String(e)));
  useEffect(() => {
    void yukle();
  }, []);

  const kaydet = async (b: Parameters<typeof api.yonetim.ayarlar>[0], mesaj: string) => {
    setHata(null);
    setTamam(null);
    const r = await api.yonetim.ayarlar(b);
    if (!r.ok) return setHata(r.hata.error);
    setTamam(mesaj);
    void yukle();
  };

  if (!o) return hata ? <FormHatasi hata={hata} /> : <p className="empty">Yükleniyor…</p>;

  return (
    <div className="panel-genel">
      <section className="panel-durum" aria-label="Durum">
        <dl>
          <div><dt>Yayında soru</dt><dd>{o.soru.yayinda}</dd></div>
          <div><dt>Taslak</dt><dd>{o.soru.taslak}</dd></div>
          <div><dt>Tek tek gizlenmiş</dt><dd>{o.soru.gizli}</dd></div>
          <div><dt>Üye</dt><dd>{o.uye}</dd></div>
          <div><dt>Misafir</dt><dd>{o.misafir}</dd></div>
          <div><dt>Cevap denemesi</dt><dd>{o.deneme}</dd></div>
        </dl>
        {(o.bekleyenOneri > 0 || o.okunmamisMesaj > 0) ? (
          <p className="panel-bekleyen">
            Seni bekleyenler:{" "}
            {o.bekleyenOneri > 0 && <a href={href({ page: "yonetim", bolum: "oneriler" })}>{o.bekleyenOneri} soru önerisi</a>}
            {o.bekleyenOneri > 0 && o.okunmamisMesaj > 0 && " ve "}
            {o.okunmamisMesaj > 0 && <a href={href({ page: "yonetim", bolum: "mesajlar" })}>{o.okunmamisMesaj} okunmamış mesaj</a>}
          </p>
        ) : (
          <p className="panel-bekleyen soluk">Bekleyen öneri ya da okunmamış mesaj yok.</p>
        )}
      </section>

      <section className="ayar-bolum ayar-satirlari" aria-labelledby="ayarlar-baslik">
        <h3 id="ayarlar-baslik" data-tur="yonetim-ayarlar">Pratik ayarları</h3>

        <div className="ayar-satir">
          <div>
            <h4>Açık üniteler</h4>
            <p className="hint">Öğrenciler bu üniteye kadar olan soruları görür. Dönem ilerledikçe artır.</p>
          </div>
          <form
            className="satir-form"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              void kaydet({ currentWeek: hafta }, `Sorular artık ${hafta}. üniteye kadar açık.`);
            }}
          >
            <label>
              <span className="sr-only">Son açık ünite</span>
              <input type="number" min={1} max={14} value={hafta} onChange={(e) => setHafta(Number(e.target.value))} />
            </label>
            <button type="submit" disabled={hafta === o.currentWeek}>Kaydet</button>
          </form>
        </div>

        <div className="ayar-satir">
          <div>
            <h4>Orijinal sorular</h4>
            <p className="hint">
              Sunumlardan gelen {o.soru.orijinal} soru şu an{" "}
              <strong className={o.showOriginal ? "ok" : "bad"}>{o.showOriginal ? "görünüyor" : "gizli"}</strong>. Gizliyken
              listede, ilerlemede ve profillerde görünmez, cevaplanamaz; eski denemeler silinmez.
            </p>
          </div>
          <div>
            <button
              className={o.showOriginal ? "tehlike" : "primary"}
              onClick={() =>
                kaydet({ showOriginal: !o.showOriginal }, o.showOriginal ? "Orijinal sorular gizlendi." : "Orijinal sorular açıldı.")
              }
            >
              {o.showOriginal ? "Orijinal soruları gizle" : "Orijinal soruları göster"}
            </button>
          </div>
        </div>

        <form
          className="ayar-satir ayar-satir-genis"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void kaydet({ announcement: duyuru }, duyuru.trim() ? "Duyuru yayında." : "Duyuru kaldırıldı.");
          }}
        >
          <div>
            <h4><label htmlFor="duyuru">Duyuru şeridi</label></h4>
            <p className="hint">Sitenin üstünde herkese görünür; boş bırakılırsa şerit kalkar. `kod` ve **kalın** yazılabilir.</p>
          </div>
          <div className="duyuru-alani">
            <textarea id="duyuru" rows={2} maxLength={300} value={duyuru} onChange={(e) => setDuyuru(e.target.value)} placeholder="Örnek: Vize 14 Kasım'da; 1-3. üniteler." />
            {duyuru.trim() && <div className="duyuru-onizleme" aria-label="Önizleme"><Markdown text={duyuru} /></div>}
            <button type="submit" disabled={duyuru.trim() === o.announcement}>{duyuru.trim() ? "Duyuruyu yayınla" : "Duyuruyu kaldır"}</button>
          </div>
        </form>
      </section>

      <FormHatasi hata={hata} />
      {tamam && <p className="ok" role="status">{tamam}</p>}
    </div>
  );
}

// Bütün pratiklerin durumu yan yana (Faz 1). Sayılar bütün pratikleri kapsar;
// ayar ve soru düzenleme her pratiğin kendi panelinde yapılır.
function Pratikler() {
  const [liste, setListe] = useState<PanelPratik[] | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  useEffect(() => {
    api.yonetim.pratikler().then(setListe, (e) => setHata(String(e)));
  }, []);
  if (!liste) return hata ? <FormHatasi hata={hata} /> : <p className="empty">Yükleniyor…</p>;
  const toplam = (f: (p: PanelPratik) => number) => liste.reduce((a, p) => a + f(p), 0);
  const yayinda = liste.filter((p) => p.yayinda).length;
  // Bekleyen işi olan pratikler (öneri veya taslak) üstte
  const sirali = [...liste].sort(
    (a, b) =>
      Number(b.bekleyenOneri > 0 || b.taslak > 0) - Number(a.bekleyenOneri > 0 || a.taslak > 0) ||
      b.bekleyenOneri - a.bekleyenOneri ||
      b.taslak - a.taslak,
  );
  return (
    <div className="panel-genel panel-genis">
      <section className="panel-durum" aria-label="Bütün pratikler" data-tur="yonetim-ozet">
        <dl>
          <div><dt>Yayında pratik</dt><dd>{yayinda} / {liste.length}</dd></div>
          <div><dt>Açık soru</dt><dd>{toplam((p) => p.soru).toLocaleString("tr-TR")}</dd></div>
          <div><dt>Son 7 günde deneme</dt><dd>{toplam((p) => p.deneme7).toLocaleString("tr-TR")}</dd></div>
          <div><dt>Son 7 günde kişi</dt><dd>{toplam((p) => p.kisi7)}</dd></div>
          <div><dt>Bekleyen öneri</dt><dd>{toplam((p) => p.bekleyenOneri)}</dd></div>
        </dl>
        <p className="panel-bekleyen soluk">Ayarlar ve soru düzenleme her pratiğin kendi panelindedir; pratiğin adına basınca açılır.</p>
      </section>
      <div className="panel-tablo">
        <table className="tablo-kart">
          <thead>
            <tr>
              <th scope="col">Pratik</th>
              <th scope="col">Açık ünite</th>
              <th scope="col" className="sayi">Soru</th>
              <th scope="col" className="sayi">Taslak</th>
              <th scope="col" className="sayi">7 günde deneme</th>
              <th scope="col" className="sayi">7 günde kişi</th>
              <th scope="col" className="sayi">Toplam kişi</th>
              <th scope="col" className="sayi">Öneri</th>
            </tr>
          </thead>
          <tbody>
            {sirali.map((p) => {
              const meta = pratikBul(p.id)!;
              const ad = p.id === PRATIK_YA_DA_KATALOG?.id ? <strong>{p.ad}</strong> : <a href={pratikBaglantisi(meta, "/yonetim")}>{p.ad}</a>;
              return (
                <tr key={p.id}>
                  <th scope="row">
                    <span className="panel-pratik">
                      {meta.logo ? <img src={meta.logo} alt="" width={22} height={22} /> : <span className="panel-pratik-harf" aria-hidden="true">{p.ad.charAt(0)}</span>}
                      <span>
                        {ad}
                        <span className={`durum-hap ${p.yayinda ? "acik" : ""}`}>{p.yayinda ? "Yayında" : "Yayında değil"}</span>
                      </span>
                    </span>
                  </th>
                  <td data-etiket="Açık ünite">
                    <span className="unite-olcer" title={`${p.acikUnite} / ${p.uniteSayisi} ünite açık`}>
                      <span style={{ width: `${p.uniteSayisi ? (100 * p.acikUnite) / p.uniteSayisi : 0}%` }} />
                    </span>
                    <span className="unite-sayi">{p.acikUnite} / {p.uniteSayisi}</span>
                  </td>
                  <td className="sayi" data-etiket="Soru">{sayi(p.soru)}</td>
                  <td className="sayi" data-etiket="Taslak">{sayi(p.taslak)}</td>
                  <td className="sayi" data-etiket="7 günde deneme">{sayi(p.deneme7)}</td>
                  <td className="sayi" data-etiket="7 günde kişi">{sayi(p.kisi7)}</td>
                  <td className="sayi" data-etiket="Toplam kişi">{sayi(p.kisi)}</td>
                  <td className="sayi" data-etiket="Öneri">{p.bekleyenOneri > 0 ? <strong>{p.bekleyenOneri}</strong> : <span className="soluk">0</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const TUR = { tf: "D/Y", mcq: "Şıklı", fill: "Boşluk", num: "Sayısal", yaz: "Yazma", code: "Kod" } as const;

function SoruListesi() {
  const [konular, setKonular] = useState<Topic[]>([]);
  const [filtre, setFiltre] = useState({ konu: "", kaynak: "", durum: "", ara: "" });
  const [sorular, setSorular] = useState<PanelSoru[] | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const [siralama, setSiralama] = useState<"sira" | "oran">("sira");

  useEffect(() => {
    api.yonetim.konular().then(setKonular, () => {});
  }, []);

  const yukle = () => api.yonetim.sorular(filtre).then(setSorular, (e) => setHata(String(e)));
  useEffect(() => {
    const t = setTimeout(() => void yukle(), filtre.ara ? 300 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtre]);

  const durum = async (s: PanelSoru, b: { active?: boolean; status?: "draft" | "published" }) => {
    const r = await api.yonetim.soruDurum(s.id, b);
    if (!r.ok) return setHata(r.hata.error);
    void yukle();
  };

  const konuAdi = new Map(konular.map((k) => [k.id, k.title]));
  const oran = (s: PanelSoru) => (s.deneme ? s.dogru / s.deneme : 2);
  const liste = sorular && (siralama === "oran" ? [...sorular].sort((a, b) => oran(a) - oran(b)) : sorular);

  return (
    <div className="panel-sorular">
      <SoruPanosu durum={filtre.durum} durumSec={(durum) => setFiltre({ ...filtre, durum })} />
      <div className="filtreler">
        <select value={filtre.konu} onChange={(e) => setFiltre({ ...filtre, konu: e.target.value })} aria-label="Konu">
          <option value="">Tüm konular</option>
          {konular.map((k) => (
            <option key={k.id} value={k.id}>{PRATIK.uniteKisa}{k.week} · {k.title}</option>
          ))}
        </select>
        <select value={filtre.kaynak} onChange={(e) => setFiltre({ ...filtre, kaynak: e.target.value })} aria-label="Kaynak">
          <option value="">Orijinal ve türetilmiş</option>
          <option value="original">Orijinal</option>
          <option value="derived">Türetilmiş</option>
        </select>
        <select value={filtre.durum} onChange={(e) => setFiltre({ ...filtre, durum: e.target.value })} aria-label="Durum">
          <option value="">Her durum</option>
          <option value="yayinda">Yayında</option>
          <option value="taslak">Taslak</option>
          <option value="gizli">Gizlenmiş</option>
        </select>
        <input type="search" placeholder="Kimlik ya da metinde ara" value={filtre.ara} onChange={(e) => setFiltre({ ...filtre, ara: e.target.value })} />
        <select value={siralama} onChange={(e) => setSiralama(e.target.value as "sira" | "oran")} aria-label="Sıralama">
          <option value="sira">Hafta sırasıyla</option>
          <option value="oran">En çok yanlış yapılan önce</option>
        </select>
        <a className="buton primary" href={href({ page: "yonetim", bolum: "sorular", soru: "yeni" })}>+ Yeni soru</a>
      </div>
      <FormHatasi hata={hata} />
      {!liste ? (
        <p className="empty">Yükleniyor…</p>
      ) : (
        <>
          <p className="hint">{liste.length} soru</p>
          <div className="tablo-kap">
            <table className="panel-tablo tablo-kart">
              <thead>
                <tr>
                  <th>Soru</th>
                  <th>Tür</th>
                  <th>Deneme</th>
                  <th>Doğru</th>
                  <th>Durum</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {liste.map((s) => (
                  <tr key={s.id} className={s.status === "draft" || !s.active ? "soluk" : undefined}>
                    <td className="kart-baslik">
                      <a href={href({ page: "yonetim", bolum: "sorular", soru: s.id })} className="mono">{s.id}</a>
                      <span className={`tag tag-${s.source}`}>{s.source === "original" ? "Orijinal" : "Türetilmiş"}</span>
                      <span className="tag">{PRATIK.uniteKisa}{s.week}</span>
                      {s.updatedAt && <span className="tag" title="Panelde değiştirildi">panel</span>}
                      {s.yedek && <span className="tag" title="Soru listesinde görünmez, aralıklı tekrarda gelir">yedek</span>}
                      <div className="panel-ozet">{inline(s.prompt.replace(/```[\s\S]*?```/g, "[kod]").slice(0, 140))}</div>
                      <div className="hint">{konuAdi.get(s.topicId)}</div>
                    </td>
                    <td data-etiket="Tür">{TUR[s.type]}</td>
                    <td className="sayi" data-etiket="Deneme">{sayi(s.deneme)}</td>
                    <td className="sayi" data-etiket="Doğru">{s.deneme ? `%${Math.round((s.dogru / s.deneme) * 100)}` : <span className="soluk">-</span>}</td>
                    <td data-etiket="Durum">{s.status === "draft" ? "Taslak" : s.active ? "Yayında" : "Gizli"}</td>
                    <td className="islemler" data-etiket="İşlem">
                      {s.status === "draft" ? (
                        <button onClick={() => durum(s, { status: "published", active: true })}>Yayınla</button>
                      ) : (
                        <button onClick={() => durum(s, { active: !s.active })}>{s.active ? "Gizle" : "Göster"}</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function Kullanicilar() {
  const { me } = useOturum();
  const [ara, setAra] = useState("");
  const [liste, setListe] = useState<PanelKullanici[] | null>(null);
  const [hata, setHata] = useState<string | null>(null);

  const yukle = () => api.yonetim.kullanicilar(ara).then(setListe, (e) => setHata(String(e)));
  useEffect(() => {
    const t = setTimeout(() => void yukle(), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ara]);

  const rol = async (u: PanelKullanici, role: string) => {
    if (role === "admin" && !confirm(`${u.username} yönetici olsun mu? Panelde senin yapabildiğin her şeyi yapabilir.`)) return;
    const r = await api.yonetim.rol(u.id, role);
    if (!r.ok) return setHata(r.hata.error);
    void yukle();
  };

  const alanlariYaz = async (u: PanelKullanici, alanlar: string[]) => {
    const r = await api.yonetim.alanlar(u.id, alanlar);
    if (!r.ok) return setHata(r.hata.error);
    setListe((l) => l && l.map((x) => (x.id === u.id ? { ...x, alanlar: r.data.alanlar } : x)));
  };

  const sustur = async (u: PanelKullanici, gun: number) => {
    const ne = gun === 0 ? "susturması kalksın" : gun < 0 ? "kalıcı olarak susturulsun" : `${gun} gün susturulsun`;
    if (!confirm(`${u.username} ${ne} mu? Susturulan üye soru öneremez; yöneticiye yazmaya devam edebilir.`)) return;
    const r = await api.yonetim.sustur(u.id, gun);
    if (!r.ok) return setHata(r.hata.error);
    void yukle();
  };

  return (
    <div className="panel-sorular">
      <div className="filtreler">
        <input type="search" placeholder="Kullanıcı adı ya da e-posta" value={ara} onChange={(e) => setAra(e.target.value)} />
      </div>
      <FormHatasi hata={hata} />
      {!liste ? (
        <p className="empty">Yükleniyor…</p>
      ) : (
        <div className="tablo-kap">
          <table className="panel-tablo tablo-kart">
            <thead>
              <tr>
                <th>Kullanıcı</th>
                <th>E-posta</th>
                <th>Katıldı</th>
                <th>Deneme</th>
                <th>Rol</th>
                <th title="Akademisyen yalnızca alanındaki pratiklerde sınav hazırlar ve soru havuzu açar">Alanlar</th>
                <th>Öneri</th>
              </tr>
            </thead>
            <tbody>
              {liste.map((u) => (
                <tr key={u.id}>
                  <td className="kart-baslik">
                    <a href={href({ page: "profil", ad: u.username })}>{u.username}</a>
                    {u.publicProfile && <span className="tag">açık profil</span>}
                  </td>
                  <td data-etiket="E-posta">{u.email}</td>
                  <td data-etiket="Katıldı">{zaman(u.createdAt)}</td>
                  <td className="sayi" data-etiket="Deneme">{sayi(u.deneme)}</td>
                  <td data-etiket="Rol">
                    <select value={u.role} disabled={u.id === me?.id} onChange={(e) => rol(u, e.target.value)} aria-label={`${u.username} rolü`}>
                      <option value="user">Üye</option>
                      <option value="admin">Yönetici</option>
                      <option value="akademisyen">Akademisyen</option>
                    </select>
                  </td>
                  <td className="alanlar-hucre" data-etiket="Alanlar">
                    {u.role === "admin" ? (
                      <span className="soluk">Bütün pratikler</span>
                    ) : u.role === "akademisyen" ? (
                      <>
                        {u.alanlar.map((a) => (
                          <span key={a} className="tag alan-cipi">
                            {pratikBul(a)?.ad ?? a}
                            <button type="button" onClick={() => alanlariYaz(u, u.alanlar.filter((x) => x !== a))} aria-label={`${pratikBul(a)?.ad ?? a} alanını kaldır`} title="Alanı kaldır">✕</button>
                          </span>
                        ))}
                        {u.alanlar.length === 0 && <span className="ayar-uyari">Alanı yok: sınav hazırlayamaz</span>}
                        <select value="" onChange={(e) => e.target.value && alanlariYaz(u, [...u.alanlar, e.target.value])} aria-label={`${u.username} için alan ekle`}>
                          <option value="">+ Alan ekle</option>
                          {PRATIKLER.filter((p) => !u.alanlar.includes(p.id)).map((p) => <option key={p.id} value={p.id}>{p.ad}</option>)}
                        </select>
                      </>
                    ) : u.alanlar.length > 0 ? (
                      <span className="soluk" title="Rolü akademisyen olunca geçerli olur">{u.alanlar.map((a) => pratikBul(a)?.ad ?? a).join(", ")}</span>
                    ) : null}
                  </td>
                  <td className="islemler" data-etiket="Öneri">
                    {u.mutedUntil && u.mutedUntil > Date.now() ? (
                      <>
                        <span className="tag durum-rejected" title={u.mutedUntil > 253402300000000 ? undefined : zaman(u.mutedUntil)}>
                          {u.mutedUntil > 253402300000000 ? "kalıcı susturuldu" : `${zaman(u.mutedUntil)} tarihine kadar susturuldu`}
                        </span>
                        <button onClick={() => sustur(u, 0)}>Kaldır</button>
                      </>
                    ) : u.id === me?.id ? null : (
                      <>
                        <button onClick={() => sustur(u, 7)}>7 gün sustur</button>
                        <button onClick={() => sustur(u, -1)}>Kalıcı</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const EYLEM: Record<string, string> = {
  ayar: "Ayar değişti",
  "soru.ekle": "Soru eklendi",
  "soru.duzenle": "Soru düzenlendi",
  "soru.durum": "Soru durumu değişti",
  "kullanici.rol": "Rol değişti",
  "kullanici.alan": "Akademisyen alanı değişti",
  "kullanici.sustur": "Susturma değişti",
  "oneri.kabul": "Öneri kabul edildi",
  "oneri.red": "Öneri reddedildi",
  "mesaj.cevap": "Mesaja cevap verildi",
  "mesaj.durum": "Yazışma durumu değişti",
};


const ONERI_TURU = { tf: "Doğru / yanlış", mcq: "Çoktan seçmeli", fill: "Boşluk doldurma", code: "Kod yazma" } as const;
const ONERI_DURUMU = { pending: "Bekliyor", accepted: "Kabul edildi", rejected: "Reddedildi" } as const;
const NOT_SINIRI = 1000;

function PratikRozeti({ pratikId }: { pratikId: string }) {
  const meta = pratikBul(pratikId);
  const renk = meta?.renk ?? "var(--muted)";
  return (
    <span className="pratik-rozet" style={{ "--pratik-renk": renk } as React.CSSProperties}>
      <span className="pratik-nokta" aria-hidden="true" />
      <span>{meta?.ad ?? pratikId}</span>
    </span>
  );
}

function OneriInceleme({
  o,
  geriHref,
  onGeri,
  sonrakiEtiket,
  onSonraki,
  onKararSonrasi,
}: {
  o: PanelOneri;
  geriHref?: string;
  onGeri?: () => void;
  sonrakiEtiket?: string;
  onSonraki?: () => void;
  onKararSonrasi: (karar: "accepted" | "rejected", not: string) => void;
}) {
  const [not, setNot] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  const [mesgul, setMesgul] = useState(false);

  const karar = async (kabul: boolean) => {
    setMesgul(true);
    setHata(null);
    const r = kabul ? await api.yonetim.oneriKabul(o.id, not) : await api.yonetim.oneriRed(o.id, not);
    setMesgul(false);
    if (!r.ok) return setHata(r.hata.error);
    const soru = kabul ? (r.data as { questionId: string | null }).questionId : null;
    // Kabul edilen soru taslak olarak açılır; yönetici düzenleyip yayınlar
    // Çatı panelinden kabul edildiyse soru kendi pratiğinin panelinde açılır
    if (soru && !PRATIK_YA_DA_KATALOG) location.assign(pratikBaglantisi(pratikBul(o.pratik)!, `/yonetim/sorular/${soru}`));
    else if (soru) navigate({ page: "yonetim", bolum: "sorular", soru });
    else onKararSonrasi(kabul ? "accepted" : "rejected", not);
  };

  const a = o.answer as { value?: boolean; index?: number; blanks?: string[][] };
  const meta = pratikBul(o.pratik);
  const soruBaglantisi = o.questionId
    ? (!PRATIK_YA_DA_KATALOG && meta ? pratikBaglantisi(meta, `/yonetim/sorular/${o.questionId}`) : href({ page: "yonetim", bolum: "sorular", soru: o.questionId }))
    : null;
  const profilBaglantisi = o.username
    ? (!PRATIK_YA_DA_KATALOG && meta ? pratikBaglantisi(meta, `/profil/${encodeURIComponent(o.username)}`) : href({ page: "profil", ad: o.username }))
    : null;

  return (
    <div className="oneri-inceleme">
      <div className="oneri-inceleme-ust">
        {onGeri ? (
          <button type="button" className="il-dugme oneri-mobil-geri" onClick={onGeri}>← Öneri listesi</button>
        ) : geriHref ? (
          <a className="il-dugme" href={geriHref}>← Tüm öneriler</a>
        ) : null}
        {onSonraki && (
          <button type="button" className="il-dugme oneri-sonraki-btn" onClick={onSonraki}>
            {sonrakiEtiket ?? "Sonraki bekleyen →"}
          </button>
        )}
      </div>

      <div className="oneri-ust oneri-meta-satir">
        <PratikRozeti pratikId={o.pratik} />
        <span className={`tag durum-${o.status}`}>{ONERI_DURUMU[o.status]}</span>
        <span className="tag">{ONERI_TURU[o.type]}</span>
        <span className="hint">
          {profilBaglantisi && o.username ? <a href={profilBaglantisi}>@{o.username}</a> : "silinmiş hesap"} · {o.topicTitle} · {zaman(o.createdAt)}
          {o.showName ? " · adı görünsün istiyor" : " · adı görünmesin istiyor"}
        </span>
      </div>

      <div className="oneri-ogrenci-onizleme" aria-label="Öğrenci görünümü önizlemesi">
        <div className="panel-title">ÖĞRENCİ KARTI ÖNİZLEMESİ</div>
        <SoruOnizleme
          type={o.type}
          prompt={o.prompt}
          choices={o.choices}
          dogruSik={o.type === "mcq" ? a.index : undefined}
          bosluk={o.type === "fill" ? (a.blanks?.length ?? 0) : 0}
          explanation={o.explanation}
          aciklamaBasligi={o.type === "code" ? "Beklenen davranış ya da çözüm fikri" : "Cevaptan sonra görünen açıklama"}
          ust={
            <>
              <span className="tag">{ONERI_TURU[o.type]}</span>
              {o.type === "tf" && (
                <span className="tag durum-accepted">Doğru cevap: {a.value ? "Doğru" : "Yanlış"}</span>
              )}
            </>
          }
        />
        {o.type === "fill" && (a.blanks?.length ?? 0) > 0 && (
          <div className="oneri-cevap-kutusu">
            <strong>Kabul edilen boşluk cevapları</strong>
            <ol className="oneri-siklar">
              {(a.blanks ?? []).map((b, i) => (
                <li key={i}>Boşluk {i + 1}: <code>{b.join(" | ")}</code></li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {o.status === "pending" ? (
        <div className="oneri-karar">
          <div className="alan-baslik-satir">
            <label htmlFor={`not-${o.id}`}>Öneren kişiye not (isteğe bağlı)</label>
            <span className={`karakter-sayac ${not.length >= NOT_SINIRI ? "bad" : not.length >= NOT_SINIRI * 0.9 ? "uyari-yazi" : "hint"}`}>
              {not.length} / {NOT_SINIRI}
            </span>
          </div>
          <textarea
            id={`not-${o.id}`}
            rows={3}
            maxLength={NOT_SINIRI}
            placeholder="Kabul ya da ret gerekçesi, teşekkür veya düzeltme notu…"
            value={not}
            onChange={(e) => setNot(e.target.value)}
          />
          <FormHatasi hata={hata} />
          <div className="form-dugmeler">
            <button type="button" className="il-dugme birincil" disabled={mesgul} onClick={() => karar(true)}>
              {mesgul ? "İşleniyor…" : o.type === "code" ? "Kabul et" : "Kabul et ve taslak soru oluştur"}
            </button>
            <button type="button" className="il-dugme tehlike" disabled={mesgul} onClick={() => karar(false)}>
              Reddet
            </button>
          </div>
          {o.type === "code" && (
            <p className="hint">Kod soruları için sunucuda bir model yazmak gerekir; kabul etmek yalnızca öneriyi işaretler.</p>
          )}
        </div>
      ) : (
        <div className="oneri-karar-ozet">
          {o.decidedAt && <p className="hint">Karar tarihi: {zaman(o.decidedAt)}</p>}
          {o.adminNote && (
            <div className="oneri-not">
              <strong>İnceleme notu</strong>
              <Markdown text={o.adminNote} />
            </div>
          )}
          {soruBaglantisi && (
            <p className="oneri-soru-bag">
              <a className="il-dugme" href={soruBaglantisi}>Oluşturulan soruyu aç ({o.questionId})</a>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

type OneriDurumFiltre = "pending" | "accepted" | "rejected" | "";

function OneriListesi() {
  const [durum, setDurum] = useState<OneriDurumFiltre>("pending");
  const [pratikFiltre, setPratikFiltre] = useState<string>("");
  const [liste, setListe] = useState<PanelOneri[] | null>(null);
  const [seciliId, setSeciliId] = useState<string | null>(null);
  const [mobilDetay, setMobilDetay] = useState(false);
  const [bildirim, setBildirim] = useState<BildirimMesaji | null>(null);
  const bildirimId = useRef(1);

  const bildir = useCallback((metin: string, ton: BildirimMesaji["ton"] = "ok") => {
    bildirimId.current += 1;
    setBildirim({ id: bildirimId.current, metin, ton });
  }, []);

  const yukle = useCallback(() => {
    api.yonetim.oneriler("").then(setListe, () => setListe([]));
  }, []);

  useEffect(() => {
    void yukle();
  }, [yukle]);

  const durumSayilari = useMemo(() => {
    const s = { pending: 0, accepted: 0, rejected: 0, tumu: 0 };
    if (!liste) return s;
    for (const o of liste) {
      s.tumu += 1;
      s[o.status] += 1;
    }
    return s;
  }, [liste]);

  const durumSecenekleri: readonly Secenek<OneriDurumFiltre>[] = useMemo(
    () => [
      { deger: "pending", etiket: `Bekleyen (${durumSayilari.pending})` },
      { deger: "accepted", etiket: `Kabul (${durumSayilari.accepted})` },
      { deger: "rejected", etiket: `Red (${durumSayilari.rejected})` },
      { deger: "", etiket: `Tümü (${durumSayilari.tumu})` },
    ],
    [durumSayilari],
  );

  // Duruma göre süzülmüş liste (pratik çiplerindeki sayılar buna göre hesaplanır)
  const durumListesi = useMemo(
    () => (liste ? (durum ? liste.filter((o) => o.status === durum) : liste) : []),
    [liste, durum],
  );

  // Pratik çipleri: en çok önerisi olan pratik başta
  const pratikSayilari = useMemo(() => {
    const m = new Map<string, number>();
    for (const o of durumListesi) m.set(o.pratik, (m.get(o.pratik) ?? 0) + 1);
    if (pratikFiltre && !m.has(pratikFiltre)) m.set(pratikFiltre, 0);
    return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr"));
  }, [durumListesi, pratikFiltre]);

  const gorunen = useMemo(
    () => (pratikFiltre ? durumListesi.filter((o) => o.pratik === pratikFiltre) : durumListesi),
    [durumListesi, pratikFiltre],
  );

  // Liste değişince seçili öğe görünür değilse ilk öğeye geç
  useEffect(() => {
    if (!gorunen.length) {
      setSeciliId(null);
      setMobilDetay(false);
      return;
    }
    if (!seciliId || !gorunen.some((o) => o.id === seciliId)) {
      setSeciliId(gorunen[0]!.id);
    }
  }, [gorunen, seciliId]);

  const secili = gorunen.find((o) => o.id === seciliId) ?? gorunen[0] ?? null;

  const sonrakiBekleyen = useMemo(() => {
    if (!liste) return null;
    const bekleyenler = liste.filter((o) => o.status === "pending" && (!pratikFiltre || o.pratik === pratikFiltre));
    if (bekleyenler.length <= 1) return null;
    const i = bekleyenler.findIndex((o) => o.id === secili?.id);
    return bekleyenler[(i + 1) % bekleyenler.length] ?? null;
  }, [liste, pratikFiltre, secili?.id]);

  const kararSonrasi = (o: PanelOneri, karar: "accepted" | "rejected", not: string) => {
    setListe((eski) => {
      if (!eski) return eski;
      const guncel = eski.map((x) =>
        x.id === o.id ? { ...x, status: karar, adminNote: not.trim() || null, decidedAt: Date.now() } : x,
      );
      // Sıradaki bekleyen öneriyi otomatik seç
      const siradaki = guncel.find((x) => x.status === "pending" && x.id !== o.id && (!pratikFiltre || x.pratik === pratikFiltre));
      if (siradaki) setSeciliId(siradaki.id);
      return guncel;
    });
    bildir(karar === "accepted" ? "Öneri kabul edildi." : "Öneri reddedildi.", "ok");
  };

  const listeTus = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const hedef = e.key === "ArrowDown" ? (idx + 1) % gorunen.length : (idx - 1 + gorunen.length) % gorunen.length;
    setSeciliId(gorunen[hedef]!.id);
  };

  const cokluPratik = !PRATIK_YA_DA_KATALOG || pratikSayilari.length > 1;

  return (
    <div className="panel-sorular oneri-yonetim">
      <div className="oneri-suzgec-cubugu">
        <SecimCubugu
          etiket="Durum"
          secenekler={durumSecenekleri}
          deger={durum}
          onDegistir={(d) => {
            setDurum(d);
            setMobilDetay(false);
          }}
          ariaLabel="Öneri durumu"
        />

        {cokluPratik && liste && pratikSayilari.length > 0 && (
          <div className="secici-satir pratik-suzgec" role="group" aria-label="Pratiğe göre süz">
            <span className="secici-etiket">Pratik</span>
            <button
              type="button"
              className="cip"
              aria-pressed={pratikFiltre === ""}
              onClick={() => setPratikFiltre("")}
            >
              Tümü <span className="cip-sayi">{durumListesi.length}</span>
            </button>
            {pratikSayilari.map(([pid, n]) => {
              const meta = pratikBul(pid);
              return (
                <button
                  key={pid}
                  type="button"
                  className="cip pratik-cip"
                  aria-pressed={pratikFiltre === pid}
                  style={{ "--pratik-renk": meta?.renk ?? "var(--muted)" } as React.CSSProperties}
                  onClick={() => setPratikFiltre(pid === pratikFiltre ? "" : pid)}
                >
                  <span className="pratik-nokta" aria-hidden="true" />
                  <span>{meta?.ad ?? pid}</span>
                  <span className="cip-sayi">{n}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {liste === null ? (
        <Iskelet satir={5} />
      ) : gorunen.length === 0 ? (
        <BosDurum
          baslik={durum === "pending" ? "Bekleyen soru önerisi yok" : "Bu süzgeçlere uyan öneri yok"}
          aciklama={
            durum === "pending" && !pratikFiltre
              ? "Bütün öneriler incelenmiş. Geçmiş kararları görmek için üstten Tümü sekmesine geçebilirsin."
              : "Süzgeçleri temizleyerek tüm önerileri görebilirsin."
          }
          eylem={
            durum !== "" || pratikFiltre !== ""
              ? {
                  etiket: "Tüm önerileri göster",
                  onClick: () => {
                    setDurum("");
                    setPratikFiltre("");
                  },
                }
              : undefined
          }
          canli
        />
      ) : (
        <div className={`oneri-bolunmus${mobilDetay ? " mobil-detay" : ""}`}>
          <div className="oneri-sol" role="region" aria-label="Öneri listesi">
            <ul className="oneri-listesi oneri-secim-listesi">
              {gorunen.map((o, i) => {
                const aktif = secili?.id === o.id;
                return (
                  <li key={o.id} className={aktif ? "secili" : undefined}>
                    <button
                      type="button"
                      className="oneri-satir-btn"
                      aria-current={aktif ? "true" : undefined}
                      onClick={() => {
                        setSeciliId(o.id);
                        setMobilDetay(true);
                      }}
                      onKeyDown={(e) => listeTus(e, i)}
                    >
                      <div className="oneri-ust">
                        {cokluPratik && <PratikRozeti pratikId={o.pratik} />}
                        <span className={`tag durum-${o.status}`}>{ONERI_DURUMU[o.status]}</span>
                        <span className="tag">{ONERI_TURU[o.type]}</span>
                      </div>
                      <div className="oneri-metni">
                        {inline(o.prompt.replace(/```[\s\S]*?```/g, "[kod]").slice(0, 140))}
                      </div>
                      <div className="oneri-alt-bilgi hint">
                        @{o.username ?? "silinmiş"} · {o.topicTitle} · {zaman(o.createdAt)}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <section className="oneri-sag" aria-label="Seçili öneri incelemesi">
            {secili && (
              <OneriInceleme
                key={secili.id}
                o={secili}
                onGeri={() => setMobilDetay(false)}
                sonrakiEtiket={sonrakiBekleyen ? "Sonraki bekleyen →" : undefined}
                onSonraki={sonrakiBekleyen ? () => setSeciliId(sonrakiBekleyen.id) : undefined}
                onKararSonrasi={(k, n) => kararSonrasi(secili, k, n)}
              />
            )}
          </section>
        </div>
      )}

      <Bildirim mesaj={bildirim} onKapat={() => setBildirim(null)} />
    </div>
  );
}

function OneriDetay({ id }: { id: string }) {
  const [o, setO] = useState<PanelOneri | null>(null);
  const [yok, setYok] = useState(false);

  const yukle = useCallback(() => {
    api.yonetim.oneri(id).then(setO, () => setYok(true));
  }, [id]);

  useEffect(() => {
    void yukle();
  }, [yukle]);

  const geri = href({ page: "yonetim", bolum: "oneriler" });
  if (yok) {
    return (
      <BosDurum
        baslik="Öneri bulunamadı"
        aciklama="Bağlantı eski olabilir ya da öneri silinmiş olabilir."
        eylem={{ etiket: "Tüm önerilere dön", href: geri }}
      />
    );
  }
  if (!o) return <Iskelet satir={4} />;

  return (
    <div className="oneri-detay">
      <OneriInceleme key={o.id} o={o} geriHref={geri} onKararSonrasi={() => void yukle()} />
    </div>
  );
}

function PanelMesajlar({ id }: { id?: string }) {
  const [durum, setDurum] = useState("");
  const [liste, setListe] = useState<YazismaOzeti[] | null>(null);
  useEffect(() => {
    if (id) return;
    setListe(null);
    api.yonetim.yazismalar(durum).then(setListe, () => setListe([]));
  }, [durum, id]);

  const geri = href({ page: "yonetim", bolum: "mesajlar" });
  if (id) {
    return (
      <YazismaGorunumu key={id} panel geri={geri} yukle={() => api.yonetim.yazisma(id)}
        gonder={(b) => api.yonetim.cevapla(id, b)} durumDegistir={(s) => api.yonetim.yazismaDurum(id, s)} />
    );
  }
  return (
    <div className="panel-sorular">
      <div className="filtreler">
        <select value={durum} onChange={(e) => setDurum(e.target.value)} aria-label="Durum">
          <option value="">Hepsi</option>
          <option value="open">Açık</option>
          <option value="closed">Kapalı</option>
        </select>
      </div>
      <YazismaListesi liste={liste} bag={(y) => href({ page: "yonetim", bolum: "mesajlar", alt: y })} bos="Mesaj yok." />
    </div>
  );
}

function IslemKaydi() {
  const [liste, setListe] = useState<PanelKayit[] | null>(null);
  useEffect(() => {
    api.yonetim.kayit().then(setListe, () => setListe([]));
  }, []);
  if (!liste) return <p className="empty">Yükleniyor…</p>;
  if (!liste.length) return <p className="empty">Henüz bir işlem yok.</p>;
  return (
    <div className="tablo-kap panel-sorular">
      <table className="panel-tablo tablo-kart">
        <thead>
          <tr>
            <th>Zaman</th>
            <th>Kim</th>
            <th>İşlem</th>
            <th>Hedef</th>
            <th>Ayrıntı</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((k) => (
            <tr key={k.id}>
              <td className="kart-baslik">{zaman(k.createdAt)}</td>
              <td data-etiket="Kim">{k.username ?? "silinmiş"}</td>
              <td data-etiket="İşlem">{EYLEM[k.action] ?? k.action}</td>
              <td className="mono" data-etiket="Hedef">{k.target}</td>
              <td className="mono kucuk" data-etiket="Ayrıntı">{k.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Sekmelerdeki sayaçlar: bekleyen öneri ve okunmamış mesaj
function useSayaclar(acik: boolean, bolum: YonetimBolumu): Partial<Record<YonetimBolumu, number>> {
  const [s, setS] = useState<Partial<Record<YonetimBolumu, number>>>({});
  useEffect(() => {
    if (!acik) return;
    api.yonetim.sayac().then((o) => setS({ oneriler: o.oneri, mesajlar: o.mesaj }), () => {});
  }, [acik, bolum]);
  return s;
}

export function Yonetim({ bolum, soru, alt }: { bolum: YonetimBolumu; soru?: string; alt?: string }) {
  const { me, yuklendi } = useOturum();
  const sayac = useSayaclar(me?.role === "admin", bolum);
  if (!yuklendi) return <p className="empty">Yükleniyor…</p>;
  if (me?.kind !== "member") {
    return (
      <p className="empty">
        Yönetim paneli için <a href={href({ page: "giris", sonra: location.pathname })}>giriş yapmalısın</a>.
      </p>
    );
  }
  if (me.role !== "admin") return <p className="empty">Bu sayfa için yetkin yok.</p>;
  const cati = !PRATIK_YA_DA_KATALOG;
  if (cati && !CATI_BOLUMLERI.some(([b]) => b === bolum)) bolum = "genel";
  if (!cati && !PRATIK_BOLUMLERI.some(([b]) => b === bolum)) bolum = "genel";

  return (
    <div className="yonetim">
      {/* Pratik sitesinde başlığı kabuk gösterir; çatıda kabuk yok */}
      {cati && (
        <header className="yonetim-ust">
          <h1 className="sayfa-h1">Yönetim paneli</h1>
          <p>Bütün pratikler, hesaplar ve Claude işleri. Bir pratiğin ayarları ve soruları kendi panelindedir.</p>
        </header>
      )}
      <nav className="panel-sekmeler" data-tur="yonetim-sekmeler" aria-label="Yönetim bölümleri">
        {(cati ? CATI_BOLUMLERI : PRATIK_BOLUMLERI).map(([b, ad]) => (
          <a key={b} href={href({ page: "yonetim", bolum: b })} aria-current={bolum === b ? "page" : undefined}>
            {ad}
            {sayac[b] ? <span className="sayi-rozeti">{sayac[b]}</span> : null}
          </a>
        ))}
      </nav>
      {bolum === "genel" && (cati ? <Pratikler /> : <Genel />)}
      {bolum === "pratikler" && <Pratikler />}
      {bolum === "claude" && <ClaudeIsleri secili={alt} />}
      {bolum === "sorular" && (soru ? <SoruDuzenle id={soru} /> : <SoruListesi />)}
      {bolum === "oneriler" && (alt ? <OneriDetay id={alt} /> : <OneriListesi />)}
      {bolum === "mesajlar" && <PanelMesajlar id={alt} />}
      {bolum === "kullanicilar" && <Kullanicilar />}
      {bolum === "gorseller" && <GorselListesi />}
      {bolum === "kayit" && <IslemKaydi />}
    </div>
  );
}
