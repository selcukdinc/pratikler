import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  baslik: "Kompanzasyon",
  ozet: "Aktif, reaktif ve görünür güç; güç faktörünün düzeltilmesi; tek fazlı ve üç fazlı kondansatör sığa hesabı.",
  bolumler: [
    {
      baslik: "Güç faktörü, reaktif güç ve kompanzasyon",
      metin: md(`
**Neden önemli?** Motorlar ve transformatörler manyetik alan kurmak için reaktif güç çeker; bu akım iş yapmadığı hâlde hattı boşuna ısıtır ve gerilim düşümünü artırır.

**Güç üçgeni.** Alternatif akımda bir yükün çektiği toplam **görünür güç** $S$ (VA veya kVA), iki bileşenden oluşur:

- **Aktif güç** $P = S \\cos\\varphi$ (W veya kW): mekanik iş, ısı veya ışık üreten gerçek güç.
- **Reaktif güç** $Q = S \\sin\\varphi$ (VAr veya kVAr): manyetik alan oluşturmak için kaynak ile yük arasında gidip gelen güç.

Aktif gücün görünür güce oranına **güç faktörü** denir: $\\cos\\varphi = P / S$. Ayrıca $S^2 = P^2 + Q^2$ ve $\\tan\\varphi = Q / P$ bağıntıları geçerlidir.

**Kompanzasyon nasıl çalışır?** Endüktif yükün çektiği reaktif gücü şebekeden taşımak yerine, yükün hemen yanına **paralel** bağlanan kondansatörlerden karşılamaya **kompanzasyon** denir. Kondansatör reaktif gücü yerinde ürettiği için reaktif akım artık dağıtım hattından akmaz. Yükün aktif gücü $P$ değişmez; ancak hat akımı $\\cos\\varphi$ ile ters orantılı olduğu için azalır:

$$I \\propto \\frac{1}{\\cos\\varphi}$$

Akım azalınca hattaki $I^2 R$ güç kaybı ve gerilim düşümü de düşer.

**Aşırı kompanzasyon.** Yükün çektiğinden daha büyük reaktif güçlü kondansatör bağlanırsa sistem **kapasitif** çalışmaya geçer. Bu durum hat sonu gerilimini yükseltebilir ve kapasitif reaktif enerji de ücretlendirilir.

> **Çözümlü örnek:** $S = 25\\ \\text{kVA}$, $\\cos\\varphi = 0{,}8$ olan bir yükün aktif ve reaktif gücü nedir? Güç faktörü $1$'e çıkarılırsa hat akımı yüzde kaç azalır?
>
> 1. $P = 25 \\cdot 0{,}8 = 20\\ \\text{kW}$; $\\sin\\varphi = \\sqrt{1 - 0{,}8^2} = 0{,}6 \\implies Q = 25 \\cdot 0{,}6 = 15\\ \\text{kVAr}$.
> 2. $P$ sabitken yeni akım eskisinin $0{,}8 / 1 = 0{,}8$ katına iner; yani akım **%20** azalır (kayıp ise $0{,}8^2 = 0{,}64$ katına düşer).

> **Sık hata:** Kompanzasyonun yükün aktif gücünü veya hattın direncini azalttığını sanmak. Yük aynı işi yapmaya devam eder; azalan yalnızca hattan geçen akım ve kayıptır.
`),
      dene: ["ed-t3-neden", "ed-t3-q"],
    },
    {
      baslik: "Kondansatör gücü ve sığa hesabı",
      metin: md(`
**Neden önemli?** Sınavlarda her yıl aynı kalıpta soru gelir: hedef $\\cos\\varphi$ verilir, gereken $Q_C$ ve kondansatör değeri ($\\mu\\text{F}$) istenir.

**Gereken reaktif güç ($Q_C$).** Aktif gücü $P$ olan bir yükün güç faktörünü $\\cos\\varphi_1$'den $\\cos\\varphi_2$'ye çıkarmak için kondansatörün karşılaması gereken reaktif güç:

$$Q_C = P (\\tan\\varphi_1 - \\tan\\varphi_2)$$

Hedef $\\cos\\varphi_2 = 1$ ise $\\varphi_2 = 0°$ ve $\\tan\\varphi_2 = 0$ olur; yani yükün tüm reaktif gücü karşılanır ($Q_C = Q$).

**Sığa ($C$) hesabı.** Bir kondansatörün $U$ gerilimi ve $f$ frekansı altında ürettiği reaktif güç $Q = 2\\pi f C U^2$'dir. Güç gerilimin **karesiyle** orantılıdır: gerilim yarıya inerse üretilen reaktif güç dörtte birine düşer. Buradan $C$ çekilir ($f = 50\\ \\text{Hz}$ için $2\\pi f \\approx 314{,}16\\ \\text{rad/s}$):

| Bağlantı | Her kondansatördeki gerilim | Faz başına sığa $C$ (F) |
| --- | --- | --- |
| Tek fazlı | $U$ | $C = \\frac{Q_C}{2\\pi f U^2}$ |
| 3 fazlı **üçgen ($\\Delta$)** | $U$ (hat gerilimi) | $C_\\Delta = \\frac{Q_C}{3 \\cdot 2\\pi f U^2}$ |
| 3 fazlı **yıldız ($\\text{Y}$)** | $U / \\sqrt{3}$ (faz gerilimi) | $C_\\text{Y} = \\frac{Q_C}{2\\pi f U^2} = 3 C_\\Delta$ |

**Neden alçak gerilimde üçgen seçilir?** Yıldız bağlantıda her kondansatörün uçlarındaki gerilim $U / \\sqrt{3}$'tür. Güç gerilimin karesiyle orantılı olduğundan aynı reaktif gücü üretmek için yıldızda **3 kat büyük sığa** gerekir. Bu yüzden alçak gerilimde üçgen bağlantı daha ekonomiktir. Kondansatörler her zaman yükün yanına **paralel** bağlanır.

> **Çözümlü örnek:** $3$ fazlı, $U_n = 380\\ \\text{V}$, $f = 50\\ \\text{Hz}$ şebekede $P = 30\\ \\text{kW}$'lık yükün güç faktörü $0{,}80$'den $0{,}95$'e çıkarılacak. Üçgen bağlı her kondansatör kaç $\\mu\\text{F}$ olmalıdır?
>
> 1. $\\varphi_1 = \\arccos(0{,}80) = 36{,}87° \\implies \\tan\\varphi_1 = 0{,}75$; $\\varphi_2 = \\arccos(0{,}95) = 18{,}19° \\implies \\tan\\varphi_2 = 0{,}3287$.
> 2. $Q_C = 30 \\cdot (0{,}75 - 0{,}3287) = 12{,}64\\ \\text{kVAr} = 12\\,640\\ \\text{VAr}$.
> 3. $C_\\Delta = \\frac{12\\,640}{3 \\cdot 314{,}16 \\cdot 380^2} = 9{,}29 \\cdot 10^{-5}\\ \\text{F} = 92{,}9\\ \\mu\\text{F}$ (yıldız olsaydı $3 \\cdot 92{,}9 = 278{,}7\\ \\mu\\text{F}$ gerekirdi).

> **Sık hata:** Formüle $Q_C$'yi kVAr cinsinden koyup $10^3$'ü unutmak ya da sonucu F yerine doğrudan $\\mu\\text{F}$ okumak. $Q_C$ her zaman **VAr** cinsinden yazılır; çıkan farad değeri $10^6$ ile çarpılarak $\\mu\\text{F}$'a çevrilir.
`),
      dene: ["ed-t3-ucgen-yildiz", "ed-t3-qc"],
    },
  ],
  test: ["ed-t3-akim-oran", "ed-t3-asiri", "ed-t3-gerilim-kare", "ed-t3-c-ucgen", "ed-c-komp-21", "ed-c-komp-17", "ed-c-komp-18"],
};
