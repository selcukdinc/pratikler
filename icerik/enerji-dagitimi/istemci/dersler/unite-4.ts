import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  baslik: "Gerilim Düşümü ve Kesit Seçimi",
  ozet: "Tek ve üç fazlı hatlarda gerilim düşümü, akım momenti yöntemi, standart kesit seçimi ve dallı hat hesabı.",
  bolumler: [
    {
      baslik: "Tek taraftan beslenen hatta gerilim düşümü",
      metin: md(`
**Neden önemli?** Hat sonundaki gerilim çok düşerse motorlar zorlanır ve lambalar kararır; bu yüzden her dağıtım hattında gerilim düşümü hesaplanır.

**Gerilim düşümü ($\\Delta U$)**, hattın başı ile sonu arasındaki gerilim farkıdır. Nominal gerilime oranı **yüzde gerilim düşümü** olarak verilir:

$$\\%\\Delta U = \\frac{\\Delta U}{U_n} \\cdot 100$$

**Akım momenti yöntemi.** Kesiti her yerde aynı ($q$) olan bir hatta kaynaktan $l_k$ metre uzaklıktaki yükün çektiği aktif akım $i_{pk}$ olsun. Her yükün kaynağa olan uzaklığı ile akımının çarpımlarının toplamına **akım momenti** ($\\sum l_k i_{pk}$, birim A·m) denir. (Aynı toplam, her hat parçasının uzunluğu ile o parçadan geçen akımın çarpımları toplanarak da bulunur.)

- **Üç fazlı hat:** $\\Delta U = \\frac{\\sqrt{3}}{\\kappa \\cdot q} \\sum l_k i_{pk}$
- **Tek fazlı hat:** $\\Delta U = \\frac{2}{\\kappa \\cdot q} \\sum l_k i_{pk}$

Tek fazda akım hem gidiş hem dönüş iletkeninden geçtiği için çarpan $\\sqrt{3}$ yerine $2$'dir. Kesit $q$ paydada olduğundan, yükler ve uzunluk sabitken kesit iki katına çıkarılırsa gerilim düşümü **yarıya iner**.

**$f(\\varphi) = 1$ ne demektir?** Gerilim düşümünde hat reaktansını hesaba katan düzeltme çarpanı $f(\\varphi) = 1 + \\frac{x}{r}\\tan\\varphi$'dir. Küçük kesitli hatlarda ve kablolarda $x/r$ küçük olduğundan $f(\\varphi) = 1$ alınır. Bu kabul **hat reaktansının ihmal edilmesi** demektir; soruda reaktif akımlar ($i_q$) verilse bile gerilim düşümü hesabına girmez, yalnızca aktif akımlar ($i_p$) kullanılır.

> **Çözümlü örnek:** $3$ fazlı, $380\\ \\text{V}$, $25\\ \\text{mm}^2$ bakır ($\\kappa = 56$) hatta kaynaktan $100\\ \\text{m}$ sonra $20\\ \\text{A}$, $200\\ \\text{m}$ sonra $15\\ \\text{A}$ aktif yük var ($f(\\varphi) = 1$). $\\Delta U$ ve $\\%\\Delta U$ kaçtır?
>
> 1. Akım momenti: $100 \\cdot 20 + 200 \\cdot 15 = 5\\,000\\ \\text{A}\\cdot\\text{m}$
> 2. $\\Delta U = \\frac{\\sqrt{3} \\cdot 5\\,000}{56 \\cdot 25} = 6{,}19\\ \\text{V}$
> 3. $\\%\\Delta U = \\frac{6{,}19}{380} \\cdot 100 = \\%1{,}63$

> **Sık hata:** $l_k$ yerine iki yük arasındaki mesafeyi koymak. Yük akımlarıyla ($i_{pk}$) çarpıyorsan uzaklık her zaman **kaynaktan itibaren** ölçülür; parça uzunluğunu kullanıyorsan o parçadan geçen **toplam akımla** çarpmalısın.
`),
      dene: ["ed-t4-tek-yuk", "ed-t4-f-fi"],
    },
    {
      baslik: "Gerilim düşümüne göre kesit seçimi",
      metin: md(`
**Neden önemli?** Tasarımda genellikle kesit verilmez; izin verilen en büyük gerilim düşümü verilir ve bu sınırı aşmayacak en küçük standart kablo kesiti istenir.

**Formülden kesit çekme.** İzin verilen yüzde düşüm (ör. %5) önce volta çevrilir: $\\Delta U_{\\text{izin}} = \\frac{\\%\\Delta U \\cdot U_n}{100}$ (380 V için %5 = $19\\ \\text{V}$, %3 = $11{,}4\\ \\text{V}$). Sonra üç fazlı düşüm formülünden $q$ çekilir:

$$q = \\frac{\\sqrt{3}}{\\kappa \\cdot \\Delta U_{\\text{izin}}} \\sum l_k i_{pk}$$

**Standart kesit kuralı.** İletkenler her ara değerde üretilmez; standart kesitler kullanılır ($4, 6, 10, 16, 25, 35, 50, 70, 95\\ \\text{mm}^2$). Hesaplanan $q$ değerinin altına inilirse gerilim düşümü izin verilen sınırı aşar. Bu yüzden her zaman **bir üst standart kesit** seçilir. Ayrıca seçilen kesitin akım taşıma kapasitesinin (ısınma sınırının) de yetip yetmediği denetlenir.

> **Çözümlü örnek:** $3$ fazlı $380\\ \\text{V}$ bakır hatta ($\\kappa = 56$, $f(\\varphi) = 1$) akım momenti $9\\,000\\ \\text{A}\\cdot\\text{m}$ ve izin verilen düşüm %5 ($19\\ \\text{V}$). Hangi standart kesit seçilir?
>
> 1. $q = \\frac{\\sqrt{3} \\cdot 9\\,000}{56 \\cdot 19} = 14{,}65\\ \\text{mm}^2$
> 2. $10\\ \\text{mm}^2$ yetmez; bir üst standart kesit olan **$16\\ \\text{mm}^2$** seçilir.

> **Sık hata:** Hesap $16{,}4\\ \\text{mm}^2$ çıktığında "16'ya çok yakın" deyip $16\\ \\text{mm}^2$'ye yuvarlamak. Aşağı yuvarlama düşüm sınırını aşar; $16{,}4\\ \\text{mm}^2$ için mutlaka $25\\ \\text{mm}^2$ seçilir.
`),
      dene: ["ed-t4-ust-kesit", "ed-t4-kesit-bul"],
    },
    {
      baslik: "Dallı hatta gerilim düşümü ve kesit",
      metin: md(`
**Neden önemli?** Gerçek şebekelerde hatlar tek çizgi gitmez, kollara ayrılır; kesiti doğru seçmek için en kötü durumdaki ucu bulmak gerekir.

**Temel kural.** Kesit her yerde aynı olacaksa, kesit seçimi **toplam gerilim düşümünün (akım momentinin) en büyük olduğu yol** esas alınarak yapılır. En uzun yol ya da en çok yük bağlı dal her zaman en büyük düşümü vermez; belirleyici olan uzunluk ile akım çarpımlarının toplamıdır.

**Adım adım çözüm**

1. Her hat parçasından geçen akımı bul: bir parçanın akımı, gerisindeki tüm yüklerin toplamıdır.
2. Kaynaktan ayrım noktasına kadar olan **ortak kısmın** akım momentini hesapla.
3. Ayrım noktasından her bir uca kadar kendi parça momentlerini ekleyerek her ucun toplam momentini bul.
4. En büyük momenti veren ucu seç ve kesiti o momente göre hesapla.

> **Çözümlü örnek:** Kaynaktan $80\\ \\text{m}$ sonra hat ikiye ayrılıyor. 1. dal $50\\ \\text{m}$ sonra $40\\ \\text{A}$, 2. dal $120\\ \\text{m}$ sonra $15\\ \\text{A}$ besliyor. En büyük akım momenti kaç $\\text{A}\\cdot\\text{m}$'dir?
>
> 1. Ortak kısım ($80\\ \\text{m}$): toplam akım $40 + 15 = 55\\ \\text{A}$, moment $80 \\cdot 55 = 4\\,400\\ \\text{A}\\cdot\\text{m}$.
> 2. 1. uç: $4\\,400 + 50 \\cdot 40 = 6\\,400\\ \\text{A}\\cdot\\text{m}$.
> 3. 2. uç: $4\\,400 + 120 \\cdot 15 = 6\\,200\\ \\text{A}\\cdot\\text{m}$.
> 4. Kısa olmasına rağmen 1. dal daha büyük moment verir: **$6\\,400\\ \\text{A}\\cdot\\text{m}$**.

> **Sık hata:** Ortak kısımdan geçen akımı hesaplarken öbür daldaki yükleri unutmak. Ortak kısım her iki dalın toplam akımını birlikte taşır.
`),
      dene: ["ed-t4-dalli-yontem", "ed-t4-dalli-hesap"],
    },
  ],
  test: ["ed-t4-tek-faz", "ed-t4-kesit-iki-kat", "ed-c-yuzde-21", "ed-c-kesit-18", "ed-c-dalli-21"],
};
