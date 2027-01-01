// Sayma soruları, üçüncü dosya: kitabın alıştırmalarında bulunup ilk iki dosyada karşılığı olmayan
// soru tipleri (13-20. üniteler). Sayılar ve cümleler bizimdir; 5. bölümden yalnız güvercin yuvası alınır.
import { b, n, s, y, type Soru } from "./kombinatorik-yardimci.ts";

export const sayma3: Soru[] = [
  ...b(13, "u13-basamak", [
    n("cift-toplam", 3, "Dört basamaklı sayıların kaç tanesinde rakamların **toplamı** çifttir?", 4500,
      "İlk üç basamağı serbestçe yaz: $9 \\cdot 10 \\cdot 10 = 900$.\n\n---\n\nSon basamak, toplamı çift yapacak biçimde seçilir. İlk üçünün toplamı ne olursa olsun tam 5 rakam uyar.\n\n---\n\n$900 \\cdot 5 =$ **4500**"),
  ]),
  ...b(13, "u13-bolen", [
    s("bolen-kup", 2, "$2^9 \\cdot 3^4 \\cdot 5$ sayısının pozitif bölenlerinden kaçı **tam küptür**?", ["8", "15", "100", "6", "4"],
      "Tam küpte bütün üsler 3'ün katıdır.\n\n---\n\n2'nin üssü 0, 3, 6, 9 (4 seçenek); 3'ün üssü 0 ya da 3 (2 seçenek); 5'in üssü yalnız 0.\n\n---\n\n$4 \\cdot 2 \\cdot 1 =$ **8**. 15, tam karelerin sayısıdır; 100 ise bütün bölenlerin."),
  ]),

  ...b(14, "u14-perm", [
    s("raf", 3, "Birbirinden farklı 4 kitap, 3 farklı rafa diziliyor. Rafta kitapların sırası önemli, boş raf kalabilir. Kaç farklı diziliş vardır?", ["360", "81", "72", "24", "15"],
      "Kitapları birer birer yerleştir.\n\n---\n\nBirinci kitap için 3 yer var. Her konan kitap bir yer daha açar, çünkü yeni kitap onun soluna ya da sağına gelebilir.\n\n---\n\n$3 \\cdot 4 \\cdot 5 \\cdot 6 =$ **360**. $3^4 = 81$ yalnız hangi rafa konduğunu sayar, raftaki sırayı saymaz."),
    s("uce-bolunen", 3, "0, 1, 2 rakamlarıyla (tekrar serbest) yazılan beş basamaklı sayıların kaç tanesi 3 ile bölünür?", ["54", "81", "162", "48", "53"],
      "Bir sayı, rakamlarının toplamı 3'e bölünüyorsa 3'e bölünür.\n\n---\n\nİlk basamak 2, sonraki üç basamak 3'er seçenek: $2 \\cdot 3^3 = 54$.\n\n---\n\nSon basamak seçilmez, belirlenir: 0, 1, 2'den yalnız biri toplamı 3'ün katı yapar. Cevap **54**."),
    s("kale5", 2, "$5 \\times 5$ bir tahtaya, hiçbir ikisi aynı satırda ya da sütunda olmayan **özdeş** 5 kale kaç farklı biçimde konur?", ["120", "14 400", "53 130", "25", "3125"],
      "Her satırda tam bir kale olmak zorundadır.\n\n---\n\n1. satırın kalesi 5 sütundan birine, 2. satırınki kalan 4'ten birine… konur: $5! =$ **120**. Kaleler özdeş olduğu için ayrıca $5!$ ile çarpılmaz."),
  ]),
  ...b(14, "u14-komb", [
    s("pul", 2, "3 satırlı ve 4 sütunlu bir tabloya, aynı satırda ya da aynı sütunda olmayan **özdeş** iki pul kaç farklı biçimde konur?", ["36", "72", "18", "66", "12"],
      "Önce satırları ve sütunları seç: $\\binom{3}{2} \\cdot \\binom{4}{2} = 3 \\cdot 6 = 18$.\n\n---\n\nSeçilen 2 satır ve 2 sütunun kesiştiği dört kutuda pullar iki köşegenden birine konur: 2 biçim.\n\n---\n\n$18 \\cdot 2 =$ **36**. 72 yazan pulları farklı saymıştır."),
    n("ardisik-kume", 2, "{1, 2, …, 10} kümesinin, elemanları ardışık sayılar olan (örneğin {4, 5, 6}) **en az iki** elemanlı kaç alt kümesi vardır?", 45,
      "Böyle bir kümeyi en küçük ve en büyük elemanı belirler; aradakilerin hepsi içindedir.\n\n---\n\n10 sayıdan iki uç seçilir: $\\binom{10}{2} =$ **45**"),
    s("boy-sirasi", 2, "Boyları farklı 4 kız ve 3 erkek bir sıraya diziliyor. Kızlar kendi aralarında, erkekler de kendi aralarında kısadan uzuna dizilecek (arada öteki gruptan kişiler olabilir). Kaç diziliş vardır?", ["35", "5040", "144", "7", "210"],
      "Hangi yerlerde kızların duracağı seçilince her şey bellidir: kızlar o yerlere boy sırasıyla, erkekler kalan yerlere boy sırasıyla girer.\n\n---\n\n$\\binom{7}{4} =$ **35**"),
    s("vadi", 3, "1, 2, …, 8 sayıları, önce azalıp sonra artacak biçimde diziliyor: $a_1 > a_2 > a_3 < a_4 < \\dots < a_8$. Kaç farklı diziliş vardır?", ["21", "56", "28", "35", "240"],
      "En küçük sayı dönüm yerindedir: $a_3 = 1$.\n\n---\n\nKalan 7 sayıdan soldaki ikisi seçilir. Solda azalan, sağda artan sıra tek türlü kurulur.\n\n---\n\n$\\binom{7}{2} =$ **21**. $\\binom{8}{2} = 28$ yazan, 1'in yerinin belli olduğunu gözden kaçırmıştır."),
  ]),
  ...b(14, "u14-secim", [
    n("ayni-tur", 2, "52 kartlık destede 4 tür ve her türden 13 kart vardır. Çekilen 4 kartlık ellerin kaç tanesinde bütün kartlar **aynı türdendir**?", 2860,
      "Önce tür seçilir: 4. Sonra o türün 13 kartından 4'ü: $\\binom{13}{4} = 715$.\n\n---\n\n$4 \\cdot 715 =$ **2860**"),
  ]),

  ...b(15, "u15-ozdes", [
    s("bir-kismi", 3, "Üç tane 2 ve beş tane 7 rakamından yalnız **beşi** kullanılarak beş basamaklı kaç farklı sayı yazılır?", ["26", "56", "32", "10", "31"],
      "Kaç tane 2 kullanıldığına göre ayır: 0, 1, 2 ya da 3.\n\n---\n\n2'lerin yerleri seçilir, kalan yerlere 7 yazılır: $\\binom{5}{0} + \\binom{5}{1} + \\binom{5}{2} + \\binom{5}{3}$\n\n---\n\n$1 + 5 + 10 + 10 =$ **26**. 32, 2'lerden yeterince olsaydı çıkardı; dört ya da beş tane 2 kullanılamaz."),
  ]),

  ...b(16, "u16-dagitim", [
    n("en-buyuk", 3, "12 özdeş kalem 3 kardeşe, her birine en az bir kalem düşecek biçimde dağıtılıyor. En büyük kardeş, öteki ikisinin **her birinden** daha çok kalem alıyor. Kaç farklı dağıtım vardır?", 17,
      "Önce bütün dağıtımlar: $x + y + z = 12$, hepsi en az 1: $\\binom{11}{2} = 55$.\n\n---\n\nEn çok alanın tek kişi olmadığı dağıtımları çıkar: 4, 4, 4 (1 tane) ve 5, 5, 2 (3 tane). $55 - 4 = 51$.\n\n---\n\nKalanlarda en çok alan tektir ve üç kardeş simetriktir: $51 / 3 =$ **17**"),
  ]),
  ...b(16, "u16-parcalanis", [
    y("ikili-genel", 3, "$2n$ kişinin $n$ tane adsız ikili gruba $1 \\cdot 3 \\cdot 5 \\cdots (2n-1)$ farklı biçimde ayrıldığını gösteriniz.",
      "**Eş seçerek:** sıradaki ilk kişiyi al. Eşi, kalan $2n - 1$ kişiden biridir.\n\n---\n\nİkisi ayrılınca $2n - 2$ kişi kalır. Yine ilk kişiyi al; eşi için $2n - 3$ seçenek vardır.\n\n---\n\nBöyle sürer, son ikili için 1 seçenek kalır: $(2n-1)(2n-3) \\cdots 3 \\cdot 1$. Hep \"ilk kişi\" alındığı için hiçbir ayrılış iki kez sayılmaz. ∎\n\n---\n\n**Kontrol:** bölme formülü de aynı sayıyı verir: $\\frac{(2n)!}{2^n \\, n!}$. $n = 3$ için $\\frac{720}{8 \\cdot 6} = 15 = 1 \\cdot 3 \\cdot 5$."),
  ]),

  ...b(17, "u17-ilke", [
    s("yanlis-sayisi", 3, "32 kişilik bir sınıfın girdiği sınavda Deniz 8 yanlış yapmıştır; öteki herkesin yanlışı 8'den **azdır**. Aynı sayıda yanlış yapan en az kaç öğrencinin bulunduğu kesindir?", ["4", "3", "5", "8", "2"],
      "Deniz'i ayır: 31 öğrenci kalır.\n\n---\n\nYuvalar onların yanlış sayılarıdır: 0, 1, …, 7, yani 8 yuva.\n\n---\n\n$\\lceil 31 / 8 \\rceil = \\lceil 3{,}875 \\rceil =$ **4**"),
  ]),
  ...b(17, "u17-uygulama", [
    y("tokalasma", 3, "En az iki kişinin bulunduğu bir toplantıda bazı kişiler tokalaşıyor (aynı iki kişi en çok bir kez). Aynı sayıda tokalaşma yapmış iki kişinin her zaman bulunduğunu gösteriniz.",
      "$n$ kişi olsun. Bir kişinin tokalaşma sayısı $0, 1, \\dots, n-1$ olabilir: $n$ değer, $n$ kişi. Bu hâliyle ilke uygulanamaz.\n\n---\n\n0 ile $n-1$ **birlikte** görülemez: biri herkesle tokalaştıysa, hiç tokalaşmamış kimse yoktur.\n\n---\n\n**Yuvalar:** gerçekte en çok $n - 1$ değer. **Güvercinler:** $n$ kişi. İki kişi aynı değere düşer. ∎"),
    y("alti-sehir", 3, "6 şehirden her ikisi arasında ya yalnız otobüs ya da yalnız tren çalışıyor. Aralarındaki **üç hattın da aynı türden** olduğu üç şehir bulunduğunu gösteriniz.",
      "Bir A şehri seç. Ondan çıkan 5 hat iki türdendir; $\\lceil 5/2 \\rceil = 3$ olduğundan en az üçü aynı türdendir. Bunlar otobüs olsun ve B, C, D'ye gitsin.\n\n---\n\n**B, C, D arasında bir otobüs hattı varsa** (B–C olsun): A, B, C arasındaki üç hat da otobüstür.\n\n---\n\n**Hiç otobüs yoksa:** B, C, D arasındaki üç hat da trendir.\n\n---\n\nİki durumda da istenen üçlü bulundu. A'nın üç hattı tren olsaydı aynı ispat iki türün adı değiştirilerek yazılırdı. ∎"),
    y("aralarinda-asal", 2, "{1, 2, …, 30} kümesinden seçilen herhangi 16 sayı arasında, **aralarında asal** iki sayı bulunduğunu gösteriniz.",
      "**Yuvalar:** ardışık çiftler {1, 2}, {3, 4}, …, {29, 30}: 15 yuva.\n\n**Güvercinler:** seçilen 16 sayı.\n\n---\n\n$16 > 15$ olduğundan iki sayı aynı çifte düşer; bunlar $a$ ve $a + 1$'dir.\n\n---\n\nİkisini de bölen bir sayı, farkları olan 1'i de böler. Ortak bölenleri yalnız 1'dir: aralarında asaldırlar. ∎"),
    y("uc-toplam", 3, "Herhangi 5 tam sayı arasından, toplamı 3'e bölünen üç sayı seçilebileceğini gösteriniz.",
      "**Yuvalar:** 3'e bölümünden kalanlar 0, 1, 2. İki durum vardır.\n\n---\n\n**Üç kalan da görülüyorsa:** her birinden bir sayı al. Kalanların toplamı $0 + 1 + 2 = 3$, 3'e bölünür.\n\n---\n\n**En çok iki kalan görülüyorsa:** 5 sayı 2 yuvada, $\\lceil 5/2 \\rceil = 3$ sayının kalanı aynıdır ($r$). Kalanların toplamı $3r$, 3'e bölünür. ∎"),
    y("art-arda-gun", 3, "Bir öğrenci 20 gün boyunca her gün en az bir soru çözüyor ve toplam en çok 30 soru çözüyor. Art arda gelen bazı günlerde **tam 9** soru çözdüğünü gösteriniz.",
      "$b_i$, ilk $i$ günün sonunda çözülen toplam soru olsun. Her gün en az bir soru çözüldüğü için $1 \\le b_1 < b_2 < \\dots < b_{20} \\le 30$.\n\n---\n\nŞu 40 sayıya bak: $b_1, \\dots, b_{20}$ ve $b_1 + 9, \\dots, b_{20} + 9$. Hepsi 1 ile 39 arasındadır.\n\n---\n\n40 sayı, 39 değer: ikisi eşittir. $b$'ler birbirinden farklı, $b + 9$'lar da birbirinden farklı olduğu için eşitlik $b_j = b_i + 9$ biçimindedir.\n\n---\n\n$b_j - b_i = 9$: $i+1$. günden $j$. güne kadar tam 9 soru çözülmüştür. ∎"),
  ]),

  ...b(18, "u18-binom", [
    s("acilimi-tani", 1, "$x$ ve $y$ pozitif sayıları için $x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4 = 81$ ise $x + y$ kaçtır?", ["3", "9", "81", "27", "4"],
      "Katsayılar 1, 4, 6, 4, 1: sol taraf $(x + y)^4$'ün açılımıdır.\n\n---\n\n$(x + y)^4 = 81 = 3^4$ ve $x + y > 0$ olduğundan $x + y =$ **3**"),
  ]),
  ...b(18, "u18-ozdeslik", [
    n("ters-faktoriyel", 3, "$\\frac{1}{1!\\,9!} + \\frac{1}{3!\\,7!} + \\frac{1}{5!\\,5!} + \\frac{1}{7!\\,3!} + \\frac{1}{9!\\,1!} = \\frac{N}{10!}$ ise $N$ kaçtır?", 512,
      "İki yanı $10!$ ile çarp. $\\frac{10!}{k!\\,(10-k)!} = \\binom{10}{k}$ olur.\n\n---\n\n$N = \\binom{10}{1} + \\binom{10}{3} + \\binom{10}{5} + \\binom{10}{7} + \\binom{10}{9}$\n\n---\n\nTek sıralıların toplamı, bütün satırın yarısıdır: $2^{9} =$ **512**"),
    s("ardisik-carpim", 3, "$1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\cdots + 20 \\cdot 21$ toplamı kaçtır?", ["3080", "1540", "2870", "2660", "6160"],
      "$k(k+1) = 2\\binom{k+1}{2}$ olduğundan toplam $2\\left[\\binom{2}{2} + \\binom{3}{2} + \\cdots + \\binom{21}{2}\\right]$'dir.\n\n---\n\nHokey sopası: parantez $\\binom{22}{3} = 1540$.\n\n---\n\n$2 \\cdot 1540 =$ **3080**. 1540 yazan baştaki 2'yi unutmuştur."),
    s("k-kare", 3, "$\\sum_{k=1}^{5} k^2 \\binom{5}{k}$ toplamı kaçtır?", ["240", "80", "160", "400", "880"],
      "$k^2 = k(k-1) + k$ diye ayır.\n\n---\n\n$\\sum k(k-1)\\binom{n}{k} = n(n-1)2^{n-2}$: $5 \\cdot 4 \\cdot 8 = 160$.\n\n$\\sum k\\binom{n}{k} = n\\,2^{n-1}$: $5 \\cdot 16 = 80$.\n\n---\n\n$160 + 80 =$ **240**"),
    s("komsu-carpim", 3, "$\\binom{5}{0}\\binom{5}{1} + \\binom{5}{1}\\binom{5}{2} + \\binom{5}{2}\\binom{5}{3} + \\binom{5}{3}\\binom{5}{4} + \\binom{5}{4}\\binom{5}{5}$ toplamı kaçtır?", ["210", "252", "120", "200", "1024"],
      "İkinci çarpanı simetriyle çevir: $\\binom{5}{k+1} = \\binom{5}{4-k}$.\n\n---\n\nAlttaki sayıların toplamı artık hep $k + (4 - k) = 4$: Vandermonde.\n\n---\n\n$\\sum \\binom{5}{k}\\binom{5}{4-k} = \\binom{10}{4} =$ **210**. 252 $= \\binom{10}{5}$, karelerin toplamıdır."),
    s("isaretli", 2, "$\\binom{9}{0} - \\binom{9}{1} + \\binom{9}{2} - \\binom{9}{3}$ toplamı kaçtır?", ["−56", "0", "56", "−84", "−28"],
      "Pascal ile her terimi aç: $\\binom{9}{k} = \\binom{8}{k-1} + \\binom{8}{k}$. Ara terimler birbirini götürür ve yalnız sonuncusu kalır.\n\n---\n\n$(-1)^3 \\binom{8}{3} =$ **−56**. Doğrudan: $1 - 9 + 36 - 84 = -56$. Toplamın 0 olması için satırın **sonuna** kadar gidilmelidir."),
    s("arti-bir", 3, "$\\sum_{k=0}^{5} \\frac{6}{k+1} \\binom{5}{k}$ toplamı kaçtır?", ["63", "64", "32", "31", "192"],
      "$\\frac{6}{k+1}\\binom{5}{k} = \\frac{6!}{(k+1)!\\,(5-k)!} = \\binom{6}{k+1}$\n\n---\n\nToplam $\\binom{6}{1} + \\binom{6}{2} + \\cdots + \\binom{6}{6}$'dır: 6. satırın $\\binom{6}{0}$ dışındaki hepsi.\n\n---\n\n$2^6 - 1 =$ **63**"),
    y("pascal-ispat", 2, "$\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}$ eşitliğini ($1 \\le r \\le n-1$) faktöriyelleri açarak **cebirle** gösteriniz.",
      "Sağ tarafı yaz: $\\frac{(n-1)!}{(r-1)!\\,(n-r)!} + \\frac{(n-1)!}{r!\\,(n-r-1)!}$\n\n---\n\nPaydaları $r!\\,(n-r)!$ yap: ilk kesri $r$ ile, ikincisini $n - r$ ile genişlet.\n\n$\\frac{(n-1)!\\,r + (n-1)!\\,(n-r)}{r!\\,(n-r)!}$\n\n---\n\nPay: $(n-1)!\\,(r + n - r) = (n-1)! \\cdot n = n!$\n\n---\n\nSonuç $\\frac{n!}{r!\\,(n-r)!} = \\binom{n}{r}$. ∎"),
    y("hokey-ispat", 3, "$\\binom{r}{r} + \\binom{r+1}{r} + \\cdots + \\binom{n}{r} = \\binom{n+1}{r+1}$ eşitliğini ($n \\ge r$) $n$ üzerinden **tümevarımla** gösteriniz.",
      "**Başlangıç,** $n = r$: sol $\\binom{r}{r} = 1$, sağ $\\binom{r+1}{r+1} = 1$.\n\n---\n\n**Varsayım:** eşitlik $n$ için doğru olsun.\n\n---\n\n**Adım,** $n + 1$: sol tarafa $\\binom{n+1}{r}$ eklenir. Varsayımla toplam $\\binom{n+1}{r+1} + \\binom{n+1}{r}$ olur.\n\n---\n\nPascal özdeşliği: bu $\\binom{n+2}{r+1}$'dir, yani eşitliğin $n + 1$ için sağ tarafı. ∎"),
    y("kurul-ispat", 3, "$\\binom{n}{k}\\binom{k}{m} = \\binom{n}{m}\\binom{n-m}{k-m}$ eşitliğini ($m \\le k \\le n$) **aynı şeyi iki yolla sayarak** gösteriniz.",
      "**Soru:** $n$ kişiden $k$ kişilik bir kurul ve kurulun içinden $m$ kişilik bir yönetim kaç biçimde seçilir?\n\n---\n\n**Sol:** önce kurul seçilir, $\\binom{n}{k}$; sonra kurulun içinden yönetim, $\\binom{k}{m}$.\n\n---\n\n**Sağ:** önce yönetim seçilir, $\\binom{n}{m}$; sonra kurulun kalan $k - m$ üyesi, yönetimde olmayan $n - m$ kişiden, $\\binom{n-m}{k-m}$.\n\n---\n\nİki taraf da aynı seçimleri sayar, öyleyse eşittir. ∎"),
  ]),
  ...b(18, "u18-multinom", [
    s("bosluklu-us", 3, "$(1 - x^2 + x^3)^6$ açılımında $x^6$'nın katsayısı kaçtır?", ["−5", "35", "5", "−20", "15"],
      "$a$ parantezden $-x^2$, $c$ parantezden $x^3$ alınsın: $2a + 3c = 6$.\n\n---\n\n$a = 3, c = 0$: $\\binom{6}{3}(-1)^3 = -20$. $\\quad a = 0, c = 2$: $\\binom{6}{2} = 15$.\n\n---\n\n$-20 + 15 =$ **−5**. 35 yazan eksi işaretini unutmuştur."),
  ]),

  ...b(19, "u19-iki-uc", [
    s("asal120", 3, "2, 3, 5 ve 7'nin katları silinerek 1'den 120'ye kadar kaç **asal** sayı olduğu bulunacak. İçerme–dışlamayla, bu dört sayıdan hiçbirine bölünmeyen 27 sayı kaldığı hesaplanıyor. Kaç asal vardır?", ["30", "27", "31", "26", "28"],
      "$11^2 = 121 > 120$ olduğundan, 120'ye kadar asal olmayan her sayı ($1$ dışında) 2, 3, 5 ya da 7'ye bölünür. Kalan 27 sayının içinde asal olmayan yalnız **1**'dir.\n\n---\n\n$27 - 1 = 26$ asal.\n\n---\n\n2, 3, 5, 7 de silinmişti ama asaldır; geri ekle: $26 + 4 =$ **30**"),
  ]),
  ...b(19, "u19-uygulama", [
    s("yasak-blok", 3, "A, B, C, D, E, F harflerinin dizilişlerinin kaç tanesinde ne **AB** ne de **CD** bloğu vardır? (BA ve DC serbesttir.)", ["504", "480", "528", "336", "696"],
      "Hepsi $6! = 720$.\n\n---\n\nAB tek harf sayılır: $5! = 120$. CD için de 120. Blok içi yer değişmez, çünkü yalnız AB yasaktır.\n\n---\n\nİkisi birden: 4 parça, $4! = 24$.\n\n---\n\n$720 - (120 + 120) + 24 =$ **504**. 336 yazan, blok içini de $2$ ile çarpmıştır."),
  ]),
  ...b(19, "u19-duzensiz", [
    n("d6-bag", 2, "$D_4 = 9$ ve $D_5 = 44$ olduğuna göre, 6 kişinin hiçbirinin kendi paltosunu almadığı kaç durum vardır?", 265,
      "$D_n = (n-1)(D_{n-1} + D_{n-2})$ bağıntısını kullan.\n\n---\n\n$D_6 = 5 \\cdot (44 + 9) = 5 \\cdot 53 =$ **265**\n\n---\n\nÖteki bağıntıyla kontrol: $D_6 = 6 D_5 + (-1)^6 = 264 + 1 = 265$."),
    s("eski-komsu", 3, "1, 2, 3, 4, 5 numaralı kişiler bu sırayla yan yana oturuyor; kalkıp yeniden sıralanıyorlar. Hiç kimsenin **hemen sağında** eski sağ komşusu olmasın (12, 23, 34, 45 yan yana gelmesin). Kaç diziliş vardır?", ["53", "44", "120", "67", "11"],
      "Yasak bloklar 12, 23, 34, 45. Belirli $k$ blok varsa $5 - k$ parça dizilir: $(5-k)!$.\n\n---\n\n$5! - \\binom{4}{1}4! + \\binom{4}{2}3! - \\binom{4}{3}2! + \\binom{4}{4}1!$\n\n---\n\n$120 - 96 + 36 - 8 + 1 =$ **53**. Bu sayı $D_5 + D_4 = 44 + 9$'dur."),
    y("dn-ispat", 3, "$D_n = (n-1)(D_{n-1} + D_{n-2})$ bağıntısını ($n \\ge 3$), düzensizlikleri durumlara ayırarak gösteriniz.",
      "$n$ kişi ve $n$ şapka var; kimse kendi şapkasını almayacak. 1. kişi başka birinin, $k$'nin şapkasını alır: $k$ için $n - 1$ seçenek.\n\n---\n\n**$k$, 1'in şapkasını alırsa:** ikisi değiş tokuş etti. Kalan $n - 2$ kişi kendi arasında düzensizdir: $D_{n-2}$.\n\n---\n\n**$k$, 1'in şapkasını almazsa:** 1'in şapkasını $k$'nin \"yasak\" şapkası say. Artık $n - 1$ kişinin her birinin tam bir yasak şapkası vardır: $D_{n-1}$.\n\n---\n\nToplam $(n-1)(D_{n-2} + D_{n-1})$. ∎"),
    y("dn-eksi-bir", 3, "$D_n = (n-1)(D_{n-1} + D_{n-2})$ bağıntısından ve $D_1 = 0$, $D_2 = 1$ değerlerinden yola çıkarak $D_n = nD_{n-1} + (-1)^n$ olduğunu gösteriniz ($n \\ge 2$).",
      "$E_n = D_n - nD_{n-1}$ diyelim. $E_n = (-1)^n$ olduğunu göstereceğiz.\n\n---\n\nBağıntıdan $D_n - nD_{n-1} = -D_{n-1} + (n-1)D_{n-2}$, yani $E_n = -E_{n-1}$.\n\n---\n\nBaşlangıç: $E_2 = D_2 - 2D_1 = 1 = (-1)^2$.\n\n---\n\nHer adımda yalnız işaret değişir: $E_n = (-1)^n$. ∎"),
  ]),

  ...b(20, "u20-kurma", [
    n("fidan", 2, "Yeni süren bir dal ilk yılını büyüyerek geçirir; sonraki **her** yıl bir yeni dal verir. 1. yıl 1, 2. yıl yine 1 dal vardır; 3. yıl 2 dal olur. Dallar hiç kurumazsa 9. yıl kaç dal vardır?", 34,
      "$n$. yıldaki dallar: bir önceki yılın dalları ($f_{n-1}$) ve o yıl verilen yeni dallar.\n\n---\n\nYeni dal verebilenler, iki yıl önce var olanlardır: $f_{n-2}$. Öyleyse $f_n = f_{n-1} + f_{n-2}$.\n\n---\n\n1, 1, 2, 3, 5, 8, 13, 21, **34**"),
    s("uc-adim", 2, "Bir merdiven her adımda 1, 2 ya da 3 basamak çıkılıyor. 6 basamaklı merdiven kaç farklı biçimde çıkılır?", ["24", "13", "20", "32", "11"],
      "İlk adıma göre ayır: $s_n = s_{n-1} + s_{n-2} + s_{n-3}$.\n\n---\n\nBaşlangıç: $s_1 = 1$, $s_2 = 2$, $s_3 = 4$ (1+1+1, 1+2, 2+1, 3).\n\n---\n\n$s_4 = 7$, $s_5 = 13$, $s_6 = 4 + 7 + 13 =$ **24**"),
  ]),
  ...b(20, "u20-cozme", [
    y("tumevarim", 2, "$a_1 = 2$ ve $a_n = 3a_{n-1} + 2$ ise $a_n = 3^n - 1$ olduğunu tümevarımla gösteriniz.",
      "**Başlangıç,** $n = 1$: $3^1 - 1 = 2 = a_1$.\n\n---\n\n**Varsayım:** $a_n = 3^n - 1$ olsun.\n\n---\n\n**Adım:** $a_{n+1} = 3a_n + 2 = 3(3^n - 1) + 2 = 3^{n+1} - 3 + 2 = 3^{n+1} - 1$. ∎"),
  ]),
  ...b(20, "u20-dizgi", [
    s("bas-son-ayni", 3, "Yan yana 5 bayrak, 4 renkle boyanacak. Komşu bayrakların rengi **farklı**, ilk ve son bayrağın rengi **aynı** olacak. Kaç boyama vardır?", ["84", "324", "108", "240", "81"],
      "$b_n$: $n$ bayraklı, komşuları farklı ve iki ucu aynı renk boyamalar olsun.\n\n---\n\nSon bayrağı kaldır. Kalan $n - 1$ bayrağın komşuları farklıdır ($4 \\cdot 3^{n-2}$ tane) ve sonuncusu ilkinden **farklı** olmalıdır: $b_n = 4 \\cdot 3^{n-2} - b_{n-1}$.\n\n---\n\n$b_2 = 0$, $b_3 = 12 - 0 = 12$, $b_4 = 36 - 12 = 24$, $b_5 = 108 - 24 =$ **84**"),
  ]),
  ...b(20, "u20-geometri", [
    s("kiris7", 3, "Bir çemberin üzerindeki 7 nokta ikişer ikişer kirişlerle birleştiriliyor; hiçbir üç kiriş içeride aynı noktadan geçmiyor. Çemberin içi kaç bölgeye ayrılır?", ["57", "64", "56", "29", "36"],
      "Başta 1 bölge vardır. Her kiriş 1 bölge, her kesişme noktası 1 bölge daha ekler.\n\n---\n\nKiriş sayısı $\\binom{7}{2} = 21$. Her 4 nokta içeride tam bir kesişme verir: $\\binom{7}{4} = 35$.\n\n---\n\n$1 + 21 + 35 =$ **57**. İlk değerler 1, 2, 4, 8, 16 olduğu için 64 beklenir, ama örüntü 6. noktada bozulur (31)."),
  ]),
];
