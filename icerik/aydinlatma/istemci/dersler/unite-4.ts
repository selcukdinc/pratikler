import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  baslik: "Gerilim Düşümü",
  ozet: "İç tesislerde tek ve üç fazlı hatlarda yüzde gerilim düşümü, seri hat toplamı, yönetmelik sınırları ve standart kesit seçimi.",
  bolumler: [
    {
      baslik: "Tek ve üç fazlı hatlarda yüzde gerilim düşümü",
      metin: md(`
**Neden önemli?** İç tesisatta kablo ince ya da uzun seçilirse lamba ve priz uçlarında gerilim düşer; yönetmelik bu düşümün hesaplanıp sınırda tutulmasını zorunlu kılar.

**Formüller.** Uzunluğu $L$ (m), kesiti $S$ ($\\text{mm}^2$), bakır özgül iletkenliği $\\kappa = 56\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$ olan bir hat $P$ (W) gücünde yük besliyor olsun. Yüzde gerilim düşümü ($\\%e$):

- **Tek fazlı hat** ($U = 230\\ \\text{V}$, akım gidiş ve dönüş olmak üzere 2 iletkenden geçer):

$$\\%e = \\frac{200 \\cdot L \\cdot P}{\\kappa \\cdot S \\cdot U^2}$$

- **Üç fazlı hat** ($U = 400\\ \\text{V}$ fazlar arası gerilim):

$$\\%e = \\frac{100 \\cdot L \\cdot P}{\\kappa \\cdot S \\cdot U^2}$$

Yüzde düşüm bulunduktan sonra volt cinsinden gerilim düşümü $\\Delta U = U \\cdot \\frac{\\%e}{100}$ ile hesaplanır.

**Orantılar ve toplam düşüm.** Formülden görüldüğü gibi $\\%e$, uzunluk $L$ ve güç $P$ ile **doğru**, kesit $S$ ile **ters** orantılıdır (ör. uzunluk iki katına çıkarsa $\\%e$ iki katına çıkar). Enerji bir kolon hattından geçip ardından bir linye hattıyla yüke ulaşıyorsa, en uzak noktadaki toplam yüzde gerilim düşümü seri hatların yüzdelerinin toplamıdır:

$$\\%e_{\\text{toplam}} = \\%e_{\\text{kolon}} + \\%e_{\\text{linye}}$$

> **Çözümlü örnek:** $400\\ \\text{V}$ üç fazlı, $20\\ \\text{m}$ uzunluğunda, $6\\ \\text{mm}^2$ bakır ($\\kappa = 56$) kolon hattı $12\\ \\text{kW}$ besliyor. $\\%e$ kaçtır?
>
> - $P = 12\\,000\\ \\text{W}$ yazılır: $\\%e = \\frac{100 \\cdot 20 \\cdot 12\\,000}{56 \\cdot 6 \\cdot 400^2} = 0{,}45$.

> **Sık hata:** Formüle gücü kW cinsinden koymak (ör. $12\\,000$ yerine $12$ yazmak) ya da tek fazda $200$ yerine $100$ çarpanını kullanmak. Güç her zaman **watt (W)** cinsinden yazılır.
`),
      dene: ["at-t4-iki-kat-boy", "at-t4-tek-faz"],
    },
    {
      baslik: "Yönetmelik sınırları ve kesit seçimi",
      metin: md(`
**Neden önemli?** Hesapladığın yüzde düşümün kabul edilebilir olup olmadığını yönetmelik sınırları söyler; kesit de bu sınıra göre seçilir.

**Elektrik İç Tesisleri Yönetmeliği sınırları.** Yapı bağlantı kutusundan sonraki toplam yüzde gerilim düşümü şu değerleri aşamaz:

| Devre türü | İzin verilen en büyük $\\%e$ | Neden? |
| --- | --- | --- |
| **Aydınlatma ve priz** | **%1,5** | Lambalar gerilim değişiminden (ışık akısı düşüşü ve titreme) daha çok etkilenir |
| **Motor** | **%3** | Motorlar daha geniş gerilim aralığına dayanabilir |

**Kesit seçimi.** İzin verilen $\\%e$ biliniyorken gereken en küçük kesit $S$, düşüm formülünden çekilir:

$$S = \\frac{200 \\cdot L \\cdot P}{\\kappa \\cdot \\%e \\cdot U^2} \\quad (\\text{tek faz}), \\qquad S = \\frac{100 \\cdot L \\cdot P}{\\kappa \\cdot \\%e \\cdot U^2} \\quad (\\text{üç faz})$$

Hesaplanan $S$ değerine göre standart kesitler ($1{,}5 - 2{,}5 - 4 - 6 - 10\\ \\text{mm}^2$) arasından her zaman **bir üst standart kesit** seçilir. Ayrıca seçilen kesitin **akım taşıma kapasitesinin** (ısınma sınırının) de yük akımını taşıyıp taşımadığı ayrıca denetlenir.

> **Çözümlü örnek:** $230\\ \\text{V}$ tek fazlı, $25\\ \\text{m}$ uzunluğundaki priz linyesi $2\\,500\\ \\text{W}$ besleyecek ($\\kappa = 56$, sınır %1,5). Hangi standart kesit seçilir?
>
> 1. $S = \\frac{200 \\cdot 25 \\cdot 2\\,500}{56 \\cdot 1{,}5 \\cdot 230^2} = 2{,}81\\ \\text{mm}^2$.
> 2. $2{,}5\\ \\text{mm}^2$ yetmez; bir üst standart kesit olan **$4\\ \\text{mm}^2$** seçilir.

> **Sık hata:** Aydınlatma (%1,5) ile motor (%3) sınırlarını ters ezberlemek. Daha hassas olan aydınlatma ve priz için sınır dar (%1,5), motor için geniştir (%3).
`),
      dene: ["at-t4-sinirlar"],
    },
  ],
  test: ["at-t4-uc-faz", "at-t4-toplam", "at-t4-kesit-bul", "at-t4-motor"],
};
