// Çatı sayfasının favori dersleri: sabitleme düğmesi, tutamaç ve sürükleyerek dizme.
// Fareyle ve parmakla tutamaçtan sürüklenir; klavyede tutamaçta boşluk alır, oklar taşır,
// boşluk bırakır, Escape vazgeçer. Her adım canlı bölgede (aria-live) okunur.

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { yerlestir, type Favoriler } from "../../shared/favori";
import { api } from "../lib/api";
import { useOturum, uye } from "../lib/oturum";

const BOS: Favoriler = { sabit: [], gizli: false };

// Favoriler oturumla gelir; değişiklik önce ekrana, sonra sırayla hesaba yazılır
export function useFavoriler() {
  const { me, setMe } = useOturum();
  const [hata, setHata] = useState("");
  const son = useRef(me);
  son.current = me;
  const kayitli = useRef<Favoriler | null>(null);
  const sira = useRef(Promise.resolve());
  const bekleyen = useRef(0);
  const favoriler = me?.favoriler ?? BOS;

  const degistir = (yeni: Favoriler) => {
    if (!me) return;
    if (bekleyen.current === 0) kayitli.current = favoriler;
    bekleyen.current++;
    setHata("");
    setMe({ ...me, favoriler: yeni });
    sira.current = sira.current.then(async () => {
      const r = await api.ayarlar.favoriler(yeni);
      bekleyen.current--;
      if (r.ok) kayitli.current = r.data;
      else {
        setHata(`Favorilerin kaydedilemedi. ${r.hata.error}`);
        // Arkada bekleyen kayıt yoksa ekran hesaptaki hâline döner
        if (bekleyen.current === 0 && son.current) setMe({ ...son.current, favoriler: kayitli.current ?? BOS });
      }
    });
  };
  return { acik: uye(me), favoriler, degistir, hata };
}

export interface Tasima {
  id: string;
  // Bırakılırsa dersin favorilerdeki sırası (0'dan); alanın dışındayken null
  yer: number | null;
  klavye: boolean;
  x: number;
  y: number;
}

const KENAR = 70;

export function useTasima({ liste, ad, birak }: { liste: string[]; ad: (id: string) => string; birak: (yeni: string[]) => void }) {
  // Bırakma alanı (favoriler bölümü); içindeki ul derslerin kendisidir
  const alan = useRef<HTMLElement>(null);
  const [tasima, setTasima] = useState<Tasima | null>(null);
  const [duyuru, setDuyuru] = useState("");
  const kaydirma = useRef(0);
  const konum = useRef({ x: 0, y: 0 });

  const yerBul = (id: string, x: number, y: number): number | null => {
    const r = alan.current?.getBoundingClientRect();
    if (!r || x < r.left - 40 || x > r.right + 40 || y < r.top - 24 || y > r.bottom + 24) return null;
    const ul = alan.current!.querySelector("ul");
    const els = [...(ul?.children ?? [])];
    if (!ul || els.length === 0) return 0;
    const tekSutun = getComputedStyle(ul).gridTemplateColumns.split(" ").length === 1;
    let enYakin = Infinity;
    let aralik = 0;
    els.forEach((el, i) => {
      const k = el.getBoundingClientRect();
      const ortaX = k.left + k.width / 2;
      const ortaY = k.top + k.height / 2;
      const d = Math.hypot(x - ortaX, (y - ortaY) * 2);
      if (d < enYakin) {
        enYakin = d;
        aralik = (tekSutun ? y < ortaY : x < ortaX) ? i : i + 1;
      }
    });
    const eski = liste.indexOf(id);
    return eski >= 0 && aralik > eski ? aralik - 1 : aralik;
  };

  const yeriSoyle = (yer: number | null) =>
    yer === null ? "Favorilerin dışında; bırakırsan yeri değişmez." : `${yer + 1}. sıra.`;
  const guncelle = (t: Tasima) => {
    if (t.yer !== tasima?.yer) setDuyuru(yeriSoyle(t.yer));
    setTasima(t);
  };
  const vazgec = () => {
    if (!tasima) return;
    setTasima(null);
    setDuyuru(`Vazgeçildi. ${ad(tasima.id)} yerinde kaldı.`);
  };
  const bitir = () => {
    if (!tasima) return;
    const { id, yer, klavye } = tasima;
    if (yer === null) return vazgec();
    setTasima(null);
    setDuyuru(`${ad(id)} favorilerde ${yer + 1}. sıraya bırakıldı.`);
    if (liste.indexOf(id) !== yer) birak(yerlestir(liste, id, yer));
    if (klavye) requestAnimationFrame(() => alan.current?.querySelector<HTMLElement>(`[data-ders="${id}"] .tutamac`)?.focus());
  };

  // Escape fareyle taşırken de vazgeçirir; kenara yaklaşınca sayfa kayar
  const guncel = useRef({ vazgec, guncelle, yerBul, tasima });
  guncel.current = { vazgec, guncelle, yerBul, tasima };
  const fareyle = tasima !== null && !tasima.klavye;
  useEffect(() => {
    if (!fareyle) return;
    const tus = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") guncel.current.vazgec(); };
    window.addEventListener("keydown", tus);
    let kare = requestAnimationFrame(function kay() {
      const kap = alan.current?.closest("main");
      if (kap && kaydirma.current) {
        kap.scrollBy({ top: kaydirma.current, behavior: "instant" });
        const { tasima: t, yerBul: bul, guncelle: yaz } = guncel.current;
        if (t) yaz({ ...t, yer: bul(t.id, konum.current.x, konum.current.y) });
      }
      kare = requestAnimationFrame(kay);
    });
    return () => {
      window.removeEventListener("keydown", tus);
      cancelAnimationFrame(kare);
      kaydirma.current = 0;
    };
  }, [fareyle]);

  const tutamac = (id: string) => ({
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      konum.current = { x: e.clientX, y: e.clientY };
      setTasima({ id, yer: yerBul(id, e.clientX, e.clientY), klavye: false, ...konum.current });
      setDuyuru(`${ad(id)} alındı.`);
    },
    onPointerMove: (e: PointerEvent<HTMLButtonElement>) => {
      if (!fareyle) return;
      konum.current = { x: e.clientX, y: e.clientY };
      const kap = alan.current?.closest("main")?.getBoundingClientRect();
      kaydirma.current = !kap ? 0 : e.clientY < kap.top + KENAR ? -10 : e.clientY > kap.bottom - KENAR ? 10 : 0;
      guncelle({ ...tasima!, ...konum.current, yer: yerBul(id, e.clientX, e.clientY) });
    },
    onPointerUp: () => { if (fareyle) bitir(); },
    onPointerCancel: () => { if (fareyle) vazgec(); },
    onBlur: () => { if (tasima?.klavye) vazgec(); },
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => {
      if (fareyle) return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (tasima) return bitir();
        const eski = liste.indexOf(id);
        const yer = eski >= 0 ? eski : liste.length;
        setTasima({ id, yer, klavye: true, x: 0, y: 0 });
        setDuyuru(`${ad(id)} alındı, ${yer + 1}. sıra. Ok tuşlarıyla taşı, boşlukla bırak, Escape ile vazgeç.`);
        return;
      }
      if (!tasima) return;
      const yon = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
      if (e.key === "Escape") vazgec();
      else if (yon) {
        const enSon = liste.includes(id) ? liste.length - 1 : liste.length;
        guncelle({ ...tasima, yer: Math.min(enSon, Math.max(0, tasima.yer! + yon)) });
      } else return;
      e.preventDefault();
    },
  });

  // Bırakma çizgisi: i'inci dersin önünde mi, sonuncunun ardında mı
  const cizgi = (i: number): string => {
    if (!tasima || tasima.yer === null) return "";
    const eski = liste.indexOf(tasima.id);
    if (eski === tasima.yer) return "";
    const aralik = eski >= 0 && tasima.yer > eski ? tasima.yer + 1 : tasima.yer;
    return aralik === i ? " birak-once" : aralik === liste.length && i === liste.length - 1 ? " birak-sonra" : "";
  };

  return { alan, tasima, duyuru, tutamac, cizgi };
}

export function Tutamac({ ad, alindi, ...olaylar }: { ad: string; alindi: boolean } & ReturnType<ReturnType<typeof useTasima>["tutamac"]>) {
  return (
    <button type="button" className="tutamac" aria-pressed={alindi} aria-label={`${ad}: sırasını değiştir`} title="Sürükleyerek taşı" {...olaylar}>
      <svg viewBox="0 0 12 18" width="12" height="18" aria-hidden="true" fill="currentColor">
        {[3, 9, 15].flatMap((y) => [3, 9].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />))}
      </svg>
    </button>
  );
}

export function SabitleDugmesi({ ad, sabit, degistir }: { ad: string; sabit: boolean; degistir: () => void }) {
  return (
    <button
      type="button" className="sabitle" aria-pressed={sabit} aria-label={`${ad}: favorilere sabitle`}
      title={sabit ? "Favorilerden çıkar" : "Favorilere sabitle"} onClick={degistir}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill={sabit ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M9 3h6l-1 6 4 4v2H6v-2l4-4z" />
        <path d="M12 15v6" />
      </svg>
    </button>
  );
}
