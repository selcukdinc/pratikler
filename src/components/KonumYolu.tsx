// Konum yolu: Pratikler / FPGA / Konu anlatımları / 3. hafta. Her sayfada üst çubuktadır;
// "neredeyim" sorusunu cevaplar ve her basamağı bağlantıdır. Sekme başlığı da buradan gelir.

import { kademeBul, pratiginKademesi } from "../../icerik/index";
import { sinavBul } from "../cikmis/sinavlar";
import { dersBul } from "../dersler";
import { deneyBul } from "../lab/deneyler";
import { useAcilirMenu } from "../lib/acilirMenu";
import { PRATIK, PRATIK_YA_DA_KATALOG, SITE_ADI, catiBaglantisi, uniteYazi } from "../lib/pratik";
import { href, tabanaEkle, type AyarSekmesi, type Route, type YonetimBolumu } from "../lib/router";

export interface Basamak {
  ad: string;
  href?: string;
  // Dar ekranda yalnızca simgesi kalan basamaklar (çatı ve ders)
  logo?: string;
}

const SAYFA_ADI: Record<Route["page"], string> = {
  pratik: "Karma test", matstudio: "MatStudio", simulasyon: "Simülasyon alanı", sandbox: "Git sandbox", mesajlasma: "Mesajlaşma simülatörü",
  sprint: "Sprint simülatörü", atolye: "Backlog Atölyesi", lab: "Sanal Lab", cikmis: "Çıkmış sorular", sorular: "Soru havuzu",
  "bilgi-notu": "Bilgi notu", final: "Final çalışma", ders: "Konu anlatımları", ilerleme: "İlerlemem", tekrar: "Tekrar", hakkinda: "Hakkında",
  tanitim: "Nasıl kullanılır", sss: "S.S.S.", yenilikler: "Yenilikler", terimler: "Terimler", gizlilik: "Gizlilik", giris: "Giriş", kayit: "Kayıt",
  "sifre-sifirla": "Parola sıfırlama", profil: "Profil", ayarlar: "Ayarlar", oner: "Soru öner", mesajlar: "Mesajlar", yonetim: "Yönetim",
  sinavlar: "Sınav hazırla", havuz: "Hocanın soru havuzu", kademe: "Sınıf", bulunamadi: "Sayfa bulunamadı",
};
const YONETIM_ADI: Record<YonetimBolumu, string> = {
  genel: "Genel", pratikler: "Pratikler", claude: "Claude", sorular: "Sorular", oneriler: "Öneriler", mesajlar: "Mesajlar",
  kullanicilar: "Kullanıcılar", gorseller: "Görseller", kayit: "İşlem kaydı",
};
const SEKME_ADI: Record<AyarSekmesi, string> = { profil: "Genel", hesap: "Hesap", bildirimler: "Bildirimler", sil: "Hesabı sil" };

// Sayfanın altındaki basamak (3. hafta, bir deney, bir sınav...); yoksa undefined
function ayrinti(r: Route, konu?: string): string | undefined {
  switch (r.page) {
    case "ders": return r.hafta ? (dersBul(r.hafta)?.proje ? "Proje" : uniteYazi(r.hafta)) : undefined;
    case "sorular": return r.topic ? konu : r.hafta ? uniteYazi(r.hafta) : undefined;
    case "lab": return r.deney ? (deneyBul(r.deney)?.ad ?? "Deney") : undefined;
    case "cikmis": return r.sinav ? (sinavBul(r.sinav)?.ad ?? "Sınav") : undefined;
    case "profil": return r.ad;
    case "ayarlar": return r.sekme && SEKME_ADI[r.sekme];
    case "mesajlar": return r.id ? "Yazışma" : undefined;
    case "sinavlar": return r.id ? "Kağıt" : undefined;
    case "yonetim": return r.bolum === "genel" ? undefined : YONETIM_ADI[r.bolum];
    default: return undefined;
  }
}

export function yol(route: Route, konu?: string): Basamak[] {
  const b: Basamak[] = [{ ad: "Pratikler", href: PRATIK_YA_DA_KATALOG ? catiBaglantisi() : tabanaEkle("/"), logo: "/logolar/pratikler.svg" }];
  if (PRATIK_YA_DA_KATALOG) {
    const k = pratiginKademesi(PRATIK);
    if (k) b.push({ ad: k.ad, href: catiBaglantisi(`/${k.id}`) });
    b.push({ ad: k ? PRATIK.ad.replace(`${k.ad} `, "") : PRATIK.ad, href: tabanaEkle("/"), logo: PRATIK.logo });
  }
  if (route.page === "kademe") b.push({ ad: kademeBul(route.id)?.ad ?? "Sınıf" });
  // Çatıda tanınmayan adres katalogu açar (App.tsx CatiApp)
  else if (PRATIK_YA_DA_KATALOG || CATI_SAYFALARI.includes(route.page)) {
    const alt = ayrinti(route, konu);
    // Profilin üstünde bir liste sayfası yok
    b.push({ ad: SAYFA_ADI[route.page], href: route.page === "profil" ? undefined : tabanaEkle(`/${route.page}`) });
    if (alt) b.push({ ad: alt });
    if (route.page === "yonetim" && (route.soru ?? route.alt)) {
      b.at(-1)!.href = href({ page: "yonetim", bolum: route.bolum });
      b.push({ ad: route.soru ?? "Ayrıntı" });
    }
  }
  return b;
}
const CATI_SAYFALARI: Route["page"][] = ["giris", "kayit", "sifre-sifirla", "gizlilik", "ayarlar", "mesajlar", "yonetim", "bulunamadi"];

// "3. hafta · Konu anlatımları · FPGA Pratik"
export function sekmeBasligi(b: Basamak[]): string {
  const ic = b.slice(b.map((x) => !!x.logo).lastIndexOf(true) + 1).map((x) => x.ad);
  return [...ic.reverse(), SITE_ADI].join(" · ");
}

function Ad({ b }: { b: Basamak }) {
  return (
    <>
      {b.logo && <img src={b.logo} alt="" width={20} height={20} />}
      <span className="konum-ad">{b.ad}</span>
    </>
  );
}

export function KonumYolu({ basamaklar, route }: { basamaklar: Basamak[]; route: Route }) {
  const menu = useAcilirMenu(route);
  const son = basamaklar.length - 1;
  const ara = basamaklar.filter((b, i) => i < son && !b.logo);
  const sonLogo = basamaklar.map((b, i) => i < son && !!b.logo).lastIndexOf(true);
  return (
    <nav className="konum" aria-label="Konum yolu">
      <ol>
        {basamaklar.map((b, i) => {
          if (i === son) {
            return son === 0
              ? <li key={b.ad} data-tur="marka" className="konum-son"><span aria-current="page"><Ad b={b} /></span></li>
              : <li key={b.ad} data-tur="baslik" className="konum-son"><span aria-current="page" title={b.ad}><Ad b={b} /></span></li>;
          }
          const bag = b.href ? <a href={b.href} title={b.ad}><Ad b={b} /></a> : <span><Ad b={b} /></span>;
          const li = i === 0 ? <li key={b.ad} data-tur="marka" className="konum-logolu">{bag}</li>
            : <li key={b.ad} className={b.logo ? "konum-logolu" : "konum-ara"}>{bag}</li>;
          if (i !== sonLogo || !ara.length) return li;
          // Dar yerde gizlenen basamaklar bu düğmenin altında listelenir
          return [li, (
            <li key="…" className="konum-uc">
              <details ref={menu}>
                <summary aria-label="Ara sayfalar" title="Ara sayfalar">…</summary>
                <ul>{ara.map((x) => <li key={x.ad}>{x.href ? <a href={x.href}>{x.ad}</a> : x.ad}</li>)}</ul>
              </details>
            </li>
          )];
        })}
      </ol>
    </nav>
  );
}
