// Hızlı geçiş (Command Palette): Cmd/Ctrl+K ya da üst çubuktaki düğmeyle açılır.
// Sıfır ek API isteği: yalnızca açılışta hazır olan pratikler, sayfalar, üniteler,
// deneyler, çıkmış sınavlar ve terimler arasında klavye/tıklamayla anında geçiş sağlar.

import { useEffect, useMemo, useRef, useState } from "react";
import { PRATIKLER } from "../../icerik/index";
import { PRATIK, PRATIK_YA_DA_KATALOG, pratikBaglantisi, uniteYazi } from "../lib/pratik";
import { OZELLIKLER } from "../lib/icerik";
import { DERSLER } from "../dersler";
import { DENEYLER } from "../lab/deneyler";
import { SINAVLAR } from "../cikmis/sinavlar";
import { href, navigate, type Route } from "../lib/router";

interface Oge {
  id: string;
  grup: string;
  baslik: string;
  alt?: string;
  anahtar: string;
  git: () => void;
}

// ı ile i aynı sayılır: "iupac" yazan "IUPAC"ı bulur
const sade = (s: string) => s.toLocaleLowerCase("tr").replaceAll("ı", "i");
const MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);

function ogeleriKur(): Oge[] {
  const liste: Oge[] = [];
  const ekleRota = (id: string, grup: string, baslik: string, to: Route, alt?: string) => {
    liste.push({
      id,
      grup,
      baslik,
      alt,
      anahtar: sade(`${baslik} ${alt ?? ""} ${grup}`),
      git: () => navigate(to),
    });
  };

  if (PRATIK_YA_DA_KATALOG) {
    ekleRota("sayfa-pratik", "Sayfalar", "Karma test", { page: "pratik" }, "Karışık alıştırma");
    ekleRota("sayfa-ders", "Sayfalar", "Konu anlatımları", { page: "ders" }, "Ünite listesi");
    ekleRota("sayfa-sorular", "Sayfalar", "Soru havuzu", { page: "sorular" }, "Tüm sorular");
    if (OZELLIKLER.final) ekleRota("sayfa-final", "Sayfalar", "Final çalışma", { page: "final" }, "Öncelik sırası");
    if (DENEYLER.length) ekleRota("sayfa-lab", "Sayfalar", "Sanal Lab", { page: "lab" }, `${DENEYLER.length} deney`);
    if (SINAVLAR.length) ekleRota("sayfa-cikmis", "Sayfalar", "Çıkmış sorular", { page: "cikmis" }, `${SINAVLAR.length} sınav`);
    if (OZELLIKLER.bilgiNotu) ekleRota("sayfa-bilgi", "Sayfalar", "Bilgi notu", { page: "bilgi-notu" }, "Özet kağıt");
    if (OZELLIKLER.matstudio) ekleRota("sayfa-matstudio", "Sayfalar", "MatStudio", { page: "matstudio" }, "Betik ortamı");
    if (OZELLIKLER.vhdl) ekleRota("sayfa-sim", "Sayfalar", "Simülasyon alanı", { page: "simulasyon" }, "VHDL");
    if (OZELLIKLER.gitSandbox) ekleRota("sayfa-git", "Sayfalar", "Git sandbox", { page: "sandbox" }, "Sanal Git");
    if (OZELLIKLER.mesajlasma) ekleRota("sayfa-mesajlasma", "Sayfalar", "Mesajlaşma simülatörü", { page: "mesajlasma" });
    if (OZELLIKLER.sprint) ekleRota("sayfa-sprint", "Sayfalar", "Sprint simülatörü", { page: "sprint" });
    if (OZELLIKLER.atolye) ekleRota("sayfa-atolye", "Sayfalar", "Backlog Atölyesi", { page: "atolye" });
    ekleRota("sayfa-tekrar", "Sayfalar", "Tekrar", { page: "tekrar" }, "Aralıklı tekrar");
    ekleRota("sayfa-ilerleme", "Sayfalar", "İlerlemem", { page: "ilerleme" }, "İstatistikler ve takvim");
    ekleRota("sayfa-terimler", "Sayfalar", "Terimler", { page: "terimler" }, `${PRATIK.terimler.length} kavram`);

    for (const d of DERSLER) {
      if (!d.bolumler.length) continue;
      ekleRota(`ders-${d.hafta}`, "Üniteler", `${uniteYazi(d.hafta)}: ${d.baslik}`, { page: "ders", hafta: d.hafta }, d.ozet);
    }
    for (const s of SINAVLAR) {
      ekleRota(`cikmis-${s.id}`, "Çıkmış sınavlar", s.ad, { page: "cikmis", sinav: s.id }, `${s.sorular.length} soru`);
    }
    for (const d of DENEYLER) {
      ekleRota(`lab-${d.id}`, "Sanal Lab", d.ad, { page: "lab", deney: d.id }, d.ozet);
    }
    for (const t of PRATIK.terimler) {
      liste.push({
        id: `terim-${t.tr}`,
        grup: "Terimler",
        baslik: t.tr,
        alt: t.en || t.aciklama,
        anahtar: sade(`${t.tr} ${t.en} ${t.aciklama ?? ""}`),
        git: () => navigate({ page: "terimler" }),
      });
    }
  }

  for (const p of PRATIKLER) {
    if (p.yayinda === false) continue;
    const url = pratikBaglantisi(p);
    liste.push({
      id: `pratik-${p.id}`,
      grup: "Pratikler",
      baslik: p.ad,
      alt: p.alt,
      anahtar: sade(`${p.ad} ${p.alt ?? ""} ${p.id} pratik ders`),
      git: () => {
        if (PRATIK_YA_DA_KATALOG && p.id === PRATIK.id) navigate({ page: "pratik" });
        else location.assign(url);
      },
    });
  }

  return liste;
}

export function KomutPaleti() {
  const [acik, setAcik] = useState(false);
  const [sorgu, setSorgu] = useState("");
  const [secili, setSecili] = useState(0);
  const tetik = useRef<HTMLButtonElement>(null);
  const girdi = useRef<HTMLInputElement>(null);
  const listeRef = useRef<HTMLUListElement>(null);

  const tumOgeler = useMemo(ogeleriKur, []);

  const sonuclar = useMemo(() => {
    const q = sade(sorgu.trim());
    if (!q) {
      // Boş aramada: önce bu pratiğin ana sayfaları, sonra ilk birkaç pratik
      const oncelik = tumOgeler.filter((o) => o.grup === "Sayfalar" || o.grup === "Üniteler").slice(0, 8);
      const pratikler = tumOgeler.filter((o) => o.grup === "Pratikler").slice(0, 6);
      return [...oncelik, ...pratikler];
    }
    const parcalar = q.split(/\s+/).filter(Boolean);
    return tumOgeler
      .filter((o) => parcalar.every((p) => o.anahtar.includes(p)))
      .slice(0, 20);
  }, [sorgu, tumOgeler]);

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
    setSecili(0);
    requestAnimationFrame(() => girdi.current?.focus());
    return () => {
      requestAnimationFrame(() => tetik.current?.focus({ preventScroll: true }));
    };
  }, [acik]);

  useEffect(() => {
    setSecili(0);
  }, [sorgu]);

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
                placeholder="Ünite, sayfa, terim ya da pratik ara…"
                value={sorgu}
                onChange={(e) => setSorgu(e.target.value)}
              />
              <button type="button" className="kp-kapat" onClick={kapat} aria-label="Kapat">Esc</button>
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
                    onMouseEnter={() => setSecili(i)}
                    onClick={() => calistir(o)}
                  >
                    <span className="kp-oge-metin">
                      <span className="kp-oge-baslik">{o.baslik}</span>
                      {o.alt && <span className="kp-oge-alt">{o.alt}</span>}
                    </span>
                    <span className="kp-oge-grup">{o.grup}</span>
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
