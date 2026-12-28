import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_6: Ders = {
  hafta: 6,
  baslik: "Güç Kaybı ve Yayılı Yük",
  ozet: "Üç fazlı hatlarda aktif ve reaktif akımların oluşturduğu güç kaybı, eşit yayılı yükte gerilim düşümü ve kayıp hesabı.",
  bolumler: [
    {
      baslik: "Hatta güç kaybı ve reaktif akımın etkisi",
      metin: md(`
**Neden önemli?** Hattın direnci üzerinde harcanan güç doğrudan ısıya dönüşür ve sürekli enerji kaybı demektir; kaybı hesaplamak hem maliyet hem verim için şarttır.

**Üç fazlı hatta güç kaybı.** Kesiti $q$ ve özgül iletkenliği $\\kappa$ olan iletkenin metre başına direnci $r = \\frac{1}{\\kappa q}$ ($\\Omega/\\text{m}$), $l$ uzunluğundaki bir faz iletkeninin direnci ise $R = r \\cdot l = \\frac{l}{\\kappa q}$ olur. Üç fazlı hatta üç iletken bulunduğu için $I$ akımı taşıyan parçadaki toplam güç kaybı:

$$P_k = 3 I^2 R = 3 R (i_p^2 + i_q^2)$$

Kayıp akımın **karesiyle** orantılıdır: akım iki katına çıkarsa güç kaybı **dört katına** çıkar.

**Reaktif akım neden kayıp oluşturur?** Reaktif akım $i_q$ yükte faydalı iş yapmaz ama sonuçta aynı iletkenin direncinden geçer ve ısı üretir. $I^2 = i_p^2 + i_q^2$ olduğundan aktif ve reaktif akımların kayıpları toplanır. (Gerilim düşümünde $f(\\varphi) = 1$ kabulüyle ihmal edilen $i_q$, güç kaybında **asla ihmal edilmez**.)

**Güçten akım bileşenlerine geçiş.** Yükler $S$ veya $P$ cinsinden verildiğinde üç fazda:

$$I = \\frac{S}{\\sqrt{3} U} = \\frac{P}{\\sqrt{3} U \\cos\\varphi}, \\qquad i_p = I \\cos\\varphi, \\qquad i_q = I \\sin\\varphi$$

Parçalı veya iki taraftan beslenen hatlarda her parça için $i_p$ ve $i_q$ ayrı ayrı bulunur, parçaların kayıpları toplanır.

> **Çözümlü örnek:** $3$ fazlı, $100\\ \\text{m}$, $50\\ \\text{mm}^2$ bakır ($\\kappa = 56$) hattan $i_p = 40\\ \\text{A}$ ve $i_q = 30\\ \\text{A}$ akıyor. Kayıp güç kaç watt'tır?
>
> 1. $R = \\frac{100}{56 \\cdot 50} = 0{,}03571\\ \\Omega$.
> 2. $i_p^2 + i_q^2 = 40^2 + 30^2 = 2\\,500\\ \\text{A}^2$.
> 3. $P_k = 3 \\cdot 0{,}03571 \\cdot 2\\,500 = 267{,}9\\ \\text{W}$.

> **Sık hata:** "Reaktif güç iş yapmaz, o hâlde kayıp da oluşturmaz" demek. İletken aktif ile reaktif akımı ayırt etmez; her ikisi de $I^2 R$ ısısı üretir.
`),
      dene: ["ed-t6-kayip-basit", "ed-t6-reaktif-kayip"],
    },
    {
      baslik: "Eşit yayılı yükte gerilim düşümü ve güç kaybı",
      metin: md(`
**Neden önemli?** Sokak aydınlatması ya da sık dizilmiş benzer evlerde her yükü tek tek yazmak yerine hat boyunca düzgün dağılmış akım kabulü kullanılır.

**Eşit yayılı yük ($J$)**, hat boyunca her metrede aynı akımın çekildiği yük dağılımıdır; birimi $\\text{A/m}$'dir. Uzunluğu $l$ olan bölümdeki toplam yük akımı $I = J \\cdot l$'dir.

**Gerilim düşümü (yarısı kuralı).** Yayılı yükte akım kaynaktan uca doğru doğrusal olarak $I$'dan $0$'a iner. Bu dağılım, toplam akım $I$'nın hattın **tam ortasında ($l/2$)** toplanmış olmasıyla aynı gerilim düşümünü oluşturur — yani tüm akım uçta toplansaydı oluşacak düşümün **yarısı**:

$$\\Delta U = \\frac{\\sqrt{3} \\cdot (J l) \\cdot (l/2)}{\\kappa \\cdot q}$$

İki taraftan beslenen hatlarda da yayılı yükün moment hesabı, toplam akım $J l$'nin orta noktada (ağırlık merkezinde) toplandığı kabulüyle yapılır.

**Güç kaybı (üçte bir kuralı).** Akım $i(x) = J(l - x)$ biçiminde doğrusal azaldığı için karesinin ortalaması $I^2 / 3$'tür. Dolayısıyla uçta akımı sıfıra inen bir yayılı yükün güç kaybı, aynı akım $I$'nın hat sonunda toplandığı durumun **üçte biridir**:

$$P_k = \\frac{1}{3} \\cdot 3 I^2 R = I^2 R$$

**Yayılı yük ve noktasal yük birlikteyse.** Bir parçanın başında akım $I_1$, sonunda $I_2$ (sıfır değil) ise akım $i(x) = I_1 - J x$ olarak değişir ve akım karelerinin integrali şu pratik formülle alınır:

$$\\int_0^l i(x)^2\\,dx = \\frac{I_1^3 - I_2^3}{3 J}, \\qquad P_k = 3 r \\int (i_p^2 + i_q^2)\\,dx$$

> **Çözümlü örnek:** $3$ fazlı, $100\\ \\text{m}$, $50\\ \\text{mm}^2$ bakır ($\\kappa = 56$) hat boyunca $J = 0{,}3\\ \\text{A/m}$ ($\\cos\\varphi = 1$) eşit yayılı yük var. $\\Delta U$ ve $P_k$ kaçtır?
>
> 1. Toplam akım: $I = 0{,}3 \\cdot 100 = 30\\ \\text{A}$, direnç $R = \\frac{100}{56 \\cdot 50} = 0{,}03571\\ \\Omega$.
> 2. $\\Delta U = \\frac{\\sqrt{3} \\cdot 30 \\cdot 50}{56 \\cdot 50} = 0{,}93\\ \\text{V}$ (orta nokta $50\\ \\text{m}$).
> 3. $P_k = \\frac{1}{3} \\cdot 3 \\cdot 30^2 \\cdot 0{,}03571 = 32{,}1\\ \\text{W}$.

> **Sık hata:** Yayılı yükte güç kaybını gerilim düşümü gibi "yarısı" almak. Gerilim düşümü akımla doğrusal olduğundan yarısı ($1/2$), güç kaybı akımın karesiyle orantılı olduğundan üçte biridir ($1/3$).
`),
      dene: ["ed-t6-ucte-bir", "ed-t6-yayili-dusum"],
    },
  ],
  test: ["ed-t6-akim-iki-kat", "ed-t6-yayili-kayip", "ed-c-kayip-18", "ed-c-kayip-21", "ed-c-kayip-17"],
};
