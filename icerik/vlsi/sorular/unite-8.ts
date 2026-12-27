import { turet } from "./yardimci.ts";

export const unite8 = [
  ...turet(8, "u8-tur", [
    {
      id: "vl-8-standart-hucre", tip: "mcq", zorluk: 1,
      soru: "Standart hücrelerin ortak özelliği hangisidir?",
      secenekler: ["Hepsi aynı genişliktedir", "Hepsi aynı yüksekliktedir", "Hepsi aynı işlevi yapar", "Hepsi aynı gecikmeye sahiptir"], dogru: 1,
      aciklama: "Aynı yükseklik, hücrelerin sıralara dizilmesini ve besleme hatlarının birleşmesini sağlar. Genişlik işleve göre değişir.",
    },
    {
      id: "vl-8-basabas", tip: "num", zorluk: 2,
      soru: "Kapı dizisi: NRE 60.000, birim 15. Standart hücre: NRE 300.000, birim 9. Kaç adette maliyetler eşitlenir?\n\n____ adet",
      bosluklar: [["40000"]],
      aciklama: "(300.000 − 60.000) / (15 − 9) = 240.000 / 6 = **40.000**. Daha çok üretilecekse standart hücre ucuzdur.",
    },
    {
      id: "vl-8-kapi-dizisi", tip: "mcq", zorluk: 2,
      soru: "Kapı dizisinde müşteriye özel olarak üretilen katmanlar hangileridir?",
      secenekler: ["Yalnız difüzyon", "Bütün katmanlar", "Yalnız polisilikon", "Yalnız metal"], dogru: 3,
      aciklama: "Transistörler önceden üretilip bekletilir, bağlantı metal maskeleriyle yapılır. Süre kısalır, ama alan verimi standart hücreden düşüktür.",
    },
  ]),
  ...turet(8, "u8-plan", [
    {
      id: "vl-8-kullanim", tip: "num", zorluk: 1,
      soru: "Çekirdek alanı 4 mm², hücrelerin toplam alanı 3 mm². Kullanım oranı yüzde kaçtır?\n\n% ____",
      bosluklar: [["75"]],
      aciklama: "3 / 4 = **%75**. Kalan alan teller ve sonradan eklenecek tamponlar içindir.",
    },
    {
      id: "vl-8-cekirdek", tip: "num", zorluk: 2,
      soru: "Hücre alanı 3,6 mm², hedef kullanım %80, en-boy oranı 2 (yükseklik / genişlik). Çekirdeğin genişliği ve yüksekliği kaç mm'dir?\n\ngenişlik: ____ mm, yükseklik: ____ mm",
      bosluklar: [["1.5"], ["3"]],
      aciklama: "Çekirdek alanı 3,6 / 0,8 = 4,5 mm². 2g² = 4,5, g² = 2,25, g = **1,5**; yükseklik **3**.",
    },
    {
      id: "vl-8-makro", tip: "mcq", zorluk: 2,
      soru: "RAM ve PLL gibi makrolar neden genellikle çekirdeğin kenarlarına konur?",
      secenekler: ["Ortada hücrelere ve tellere kesintisiz alan kalsın diye", "Makroların besleme bağlantısı hiç olmadığı için", "Makrolar en son katmanda üretildiği için", "Tasarım kuralları ortayı yasakladığı için"], dogru: 0,
      aciklama: "Ortadaki büyük blok telleri çevresinden dolaştırır; yollar uzar, sıkışıklık artar.",
    },
    {
      id: "vl-8-ir", tip: "tf", zorluk: 2, dogru: true,
      soru: "Güç şeritleri fazla ince olursa yonganın ortasındaki hücreler yavaşlayabilir.",
      aciklama: "Telin direncinde gerilim düşer (IR drop), hücre daha düşük beslemeyle çalışır ve gecikmesi artar.",
    },
  ]),
  ...turet(8, "u8-zaman", [
    {
      id: "vl-8-fmax", tip: "num", zorluk: 2,
      soru: "t_cq = 0,4 ns, en uzun mantık yolu 1,8 ns, kurulum süresi 0,3 ns. En yüksek saat frekansı kaç MHz'dir?\n\n____ MHz",
      bosluklar: [["400"]],
      aciklama: "T = 0,4 + 1,8 + 0,3 = 2,5 ns. f = 1 / 2,5 ns = **400 MHz**.",
    },
    {
      id: "vl-8-tutma", tip: "mcq", zorluk: 2,
      soru: "Üretilmiş bir yongada tutma süresi ihlali var. Saat frekansını düşürmek işe yarar mı?",
      secenekler: ["Evet, periyot uzar ve ihlal kaybolur", "Evet, ama yalnız düşük sıcaklıkta", "Hayır, tutma koşulunda periyot yer almaz", "Hayır, çünkü frekans artırılmalıdır"], dogru: 2,
      aciklama: "Koşul t_cq + t_mantık ≥ t_tutma + kayma; içinde T yoktur. Tasarım aşamasında kısa yola gecikme eklenir. **Kurulum** ihlali ise saati yavaşlatınca düzelir.",
    },
    {
      id: "vl-8-pay", tip: "num", zorluk: 2,
      soru: "Saat 250 MHz. Bir yolun saat-çıkış, mantık ve kurulum toplamı 4,6 ns. Pay (slack) kaç ns'dir?\n\n____ ns",
      bosluklar: [["-0.6"]],
      aciklama: "T = 4 ns. Pay = 4 − 4,6 = **−0,6 ns**: ihlal var. Mantık kısaltılır ya da boru hattıyla bölünür.",
    },
    {
      id: "vl-8-kisa-yol", tip: "mcq", zorluk: 3,
      soru: "Kaydırmalı yazmaç neden özellikle tutma süresi açısından risklidir?",
      secenekler: ["Çok fazla güç harcadığı için", "Arada mantık gecikmesi olmadığı için", "Kurulum süresi negatif olduğu için", "Saati asenkron olduğu için"], dogru: 1,
      aciklama: "t_mantık ≈ 0: koşul t_cq ≥ t_tutma + kayma olur. Saat kayması büyükse yeni veri, eski veri örneklenmeden ulaşır.",
    },
    {
      id: "vl-8-boru", tip: "tf", zorluk: 1, dogru: true,
      soru: "Uzun bir mantık yolunun ortasına yazmaç koymak saat frekansını artırabilir, ama sonucu bir saat geciktirir.",
      aciklama: "Buna boru hattı denir. Her saatte yeni bir giriş alınabildiği için toplam iş hızı artar.",
    },
  ]),
  ...turet(8, "u8-kural", [
    {
      id: "vl-8-lvs", tip: "mcq", zorluk: 2,
      soru: "Çizimde bir tel unutulmuş, ama bütün aralık ve genişlikler kurala uygun. Bunu hangi denetim bulur?",
      secenekler: ["DRC", "İşlevsel benzetim", "Sentez", "LVS"], dogru: 3,
      aciklama: "**LVS** çizimden devreyi çıkarıp bağlantı listesiyle karşılaştırır. DRC yalnız geometriye bakar.",
    },
    {
      id: "vl-8-lambda", tip: "num", zorluk: 2,
      soru: "En küçük geçit uzunluğu 2λ = 130 nm olan bir süreçte 4λ aralık kaç nm'dir?\n\n____ nm",
      bosluklar: [["260"]],
      aciklama: "λ = 65 nm, 4λ = **260 nm**.",
    },
    {
      id: "vl-8-erc", tip: "mcq", zorluk: 2,
      soru: "Hiçbir yere bağlanmamış bir transistör geçidini asıl arayan denetim hangisidir?",
      secenekler: ["ERC", "DRC", "STA", "ATPG"], dogru: 0,
      aciklama: "**ERC** elektriksel bağlantı kurallarına bakar: boşta geçit, bağlanmamış kuyu, beslemeler arası kısa devre.",
    },
    {
      id: "vl-8-cevreleme", tip: "mcq", zorluk: 2,
      soru: "Bağlantı deliğinin çevresinde metal payı bırakılmasının nedeni nedir?",
      secenekler: ["Deliğin direncini artırmak", "Katmanlar arasında sığa oluşturmak", "Maskeler biraz kaysa da bağlantıyı korumak", "Metali daha hızlı soğutmak"], dogru: 2,
      aciklama: "Her katman ayrı maskeyle desenlenir ve hizalama kusursuz değildir. Pay, deliğin metalin dışına taşmasını önler.",
    },
  ]),
  ...turet(8, "u8-hata", [
    {
      id: "vl-8-uyarma", tip: "mcq", zorluk: 1,
      soru: "Bir hattaki takılı-1 hatasını uyarmak için o hatta hangi değer üretilmelidir?",
      secenekler: ["1", "0", "z", "Fark etmez"], dogru: 1,
      aciklama: "Takıldığı değerin **tersi**: sağlam yongada 0, arızalıda 1 olur ve fark doğar.",
    },
    {
      id: "vl-8-etkisiz", tip: "mcq", zorluk: 2,
      soru: "Hata etkisini 2 girişli bir VEYA DEĞİL kapısından geçirmek için öteki girişe ne verilir?",
      secenekler: ["1", "x", "Hatalı hattın tersi", "0"], dogru: 3,
      aciklama: "VEYA ve VEYA DEĞİL için etkisiz değer **0**'dır. 1 verilirse çıkış öteki girişten bağımsız olur.",
    },
    {
      id: "vl-8-vektor-veya", tip: "mcq", zorluk: 3,
      soru: "Y = (A & B) | C devresinde B girişindeki takılı-1 hatasını yakalayan vektör (A, B, C) hangisidir?",
      secenekler: ["1, 0, 0", "0, 0, 0", "1, 1, 0", "1, 0, 1"], dogru: 0,
      aciklama: "Uyarma: B = 0. VE kapısından geçiş: A = 1. VEYA kapısından geçiş: C = 0. Sağlam Y = 0, arızalı Y = 1.",
    },
    {
      id: "vl-8-kapsam", tip: "num", zorluk: 2,
      soru: "40 hatlı devrede tek takılı kalma hataları modelleniyor. Test vektörleri 76 hatayı yakalıyor. Hata kapsamı yüzde kaçtır?\n\n% ____",
      bosluklar: [["95"]],
      aciklama: "Her hat için iki hata: 2 × 40 = 80. 76 / 80 = **%95**.",
    },
    {
      id: "vl-8-test-dogrulama", tip: "tf", zorluk: 1, dogru: false,
      soru: "Tasarım benzetimle doğrulandıysa üretilen yongaların tek tek sınanması gerekmez.",
      aciklama: "Doğrulama tasarımın, test ise **her yonganın** sağlamlığını gösterir. Toz, hizalama ve katkılama kusurları yongadan yongaya değişir.",
    },
  ]),
  ...turet(8, "u8-dft", [
    {
      id: "vl-8-tarama-saat", tip: "num", zorluk: 3,
      soru: "100 flip-flop'luk tek tarama zinciriyle 10 vektör uygulanıyor. Yeni vektör yüklenirken önceki yanıt dışarı kaydırılıyor. Toplam kaç saat gerekir?\n\n____ saat",
      bosluklar: [["1110"]],
      aciklama: "Vektör başına 100 yükleme + 1 yakalama: 10 × 101 = 1010. Son yanıtın çıkması için 100 daha: **1110**.",
    },
    {
      id: "vl-8-lfsr", tip: "mcq", zorluk: 2,
      soru: "BIST'te sözde rastgele test vektörlerini üreten blok hangisidir?",
      secenekler: ["PLL", "FIFO", "LFSR", "DRC"], dogru: 2,
      aciklama: "Geri beslemeli kaydırmalı yazmaç (LFSR) az donanımla uzun, tekrarlanabilir diziler üretir.",
    },
    {
      id: "vl-8-denetlenebilir", tip: "fill", zorluk: 2,
      soru: "İç bir hattı birincil girişlerden istenen değere getirebilme kolaylığına ____, değerini çıkışlardan görebilme kolaylığına gözlenebilirlik denir.",
      bosluklar: [["denetlenebilirlik", "kontrol edilebilirlik", "controllability"]],
      aciklama: "Tarama zinciri ikisini birden artırır: flip-flop'lara hem yazılır hem okunur.",
    },
    {
      id: "vl-8-yakalama", tip: "mcq", zorluk: 2,
      soru: "Tarama testinde kombinasyonel mantığın sonucu flip-flop'lara hangi durumda yakalanır?",
      secenekler: ["SE = 1 iken kaydırma sırasında", "SE = 0 iken verilen tek saatte", "Reset etkinken", "Saat dururken"], dogru: 1,
      aciklama: "SE = 0'da flip-flop'lar normal D girişinden, yani mantığın çıkışından yüklenir. Sonra SE = 1 ile sonuç dışarı kaydırılır.",
    },
  ]),
  ...turet(8, "u8-veriyolu", [
    {
      id: "vl-8-apb", tip: "mcq", zorluk: 1,
      soru: "AMBA ailesinde UART ve zamanlayıcı gibi yavaş çevre birimleri için düşünülen basit veri yolu hangisidir?",
      secenekler: ["AHB", "ASB", "Avalon", "APB"], dogru: 3,
      aciklama: "**APB** (peripheral bus) basit ve az güç harcar. AHB hızlı bloklar içindir, ASB onun eskisidir; Avalon ise AMBA'dan değil, Altera'dandır.",
    },
    {
      id: "vl-8-hakem", tip: "mcq", zorluk: 1,
      soru: "Aynı veri yolunu iki yönetici birden istediğinde kimin kullanacağına karar veren blok hangisidir?",
      secenekler: ["Hakem", "Köprü", "Kod çözücü", "Saat ağacı"], dogru: 0,
      aciklama: "**Hakem** (arbiter) sabit öncelikle ya da sırayla izin verir. Köprü iki ayrı veri yolunu birbirine bağlar.",
    },
  ]),
];
