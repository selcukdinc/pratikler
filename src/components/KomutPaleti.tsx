// Hızlı geçiş (Command Palette): Cmd/Ctrl+K ya da üst çubuktaki düğmeyle açılır.
// Sıfır ek API isteği: yalnızca açılışta hazır olan pratikler, sayfalar, üniteler,
// deneyler, çıkmış sınavlar ve terimler arasında klavye/tıklamayla anında geçiş sağlar.

import { useEffect, useMemo, useRef, useState } from "react";
import { PRATIKLER, type PratikMeta } from "../../icerik/index";
import { dersAra, vurguParcalari } from "../lib/ders-arama";
import { SecimCubugu } from "./SecimCubugu";
import { PRATIK, PRATIK_YA_DA_KATALOG, pratikBaglantisi, uniteYazi } from "../lib/pratik";
import { OZELLIKLER } from "../lib/icerik";
import { DERSLER } from "../dersler";
import { DENEYLER } from "../lab/deneyler";
import { SINAVLAR } from "../cikmis/sinavlar";
import { href, navigate, type Route } from "../lib/router";

interface Oge {
  id: string;
  tur: "Pratik" | "Sayfa" | "Ünite" | "Sınav" | "Deney" | "Terim";
  // Hangi pratiğe ait: rozetin adı ve rengi
  p: PratikMeta;
  ad: string;
  alt?: string;
  digerAdlar?: string[];
  git: () => void;
}

type Kapsam = "hepsi" | "pratikler" | "bu";

const MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);

function ogeleriKur(): Oge[] {
  const acik = PRATIK_YA_DA_KATALOG ? PRATIK : null;
  const yayinda = PRATIKLER.filter((p) => p.yayinda !== false);
  const liste: Oge[] = yayinda.map((p) => ({
    id: `pratik-${p.id}`,
    tur: "Pratik",
    p,
    ad: p.ad,
    alt: p.digerAdlar.join(", "),
    digerAdlar: p.digerAdlar,
    git: () => (p.id === acik?.id ? navigate({ page: "pratik" }) : location.assign(pratikBaglantisi(p))),
  }));

  if (acik) {
    const ekle = (id: string, tur: Oge["tur"], ad: string, to: Route, alt?: string, digerAdlar?: string[]) =>
      liste.push({ id, tur, p: acik, ad, alt, digerAdlar, git: () => navigate(to) });

    ekle("sayfa-pratik", "Sayfa", "Karma test", { page: "pratik" }, "Karışık alıştırma");
    ekle("sayfa-ders", "Sayfa", "Konu anlatımları", { page: "ders" }, "Ünite listesi");
    ekle("sayfa-sorular", "Sayfa", "Soru havuzu", { page: "sorular" }, "Tüm sorular");
    if (OZELLIKLER.final) ekle("sayfa-final", "Sayfa", "Final çalışma", { page: "final" }, "Öncelik sırası");
    if (DENEYLER.length) ekle("sayfa-lab", "Sayfa", "Sanal Lab", { page: "lab" }, `${DENEYLER.length} deney`);
    if (SINAVLAR.length) ekle("sayfa-cikmis", "Sayfa", "Çıkmış sorular", { page: "cikmis" }, `${SINAVLAR.length} sınav`);
    if (OZELLIKLER.bilgiNotu) ekle("sayfa-bilgi", "Sayfa", "Bilgi notu", { page: "bilgi-notu" }, "Özet kağıt");
    if (OZELLIKLER.matstudio) ekle("sayfa-matstudio", "Sayfa", "MatStudio", { page: "matstudio" }, "Betik ortamı");
    if (OZELLIKLER.vhdl) ekle("sayfa-sim", "Sayfa", "Simülasyon alanı", { page: "simulasyon" }, "VHDL");
    if (OZELLIKLER.gitSandbox) ekle("sayfa-git", "Sayfa", "Git sandbox", { page: "sandbox" }, "Sanal Git");
    if (OZELLIKLER.mesajlasma) ekle("sayfa-mesajlasma", "Sayfa", "Mesajlaşma simülatörü", { page: "mesajlasma" });
    if (OZELLIKLER.sprint) ekle("sayfa-sprint", "Sayfa", "Sprint simülatörü", { page: "sprint" });
    if (OZELLIKLER.atolye) ekle("sayfa-atolye", "Sayfa", "Backlog Atölyesi", { page: "atolye" });
    ekle("sayfa-tekrar", "Sayfa", "Tekrar", { page: "tekrar" }, "Aralıklı tekrar");
    ekle("sayfa-ilerleme", "Sayfa", "İlerlemem", { page: "ilerleme" }, "İstatistikler ve takvim");
    ekle("sayfa-terimler", "Sayfa", "Terimler", { page: "terimler" }, `${acik.terimler.length} kavram`);
    for (const d of DERSLER) if (d.bolumler.length) ekle(`ders-${d.hafta}`, "Ünite", `${uniteYazi(d.hafta)}: ${d.baslik}`, { page: "ders", hafta: d.hafta }, d.ozet, d.bolumler.map((b) => b.baslik));
    for (const s of SINAVLAR) ekle(`cikmis-${s.id}`, "Sınav", s.ad, { page: "cikmis", sinav: s.id }, `${s.sorular.length} soru`);
    for (const d of DENEYLER) ekle(`lab-${d.id}`, "Deney", d.ad, { page: "lab", deney: d.id }, d.ozet);
    for (const t of acik.terimler) ekle(`terim-${t.tr}`, "Terim", t.tr, { page: "terimler" }, [t.en, t.aciklama].filter(Boolean).join(" · "));
  }

  // Dersi yüklü olmayan üniteler (öteki pratikler, anlatımı yazılmamış ünite) soru havuzunda açılır
  for (const p of yayinda)
    for (const u of p.uniteler) {
      if (p.id === acik?.id && DERSLER.some((d) => d.hafta === u.no && d.bolumler.length)) continue;
      liste.push({
        id: `unite-${p.id}-${u.no}`,
        tur: "Ünite",
        p,
        ad: u.baslik,
        alt: `${u.no}. ${p.uniteAdi} soruları`,
        git: () => (p.id === acik?.id ? navigate({ page: "sorular", hafta: u.no }) : location.assign(uniteAdresi(p, u.no))),
      });
    }
  return liste;
}

function uniteAdresi(p: PratikMeta, no: number) {
  const a = pratikBaglantisi(p, "/sorular");
  return `${a}${a.includes("?") ? "&" : "?"}hafta=${no}`;
}

function Vurgulu({ metin, sorgu }: { metin: string; sorgu: string }) {
  return <>{vurguParcalari(metin, sorgu).map((p, i) => (p.vurgu ? <mark key={i}>{p.metin}</mark> : p.metin))}</>;
}

export function KomutPaleti() {
  const [acik, setAcik] = useState(false);
  const [sorgu, setSorgu] = useState("");
  const [kapsam, setKapsam] = useState<Kapsam>("hepsi");
  const [secili, setSecili] = useState(0);
  const tetik = useRef<HTMLButtonElement>(null);
  const girdi = useRef<HTMLInputElement>(null);
  const listeRef = useRef<HTMLUListElement>(null);

  const tumOgeler = useMemo(ogeleriKur, []);

  const sonuclar = useMemo(() => {
    const havuz = tumOgeler.filter((o) => kapsam === "hepsi" || (kapsam === "pratikler" ? o.tur === "Pratik" : o.p.id === PRATIK.id && o.tur !== "Pratik"));
    if (sorgu.trim()) return dersAra(havuz.map((o) => ({ o, ad: o.ad, digerAdlar: o.digerAdlar, alan: `${o.p.ad} ${o.tur}`, aciklama: o.alt ?? "", uniteler: [] })), sorgu).slice(0, 30).map((x) => x.ders.o);
    if (kapsam !== "hepsi") return havuz;
    // Boş aramada: önce bu pratiğin sayfaları ve dersleri, sonra pratikler
    const burasi = havuz.filter((o) => PRATIK_YA_DA_KATALOG && o.p.id === PRATIK.id && (o.tur === "Sayfa" || o.tur === "Ünite")).slice(0, 8);
    return [...burasi, ...havuz.filter((o) => o.tur === "Pratik")];
  }, [sorgu, kapsam, tumOgeler]);

  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      // Mac'te Ctrl+K satır sonuna kadar siler, ona dokunulmaz; editörün kendi kısayolu da öne geçer
      if (!e.defaultPrevented && (MAC ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAcik((a) => !a);
      }
    };
    document.addEventListener("keydown", tus);
    return () => document.removeEventListener("keydown", tus);
  }, []);

  useEffect(() => {
    if (!acik) return;
    setSorgu("");
    setKapsam("hepsi");
    setSecili(0);
    requestAnimationFrame(() => girdi.current?.focus());
    return () => {
      requestAnimationFrame(() => tetik.current?.focus({ preventScroll: true }));
    };
  }, [acik]);

  useEffect(() => {
    setSecili(0);
  }, [sorgu, kapsam]);

  useEffect(() => {
    if (!acik) return;
    const el = listeRef.current?.querySelector<HTMLElement>("[aria-selected='true']");
    el?.scrollIntoView({ block: "nearest" });
  }, [secili, acik]);

  const kapat = () => setAcik(false);
  const calistir = (o: Oge | undefined) => {
    if (!o) return;
    kapat();
    o.git();
  };

  const tusYonet = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSecili((i) => (sonuclar.length ? (i + 1) % sonuclar.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSecili((i) => (sonuclar.length ? (i - 1 + sonuclar.length) % sonuclar.length : 0));
    } else if (e.key === "Enter" && e.target === girdi.current) {
      e.preventDefault();
      calistir(sonuclar[secili]);
    }
  };

  const etkinId = sonuclar[secili] ? `kp-${sonuclar[secili]!.id}` : undefined;

  return (
    <>
      <button
        ref={tetik}
        type="button"
        className="kp-tetik"
        onClick={() => setAcik(true)}
        aria-label={`Hızlı geçiş (${MAC ? "Command K" : "Ctrl K"})`}
        aria-haspopup="dialog"
        aria-expanded={acik}
        title={`Hızlı geçiş (${MAC ? "⌘K" : "Ctrl+K"})`}
      >
        <svg className="ikon" width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className="kp-tetik-metin">Hızlı geç</span>
        <kbd className="kp-kisayol" aria-hidden="true">{MAC ? "⌘K" : "Ctrl K"}</kbd>
      </button>

      {acik && (
        // showModal odağı pencerede tutar, Esc ile kapatır
        <dialog className="kp-perde" aria-label="Hızlı geçiş" ref={(d) => { if (d && !d.open) d.showModal(); }} onClose={kapat} onMouseDown={(e) => { if (e.target === e.currentTarget) kapat(); }}>
          <div className="kp-kutu" onKeyDown={tusYonet}>
            <div className="kp-ust">
              <svg className="ikon" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={girdi}
                type="search"
                className="kp-girdi"
                role="combobox"
                aria-expanded="true"
                aria-controls="kp-liste"
                aria-activedescendant={etkinId}
                aria-autocomplete="list"
                placeholder={kapsam === "pratikler" ? "Pratik ara…" : "Ünite, sayfa, terim ya da pratik ara…"}
                value={sorgu}
                onChange={(e) => setSorgu(e.target.value)}
              />
              <button type="button" className="kp-kapat" onClick={kapat} aria-label="Kapat">Esc</button>
            </div>

            <div className="kp-kapsam">
              <SecimCubugu
                etiket="Ara"
                ariaLabel="Nerede aransın"
                secenekler={[
                  { deger: "hepsi", etiket: "Her yerde" },
                  { deger: "pratikler", etiket: "Yalnız pratikler" },
                  ...(PRATIK_YA_DA_KATALOG ? [{ deger: "bu" as const, etiket: PRATIK.ad }] : []),
                ]}
                deger={kapsam}
                onDegistir={setKapsam}
              />
            </div>

            {sonuclar.length > 0 ? (
              <ul id="kp-liste" ref={listeRef} className="kp-liste" role="listbox" aria-label="Sonuçlar">
                {sonuclar.map((o, i) => (
                  <li
                    key={o.id}
                    id={`kp-${o.id}`}
                    role="option"
                    aria-selected={i === secili}
                    className={`kp-oge${i === secili ? " secili" : ""}`}
                    style={{ "--pratik": o.p.renk } as React.CSSProperties}
                    onMouseEnter={() => setSecili(i)}
                    onClick={() => calistir(o)}
                  >
                    {o.tur === "Pratik" && <img className="kp-logo" src={o.p.logo ?? "/favicon.svg"} alt="" width={28} height={28} />}
                    <span className="kp-oge-metin">
                      <span className="kp-oge-baslik"><Vurgulu metin={o.ad} sorgu={sorgu} /></span>
                      {o.alt && <span className="kp-oge-alt"><Vurgulu metin={o.alt} sorgu={sorgu} /></span>}
                    </span>
                    <span className="kp-oge-grup">{o.tur === "Pratik" ? "Pratik" : `${o.p.ad} · ${o.tur}`}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="kp-bos" role="status">
                "{sorgu.trim()}" için eşleşme yok.
                {PRATIK_YA_DA_KATALOG && (
                  <> <a href={href({ page: "sorular" })} onClick={kapat}>Soru havuzunda ara</a></>
                )}
              </p>
            )}

            <div className="kp-alt" aria-hidden="true">
              <span>↑↓ seç</span>
              <span>↵ aç</span>
              <span>Esc kapat</span>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
