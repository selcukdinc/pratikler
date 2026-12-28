import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  baslik: "İki Taraftan Beslenen Hatlar",
  ozet: "Eşit ve farklı gerilimlerle iki uçtan beslenen hatlarda kaynak akımları, en düşük gerilim noktası ve maksimum gerilim düşümü.",
  bolumler: [
    {
      baslik: "Eşit gerilimle iki taraftan besleme",
      metin: md(`
**Neden önemli?** Ring hatlar açıldığında iki ucundan eşit gerilimle beslenen hatta dönüşür; hangi kaynağın ne kadar akım verdiğini ve gerilimin nerede en düşük olduğunu bulmak gerekir.

**Kaynak akımları nasıl paylaşılır?** Toplam uzunluğu $L$ olan ve kesiti sabit bir hattın iki ucu ($A$ ve $B$) aynı gerilimle beslensin. Sol uçtan $l_k$ uzaklıktaki $i_k$ yükünün sağ uca uzaklığı $(L - l_k)$'dır. İki uç arasındaki toplam gerilim düşümü sıfır olacağı için sol kaynağın ($A$) verdiği akım, sağ uca göre moment alınarak bulunur:

$$I_A = \\frac{\\sum i_k (L - l_k)}{L}, \\qquad I_B = \\sum i_k - I_A$$

Yüke daha yakın olan kaynak, yükün akımının daha büyük kısmını karşılar.

**En düşük gerilim noktası (ayırma noktası).** Sol uçtan başlayarak her yükte o yükün akımı parça akımından çıkarılır. Parça akımının **işaret değiştirdiği** (pozitiften negatife döndüğü) yük noktası, akımın iki taraftan da gelip buluştuğu noktadır. Gerilim bu noktada **en düşüktür**. Hat bu noktadan kesilerek iki ayrı tek taraflı hat gibi hesaplanabilir; en büyük gerilim düşümü sol uçtan bu noktaya kadar olan parça momentlerinin toplamıyla bulunur.

> **Çözümlü örnek:** Eşit gerilimle iki uçtan beslenen $200\\ \\text{m}$'lik hatta sol uçtan $50\\ \\text{m}$ sonra $20\\ \\text{A}$, $150\\ \\text{m}$ sonra $20\\ \\text{A}$ çekiliyor. Kaynak akımları ve en düşük gerilim noktası nedir?
>
> 1. $I_A = \\frac{20 \\cdot 150 + 20 \\cdot 50}{200} = 20\\ \\text{A}$, $I_B = 40 - 20 = 20\\ \\text{A}$.
> 2. İlk $50\\ \\text{m}$'de $20\\ \\text{A}$ akar; ilk yükten sonra $20 - 20 = 0\\ \\text{A}$ kalır. İki yük arasında akım sıfır olduğundan her iki yük de aynı en düşük gerilimdedir.

> **Sık hata:** En düşük gerilim noktasının her zaman hattın tam ortasında ya da en büyük yükün olduğu yerde bulunduğunu sanmak. Yüklerin konumuna göre kayabilir; her zaman parça akımının işaret değiştirdiği yere bakılır.
`),
      dene: ["ed-t5-tek-yuk", "ed-t5-nokta"],
    },
    {
      baslik: "Farklı gerilimle iki taraftan besleme",
      metin: md(`
**Neden önemli?** İki ayrı trafodan beslenen hatlarda uç gerilimleri çoğu zaman birkaç volt farklıdır; bu küçük fark bile hatta ek akım dolaştırır.

**Dolaşım (sirkülasyon) akımı.** Sol uç $U_A$, sağ uç $U_B$ gerilimiyle beslensin ($U_A \\neq U_B$). Hatta hiç yük olmasa bile gerilim farkı nedeniyle yüksek gerilimli uçtan düşük gerilimli uca doğru bir dolaşım akımı akar (üç faz, $f(\\varphi) = 1$):

$$I_{\\text{dolaşım}} = \\frac{(U_A - U_B) \\cdot \\kappa \\cdot q}{\\sqrt{3} \\cdot L}$$

Yükler de varken sol kaynağın verdiği toplam akım, eşit gerilimdeki moment payı ile dolaşım akımının toplamıdır:

$$I_A = \\frac{\\sum i_k (L - l_k)}{L} + \\frac{(U_A - U_B) \\cdot \\kappa \\cdot q}{\\sqrt{3} \\cdot L}$$

Sağ ucun gerilimi yükselirse $(U_A - U_B)$ negatif olur: sağ kaynağın akımı artar, sol kaynağın akımı azalır (toplam yük akımı değişmez).

**Maksimum gerilim düşümü.** $I_A$ bulunduktan sonra çözüm eşit gerilimdekiyle aynıdır: soldan sağa parça akımları hesaplanır, işaretin değiştiği yük noktası bulunur ve istenen uca göre $\\Delta U = \\frac{\\sqrt{3}}{\\kappa q} \\sum l_{\\text{parça}} I_{\\text{parça}}$ ile gerilim düşümü hesaplanır.

> **Çözümlü örnek:** $3$ fazlı, $400\\ \\text{m}$, $35\\ \\text{mm}^2$ bakır ($\\kappa = 56$, $f(\\varphi) = 1$) hattın sol ucu $384\\ \\text{V}$, sağ ucu $380\\ \\text{V}$ ve ortasında ($200\\ \\text{m}$) $30\\ \\text{A}$ yük var. $I_A$ kaç amperdir?
>
> 1. Moment payı: $\\frac{30 \\cdot 200}{400} = 15\\ \\text{A}$.
> 2. Dolaşım payı: $\\frac{(384 - 380) \\cdot 56 \\cdot 35}{\\sqrt{3} \\cdot 400} = 11{,}32\\ \\text{A}$.
> 3. $I_A = 15 + 11{,}32 = 26{,}32\\ \\text{A}$ (sağ kaynak $30 - 26{,}32 = 3{,}68\\ \\text{A}$ verir).

> **Sık hata:** $(U_A - U_B)$ işaretini ters almak. Yüksek gerilimli kaynak her zaman **daha fazla** akım verir; $U_B > U_A$ ise $I_A$'ya eklenen terim negatif olmalıdır.
`),
      dene: ["ed-t5-buyuk-gerilim"],
    },
  ],
  test: ["ed-t5-iki-yuk", "ed-t5-sirkulasyon", "ed-c-iki-17", "ed-c-iki-18"],
};
