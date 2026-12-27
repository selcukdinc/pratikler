import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_8: Ders = {
  hafta: 8,
  baslik: "ASIC, Yerleşim Planı ve Test",
  ozet: "ASIC türleri ve maliyet, yerleşim planı, saat ağacı ile kurulum ve tutma süreleri, tasarım kuralları, takılı kalma hataları, tarama zinciri ve yonga içi veri yolları.",
  bolumler: [
    {
      baslik: "ASIC türleri",
      metin: md(`
**Neden önemli?** "Bu ürün için hangi yolu seçerdiniz?" sorusunun cevabı teknikten çok adet ve paradır. FPGA ile ASIC'in başa baş hesabı [FPGA, 1. haftada](/fpga/ders/1); burada ASIC'in **kendi içindeki** seçenekler var.

| Tür | Ne hazır, ne sana özel? | Ne zaman? |
| --- | --- | --- |
| Tam özel (full custom) | hiçbir şey hazır değil, transistörler elle çizilir | bellek hücresi, analog, en yüksek başarım |
| Standart hücre | kapılar hazır çizili, yerleşim ve bütün maskeler sana özel | sayısal ASIC'lerin çoğu |
| Kapı dizisi (gate array) | transistörler önceden üretilmiş, yalnız **metal** katmanları sana özel | orta adet, kısa süre |

**Standart hücrelerin** hepsi aynı yüksekliktedir, genişlikleri değişir. Bu sayede sıralara dizilir ve besleme hatları kendiliğinden birleşir; yerleştirme otomatik yapılabilir.

**NRE** (non-recurring engineering), adetten bağımsız bir kez ödenen tasarım, maske ve doğrulama gideridir. Toplam maliyet = NRE + adet × birim maliyet. Tam özelde NRE en büyük, alan en küçüktür.

> **Çözümlü örnek:** Kapı dizisi NRE 100.000, birim 20; standart hücre NRE 500.000, birim 12. Kaç adetten sonra standart hücre ucuzdur?
>
> 1. NRE farkı 400.000, birim farkı 8.
> 2. 400.000 / 8 = 50.000 adet. Bunun üstünde standart hücre ucuzdur.

> **Sık hata:** Kapı dizisini FPGA ile karıştırmak. Kapı dizisi fabrikada metal maskesiyle bağlanır ve bir daha değişmez; FPGA masanda yeniden yapılandırılır.
`),
      dene: ["vl-8-basabas"],
    },
    {
      baslik: "Yerleşim planı",
      metin: md(`
**Neden önemli?** Kötü yerleşim planını sonraki hiçbir araç kurtaramaz: teller uzar, yönlendirme sıkışır, zamanlama tutmaz.

**Yerleşim planı** (floorplanning), hücreler tek tek yerleştirilmeden önce kalıbın kaba düzenini kurar. Kararlar sırayla:

1. **Çekirdek boyutu:** hücre alanı ve hedef kullanım oranından bulunur.
2. **Bacak halkası:** giriş-çıkış ve besleme bacaklarının sırası.
3. **Makrolar:** RAM ve PLL gibi hazır büyük bloklar; genellikle kenarlara, birbirleriyle konuşanlar yan yana.
4. **Güç dağıtımı:** çevrede halka, içeride şeritler.

[[G-H8-01]]

**Kullanım oranı** = hücre alanı / çekirdek alanı. Genellikle %70 dolayında başlanır; kalan boşluk teller, saat tamponları ve sonradan eklenecek hücreler içindir.

> **Çözümlü örnek:** Hücre alanı 1,4 mm², hedef kullanım %70, en-boy oranı 2 (yükseklik / genişlik). Çekirdeğin boyutları?
>
> 1. Çekirdek alanı = 1,4 / 0,7 = 2 mm².
> 2. Genişlik g, yükseklik 2g: 2g² = 2, g = 1 mm.
> 3. Genişlik 1 mm, yükseklik 2 mm.

**Gerilim düşümü** (IR drop): güç telleri ince olursa ortadaki hücrelere besleme eksik ulaşır ve yavaşlarlar. Şeritler bunun için vardır.

> **Sık hata:** Kullanım oranını %95 hedeflemek. Alan kazanılır gibi görünür ama tellere yer kalmaz; yönlendirme tamamlanamaz.
`),
      dene: ["vl-8-cekirdek"],
    },
    {
      baslik: "Saat ağacı ve zamanlama",
      metin: md(`
**Neden önemli?** "Bu devre en çok kaç MHz'de çalışır?" sorusunun tek bir formülü var. Kurulum ile tutma ihlalinin farkı ise şudur: birini saati yavaşlatarak düzeltirsin, öbürünü **düzeltemezsin**.

**Yerleştirme** hücrelere yer bulur, **saat ağacı sentezi** (CTS) saati tamponlarla bütün flip-flop'lara dağıtır, **yönlendirme** telleri çizer.

[[G-H8-02]]

- **Kurulum süresi** (setup): veri, kenardan bu kadar **önce** hazır olmalı.
- **Tutma süresi** (hold): veri, kenardan sonra bu kadar **değişmeden** kalmalı.

T ≥ t_cq + t_mantık + t_kurulum (en **uzun** yol için)

t_cq + t_mantık ≥ t_tutma + kayma (en **kısa** yol için)

Birincide periyot T vardır: saat yavaşlayınca düzelir. İkincide T **yoktur**: üretilmiş yongada tutma ihlali hiçbir frekansta düzelmez. Çaresi üretimden önce kısa yola gecikme tamponu eklemektir. Kaydırmalı yazmaç ve tarama zinciri bu yüzden risklidir: flip-flop'lar arasında mantık yoktur.

**Pay** (slack) = gereken zaman − varış zamanı. Eksi pay ihlaldir; payı en küçük olan yola **kritik yol** denir.

> **Çözümlü örnek:** t_cq = 0,5 ns, mantık 3,5 ns, kurulum 0,2 ns, saat 200 MHz. Pay kaçtır?
>
> 1. T = 1 / 200 MHz = 5 ns.
> 2. Gereken en kısa periyot = 0,5 + 3,5 + 0,2 = 4,2 ns.
> 3. Pay = 5 − 4,2 = 0,8 ns. Artı, yani zamanlama tutuyor.

Uzun bir yolu ikiye bölüp araya flip-flop koymaya **boru hattı** (pipeline) denir: frekans artar, sonuç bir saat geç gelir.

> **Sık hata:** Kritik yolu "en çok kapıdan geçen yol" sanmak. Belirleyici olan kapı sayısı değil, teller dahil toplam **gecikmedir**.
`),
      dene: ["vl-8-fmax"],
    },
    {
      baslik: "Tasarım kuralları, DRC ve LVS",
      metin: md(`
**Neden önemli?** Benzetimi kusursuz geçen bir tasarım, iki metal tel fazla yakın çizildiği için kısa devreyle üretilebilir. DRC ve LVS maskeye gitmeden önceki son iki kapıdır ve sık karıştırılır.

Fabrika her katman için sınırlar verir:

[[G-H8-03]]

- **En az genişlik:** daha ince tel kopabilir.
- **En az aralık:** daha yakın teller birleşebilir.
- **Çevreleme payı:** metal, bağlantı deliğini her yandan taşmalıdır; maske biraz kaysa bile delik metalin içinde kalır.

**Lambda (λ) kuralları:** Mead ve Conway'in yaklaşımında bütün ölçüler tek bir λ biriminin katıdır ve en küçük geçit uzunluğu 2λ'dır. Teknoloji değişince yalnız λ değişir, çizim ölçeklenir. Buna karşılık her katmana ayrı mikron değeri veren kurallar daha sıkı, dolayısıyla daha küçük alan sağlar; bugünkü teknolojiler bunları kullanır.

> **Çözümlü örnek:** 180 nm sürecinde λ kaçtır, 3λ genişliğinde tel kaç nm'dir?
>
> 1. 2λ = 180 nm, λ = 90 nm.
> 2. 3λ = 270 nm.

| Denetim | Sorusu | Bulduğu örnek |
| --- | --- | --- |
| DRC | çizim üretilebilir mi? | iki metal arası çok dar |
| ERC | elektriksel bağlantı mantıklı mı? | boşta kalmış geçit, beslemeye bağlanmamış kuyu |
| LVS | çizim, tasarlanan devreyle aynı mı? | yanlış yere bağlanmış ya da eksik tel |

> **Sık hata:** "DRC temizse devre doğrudur" demek. Bütün bir teli silsen DRC yine temiz kalır; eksik teli **LVS** bulur.
`),
      dene: ["vl-8-lvs"],
    },
    {
      baslik: "Üretim testi ve takılı kalma hataları",
      metin: md(`
**Neden önemli?** Doğrulama ile test ayrı şeylerdir. **Doğrulama** tasarımın doğru olduğunu bir kez, üretimden önce gösterir. **Test** üretilen **her** yonganın sağlam olduğuna bakar.

Üretim hatası sayısız biçimde olabilir. Bunun yerine basit bir model kullanılır: **takılı kalma** (stuck-at). Bir hat sürekli 0'da (takılı-0) ya da sürekli 1'de (takılı-1) kabul edilir. N hatlı devrede 2N olası tek hata vardır.

[[G-H8-04]]

Bir hatayı yakalayan vektör iki adımda bulunur:

1. **Uyarma** (activation): hatta, takıldığı değerin **tersini** üret. Takılı-0 için hat 1 olmalı.
2. **Yayma** (propagation): farkı çıkışa taşı. Yol üstündeki kapıların öteki girişlerine **etkisiz** değer ver: VE ve VE DEĞİL için 1, VEYA ve VEYA DEĞİL için 0.

> **Çözümlü örnek:** Y = A & B & C kapısında A girişi takılı-1. Hangi vektör yakalar?
>
> 1. Uyarma: A = 0.
> 2. Yayma: B = 1, C = 1.
> 3. A B C = 0 1 1. Sağlam yonga 0, arızalı yonga 1 verir.

**Hata kapsamı** = yakalanan hata / olası hata. Vektörleri bulan yazılıma ATPG denir.

> **Sık hata:** Yalnız uyarmayı düşünmek. Şekilde C = 1 verilirse hat yine uyarılır ama VEYA kapısının çıkışı her durumda 1'dir; hata **görünmez**.
`),
      dene: ["vl-8-vektor-veya"],
    },
    {
      baslik: "Test edilebilir tasarım: tarama ve BIST",
      metin: md(`
**Neden önemli?** Yonganın içindeki milyonlarca flip-flop'a bacaklardan ulaşılamaz. Test, tasarım biterken değil **tasarlanırken** düşünülmelidir (DFT, design for testability).

İki ölçü vardır. **Denetlenebilirlik**: iç bir hattı girişlerden istediğin değere getirebilme kolaylığı. **Gözlenebilirlik**: o hattın değerini çıkışlardan görebilme kolaylığı.

**Tarama zinciri** ikisini birden sağlar. Her flip-flop'un önüne bir çoklayıcı konur; test kipinde hepsi tek bir uzun kaydırmalı yazmaç olur:

[[G-H8-05]]

1. SE = 1: test vektörünü kaydırarak flip-flop'lara yükle.
2. SE = 0: **bir** saat ver; mantığın sonucu flip-flop'lara yakalanır.
3. SE = 1: sonucu dışarı kaydır, bu sırada sıradaki vektörü yükle.

Böylece ardışıl devrenin testi, çok daha kolay olan kombinasyonel teste indirgenir. Bedeli çoklayıcıların alanı ve küçük bir gecikmedir.

> **Çözümlü örnek:** 500 flip-flop'luk tek zincir, 20 vektör. Kaç saat gerekir?
>
> 1. Her vektör için 500 yükleme + 1 yakalama = 501.
> 2. Sonuncunun çıkışı için 500 saat daha: 20 × 501 + 500 = 10.520.
> 3. Zincir 10 paralel parçaya bölünürse kaydırma 50 saate iner: 20 × 51 + 50 = 1070.

**BIST** (built-in self test): yonga kendini sınar. Vektörleri **LFSR** (geri beslemeli kaydırmalı yazmaç) sözde rastgele üretir, yanıtlar tek bir **imzaya** sıkıştırılıp beklenenle karşılaştırılır. Belleklerde ve sahada açılış testinde kullanılır.

**JTAG** (sınır taraması) aynı fikri yonganın bacaklarına uygular; karttaki lehim hatalarını birkaç telle bulur.

> **Sık hata:** Tarama kipini "normal çalışmanın yavaş hâli" sanmak. Kaydırma sırasında flip-flop'larda anlamsız değerler dolaşır; devre o sırada işini **yapmaz**.
`),
      dene: ["vl-8-tarama-saat"],
    },
    {
      baslik: "Yonga içi veri yolları",
      metin: md(`
**Neden önemli?** Konu başlıkları notunda adı geçen Avalon ve AMBA, hazır blokları birbirine bağlamanın standart yollarıdır. Kısa cevaplı soruya yetecek kadarı burada.

Bir yongada işlemci, bellek ve çevre birimleri aynı veri yolunu paylaşır. **Yönetici** (master) isteği başlatır, **bağımlı** (slave) yanıtlar. Birden çok yönetici aynı anda isterse sırayı **hakem** (arbiter) belirler.

| Veri yolu | Kimin? | Nerede? |
| --- | --- | --- |
| Avalon | Altera / Intel FPGA | FPGA içi sistemler |
| AHB | Arm AMBA | hızlı bloklar: işlemci, bellek |
| ASB | Arm AMBA | AHB'nin eski karşılığı |
| APB | Arm AMBA | yavaş çevre birimleri: UART, zamanlayıcı |

AHB aktarımları boru hattında üst üste bindirir; APB basittir, her aktarım en az iki saat sürer ve az güç harcar. İkisinin arasına bir **köprü** konur. Hızlı ve yavaş birimleri ayrı yollara koymak, UART'ın işlemciyi bekletmesini önler.

Bir LED'i Avalon'a bağlamak, yazma isteği ve adresi görünce veriyi bir yazmaca alan, 4. ünitedeki yazma izinli flip-flop'tan ibarettir; yazmacın çıkışı LED'e gider.

> **Sık hata:** Hakemi köprü sanmak. **Hakem** aynı yolu kimin kullanacağına karar verir, **köprü** iki farklı yolu birbirine çevirir.
`),
      dene: ["vl-8-apb"],
    },
  ],
  test: ["vl-8-standart-hucre", "vl-8-kullanim", "vl-8-tutma", "vl-8-pay", "vl-8-lambda", "vl-8-uyarma", "vl-8-etkisiz", "vl-8-lfsr", "vl-8-hakem"],
};
