// Sitedeki yenilikler, en yenisi en üstte. Kullanıcıya görünen her değişiklik
// (her PR) buraya bir kayıt ekler; yenilikler.test.ts sırayı ve biçimi denetler.
// Maddeler kullanıcının diliyle yazılır: ne değişti, sana ne kazandırır.
// Markdown alt kümesi kullanılabilir (`kod`, **kalın**). Yalnızca yöneticiyi ilgilendiren
// (yönetim paneli, Claude, yerel ajan) kayıt ya da madde kitle: "yonetici", yalnızca sınav
// hazırlayan akademisyeni ilgilendiren kitle: "akademisyen" alır.

// Kimin göreceği: herkes; akademisyen (akademisyen ve yönetici); yonetici (yalnızca yönetici).
// Kayıt bir kitle alabilir, tek tek maddeler de kendi kitlesini alabilir. Kişinin görebileceği
// maddesi kalmayan kayıt hiç görünmez ve "Yeni" rozetini artırmaz (src/lib/yenilik.ts).
export type Kitle = "herkes" | "akademisyen" | "yonetici";
export type Madde = string | { metin: string; kitle: Kitle };

export interface Yenilik {
  // Değişikliği getiren PR'ın numarası; kaydın kimliği de budur
  pr: number;
  // YYYY-AA-GG
  tarih: string;
  baslik: string;
  // Verilmezse herkes
  kitle?: Kitle;
  maddeler: Madde[];
}

export const YENILIKLER: Yenilik[] = [
  {
    pr: 94,
    tarih: "2026-12-28",
    baslik: "Benzer soru kartları her pratikte, daha iyi hızlı arama",
    maddeler: [
      "**Benzerini çöz** artık her pratikte var: derslerdeki \"Kendini dene\" sorularında ve soru havuzunda, aynı konudan sıradaki soru kartın üstüne biniyor.",
      "Kimya'daki derli toplu soru kartı bütün pratiklere geldi: bilgi satırı üstte, kısa şıklar yan yana.",
      "Hızlı arama dersleri öteki adlarıyla da buluyor: \"dijital sinyal işleme\" ya da \"digital signal processing\" yazınca DSP çıkıyor.",
      "Aramada her pratiğin rozeti kendi renginde. **Yalnız pratikler** seçilince yalnızca pratikler aranıyor; öteki pratiklerin üniteleri de bulunuyor.",
    ],
  },
  {
    pr: 93,
    tarih: "2026-12-28",
    baslik: "Kimya 18. ünite: bileşik adları artık baştan anlatılıyor",
    maddeler: [
      "**Siklo**, **-an**, **-en**, **-in**, **metil**, **-diol** gibi ad parçalarının ne dediği dersin en başında, örnek tablosuyla anlatılıyor. Halka ve ikili bağın neden H eksilttiği de yazıyor.",
      "Fonksiyonel gruplarda adların sonları, aromatiklikte **π elektronu**, **p orbitali** ve **konjuge** sözcükleri açıklandı.",
      "Siklohekzan sorusunun çözümü önce adı okuyor, sonra H sayıyor.",
    ],
  },
  {
    pr: 92,
    tarih: "2026-12-28",
    baslik: "Kimya'da soru ve şıklar aynı ekranda, bütün sitede hızlı geçiş",
    maddeler: [
      "Bilgisayarda üst çubuktaki **Hızlı geç** (Mac'te ⌘K, diğerlerinde Ctrl+K) ile ünite, sayfa, terim ya da başka bir pratiği yazarak açabilirsin.",
      "Ders sayfaları ekrana ortalandı: sağdaki boş şerit kalktı, satırlar biraz uzadı, **Bu ünitede** listesinde ✓ artık alt satıra düşmüyor.",
      "Karma test, tekrar ve çıkmış sorularda tek seçimli ayarlar yan yana tek bir çubukta. Çıkmış sınavlar listesi satır satır okunuyor.",
      "İlerlemem'deki takvimde bir güne dokununca o günün denemeleri altında yazıyor. Uzun sayfalarda yukarı kaydırınca başa dönme düğmesi çıkıyor.",
      "Boş ya da yüklenemeyen sayfalar ne yapabileceğini söylüyor.",
      "Kimya'nın karma test, tekrar, soru havuzu, çıkmış sorular ve ders sayfalarında şekil sorunun yanında duruyor, kısa şıklar yan yana diziliyor; şıkları görmek için aşağı kaydırman gerekmiyor.",
      "Bütün pratiklerde **Bir şık seç**, **Cevabını yaz** gibi basılamayan düğmeler kalktı; **Cevabı kontrol et** sen cevap verince çıkıyor.",
      "Karma testte, tekrarda ve benzer soru kartlarında başka bir soruya geçince açık çözüm kapanıyor; geri dönünce cevabın duruyor, **Çözümü göster** ile yeniden açabilirsin.",
      "Benzer soru kartlarının geçişinde ekranın üst kısmı artık atlamıyor.",
    ],
  },
  {
    pr: 91,
    tarih: "2026-12-28",
    baslik: "Benzer soru kartları küçüldü, çözüm kapatılabiliyor",
    maddeler: [
      "Kimya derslerindeki soru kartları artık ekranı kaplamıyor: şekil yanda, kısa şıklar yan yana, sorunun bilgisi kartın üstünde tek satırda.",
      "Bütün pratiklerde, cevaptan sonra açılan çözümü **Çözümü gizle** ile kapatıp yeniden açabilirsin; tekrar denemen gerekmez, açtığın adımlar unutulmaz.",
      "Uzun bir çözüm açıkken **Benzerini çöz** deyince sayfa artık yukarı sıçramıyor; yeni kart, baktığın yerin üstüne biniyor.",
    ],
  },
  {
    pr: 90,
    tarih: "2026-12-28",
    baslik: "Kimya derslerinde benzer sorular üst üste",
    maddeler: [
      "Kimya derslerindeki **Kendini dene** kartlarında **Benzerini çöz** düğmesi var: aynı mantıktaki sıradaki soru, çözdüğün kartın üstüne biner. Yanlış yaptıysan konuyu oturtursun, doğru yaptıysan o soruda olmayan bir tuzağı görürsün.",
      "Her benzer sorunun başında öncekinden **farkı** yazar. Alttaki kartlar ince birer basamak olarak görünür; basınca o karta ve cevabına dönersin.",
      "\"Şekildeki bileşiğin kapalı formülü nedir?\" sorularının çözümü baştan yazıldı: karbon, halka ve ikili bağ şekilden nasıl okunur, ilk H sayısı nereden gelir, neden çıkarılır. Çizimde her karbonun taşıdığı H da yazılı.",
      "Kimya'daki hesaplı ve adlandırmalı soruların kısa çözümleri adım adım açıldı; tuzaklı 12 yeni soru eklendi.",
    ],
  },
  {
    pr: 89,
    tarih: "2026-12-28",
    baslik: "Kimya finali ve Tıp Elektroniği'nin EKG haftaları",
    maddeler: [
      "**Kimya**'ya 2025 final sınavı eklendi: 20 çıkmış soru, adım adım çözümleriyle ve molekül çizimleriyle. Her şıktan ayrı bir soru türetildi: 100 yeni soru.",
      "Kimya'da **Final** sayfası açıldı: konular geçen yıl kaç soru geldiğine göre sıralı, her konudan derse ve testine geçebilirsin.",
      "Kimya'ya altı ünitenin ders anlatımı geldi: kimyasal bağlar, moleküller arası etkileşimler, asitler ve bazlar, derişim, kompleks bileşikler ve organik kimyaya giriş.",
      "**Tıp Elektroniği**'ne iki ünite eklendi (5-7. ve 8-9. hafta): biyopotansiyel ölçümü, CMRR, enstrümantasyon kuvvetlendiricisi, filtreler, örnekleme, EKG kağıdı, derivasyonlar ve ADC.",
      "Tıp Elektroniği'nde **Çözümlü örnek** etiketi: sunumlardaki çözümlü sorular aynı metinle. Önce kendi çözümünü yaz, sonra adım adım çözümle karşılaştır; ardından başka sayılarla türetilmişlerini çöz.",
      "İki pratiğe de konuyu akılda tutan benzetmeli çizimler eklendi: proton pası, yengeç ligand, tavana çarpan ofset asansörü ve diğerleri.",
    ],
  },
  {
    pr: 88,
    tarih: "2026-12-27",
    baslik: "Sınav kağıdı tasarımı, açılış ekranı ve mobil düzen",
    maddeler: [
      "Bütün öğrenci sayfaları **sınav kağıdı** dilinde birleşti: Literata başlıklar, optik form kabarcık şıklar, doğru cevapta fosforlu kalem, yanlışta kırmızı kalem çizgisi ve üç temada yüksek zıtlık.",
      "İlk açılışta 2B fizikle düşen, tutulup fırlatılabilen işaretler ve karakter çözülmesiyle karşılama geldi; tek tuşla ya da **Geç** ile hemen atlanır, sekiz saat boyunca geri dönen öğrenciyi bekletmez.",
      "Üst çubukta **konum yolu** (breadcrumb) ve sadeleştirilmiş görünüm (**Aa**) menüsü var; duyurular sığmadığında durdurulabilir kayan şeritte akar.",
      "**Tekrar** artık tek soruluk odaklanmış akışla çalışır; **Soru havuzu** tek satırlık süzgeç ve 20'şer yüklemeyle hızlandı; **Ders** sayfalarına okuma genişliği ve yapışkan içindekiler eklendi.",
      "**Bilgi notu**, **Simülasyon**, **MatStudio**, **Git**, **Sprint**, **Backlog**, **Sınav hazırlama** ve **Yönetim** ekranları 390 px mobil görünüm için sekmeli ve kartlı düzene geçti.",
      "**Nasıl kullanılır** (yığılan kartlar ve canlı önizlemeler), **Terimler** (harf başlıklı sözlük), **S.S.S.** (arama ve doğrudan bağlantı), **Yenilikler** (aya göre gruplama), **Hesap** ve **404** sayfaları yenilendi.",
    ],
  },
  {
    pr: 87,
    tarih: "2026-12-27",
    baslik: "VLSI'ya yeni yazılı sorular ve dersler arası bağlantılar",
    maddeler: [
      "**VLSI** final hazırlığına dört yeni kod yazma sorusu eklendi: 15 TL içecek otomatı (Mealy), 1010 örtüşmeyen dizi yakalayıcı (Moore), kendini sınayan FSM testbench'i ve fazladan işaretçi bitli FIFO.",
      "**Agile ve Scrum** ile **Backlog** arasındaki ortak konular tek yerde toplandı; diğer pratikte kısa özet ve doğrudan ünite bağlantısı kaldı.",
      "**DSP** ile **Biyomedikal** arasındaki genel Fourier, DFT/FFT, filtre ve dalgacık anlatımları sadeleştirilip karşılıklı bağlandı; Biyomedikal'in sınav formülleri ve tıbbi örnekleri korundu.",
    ],
  },
  {
    pr: 86,
    tarih: "2026-12-27",
    baslik: "İki yeni pratik ve Final çalışma sayfası",
    maddeler: [
      "**VLSI** pratiği açıldı: CMOS'tan Verilog'a, durum makinelerinden (FSM) FIFO'ya sekiz ünite. Çıkmış sınav soruları çözümleriyle burada; Moore ve Mealy makinesini ve FIFO'yu adım adım çalıştırabilirsin.",
      "**Yapay Sinir Ağları** pratiği açıldı: perceptron'dan geri yayılıma, SOM, LVQ, ART, Elman ve Hopfield ağlarına on ünite. Hesap soruları adım adım çözülür.",
      "**Final çalışma** sayfası geldi (VLSI, Yapay Sinir Ağları, Biyomedikal): neye hangi sırayla çalışacağını nedeniyle söyler. Her konudan dersteki yerine gider ya da yalnızca o konunun sorularını çözersin. Karma testteki **Final Hazırlık** kartı hepsini birden sorar.",
      "Biyomedikal sunumlarla yeniden karşılaştırıldı: altı yanlış bilgi düzeltildi, eksik ayrıntılar ve 25 soru eklendi.",
      "Sekiz pratikte aynı bilgiyi soran sorular eşleştirildi; soru havuzunda artık art arda çıkmaz.",
    ],
  },
  {
    pr: 85,
    tarih: "2026-12-27",
    baslik: "Bugünkü çalışman ve daha rahat bir test ekranı",
    maddeler: [
      "Soru havuzunda **Bugün** süzgeci var: bugün çözdüklerin, çözemediklerin ve henüz bakmadıkların. Eski cevapların bu sayılara karışmaz.",
      "Üst çubukta bugün kaç soru cevapladığın, kaçının doğru kaçının yanlış olduğu yazar. Üstüne basınca bugün çözemediklerin açılır.",
      "Karma testin başında bugünkü yanlışlarını tek düğmeyle yeniden çözersin. **Final Hazırlık** bugün baktığın soruları işaretler ve kalanlarla devam eder; ertesi gün baştan başlar.",
      "Sorular ve şıklar daha büyük; şıkkın bütün satırına basabilirsin. Cevaptan sonra seçtiğin ve doğru olan şık yerinde işaretlenir.",
      "Testte **Sonraki soru** düğmesi hep görünür, klavyede Enter ile de ilerlersin. Önceki soruya dönünce cevabın ve açıklaması yerinde durur.",
      "Test bitince yanlışların açıklamalarıyla aynı sayfada listelenir; yanlışlarını yeniden çözebilir ya da boş bıraktıklarınla devam edebilirsin.",
    ],
  },
  {
    pr: 84,
    tarih: "2026-12-27",
    baslik: "Girişimcilik: 80 soruluk Final Hazırlık testi",
    maddeler: [
      "Girişimcilik'te karma testin başına **Final Hazırlık** kartı geldi: KOSGEB kitabının ilk sekiz ünitesindeki 80 bölüm sonu sorusunu tek düğmeyle, karışık sırayla çözersin.",
      "8. ünitenin (Pazarlama) eksik 7 kitap sorusu eklendi. Sitede zaten olan sorular yinelenmedi, onlara da **Final Hazırlık** etiketi verildi.",
      "Soru havuzunda **Kaynak** satırından Final Hazırlık'ı seçerek aynı soruları ünite ünite de çalışabilirsin.",
    ],
  },
  {
    pr: 83,
    tarih: "2026-12-26",
    baslik: "Bilgi notu Safari'de de doğru yazdırılıyor",
    maddeler: [
      "FPGA **Bilgi notu** Safari'den yazdırılınca ya da PDF olarak kaydedilince dört sütun tek sütuna dönüşüyor, metnin bir kısmı kağıdın dışında kalıyordu. Artık ekranda gördüğün gibi iki sayfa çıkar.",
      "Yazı baskıda ekrandakinden küçük çıkıyordu; artık ekranda ölçülen puntoyla basılıyor.",
    ],
  },
  {
    pr: 82,
    tarih: "2026-12-26",
    baslik: "FPGA: 7, 8, 10 ve 11. haftalar ve tek sayfalık bilgi notu",
    maddeler: [
      "FPGA'ya dört hafta eklendi: **component, saat bölücü ve IP core ile ROM** (7), **Nexys 4 kartı ve testbench** (8), **for generate, generic ve function** (10), **durum makineleri** (11). Derslerdeki örnekler tarayıcıda çalışır.",
      "Bu haftalar için 75 yeni soru var. Beşinde kodu sen yazarsın: saat bölücü, 4 bitlik toplayıcı, eşlik denetimi, 1101 yakalayıcı ve çamaşır makinesi.",
      "Menüdeki yeni **Bilgi notu** sayfası bütün dersin en önemli ayrıntılarını bir A4'ün önüne ve arkasına sığdırır. Yazdırabilir ya da PDF olarak indirebilirsin.",
    ],
  },
  {
    pr: 80,
    tarih: "2026-12-24",
    baslik: "Yeni pratik: Tonal Armoni",
    maddeler: [
      "**Tonal Armoni** pratiği açıldı: Batı müziği nazariyatı dersi için roman rakamıyla analiz, melodi yazma, dört sesli yazımda ses aralıkları, yakın ve açık yapı, paralel 5'li ve 8'liler. Konular Kostka & Payne'in Tonal Harmony kitabının sırasını izliyor.",
      "Sanal Lab'da porteye kendin nota yazdığın sekiz senaryo var: alto ve tenoru doldur, akor dizisine melodi yaz, koral analiz et, paralel avına çık. Yazdığın her nota kurallarla anında denetlenir ve yanlışın açıklanır.",
      "Her pasajı tarayıcıda dinleyebilirsin; melodi senaryosunda yazdığın melodinin altına üç ses kendiliğinden yazılıp birlikte çalınır.",
      "Soru havuzunda 65 soru var; yarısı porte üzerinde verilen bir pasajı okumayı istiyor. Kitabın nota örnekleri kopyalanmadı, bütün örnekler yeniden yazıldı.",
    ],
  },
  {
    pr: 79,
    tarih: "2026-12-24",
    baslik: "Ekran turu, Kahve teması ve Git 2.53",
    maddeler: [
      "Üst çubuktaki **?** düğmesi bulunduğun ekranı adım adım tanıtır: anlatılan yer aydınlanır, yanında kısa bir açıklama çıkar. Siteye ilk kez gelen kişiye kısa bir tanıtım turu kendiliğinden açılır.",
      "Tema seçmediysen site artık **Kahve** temasıyla açılıyor. Daha önce seçtiğin tema aynı kalır; üst çubuktaki listeden istediğin zaman değiştirebilirsin.",
      "**Git ve GitHub**'daki sanal terminal artık Git 2.53 gibi davranıyor; çıktılar gerçek Git 2.53 ile karşılaştırılarak sınandı. İpuçları `git config set advice...` ile kapatılabiliyor, `git fetch` `origin/HEAD`'i de kuruyor.",
      "**FPGA**'da cevabı verilen değerlerden bulunan sorular **Hesap** etiketi aldı; soru havuzunda bu etikete göre süzebilirsin.",
    ],
  },
  {
    pr: 78,
    tarih: "2026-12-24",
    baslik: "Üç yeni pratik ve final soruları",
    maddeler: [
      "**Programlama (C)** açıldı: 2024-2026 arasındaki altı sınavın soruları ve türetilmiş sorular. Kod yazma sorularının örnek çözümleri derlenip denendi.",
      "**Elektrik Enerjisi Dağıtımı** açıldı: üç geçmiş sınavın kompanzasyon, gerilim düşümü, kesit seçimi ve güç kaybı soruları adım adım çözümleriyle.",
      "**Aydınlatma ve İç Tesisat** açıldı: 2025 finalinde çıkan tarifler, anahtar bağlantı şemaları ve kaçak akım rölesi, ayrıca gerilim düşümü hesapları.",
      "**İş İngilizcesi**'ne final konuları eklendi: güç elektroniğinden yapay zekâya 6-14. haftalar, quizdeki beş kalıpla.",
      "**Ayrık**'a 2024-2025 finalinin soruları ve yeni bir ünite eklendi: diller, liste fonksiyonları ve tümevarımlı tanım.",
      "**DSP**'ye iki geçmiş sınavın soruları **Çıkmış** etiketiyle eklendi.",
    ],
  },
  {
    pr: 76,
    tarih: "2026-11-19",
    baslik: "Yeni pratik: Backlog: Epic, Feature, User Story",
    maddeler: [
      "Yeni pratik yayında: **Backlog: Epic, Feature, User Story** (`/backlog`). Belirsiz bir istekten Sprint'e hazır story'lere: iş hiyerarşisi, user story, INVEST, kabul kriterleri, story bölme, tahmin, sıralama, refinement ve sürüm planlama 12 ünitede, 287 soruyla.",
      "Agile ve Scrum pratiğindeki Kampüs Yemekhanesi squad'ı burada Sprint'ten önceki işi yapıyor; senaryolarda squad'ın üstünde epic ve feature yazıp story onaylayan kurgusal bir Teknik Liderlik var.",
      "**Backlog Atölyesi:** sanal squad'ın Product Owner'ı ol. Epic, feature ve story ağacını kur, story'leri yaz ve böl, kabul kriterlerini ekle, sanal takımla Planning Poker oyna, backlog'u Teknik Liderlik'in onayına gönder. 7 hedefli görev var.",
      "Atölyede hazırladığın backlog'u Agile ve Scrum pratiğinin **Sprint Simülatörü**'ne aktarıp oynayabilirsin: yatay dilimler değer vermez, konuşulmamış riskler story'yi büyütür, olumsuz yolu olmayan story Review'da geri döner.",
      "Sanal Lab'de 19 deney: story map, story ve Gherkin kurucu, Example Mapping, pasta dilimleyici, SPIDR, kova yöntemi, Kano, WSJF hesaplayıcı ve burnup üzerinde sürüm tahmincisi.",
      "Nereden başlayacağını bilmiyorsan konu anlatımlarının başındaki 9 soruluk seviye testini çöz. Agile ve Scrum derslerindeki Backlog pratiği anmaları artık bu pratiğe bağlantı veriyor.",
      { metin: "9-12. üniteler (85 soru), 5 deney, atölyeye 2 görev (WSJF sırası, ilk sürüm), Sprint Simülatörü'ne aktarım (`src/backlog/aktar.ts`, `backlog:sprint-aktarim`), seviye testi, tanıtım adımları, ders metinlerinde site içi bağlantı (`[metin](/yol)`), `yayinda: true`. Migration: `0059_backlog_yayin.sql`.", kitle: "yonetici" },
    ],
  },
  {
    pr: 75,
    tarih: "2026-11-19",
    baslik: "Backlog Atölyesi: Sprint'ten önceki işi yap",
    kitle: "yonetici",
    maddeler: [
      "Backlog pratiğine yeni bir sayfa geldi: Nurten Hanım'ın isteğinden epic, feature ve story ağacını kurarsın; story'leri yazar, kabul kriterlerini ekler ve her story'nin INVEST göstergesini canlı izlersin.",
      "Sanal takımla Planning Poker: farklı kart açana sorunca takımın bilmediğin bilgisi ortaya çıkar, story'nin tahmini değişir ya da bir spike doğar.",
      "Backlog'u kurgusal Teknik Liderlik'in onayına gönderirsin; yatay dilim, test edilemeyen kabul kriteri ya da eksik olumsuz yol gibi notlarla geri döner.",
      "İlk beş hedefli görev: üç dikey dilim, epic'i feature'lara bölmek, yatay backlog'u dikeye çevirmek, Poker'daki farkı çözmek ve onayı ilk turda almak. Pratik henüz yayında değil.",
    ],
  },
  {
    pr: 74,
    tarih: "2026-11-19",
    baslik: "Backlog pratiği: INVEST, kabul kriterleri, story bölme ve story olmayan işler",
    kitle: "yonetici",
    maddeler: [
      "5-8. üniteler eklendi: yaklaşık 100 yeni soru ve dört ünitenin ders anlatımı.",
      "Yeni Lab deneyleri: INVEST dedektifi, Gherkin kurucu, Example Mapping masası, pasta dilimleyici, SPIDR bölücü ve \"NFR nereye yazılır?\" kartları.",
      "Pratik henüz yayında değil; yalnızca yönetici görür.",
    ],
  },
  {
    pr: 73,
    tarih: "2026-11-19",
    baslik: "Backlog pratiği: ilk dört ünitenin dersleri ve 8 Lab deneyi",
    kitle: "yonetici",
    maddeler: [
      "Backlog'un temeli ve user story'ye giriş (1-4. üniteler) için 28 bölümlük ders anlatımı; açılış sayfası artık ders listesi. Bölümlerde `> **Kaynak ne der:**` kutusu Rehber'in ya da tekniğin sahibinin tanımını, `> **Sahada:**` kutusu squad'daki uygulamayı gösteriyor.",
      "8 etkileşim ve Sanal Lab deneyi: backlog buzdağı, backlog sağlık kontrolü (DEEP), hiyerarşi ağacı, araç çevirmeni (SAFe, Azure Boards, Jira, ClickUp), etki haritası, story map ve sürüm dilimi, story kurucu, iyi mi kötü mü?",
      "Pratik henüz yayında değil.",
    ],
  },
  {
    pr: 72,
    tarih: "2026-11-19",
    baslik: "Backlog pratiği hazırlanıyor: iskelet ve ilk 106 soru",
    kitle: "yonetici",
    maddeler: [
      "Yeni pratik **Backlog: Epic, Feature, User Story** (`/backlog`, soru öneki `bl-`, katalog alanı Yazılım) açıldı ama henüz yayında değil: 12 ünite üç grupta (Backlog'un temeli, User story zanaatı, Tahmin, sıralama ve hazırlık). Agile, Backlog ve Ölçekli Agile üçlüsünün ikincisi.",
      "İlk dört ünitede (Product Backlog'a yakından bakış, iş hiyerarşisi, vizyondan backlog'a, user story nedir?) 106 soru; etiketler Kaynak, Kavram, Sahada, Senaryo ve Hesap. Senaryolar Agile ve Scrum pratiğindeki 12 kişilik squad'da geçiyor; squad'ın üstünde epic ve feature yazıp story onaylayan kurgusal bir Teknik Liderlik var.",
      "Yayından önce uzak D1'e `0056_backlog_ayarlari.sql` ve `0057_backlog_sorular.sql` uygulanmalı. Plan: `docs/plan-backlog-pratigi.md`.",
    ],
  },
  {
    pr: 70,
    tarih: "2026-11-17",
    baslik: "Yeni pratik: Agile ve Scrum",
    maddeler: [
      "Yeni pratik yayında: **Agile ve Scrum** (`/agile`). Agile'ın köklerinden Scrum Rehberi 2020'ye, Kanban ve XP'den sahadaki zor durumlara 13 ünite ve 347 soru.",
      "Her konu önce Rehber'in ne dediğiyle, sonra gerçek takımlarda nasıl göründüğüyle anlatılıyor; Rehber'de olmayan uygulamalar (story point, Definition of Ready, burndown) açıkça öyle anılıyor.",
      "**Sprint simülatörü:** 12 kişilik sanal bir squad'ın Sprint'lerini yönet. Sprint Goal seç, iş al, her gün gelen olaylara karşılık ver, Review ve Retro'yu yap. 12 görev acil istekten teknik borca kadar sahadaki durumları açıyor.",
      "Sanal Lab'de 28 deney: değer eğrisi, Little yasası, burndown okuma, CFD, Monte Carlo, Kanban tahtası, teknik borç faizi, bağımlılık panosu ve \"Scrum Master şimdi ne yapar?\" dallanan senaryoları.",
      "Nereden başlayacağını bilmiyorsan konu anlatımlarının başındaki 9 soruluk seviye testini çöz.",
      { metin: "12-13. üniteler (49 soru), simülatöre 8 görev, seviye testi, tanıtım adımları, `yayinda: true`. Migration: `0055_agile_yayin.sql`. Örnek oyuncu Sprint 2'den sonra hedefi değiştirip duruyordu; düzeltildi.", kitle: "yonetici" },
    ],
  },
  {
    pr: 69,
    tarih: "2026-11-17",
    baslik: "Agile ve Scrum: ölçüm, Kanban ve XP",
    kitle: "yonetici",
    maddeler: [
      "Üç yeni ünite: Görünürlük ve Ölçüm, Kanban ve Scrum, XP ve Teknik Mükemmellik; 76 yeni soruyla toplam 301 soru.",
      "Yeni etkileşimler: burndown okuma, kümülatif akış diyagramı, Monte Carlo tahmini, Kanban tahtası, Scrum mı Kanban mı?, teknik borç faizi ve XP pratikleri.",
      "Pratik henüz yayında değil; son adımda açılacak.",
    ],
  },
  {
    pr: 68,
    tarih: "2026-11-17",
    baslik: "Agile ve Scrum: Sprint simülatörü",
    kitle: "yonetici",
    maddeler: [
      "Menüde yeni sayfa: **Sprint simülatörü** (`/agile/sprint`). 12 kişilik Kampüs Yemekhanesi squad'ıyla Sprint Planning'de Sprint Goal seçip iş alıyorsun. On iş günü boyunca gelen olaylara (acil istek, hasta geliştirici, uzayan Daily, canlıda hata...) karşılık veriyorsun. Sonra Review'da Increment'i, Retro'da bir iyileştirmeyi seçiyorsun. Burndown, moral, odak, teknik borç ve paydaş güveni her gün değişiyor.",
      "Her kararın Rehber'e uygun olup olmadığı ve nedeni hemen görünüyor; oyun sonunda bir karne var. Serbest oyun 4 Sprint sürüyor, Scrum Master ya da Product Owner olarak oynanıyor ve olaylar her oyunda değişiyor. İlk dört hedefli görev: İlk Sprint Goal'ün, Sprint ortasında acil istek, Daily'yi geri kazan, Ne kadar iş alınır?",
      "Motor `src/scrum/motor.ts` (saf TypeScript, tohumlu rastgelelik, durum düz JSON); senaryo ve görevler `icerik/agile/istemci/simulasyon`. Her görevin örnek çözümü testte oynatılıyor. Oyun ve tamamlanan görevler yalnızca tarayıcıda saklanıyor; sunucuya istek atılmıyor.",
    ],
  },
  {
    pr: 67,
    tarih: "2026-11-17",
    baslik: "Agile ve Scrum: Scrum Takımı, etkinlikler ve artefaktlar (5-8. üniteler)",
    kitle: "yonetici",
    maddeler: [
      "113 yeni soru: Scrum Takımı'nın hesap verebilirlikleri, Sprint ve Sprint Planning, Daily Scrum, Review ve Retrospective, artefaktlar ve taahhütleri. Senaryolar 12 kişilik büyük squad üzerine kurulu (uzayan Daily, iki takıma bölünme, ortak DoD). Pratikte artık 225 soru var.",
      "Dört ünitenin ders anlatımı (26 bölüm) ve Sanal Lab'de 6 yeni deney: Kim karar verir?, time-box hesaplayıcı, Daily mi durum raporu mu?, Retro tahtası, DoD kurucu ve artefakt-taahhüt eşleştirme.",
      "Time-box ve DoD hesaplarını `icerik/agile/istemci/etkilesim/scrum.test.ts` sınıyor. Migration: `0053_agile_scrum.sql` (soru listesi).",
    ],
  },
  {
    pr: 66,
    tarih: "2026-11-17",
    baslik: "Agile ve Scrum: ilk dört ünitenin dersleri ve 11 Lab deneyi",
    kitle: "yonetici",
    maddeler: [
      "Agile'ın kökleri ve Scrum'a giriş ünitelerine ders anlatımı eklendi (30 bölüm). Bölümlerde iki yeni not kutusu var: Rehber'in kendi cümlesi için `> **Rehber ne der:**`, gerçek takımlardaki uygulama için `> **Sahada:**`; ikisi de bütün pratiklerde kullanılabilir.",
      "Sanal Lab'de 11 deney: değer eğrisi (waterfall ile Sprint'ler), Cynefin sınıflandırıcı, Manifesto değerleri, 12 ilke, parti büyüklüğü oyunu, Little yasası, darboğaz şeridi, israf avı, sütun dedektifi, \"Rehber'de var mı?\" ve organizasyon şemalarındaki terimlerin kaynağını bulduran terim haritası. Hiçbiri sunucuya istek atmıyor.",
      "Pratik ders listesiyle açılıyor. Hesapları `icerik/agile/istemci/etkilesim/akis.test.ts` sınıyor (parti oyunu soru cevaplarıyla aynı: 80 ve 23 dakika). Migration yok.",
    ],
  },
  {
    pr: 65,
    tarih: "2026-11-17",
    baslik: "Agile ve Scrum pratiği hazırlanıyor: iskelet ve ilk 112 soru",
    kitle: "yonetici",
    maddeler: [
      "Yeni pratik **Agile ve Scrum** (`/agile`, soru öneki `ag-`, katalog alanı Yazılım) açıldı ama henüz yayında değil: 13 ünite üç grupta (Agile'ın kökleri, Scrum çerçevesi, Sahada agile). Agile, Backlog ve Ölçekli Agile üçlüsünün ilki.",
      "İlk dört ünitede (neden agile, Manifesto ve 12 ilke, Lean ve akış, Scrum'a giriş) 112 soru; etiketler Rehber, Kavram, Sahada, Senaryo ve Hesap. Senaryolar büyük bir squad'da (12 kişi, PO, Scrum Master, Tech Lead ve QA, DevOps, Engineering chapter'ları) geçiyor; 4. ünitede squad, tribe, chapter, epic ve Tech Lead gibi terimlerin nereden geldiğini ayıran bir terim haritası var.",
      "Yayından önce uzak D1'e `0051_agile_ayarlari.sql` ve `0052_agile_sorular.sql` uygulanmalı. Plan: `docs/plan-agile-scrum-pratigi.md`.",
    ],
  },
  {
    pr: 63,
    tarih: "2026-11-16",
    baslik: "Şifreleme: vaka çalışmaları, tasarım alıştırmaları ve kod atölyesi",
    maddeler: [
      "**19. ünite: Vaka çalışmaları ve tasarım.** WhatsApp, Signal, Telegram'ın iki sohbet türü, iMessage ve PGP'li e-posta altı güvenlik özelliğinde yan yana. Şifreli e-postanın neden yaygınlaşmadığını ve bir tehdit modelinin mimariyi nasıl belirlediğini öğren.",
      "**Mesajlaşma simülatöründe hazır ayarlar.** Bu ürünlerin altı sadeleştirilmiş modelini tek dokunuşla aç, yedi saldırganın gözünden neyin değiştiğine bak. Her ayar kısa notlar ve kaynak bağlantısıyla gelir.",
      "**İki tasarım alıştırması.** Anonim bir geri bildirim platformu ve dokuz aylık bir kişisel paylaşım uygulaması için tehdit kartlarını seç, dört mimariyi karşılaştır, ürün sahibine sorulacak kararların etkisini gör.",
      "**Web Crypto kod atölyesi.** Hash, HMAC, AES-GCM, PBKDF2, HKDF, ECDH ve imza çağrılarını kendin yaz; son görevde nonce tekrarlayan bir sistemi kır. Kod yalnız tarayıcında çalışır.",
      "Nasıl kullanılır sayfası Şifreleme'ye özel adımlarla yenilendi; Hakkında'da içeriğin hazırlandığı tarih görünüyor.",
      { kitle: "yonetici", metin: "7 kavram, 27 soru (yeni `tasarim` etiketi), bir ders, dört şekil (hepsi Sanal Lab'de). Vakalar `src/kripto/mesajlasma/vakalar.ts`, alıştırmalar `src/kripto/tasarim.ts`, atölye `src/kripto/atolye.ts` ve Web Worker'ı; atölyenin her görevinin örnek çözümü testte çalıştırılır. Güncelleme adımları `docs/surum-guncelleme.md`. Soru göçü `0050_sifreleme_tasarim.sql`." },
    ],
  },
  {
    pr: 62,
    tarih: "2026-11-16",
    baslik: "Şifreleme: saldırılar ve post-kuantum kriptografi",
    maddeler: [
      "**17. ünite: Saldırılar ve uygulama hataları.** Aynı nonce'la şifrelenmiş iki mesajı anahtarsız çöz, yalnız \"dolgu hatalı\" diyen bir sunucudan şifreli bakiyeyi bayt bayt çıkar, yanıt sürelerinden PIN'i bul ve benzetilmiş güç izlerinden AES anahtarını korelasyonla yakala. Maskeleme ve sabit zamanlı kodun bunları nasıl durdurduğunu gör.",
      "**18. ünite: Post-kuantum kriptografi.** Shor ve Grover neyi kırar, \"şimdi topla, sonra çöz\" neden bugünün sorunu? Gürültülü denklemler oyunu, oyuncak ML-KEM ve tarayıcının her gün yaptığı hibrit X25519MLKEM768 el sıkışması.",
      { kitle: "yonetici", metin: "14 kavram, 48 soru, iki ders, yedi şekil (hepsi Sanal Lab'de). Oyuncaklar `src/kripto/oyuncak/saldiri.ts` (padding oracle, zamanlama, CPA) ve `kafes.ts` (LWE, modül-LWE KEM); testleri `saldiri.test.ts`. Gerçek ML-KEM için `@noble/post-quantum` eklemek bu oturumda engellendi; şekil oyuncak sürümle çalışıyor, gerçek boylar tabloda. Soru göçü `0049_sifreleme_saldiri.sql`." },
    ],
  },
  {
    pr: 61,
    tarih: "2026-11-16",
    baslik: "Şifreleme: sıfır bilgili depolama ve görsel kriptografi",
    maddeler: [
      "**15. ünite: Sıfır bilgili depolama.** Parola yöneticileri senin parolalarını nasıl saklar da kendileri göremez? Ana paroladan kasa anahtarına uzanan zinciri gerçek anahtarlarla kur, sunucunun veritabanında neyin durduğuna bak, \"parolamı unuttum\" senaryolarını dört mimaride karşılaştır ve kendi şifreli not defterini dene.",
      "**16. ünite: Görsel kriptografi ve steganografi.** Mesajını iki gürültü payına böl ve payları üst üste koyup gözünle çöz; bir mesajı görselin en düşük bitlerine sakla ve bit düzleminin onu nasıl ele verdiğini gör; pikselleri karıştırmanın neden şifreleme sayılmadığını tek bir görselle kanıtla.",
      { kitle: "yonetici", metin: "13 kavram, 45 soru, iki ders, altı şekil (hepsi Sanal Lab'de). Kasa zinciri `src/kripto/kasa.ts` (Web Crypto), görsel paylar, LSB ve piksel karıştırma `src/kripto/oyuncak/gorsel.ts`; ikisi de testli. Soru göçü `0048_sifreleme_depolama.sql`." },
    ],
  },
  {
    pr: 60,
    tarih: "2026-11-16",
    baslik: "Yeni pratik: Şifreleme",
    maddeler: [
      "**Şifreleme** pratiği açıldı (`/sifreleme`). Sezar'dan AES'e, hash ve parola saklamadan RSA, eliptik eğriler ve TLS'e, uçtan uca şifreli mesajlaşmaya kadar 14 ünite ve 350'yi aşkın soru. Kalan üniteler (sıfır bilgili depolama, görsel kriptografi, uygulama hataları, post-kuantum ve tasarım) yakında.",
      "Her ders bir deneyle başlar: Enigma'yı çevir, ECB'nin maskotu nasıl ele verdiğini gör, SHA-256'yı adım adım hesapla, TLS el sıkışmasını mesaj mesaj izle. Gerçek şifreleme işlemleri tarayıcının Web Crypto'suyla yapılır; eğitim için yazılan küçük uygulamalar \"oyuncak\" diye etiketlidir.",
      "**Mesajlaşma simülatörü:** Kendi mesajlaşma uygulamanı tasarla. Şifrelemeyi, anahtarların yerini, yedeği ve kaybolan mesajları seç; ağı dinleyenden çalınan telefona yedi saldırganın her mesajdan ne gördüğüne bak. 14 görevle ileri gizliliği, sahte anahtar saldırısını ve en zayıf halkayı kendin bul.",
      { kitle: "yonetici", metin: "13. ünite (Uçtan uca şifreleme ve Double Ratchet) ve 14. ünite (Gruplar, cihazlar ve metadata): 15 kavram, 37 soru, iki ders. Yeni şekiller: gerçek anahtarlarla cırcır dişlileri, X3DH'nin dört DH hesabı, güvenlik numarası oyunu, Sender Keys ile MLS ağacı karşılaştırması ve metadata dedektifi; beşi de Sanal Lab'de." },
      { kitle: "yonetici", metin: "Mesajlaşma simülatörüne **Görevler** paneli: 14 hedef tasarımın durumuna bakar, örnek çözümleri testte kendi hedefini sağlar ve varsayılan tasarım hiçbirini sağlamaz (`src/kripto/mesajlasma/gorevler.ts`). İlerleme yalnız tarayıcıda tutulur." },
      { kitle: "yonetici", metin: "Pratik yayında (`yayinda: true`). Soru göçü `0047_sifreleme_mesajlasma.sql`." },
    ],
  },
  {
    pr: 59,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği: mesajlaşma simülatörü",
    kitle: "yonetici",
    maddeler: [
      "Menüde yeni sayfa: **Mesajlaşma simülatörü** (`/sifreleme/mesajlasma`). Koruma katmanını (şifresiz, yalnız TLS, sabit anahtarlı ya da Double Ratchet'li uçtan uca), anahtarların yerini, bulut yedeğini, gizli göndereni, güvenlik numarası doğrulamasını, kaybolan mesajları ve ekran kilidini seç; yedi saldırganın Ayşe ile Mert'in her mesajından ne gördüğünü renklerle ve gerekçesiyle gör.",
      "Anahtar ele geçirme zaman çizelgesi: bir anahtarın hangi mesajda çalındığını seç, saldırganın okuyabildiği mesajlar kırmızıya boyansın. Double Ratchet'te ileri gizlilik ve ele geçirme sonrası güvenlik tek bakışta görünür.",
      "Ekrandaki şifreli baytlar, mesaj, zincir ve kök anahtarları Web Crypto ile gerçekten üretiliyor (X25519, HKDF, HMAC, AES-GCM). Tasarım adres çubuğundaki bağlantıyla paylaşılabiliyor; sayfa sunucuya hiç istek atmıyor.",
      "Görünürlük kuralları `src/kripto/mesajlasma/model.ts`'te ve her rol × her koruma katmanı tablosuyla sınanıyor. Görevler ve hazır ayarlar sonraki PR'larda.",
    ],
  },
  {
    pr: 58,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği: açık anahtar, imzalar ve TLS",
    kitle: "yonetici",
    maddeler: [
      "10-12. üniteler eklendi: anahtar dağıtım sorunu, Diffie-Hellman ve ayrık logaritma, ortadaki adam, RSA ve ders kitabı RSA'nın açıkları (OAEP), anahtar boyları; eliptik eğrilerde nokta toplama, ECDH ve X25519, ECDSA ve Ed25519, nonce tekrarıyla anahtar sızması; sertifika zinciri, iptal ve Certificate Transparency, TLS 1.3 el sıkışması, anahtar takvimi ve HTTPS'in korumadıkları. 19 bölüm, 71 yeni soru.",
      "Dokuz yeni etkileşimli şekil, hepsi Sanal Lab'de de açılıyor: boya karıştırarak Diffie-Hellman (ortadaki adamla), sayılarla DH ve dinleyici, oyuncak RSA tezgahı (çarpanlara ayırıp 2048 bit için süre tahmini), gerçek sayılarda ve mod 97'de eliptik eğri, imza tezgahı (gerçek Ed25519; aynı nonce'lu iki imzadan özel anahtar), TLS 1.3 el sıkışması (gerçek X25519, imza, HKDF ve AES-GCM), sertifika zinciri ve kafedeki ortadaki adam.",
      "Oyuncak RSA, DH ve eliptik eğri `src/kripto/oyuncak/acik.ts`'te; imza ve anahtar değişimi için Web Crypto sarmalayıcıları (Ed25519/P-256, X25519/P-256) eklendi ve sınanıyor. Hesap sorularının cevapları oyuncak uygulamalarla denetleniyor.",
      "Yayından önce uzak D1'e `0046_sifreleme_acik.sql` uygulanmalı.",
    ],
  },
  {
    pr: 57,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği: hash, HMAC ve parola saklama",
    kitle: "yonetici",
    maddeler: [
      "7-9. üniteler eklendi: hash fonksiyonları (direnç türleri, doğum günü paradoksu, SHA-256'nın içi, MD5 ve SHA-1'in düşüşü, SHA-3, Merkle ağaçları), MAC ve HMAC (length extension, sabit zamanlı karşılaştırma) ve parola saklama (tuz, biber, PBKDF2, bcrypt, Argon2id, HKDF, passkeys). 18 bölüm, 62 yeni soru.",
      "On yeni etkileşimli şekil, sekizi Sanal Lab'de de açılıyor: çığ etkisi, SHA-256 adım gezgini, çakışma avı, doğum günü hesaplayıcı, length extension atölyesi (gizliyi bilmeden &rol=admin ekle), HMAC adımları, kaba kuvvet süre hesaplayıcı, sızan veritabanı, PBKDF2 ölçer ve HKDF.",
      "Oyuncak SHA-256 `src/kripto/oyuncak/sha256.ts`'te; Web Crypto ile ve length extension sonucu gerçek SHA-256 ile karşılaştırılarak sınanıyor. HMAC, PBKDF2 ve HKDF Web Crypto sarmalayıcıları RFC vektörleriyle sınanıyor.",
      "Yayından önce uzak D1'e `0045_sifreleme_hash.sql` uygulanmalı.",
    ],
  },
  {
    pr: 56,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği: one-time pad, AES ve blok modları",
    kitle: "yonetici",
    maddeler: [
      "5. ve 6. ünite eklendi (Simetrik dünya grubunun ilk ikisi): one-time pad ve anahtar tekrarı, blok şifre fikri, DES'ten AES'e, AES'in tur adımları ve anahtar genişletme; ECB, CBC, dolgu, CTR, AES-GCM, ChaCha20-Poly1305 ve mod seçimi. 14 bölüm, 68 yeni soru.",
      "Altı yeni deney: XOR tuvali (anahtarı iki kez kullanınca görüntüler belirir), AES tur gezgini (bir biti çevir, yayılmayı turdan tura izle; sonuç Web Crypto ile karşılaştırılır), ECB maskot deneyi (kendi baykuşumuz ya da yüklenen görsel; tahmin et, sonra gör), hata yayılımı, bit çevirme saldırısı (gerçek AES-CTR ile AES-GCM) ve ChaCha20 çeyrek turu.",
      "Oyuncak AES, blok modları ve ChaCha20 `src/kripto/oyuncak` altında; FIPS-197 ve RFC 8439 test vektörleriyle ve Web Crypto ile karşılaştırılarak sınanıyor.",
      "Yayından önce uzak D1'e `0044_sifreleme_simetrik.sql` uygulanmalı.",
    ],
  },
  {
    pr: 55,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği: ilk dört ünitenin dersleri ve 11 deney",
    kitle: "yonetici",
    maddeler: [
      "Temeller grubunun dört ünitesine ders anlatımı eklendi (29 bölüm): her kavram önce sezgiyle ve etkileşimli şekille, sonra açılır **Matematiğe in** notuyla, sonunda **Gerçek dünyada** notuyla anlatılıyor. Pratik ders listesiyle açılıyor.",
      "Sanal Lab'de 11 deney: üç kutu (kodlama, hash, şifreleme), bayt dönüştürücü, entropi ölçer, \"Rastgele mi?\" oyunu, modüler saat, genişletilmiş Öklid tablosu, kare-çarp, Sezar çarkı, frekans tezgâhı, Vigenère kırıcı ve Enigma.",
      "Oyuncak uygulamalar \"Oyuncak · gerçek kullanım için değil\" rozetiyle işaretli; gerçek SHA-256 ve AES-GCM tarayıcının Web Crypto'suyla çalışıyor. Hiçbir deney sunucuya istek atmıyor.",
      "Ders notlarında iki yeni kutu türü bütün pratiklerde kullanılabilir: `> **Gerçek dünyada:**` ve açılır `> **Matematiğe in:**`.",
    ],
  },
  {
    pr: 54,
    tarih: "2026-11-16",
    baslik: "Şifreleme pratiği hazırlanıyor: iskelet ve ilk 116 soru",
    kitle: "yonetici",
    maddeler: [
      "Yeni pratik **Şifreleme** (`/sifreleme`, soru öneki `sf-`, katalog alanı Yazılım) açıldı ama henüz yayında değil: 19 ünite altı grupta (Temeller, Simetrik dünya, Açık anahtar, Mesajlaşma ve depolama, Saldırılar ve gelecek, Tasarım).",
      "Temeller grubunun dört ünitesinde (kriptografi neyi çözer, rastgelelik ve entropi, matematik araç kutusu, klasik şifreler) 116 soru: 66 kavram, 36 hesap, 9 meydan okuma (şifreli metni kır), 5 hata bul. Meydan okumaların şifreli metinleri ve hesapların cevapları testte oyuncak uygulamalarla sınanıyor.",
      "Klasik şifrelerin, modüler aritmetiğin ve bayt dönüşümlerinin oyuncak uygulamaları `src/kripto` altında; sonraki PR'lardaki deneyler bunları kullanacak.",
      "Yayından önce uzak D1'e `0042_sifreleme_ayarlari.sql` ve `0043_sifreleme_sorular.sql` uygulanmalı. Plan: `docs/plan-sifreleme-pratigi.md`.",
    ],
  },
  {
    pr: 53,
    tarih: "2026-11-13",
    baslik: "Seviye testinde soru numaraları sorunun yanında",
    maddeler: ["Seviye testinde soru numarası artık ilk şıkkın değil, sorunun kendi satırının yanında başlıyor."],
  },
  {
    pr: 52,
    tarih: "2026-11-13",
    baslik: "Karma test geniş görünümde kenarlara yapışmıyor",
    maddeler: ["Karma test sayfası artık diğer sayfalar gibi kenarlardan boşluk bırakıyor; Geniş görünümü açınca içerik ekranın kenarına dayanmıyor."],
  },
  {
    pr: 51,
    tarih: "2026-11-12",
    baslik: "Seviye testi kendi ekranında, Git'e özel Nasıl kullanılır",
    maddeler: [
      "Git pratiğinde **Nereden başlamalıyım?** testi artık kendi ekranında açılır. Testi çözdüysen ünite listesinin başında yalnızca önerilen başlangıç kademen ve **Yeniden çöz** bağlantısı kalır.",
      "Git pratiğinin **Nasıl kullanılır** sayfası bu pratiğe göre yeniden yazıldı: seviye testi, derslerdeki terminal, sandbox görevleri, soru havuzu ve tekrar.",
    ],
  },
  {
    pr: 50,
    tarih: "2026-11-12",
    baslik: "Git sandbox'ta pencere düzeni",
    maddeler: [
      "Git sandbox'taki terminal, commit grafiği ve alanlar paneli MatStudio ve VHDL simülasyon alanındaki gibi düzenlenir: aradaki çizgileri sürükleyerek boyutlandır, panelleri başlıklarından tutup yerlerini değiştir.",
      "**Düzen** menüsünden varsayılana dönebilir, beğendiğin düzeni adıyla kaydedebilirsin. Giriş yaptıysan kayıtlı düzenlerin hesabında saklanır.",
    ],
  },
  {
    pr: 49,
    tarih: "2026-11-12",
    baslik: "Geniş görünüm ve boyutlandırılan Git terminali",
    maddeler: [
      "Üst çubuktaki **Geniş** düğmesi sayfaların iki yanındaki boşluğu kaldırır; içerik ekranın tamamını kullanır. Seçimin bu tarayıcıda hatırlanır ve bütün pratiklerde geçerlidir.",
      "Git konu anlatımlarında terminal ile commit grafiği arasındaki çizgiyi sürükleyerek genişliklerini, altındaki çizgiyi sürükleyerek yüksekliği değiştirebilirsin. Çift tıklamak varsayılana döndürür.",
    ],
  },
  {
    pr: 48,
    tarih: "2026-11-12",
    baslik: "Çözdüğün sorular hemen görünür",
    maddeler: [
      "Derste ya da testte çözdüğün sorular, Soru havuzuna geçtiğinde sayfayı yenilemeden çözülmüş görünür.",
      "Soru havuzu, Karma test, Tekrar, Çıkmış sorular ve Git terminali yüklenirken gösterilen bekleme görüntüsü artık açılacak ekranın düzenine benziyor.",
    ],
  },
  {
    pr: 46,
    tarih: "2026-11-12",
    baslik: "Yeni pratik: Git ve GitHub",
    maddeler: [
      "**Git ve GitHub Pratik** açıldı: pratikler.selcukdinc.dev/git. Git'i hiç duymamış olandan profesyonele beş kademede 18 ünite, 500'ü aşkın soru.",
      "Derslerdeki terminaller ve **Git sandbox** tarayıcında çalışan sanal bir Git: komutları gerçekten yazarsın, sonucu commit grafiğinde ve uzak depoda görürsün. Sandbox'ta 45 görev ve sanal ekip arkadaşları var.",
      "Konu anlatımlarının başındaki **seviye testi** 15 soruda nereden başlaman gerektiğini söyler.",
      "Gerçek hayattan senaryolar: üç ortamlı takım akışı, korumalı dallar ve CI, public depoya sızan anahtar tatbikatı, GitLab, bisect ile hata avı, kaybolan commit'leri kurtarma.",
      "Hakkında sayfası içeriğin hazırlandığı tarihi ve esas alınan Git, GitHub ve GitLab sürümlerini gösterir; bir komut yeni sürümde farklı çalışıyorsa sayfanın altındaki bağlantıdan bildirebilirsin.",
    ],
  },
  {
    pr: 45,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: Git'in içi ve kurtarma",
    kitle: "yonetici",
    maddeler: [
      "17. ünite Git'in içi: blob, tree, commit ve tag nesneleri, SHA kimlikleri, .git klasörü, ref'ler ve plumbing komutları. Nesne gezgininde bir dosyayı değiştirip hangi nesnelerin yenilendiğini görebilir, SHA hesaplayıcıda kimliğin içerikten nasıl çıktığını deneyebilirsin.",
      "18. ünite geçmişi onarmak ve kurtarma: reflog, fsck ile sahipsiz commit'ler, felaket odası, nesnelerin ne zaman silindiği, filter-repo ile geçmiş temizliği ve büyük depolar.",
      "Sanal Git'e `ls-tree`, `update-ref`, `symbolic-ref`, `fsck`, `gc`, `prune`, `reflog expire`, `git stash apply <kimlik>` ve `git filter-repo` eklendi; filter-repo dışındakiler gerçek Git 2.43 ile karşılaştırılarak sınandı.",
      "61 yeni soru ve dört Kademe 5 sandbox görevi: nesne veritabanındaki not, reset'ten sonra kurtarma, düşen stash, geçmişteki veritabanı dökümü.",
    ],
  },
  {
    pr: 44,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: GitLab ve ileri araçlar",
    kitle: "yonetici",
    maddeler: [
      "15. ünite GitLab: merge request, `glab` komutları, korumalı dallar, onaylar, pipeline ve bir depoyu GitHub'dan GitLab'a taşımak. Terminaldeki sanal platform GitLab'ın mesajlarıyla da çalışıyor.",
      "16. ünite ileri araçlar: cherry-pick, bisect (ikili arama oyunu dahil), blame, worktree, submodule, hook'lar, LFS ve imzalı commit'ler.",
      "Sanal Git'e `git bisect`, `git blame`, `glab` ve `git push --all` eklendi; çıktılar gerçek Git 2.43 ile karşılaştırılarak sınandı.",
      "58 yeni soru ve dört yeni sandbox görevi: GitLab'da MR, sürüme tek düzeltme, bisect ile hatalı commit, blame ile satırın kaynağı.",
    ],
  },
  {
    pr: 43,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: gizli anahtarlar ve depo güvenliği",
    kitle: "yonetici",
    maddeler: [
      "14. ünite **Gizli Anahtarlar ve Depo Güvenliği**: gizli bilgi nedir, botlar public depoları nasıl tarar, silmek neden yetmez, doğru müdahale sırası, önleme ve gözden kaçan yerler. 30 yeni soru.",
      "**Sızıntı tatbikatı**: anahtarlı `.env`'i public depoya gönder, hızlandırılmış saatte botun anahtarı bulmasını ve zarar sayacını izle, müdahaleyi sırala, sonunda raporunu al. Aynı push'u push protection açıkken de dene.",
      "**Anahtar avı**: on iki dosya parçasında sızıntıyı bul; `.env`, eski commit, defter çıktısı, CI günlüğü, ön yüz değişkeni ve özel SSH anahtarı.",
      "Terminalde push protection (GH013 reddi), public depoyu tarayan bot ve anahtar iptal edip yenilediğin sanal ödeme hizmeti `kafepay`. Sandbox'a iki Usta görevi: eski commit'teki anahtar ve sızıntı tatbikatı.",
      "Hakkında sayfasında **Sürümler** bölümü: pratiğin hazırlandığı tarih ve esas alınan Git, GitHub CLI ve GitHub sürümleri. Araçlar güncellenince içeriğin nasıl yenileneceği `docs/surum-guncelleme.md`'de.",
    ],
  },
  {
    pr: 42,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: takım akışları, dal korumaları ve CI",
    kitle: "yonetici",
    maddeler: [
      "İki yeni ünite: Takım Akışları ve Korumalar ve Otomasyon; 66 yeni soru.",
      "Sanal GitHub: korumalı dala doğrudan push gerçekteki gibi reddediliyor. Terminalde GitHub CLI'la (`gh pr create`, `view`, `checks`, `review`, `merge`) PR açıp birleştiriyorsun; onay ve CI kuralları uygulanıyor.",
      "Sanal ekip arkadaşları PR'ları inceliyor: Ayşe değişiklik isteyebiliyor, düzeltince onaylıyor; Mert Release PR'ı onaylıyor.",
      "Üç ortamlı akış (dev, test, main) hem oynatılabilir bir şekil hem baştan sona bir tatbikat olarak var: test'ten dal, PR 1 → dev, PR 2 → test, Release PR → main, dalı silmek. dev'i toptan taşımak gibi tuzaklar gösteriliyor.",
      "İki yeni şekil daha: dal koruma paneli ve adım adım çalışan bir GitHub Actions iş akışı.",
      "Sandbox'a altı görev: korumalı main'e push, kırmızı CI, sürüm etiketi, yanlış yerden açılan dal, üç ortamlı akış tatbikatı ve Cuma akşamı hotfix.",
    ],
  },
  {
    pr: 41,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: uzak depolar ve rebase",
    kitle: "yonetici",
    maddeler: [
      "İki yeni ünite: Uzak Depolar Derinlemesine ve Rebase; 64 yeni soru (kavram, komut ve senaryo).",
      "Sanal Git artık uzak depolarla çalışıyor: `clone`, `fetch`, `pull`, `push`, `--force-with-lease`, dal silme ve budama. Alıştırmalarda sanal ekip arkadaşın Ayşe aynı GitHub deposuna push ediyor; terminalin yanında uzak depodaki dallar görünüyor.",
      "Etkileşimli rebase terminalde gerçekten çalışıyor: `git rebase -i` yapılacaklar listesini düzenleyicide açar; pick, reword, squash, fixup, drop ve edit desteklenir.",
      "Üç yeni şekil: fetch ile pull'un farkını gösteren üç kutu, merge ile rebase'in karşılaştırması ve dokunarak düzenlenen etkileşimli rebase listesi.",
      "Sandbox'a Kalfa kademesinin sekiz görevi eklendi: test'ten dal açıp göndermek, Ayşe'nin push'undan sonra reddedilen push, PR dalını güvenle güncellemek, dal budamak, dağınık commit'leri toplamak, ortadaki mesajı düzeltmek, gizli anahtarlı commit'i push'tan önce çıkarmak ve rebase çakışması.",
    ],
  },
  {
    pr: 40,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: Başlangıç kademesi (dallar, çakışmalar, PR, geri almak)",
    kitle: "yonetici",
    maddeler: [
      "Dört yeni ünite: Dallar, Çakışmalar, GitHub'da Birlikte Çalışmak ve Geri Almak; 95 yeni soru (kavram, komut ve senaryo).",
      "Derslerde dokunarak öğrenilen dört yeni şekil: dal işaretçileri, çakışma editörü, baştan sona bir pull request ve reset kiplerinin karşılaştırması.",
      "Dokuz yeni terminal alıştırması: dal açıp birleştirmek, gerçek bir çakışmayı çözmek, reset, revert, stash ve reflog ile kurtarma.",
      "Sandbox'a Başlangıç kademesinin on görevi eklendi: yanlış dalda kalan commit'ler, kopuk HEAD'de kalan iş, canlıdaki hatayı geri almak, kaybolan commit'leri reflog'la bulmak ve daha fazlası.",
    ],
  },
  {
    pr: 39,
    tarih: "2026-11-12",
    baslik: "Git ve GitHub pratiği: Acemi kademesinin konu anlatımları",
    kitle: "yonetici",
    maddeler: [
      "İlk beş ünitenin anlatımı: sürüm kontrolü neden var, kurulum ve terminal, ilk depo ve üç alan, geçmişe bakmak, GitHub'a ilk adım. Metinler kısa; her ünitede deneyerek öğrenilen parçalar var.",
      "Ders bölümlerinde gerçek komutların yazıldığı terminal alıştırmaları: yanında canlı commit grafiği ve çalışma dizini, hazırlık alanı, depo şeridi; hedefler yazdıkça işaretleniyor (11 alıştırma).",
      "Altı etkileşimli şekil: dosya adlarıyla sürüm tutma ile Git geçmişinin karşılaştırması, sunucu çökünce merkezi ve dağıtık model, \"Git mi platform mu?\" oyunu, üç alan arasında dosya taşıma, tek harfle değişen commit kimliği, push, pull ve reddedilen push.",
      "Git pratiğinin açılış sayfası konu anlatımları; liste Acemi, Başlangıç, Orta, İleri, Usta kademelerine göre gruplanıyor (`meta.anaSayfa: \"ders\"`, `meta.uniteGruplari`).",
    ],
  },
  {
    pr: 38,
    tarih: "2026-11-11",
    baslik: "Git ve GitHub pratiği: Git sandbox'ı ve ilk 11 görev",
    kitle: "yonetici",
    maddeler: [
      "Yeni Git sandbox sayfası (`/git/sandbox`, menüde yalnızca Git pratiğinde): gerçek git komutlarını yazdığın bir terminal, canlı commit grafiği (dallar, HEAD, etiketler) ve çalışma dizini, hazırlık alanı, depo şeridi. Dosyaya tıklayınca ya da `nano dosya` yazınca editör açılıyor.",
      "Her komuttan sonra isteğe bağlı \"Ne oldu?\" notu: Git'in İngilizce çıktısını Türkçe açıklıyor, hatada ne yapacağını söylüyor. Geri al düğmesi son komutu geri alıyor.",
      "Serbest alanın yanında Acemi kademesinin 11 görevi: kimlik ayarı, ilk depo, ilk commit, seçerek ekleme, yanlış ekleneni geri çekme, .gitignore, geçmişte dedektif, .env'i takipten çıkarma, dosya kurtarma, son commit'i düzeltme, master'dan main'e. Hedefler canlı işaretleniyor; ipuçları sırayla açılıyor; durumu değiştiren komut sayısına göre üç yıldız.",
      "Her görevin örnek çözümü testte çalıştırılıyor (`icerik/git/istemci/gorevler.test.ts`). Sandbox sunucuya hiç istek atmıyor; ilerleme tarayıcıda saklanıyor.",
    ],
  },
  {
    pr: 37,
    tarih: "2026-11-11",
    baslik: "Git ve GitHub pratiği: tarayıcıda çalışan Git motoru",
    kitle: "yonetici",
    maddeler: [
      "Sandbox ve derslerdeki mini terminaller için tarayıcıda çalışan bir Git modeli (`src/gitsim`): 27 git komutu (init, add, commit, status, log, diff, show, branch, switch, checkout, merge, reset, revert, cherry-pick, rebase, stash, tag, reflog, restore, rm, mv ve iç yapı komutları) ve küçük bir kabuk (ls, cd, cat, echo, printf, mkdir, rm, mv, touch). Sunucuya hiç istek atmaz.",
      "Nesne kimlikleri gerçek Git'in biçimiyle hesaplanıyor: `src/gitsim/gitsim.test.ts` 45 senaryoyu hem motorda hem gerçek git'te aynı saatle çalıştırıp commit kimliklerini, dalları, index'i, çalışma dizinini ve komut çıktılarını birebir karşılaştırıyor (makinede git yoksa atlanır).",
      "Henüz arayüzü yok; sandbox sayfası sıradaki PR'da.",
    ],
  },
  {
    pr: 36,
    tarih: "2026-11-11",
    baslik: "Git ve GitHub pratiği hazırlanıyor: iskelet ve ilk 146 soru",
    kitle: "yonetici",
    maddeler: [
      "Yeni pratik **Git ve GitHub** (`/git`, soru öneki `gt-`, katalog alanı Yazılım) açıldı ama henüz yayında değil: 18 ünite beş kademede (Acemi, Başlangıç, Orta, İleri, Usta).",
      "Acemi kademesinin beş ünitesinde (sürüm kontrolü neden var, kurulum ve terminal, ilk depo ve üç alan, geçmişe bakmak, GitHub'a ilk adım) 146 soru: 91 kavram, 19 komut yazma, 36 senaryo sorusu. Senaryolarda Git'in gerçek hata çıktıları kod bloğu olarak gösteriliyor.",
      "Yayından önce uzak D1'e `0033_git_ayarlari.sql` ve `0034_git_sorular.sql` uygulanmalı. Plan: `docs/plan-git-github-pratigi.md`.",
    ],
  },
  {
    pr: 35,
    tarih: "2026-11-10",
    baslik: "Cevaplar anında, site daha hafif",
    maddeler: [
      "Cevabını kontrol ettiğinde sonuç ve açıklama beklemeden görünüyor: cevap artık tarayıcında değerlendiriliyor. Bağlantın yavaşken ya da kısa süreliğine kesildiğinde de soru çözmeye devam edebilirsin.",
      "Cevapların arka planda toplu olarak kaydediliyor (birkaç soruda bir, sayfa değiştirirken ve sekmeyi kapatırken). İlerlemen, tekrar kutuların ve günlük hedefin eskisi gibi çalışıyor; sekmeyi kapatsan da gönderilmemiş cevapların bir sonraki ziyaretinde kaydedilir.",
      "Cevaptan sonra gördüğün \"kaç kişi hangi şıkkı seçti\" oranları yerinde duruyor. Oranlar soru listesiyle birlikte geldiği için birkaç dakika gecikmeli olabilir; kendi cevabın hemen eklenir.",
      "Sayfalar arasında gezerken soru listesi yeniden indirilmiyor, geçişler hızlandı.",
      { metin: "Sunucuya giden istek sayısı ziyaret başına 35-40'tan 3-4'e indi: açılış tek istek (`/api/baslangic`), cevaplar toplu (`/api/cevaplar`), şık oranları `soru_sayaclari` tablosundan. Yayından önce `0032_soru_sayaclari.sql` uygulanmalı.", kitle: "yonetici" },
    ],
  },
  {
    pr: 34,
    tarih: "2026-11-10",
    baslik: "Açılış sayfası ve İlerlemem yenilendi",
    maddeler: [
      "pratikler.selcukdinc.dev artık bir soruyla açılıyor: **Bugün hangi dersi çalışacaksın?** Arama kutusuna dersin ya da konunun adını yazınca dersler süzülüyor; Türkçe harfleri yazmasan da (`isletme`, `turkce`) buluyor, Enter ilk sonucu açıyor.",
      "Dersler sayfanın en üstüne taşındı ve alan düğmeleriyle (Mühendislik, Temel bilimler, Okul...) süzülebiliyor. Giriş yaptıysan kaldığın dersler aramanın hemen altında.",
      "Sitenin öğrenciye, akademisyene ve öğretmene ne kazandırdığı tek bir **Nasıl çalışır?** bölümünde, sekmelerle anlatılıyor; sayfa eskisinin yarısı kadar.",
      "Aradığın ders yoksa **Ders iste** bağlantısıyla ders notunu ya da kitabını gönderebilirsin.",
      "Açılış sayfası her temada pratiklerle aynı renkleri kullanıyor; Karanlık temadaki yeşilimsi zemin gitti.",
      "**İlerlemem** sayfası bütün pratiklerde yenilendi. En üstte bugünkü hedefin ve sıradaki adımın var: yanlışın varsa tek düğmeyle onları tekrar çözersin, yoksa karma teste geçersin.",
      "İlerlemem'de üniteler ve konular tek listede, her biri kendi çubuğuyla; tekrar etmen gereken konular ile yanlış yaptıkların yan yana. Tablo kalktı, sayfa telefonda da rahat okunuyor.",
      "Sayfalar yüklenirken görünen iskeletler artık açılacak sayfanın biçiminde; içerik gelince ekran zıplamıyor.",
      "Düğmeler ve arama kutusu telefonda parmakla rahat basılacak boyutta; sayfanın tamamı klavyeyle kullanılabiliyor.",
    ],
  },
  {
    pr: 33,
    tarih: "2026-11-10",
    baslik: "Bütün pratikler tek adreste",
    maddeler: [
      "Pratikler artık tek adresin altında: `pratikler.selcukdinc.dev/girisimcilik`, `/fizik`, `/dsp` ... Hepsine aynı yerden ulaşır, birinden ötekine aynı hesapla geçersin.",
      "Eski bağlantılar çalışmaya devam ediyor: `girisimcilik.selcukdinc.dev` gibi bir adresi açtığında aynı sayfanın yeni adresine kendiliğinden yönlenirsin. Yer imlerini ve arkadaşlarınla paylaştığın bağlantıları değiştirmen gerekmez.",
      "İlerlemen, teman ve bu tarayıcıdaki taslakların (ders ilerlemesi, simülasyon projesi, betikler) yeni adrese seninle birlikte gelir.",
      { metin: "Yeni pratik için alt alan adı açılmıyor: **Claude ile yeni pratik aç** formu adresi `pratikler.selcukdinc.dev/<ad>` olarak kurar, `wrangler.jsonc`'a satır eklenmez. Eski alan adları yalnızca yönlendirme için durur.", kitle: "yonetici" },
    ],
  },
  {
    pr: 32,
    tarih: "2026-11-09",
    baslik: "Site bağımsız bir öğrenci projesi",
    maddeler: [
      "Açılış sayfasında, her pratiğin menüsünün altında ve Hakkında sayfasında sitenin bağımsız olduğu yazıyor: pratikler öğrenciler tarafından öğrenciler için hazırlanır, dersin hocası tarafından hazırlanmaz ya da onaylanmaz.",
      "Sınavda soruların buradan geleceğinin bir garantisi yok; S.S.S.'ye bu soru eklendi. Hocanın verdiği soru havuzu bağlantısıyla geldiysen o soruları hocan seçmiştir.",
    ],
  },
  {
    pr: 31,
    tarih: "2026-11-09",
    baslik: "Yenilikler bütün pratiklerde ortak ve sana göre",
    maddeler: [
      "Bir pratikte okuduğun yenilikler artık diğer pratiklerde yeniden **Yeni** diye görünmüyor. Giriş yaptıysan bu bilgi hesabında saklanıyor ve başka cihazda da geçerli oluyor; misafirken bütün selcukdinc.dev pratiklerinde ortak.",
      "Yenilikler sayfası yalnızca seni ilgilendiren değişiklikleri gösteriyor: sınav hazırlama ayrıntıları akademisyenlere, sitenin yönetimiyle ilgili değişiklikler yalnızca yöneticiye görünüyor. Sana görünmeyen bir değişiklik **Yeni** rozetini de artırmıyor.",
      { metin: "Herkese açık olmayan kayıt ve maddelerin yanında kimlerin gördüğünü belirten **Akademisyen** ya da **Yönetici** etiketi var.", kitle: "akademisyen" },
    ],
  },
  {
    pr: 30,
    tarih: "2026-11-09",
    baslik: "Akademisyenler kendi derslerinde sınav hazırlıyor; rol çipleri",
    kitle: "akademisyen",
    maddeler: [
      "Akademisyen hesapları artık yalnızca sorumlu oldukları derslerde sınav hazırlıyor ve öğrencilere soru havuzu açıyor. Alanını yönetici atıyor; daha önce sınav hazırladığın ya da havuz açtığın dersler alanın olarak kendiliğinden atandı.",
      "Alanındaki bir derste üst çubukta **Akademisyen** çipi görünüyor; tıklayınca Sınavlarım açılıyor. Pratikler ana sayfasında alanındaki derslerin kartında **Alanın** etiketi var.",
      "Alanın dışındaki bir derste Sınav hazırla sayfası sınav hazırlayabildiğin dersleri listeliyor; yeni bir ders için yöneticiye yazabilirsin. Var olan sınavların silinmiyor, alan geri verilince yeniden açılıyor; öğrencilere verdiğin havuz bağlantıları çalışmaya devam ediyor.",
      { metin: "Yönetici hesabıyla girildiğinde üst çubukta **Yönetici** çipi görünüyor ve yönetim paneline götürüyor. Yönetim panelinin Kullanıcılar sekmesinde akademisyenlerin alanları eklenip çıkarılabiliyor; değişiklikler işlem kaydına yazılıyor.", kitle: "yonetici" },
    ],
  },
  {
    pr: 29,
    tarih: "2026-11-09",
    baslik: "Sınav kağıdı: sade başlık",
    kitle: "akademisyen",
    maddeler: [
      "Kağıdın başlığı için ikinci bir stil geldi: **Sade**. Çerçeve yok, başlık üç sıkışık satır: üniversite ve fakülte ile tarih ve süre aynı satırda, altında kalın ders ve sınav adı ile sağda grup, en altta tek satırda Adı Soyadı, Numarası ve İmza. Altında soruları ayıran ince bir çizgi var.",
      "Kutulu başlığa göre ilk sayfada yaklaşık 15-20 mm yer kazanılıyor. Stil **Kağıt ve başlık** sekmesinden seçiliyor; önizlemede, PDF'te ve Word'de aynı görünüyor.",
      "Var olan sınavlar kutulu başlıkla kalıyor. İlk sınavın sade başlıkla açılıyor, sonraki yeni sınavlar son kullandığın stili alıyor.",
    ],
  },
  {
    pr: 28,
    tarih: "2026-11-09",
    baslik: "Sınav kağıdı: ünite ünite soru seçimi ve kapsamlı süzgeçler",
    kitle: "akademisyen",
    maddeler: [
      "Soru listesi ünitelere ayrıldı. Ünite satırındaki kutu, ünitenin görünen sorularının hepsini tek tıkla ekliyor ya da çıkarıyor; ünite açılınca sorular kavram başlıkları altında, kavramlar da kendi kutularıyla listeleniyor.",
      "Ünitenin **⋯** menüsünden: görünen sorularını ekle, bütün sorularını çıkar, rastgele 5 soru ekle, kağıttaki sorularını aynı kavramdan başka sorularla değiştir (yer ve puan kalıyor), kağıda ünite başlığı ekle.",
      "**Görünenlerin tümünü seç**, **Tümünü kaldır** ve **Kağıdı temizle** düğmeleri geldi. **Ünite başına rastgele soru seç** ile her üniteden kaç soru istediğini yazıp kağıdı tek seferde kurabiliyorsun; sorular kavramlara dağıtılarak seçiliyor.",
      "Süzgeçler: ünite (birden çok), soru türü, konu, kavram, zorluk aralığı, kaynak, öğrencilerin ilk denemedeki başarısı (kolay, orta, zor), önceki sınavlarında kullandıkların ya da hiç kullanmadıkların, kağıtta olanlar ya da olmayanlar, şekilli ve formüllü sorular. Arama şıklarda ve soru kimliğinde de bakıyor; tırnakla tam ifade aranabiliyor.",
      "Liste konu sırası, zorluk, öğrenci başarısı, uzunluk ya da rastgele sıralanabiliyor. Etkin süzgeçler listenin üstünde çip olarak duruyor ve sınav başına hatırlanıyor. Her sorunun yanında öğrencilerin doğru yapma oranı ve kaç sınavında kullandığın yazıyor.",
    ],
  },
  {
    pr: 27,
    tarih: "2026-11-09",
    baslik: "Sınav kağıdı: grupların sayfa sayısı ve otomatik sığdırma",
    kitle: "akademisyen",
    maddeler: [
      "Önizlemedeki grup sekmelerinde her grubun kaç sayfa tuttuğu yazıyor; hangi sekmeye bakarsan bak bütün gruplar arka planda ölçülüyor.",
      "B, C ya da D grubu A'dan fazla sayfaya taşarsa motor o grup için başka karıştırmaları kendiliğinden deniyor ve A'nın sayfa sayısına sığanı seçiyor. Seçilen düzen sınavla birlikte saklanıyor; PDF ve Word aynı kağıdı basıyor.",
      "Hiçbir karıştırma sığmazsa önizlemenin üstünde uyarı çıkıyor ve tek tıkla yazıyı 1 punto küçültebiliyor ya da kenarı daraltabiliyorsun. Tek başına bir sütuna sığmayan (altı kesilecek) sorular da numarasıyla uyarılıyor.",
    ],
  },
  {
    pr: 26,
    tarih: "2026-11-09",
    baslik: "Sınav kağıdı: PDF'te boş sayfa ve alt yazılar düzeltildi",
    kitle: "akademisyen",
    maddeler: [
      "Sınav kağıdının PDF'i artık önizlemedeki sayfa sayısıyla çıkıyor; sonda fazladan boş bir sayfa basılmıyor.",
      "Sayfaların altındaki küçük ders, sınav ve grup yazıları kaldırıldı: kağıtta, PDF'te ve Word'de yalnızca önizlemede gördüklerin var. İstersen **Kağıt ve başlık** sekmesinden altta ortada bir sayfa numarası açabilirsin; üç çıktıda da aynı görünür.",
      "Soruların yüksekliği daha hassas ölçülüyor ve başlıktaki boş alanlar da hesaba katılıyor; sayfanın en altındaki sorunun kesilmesi önlendi. Alt bilgi kapalıyken sayfaya biraz daha soru sığıyor.",
    ],
  },
  {
    pr: 25,
    tarih: "2026-11-07",
    baslik: "Yeni pratik: İşletme",
    maddeler: [
      "İşletme Pratik açıldı: isletme.selcukdinc.dev. İşletme Bilimine Giriş dersinin ilk iki bölümünden 236 çoktan seçmeli soru.",
      "Sorular on üniteye ayrıldı: ihtiyaçlar ve Maslow, üretim faktörleri, verimlilik ve rantabilite, işletmenin çevresi, işletmelerin sınıflandırılması ve KOBİ'ler, şirket türleri ve kooperatifler, büyüme stratejileri, kartel-tröst-holding gibi birlikler, kapasite ve başabaş noktası, kuruluş yeri seçimi.",
      "Verimlilik, rantabilite, kapasite kullanım oranı, atıl kapasite ve başabaş noktası için hesap soruları var; açıklamalar çözümü adım adım gösterir.",
    ],
  },
  {
    pr: 24,
    tarih: "2026-11-07",
    baslik: "Yeni pratik: 6. Sınıf Türkçe",
    maddeler: [
      "pratikler.selcukdinc.dev/sinif6/turkce açıldı: MEB Türkçe öğretim programının temalarına ve 1. dönem ortak yazılı sınavın kapsamına göre 79 soru.",
      "Sorular programdaki öğrenme çıktılarına göre ayrıldı: kelimenin anlamını metinden tahmin etme, metinde açıkça verilen bilgi, anahtar kelime, söz varlığı, yazma planı, yazım ve noktalama. Her sorunun altında çıktının kodu (ör. **T.O.6.5**) yazar.",
      "Ortak yazılı açık uçlu olduğu için soruların bir kısmı yazma sorusu: cevabını yazıyorsun, sonra örnek cevap ve puanlama ölçütüyle kendini değerlendiriyorsun.",
      "1. yazılının kapsamındaki sorular **1. yazılı** etiketiyle süzülebiliyor. 2. temadan kök-ek ve karşılaştırma soruları da var.",
    ],
  },
  {
    pr: 23,
    tarih: "2026-11-07",
    baslik: "Sınıflar için yeni adres yapısı: pratikler.selcukdinc.dev/sinif6",
    maddeler: [
      "Okul dersleri artık ayrı bir alan adı açmadan pratikler.selcukdinc.dev altında açılıyor: 6. sınıfın dersleri `/sinif6` sayfasında, her ders kendi yolunda (ör. `/sinif6/turkce`).",
      "Bu derslerde soru havuzu, ilerleme, tekrar, soru önerme, sınav hazırlama, öğrenci soru havuzu bağlantısı ve yönetim paneli diğer pratiklerdeki gibi çalışıyor; hesabın ve temanın aynısı geçiyor.",
      "Ana sayfada **Okul** başlığı altında sınıf kartları görünüyor.",
    ],
  },
  {
    pr: 22,
    tarih: "2026-11-07",
    baslik: "Yeni Pratikler ana sayfası, yönetim ve Claude paneli",
    maddeler: [
      "pratikler.selcukdinc.dev baştan tasarlandı: ilk ekranda sitenin ne olduğu, kimin için olduğu ve kısa bir canlı gösterim var. Öğrenci soru çözüp yanlışını tekrara düşürüyor, akademisyen sınavın B grubunu ve cevap anahtarını alıyor, öğretmen soru havuzu bağlantısı paylaşıyor.",
      "**Kime ne kazandırır?** bölümü öğrenciler, akademisyenler ve öğretmenler için sitenin neler yaptığını ayrı ayrı anlatıyor; akademisyen erişimi buradan istenebiliyor.",
      "Pratikler listesi alanlarına göre daha okunaklı bir rafta duruyor; Aydınlık, Karanlık ve Kahve temalarının hepsinde çalışıyor.",
      { metin: "Yönetim panelinin **Genel** sekmesi önce durumu, sonra ayarları gösteriyor; duyurunun nasıl görüneceği yazarken önizleniyor. Sekmelerde bekleyen öneri ve okunmamış mesaj sayısı görünüyor.", kitle: "yonetici" },
      { metin: "Çatıdaki yönetim panelinde pratikler tablosu açık ünite oranını, haftalık denemeleri ve bekleyen önerileri tek bakışta veriyor.", kitle: "yonetici" },
      { metin: "Claude paneli sadeleşti: ajanın durumu tek satırda, kurulum gerektiğinde açılıyor; iş kutusu örnek isteklerle geliyor, işler solda, seçili işin canlı günlüğü ve aşamaları sağda.", kitle: "yonetici" },
    ],
  },
  {
    pr: 21,
    tarih: "2026-11-06",
    baslik: "Soru havuzu bağlantısı, ortak tema ve Pratikler düğmesi",
    maddeler: [
      { metin: "Akademisyenler sınav kağıdının **Gruplar ve havuz** sekmesinden öğrencilere \"sınav bu sorulardan gelecek\" bağlantısı açabiliyor: yalnızca sınavdaki sorular ya da sınavın kavramlarındaki bütün sorular.", kitle: "akademisyen" },
      "Bağlantıyı açan öğrenci **Çalışmaya başla** deyince Soru havuzu, Karma test ve Tekrar yalnızca o sorularla çalışıyor; üstteki şeritten istediği an bütün sorulara dönebiliyor. Cevaplar ve sınav kağıdı görünmüyor.",
      "Havuz sayfası kaç sorunun doğru çözüldüğünü bir ilerleme çubuğuyla gösteriyor; hesap açmadan da çalışılabiliyor.",
      { metin: "**Sınavlarım** sayfasında açılan havuzlar listeleniyor; bağlantı kopyalanıp havuz kaldırılabiliyor.", kitle: "akademisyen" },
      "Tema artık bütün pratiklerde ortak: hangi pratikte seçersen seç, son seçtiğin tema diğer pratiklerde ve Pratikler ana sayfasında da geçerli.",
      "Üst çubuktaki **Pratikler** düğmesi ve menüdeki **Bütün pratikler** bağlantısıyla herhangi bir pratikten tek tıkla pratikler.selcukdinc.dev'e geçiliyor.",
    ],
  },
  {
    pr: 20,
    tarih: "2026-11-06",
    baslik: "Sınavda A, B, C, D grupları, cevap anahtarı ve Word çıktısı",
    kitle: "akademisyen",
    maddeler: [
      "Sınav kağıdının **Gruplar** sekmesinden 2, 3 ya da 4 grup seçiliyor. **Aynı sorular, karışık** kipinde her grupta soruların sırası ve şıkların yeri değişiyor; **Benzer ama farklı sorular** kipinde B, C ve D gruplarına aynı kavramdan başka sorular geliyor.",
      "Ortak metinler (\"1-5. soruları parçaya göre cevaplayınız\") yerinde kalıyor, sorular kendi bölümünde karışıyor; başka şıklara atıf yapan soruların şıklarına dokunulmuyor.",
      "Şıklar A grubunda da karışıyor, böylece doğru cevaplar aynı harfte toplanmıyor. **Yeniden karıştır** ile yeni bir dağılım alınıyor.",
      "Önizlemede her grup, **Cevap anahtarı** ve **Hepsi** ayrı ayrı görülüp PDF olarak basılabiliyor.",
      "**Word indir** bütün grupları ve cevap anahtarını tek bir .docx dosyasında veriyor; formüller düz metin olarak yazılıyor, şekilli sorularda PDF önerilir.",
    ],
  },
  {
    pr: 19,
    tarih: "2026-11-06",
    baslik: "Akademisyenler için sınav hazırlama",
    maddeler: [
      "Yeni **Akademisyen** hesabıyla hesap menüsündeki **Sınav hazırla** bölümü açılıyor: sitedeki sorulardan ünite, tür ve aramayla seçip kendi sınav kağıdını hazırlıyorsun.",
      { metin: "Kağıt gerçek boyutunda canlı görünüyor; başlık, soru metni ve şıklar kağıdın üzerinde tıklanıp yerinde düzenleniyor, sorular sıralanıp puanlanıyor, ortak metin ve yönerge eklenebiliyor.", kitle: "akademisyen" },
      { metin: "A4 ya da A3, dikey ya da yatay kağıt, tek, iki ya da üç sütun, yazı boyutu, kenar boşluğu ve 4 ya da 5 şık seçilebiliyor; üniversite, fakülte ve ders bilgileri bir sonraki sınava kendiliğinden geliyor, tarih ve süre ayarlanıyor.", kitle: "akademisyen" },
      { metin: "Değişiklikler kendiliğinden kaydediliyor; başka bir cihazdan girince sınava kaldığın yerden devam ediyorsun. **PDF indir** kağıdı önizlemede gördüğün gibi basıyor.", kitle: "akademisyen" },
    ],
  },
  {
    pr: 17,
    tarih: "2026-11-06",
    baslik: "Yönetim panelinde Claude işleri canlı izleniyor",
    kitle: "yonetici",
    maddeler: [
      "Yönetim panelinin **Claude** sekmesinde bir iş seçilince yerel ajanın ne yaptığı canlı akıyor: Claude'un yazdıkları, okuduğu ve değiştirdiği dosyalar, çalıştırdığı komutlar ve denetimlerin sonucu.",
      "Hazırlık, Claude, Denetim ve PR aşamaları bir çubukta görünüyor; iş bitince süre ve maliyet de yazılıyor.",
      "Çalışan bir iş panelden **Durdur** ile birkaç saniye içinde durdurulabiliyor.",
    ],
  },
  {
    pr: 16,
    tarih: "2026-11-06",
    baslik: "Yeni tema: Kahve",
    maddeler: [
      "Aydınlık ve Karanlık temanın yanına sıcak krem ve kahve tonlarında **Kahve** teması geldi; uzun çalışmalarda gözü yormayan yumuşak bir görünüm.",
      "Tema artık üst çubuktaki listeden seçiliyor: Sistem, Aydınlık, Karanlık ya da Kahve. Seçimin bu cihazda hatırlanır.",
    ],
  },
  {
    pr: 15,
    tarih: "2026-11-06",
    baslik: "Pratikler'in yeni logosu, kartlarda pratik logoları ve daha akıcı yükleme",
    maddeler: [
      "Pratikler artık kendi logosuyla geliyor; tarayıcı sekmesinde de onu görürsün.",
      "Ana sayfadaki her pratik kartında o pratiğin logosu var, aradığını bir bakışta bulursun. Tıp Elektroniği'nin de artık kendi logosu var.",
      "Sorular, karma test, tekrar ve ilerleme sayfası yüklenirken düz \"Yükleniyor…\" yazısı yerine sayfanın taslağı görünüyor.",
    ],
  },
  {
    pr: 14,
    tarih: "2026-11-06",
    baslik: "Telefonda daha derli toplu bir üst çubuk",
    maddeler: [
      "Telefonda Giriş ve Kayıt ol düğmeleri artık alt satıra kaymıyor, üst çubuk tek satırda kalıyor.",
      "Metin boyutu ve tema seçimi telefonda **Aa** düğmesinin altında toplandı.",
    ],
  },
  {
    pr: 13,
    tarih: "2026-11-06",
    baslik: "Mesajların ve soru önerilerin yöneticiye anında ulaşıyor",
    maddeler: [
      "Yöneticiye yazdığın mesajlar, cevapların ve soru önerilerin artık yöneticiye e-postayla da iletiliyor; daha hızlı cevap alırsın.",
      "Yönetici e-postadan cevap verirse cevap doğrudan hesabındaki e-posta adresine gelir.",
    ],
  },
  {
    pr: 12,
    tarih: "2026-11-06",
    baslik: "Yeni pratik: Biyomedikal",
    maddeler: [
      "Biyomedikal Pratik açıldı: biyomedikal.selcukdinc.dev. Biyomedikal Veri İşleme Teknikleri dersinin altı sunumu sekiz üniteye ayrıldı: EKG, EEG ve uyku, EMG, tıbbi görüntüleme ve genomik veri, veri ön işleme, görüntü ön işleme, Fourier ve dalgacık dönüşümü. Toplam 268 soru var.",
      "Her ünitenin şekilli bir konu anlatımı var: Einthoven üçgeni, EKG kağıdından kalp hızı, EEG bantları, uyku döngüleri, IQR kutu grafiği, histogram eşitleme, FFT spektrumu, Mallat filtre bankası gibi 38 şekil. Her bölümün sonunda bir \"Kendini dene\" sorusu, her ünitenin sonunda konu sonu testi var.",
      "Sayısal sorularda (kalp hızı, IQR, z-skor, gri dönüşüm, Fourier genliği, DWT katsayı sayısı) cevabını sayı olarak yazarsın; açıklama hesabı adım adım gösterir.",
    ],
  },
  {
    pr: 11,
    tarih: "2026-11-06",
    baslik: "Yeni pratik: İş İngilizcesi",
    maddeler: [
      "İş İngilizcesi Pratik açıldı: isingilizcesi.selcukdinc.dev. Elektrik motorları, elektrikli araçlar, gömülü sistemler ve IoT, güneş enerjisi ve iş ilanları olmak üzere beş ünitede 167 soru var.",
      "26.10.2026 quizinin Grup A ve Grup B soruları cevaplarıyla birlikte **Quiz** etiketiyle geldi. Diğer sorular aynı beş kalıpla yazıldı: kelimenin anlamı, cümleyi tamamlayan kelime, paragrafa uymayan cümle, Türkçe çeviri ve İngilizce çeviri.",
      "Terimler sayfasında her ünitenin hedef kelimeleri Türkçe karşılıklarıyla bir arada.",
    ],
  },
  {
    pr: 10,
    tarih: "2026-11-06",
    baslik: "Girişimcilik platforma geliyor: hesabın, misafir ilerlemen ve denemelerin seninle",
    maddeler: [
      "Girişimcilik Pratik'in 280 sorusu platforma taşındı.",
      "Eski sitedeki hesabın, misafir olarak çözdüğün sorular, aralıklı tekrar kutuların ve günlük hedefin aynen geliyor. Yeniden giriş yapman gerekmez; eski parolan da geçerli.",
    ],
  },
  {
    pr: 9,
    tarih: "2026-11-06",
    baslik: "FPGA platforma geliyor: tarayıcıda VHDL simülasyonu ve otomatik sınanan kod soruları",
    maddeler: [
      "FPGA Pratik'in altı haftalık dersleri, şekilleri, etkileşimli şekilleri ve 376 sorusu platforma taşındı.",
      "Simülasyon alanı geldi: tarayıcında VHDL yaz, sözdizimini denetle, benzetimi çalıştır ve sinyalleri dalga ekranında incele. Daha önce eski sitede açtığın proje aynı tarayıcıda yerinde durur.",
      "Kod sorularında yazdığın tasarım her denemede rastgele girişlerle üretilen gizli bir testbench'e karşı tarayıcında çalışır; takıldığın yerde beklenen ve senin çıkışın yan yana gösterilir.",
      "Derslerdeki küçük benzetimleri değiştirip yeniden çalıştırabilirsin.",
    ],
  },
  {
    pr: 8,
    tarih: "2026-11-06",
    baslik: "Fizik ve Ayrık platforma geliyor: adım adım çözümler, yazma soruları ve sembol klavyesi",
    maddeler: [
      "Fizik'in 233 ve Ayrık'ın 334 sorusu, şekilleriyle birlikte platforma taşındı.",
      "Çok adımlı çözümler artık adım adım açılır: \"Sonraki adım\" ile çözümü kendi hızında takip edebilirsin.",
      "Yeni soru türü: yazma (klasik). Cevabını yazıp örnek çözümü açıyorsun, sonra \"Doğru yaptım\", \"Kısmen\" ya da \"Yapamadım\" diye kendini değerlendiriyorsun; doğru yapamadığın sorular tekrar listene eklenir.",
      "Mantık ve küme cevapları için sembol klavyesi geldi. `p -> q`, `~p`, `p ^ q` gibi klavye yazımları da kabul edilir, kümelerde elemanların sırası önemli değildir.",
    ],
  },
  {
    pr: 7,
    tarih: "2026-11-05",
    baslik: "DSP Pratik platforma geliyor: haftalık dersler, etkileşimli şekiller ve MatStudio",
    maddeler: [
      "DSP Pratik'in sekiz haftalık dersleri, etkileşimli şekilleri, proje rehberi ve 476 sorusu platforma taşındı.",
      "Tarayıcıda çalışan MatStudio artık platformda: menüdeki MatStudio sayfasında betik yazıp çalıştırabilir, derslerdeki örnekleri değiştirip deneyebilirsin. Daha önce yazdığın betikler aynı tarayıcıda yerinde durur.",
    ],
  },
  {
    pr: 6,
    tarih: "2026-11-04",
    baslik: "Her pratiğin ilerlemesi ve günlük hedefi artık kendine ait",
    maddeler: [
      "İlerlemem sayfasındaki takvim, seri ve rozetler yalnızca o pratikte çözdüğün soruları sayar; başka bir pratikteki çalışman buraya karışmaz.",
      "Günlük hedefi her pratik için ayrı seçebilirsin. Ana sayfadaki pratik kartları bütün pratiklerdeki ilerlemeni yine birlikte gösterir.",
      "Kimya Pratik eski yeşil logosuna kavuştu.",
    ],
  },
  {
    pr: 5,
    tarih: "2026-11-04",
    baslik: "Kimya Pratik platforma geliyor: konu anlatımları, Sanal Lab ve sayısal sorular",
    maddeler: [
      "Pratikler artık kendi **konu anlatımlarını**, **Sanal Lab** deneylerini ve **çıkmış sınavlarını** taşıyabiliyor. Konu anlatımları vize ve final diye ayrılabiliyor; çıkmış sınavlar kâğıttaki sırasıyla deneme sınavı olarak çözülüyor.",
      "Yeni soru türü: **sayısal cevap**. Sonucu yazıyorsun; virgüllü ya da noktalı ondalık, `3/4`, `pi/2`, `sqrt(2)` ve `4.52e23` gibi yazımlar kabul ediliyor.",
      "Konu anlatımlarındaki \"Bu bölümü bitirdim\" ilerlemesi artık her pratik için ayrı tutuluyor.",
      "Kimya Pratik'in bütün içeriği (112 soru, 4 ünite anlatımı, 3 deney, 2 çıkmış sınav) platforma alındı. Kimya'daki hesabın, parolan ve ilerlemen taşınınca aynen sürecek; site adresi değişmeyecek.",
    ],
  },
  {
    pr: 4,
    tarih: "2026-11-03",
    baslik: "Yerel ajan claude'u bulamama ve servis kurulum hatası",
    kitle: "yonetici",
    maddeler: [
      "Ajan artık `~/.local/bin`, `/opt/homebrew/bin` ve `/usr/local/bin` klasörlerine kendisi bakıyor; `spawn claude ENOENT` hatası için `.zprofile` düzenlemek gerekmiyor.",
      "`npm run ajan:servis -- kur` eski servis kapanırken verdiği \"Input/output error\" hatasında kısa bekleyip kendisi yeniden deniyor.",
    ],
  },
  {
    pr: 3,
    tarih: "2026-11-03",
    baslik: "pratikler.selcukdinc.dev'de hesap sayfaları ve yeni pratik açma",
    maddeler: [
      "Çatı sitesinde Ayarlar, Mesajlarım ve Yönetim paneli artık açılıyor; daha önce boş kalıyor ve 404 hatası veriyordu.",
      { metin: "Çatı sitesinin yönetim panelinde **Claude** sekmesinden yeni bir pratik açılabiliyor: ad, alt alan adı ve kaynak klasörünü yazmak yetiyor, gerisini yerel ajan hazırlayıp PR olarak getiriyor.", kitle: "yonetici" },
      { metin: "Her Claude sekmesi yerel ajanın açık olup olmadığını, hangi makinede çalıştığını ve en son ne zaman yokladığını gösteriyor. **Ajanı dene** düğmesi Claude'u çalıştırmadan makinedeki claude, gh ve depo durumunu raporluyor.", kitle: "yonetici" },
      { metin: "Ajan kapalıysa panel nasıl açılacağını adım adım anlatıyor: anahtar Mac'in Anahtar Zinciri'nde tutuluyor, ajan tek komutla servis olarak kurulabiliyor ya da indirilen bir dosyaya çift tıklayarak Terminal'de açılabiliyor.", kitle: "yonetici" },
    ],
  },
  {
    pr: 2,
    tarih: "2026-11-03",
    baslik: "Yönetim panelinde pratikler ve Claude",
    kitle: "yonetici",
    maddeler: [
      "Yönetim panelinin yeni **Pratikler** sekmesi bütün pratikleri yan yana gösteriyor: açık ünite, soru sayısı, son 7 gündeki denemeler ve kişiler, bekleyen öneriler.",
      "**Claude** sekmesinden bir pratiğe iş verilebiliyor (\"3. üniteye iki soru ekle\" gibi). İşi yöneticinin bilgisayarındaki yerel ajan yapıyor; denetimlerden geçerse bir PR olarak geliyor, birleştirmek yine yöneticide.",
    ],
  },
  {
    pr: 1,
    tarih: "2026-11-03",
    baslik: "Tıp Elektroniği Pratik açıldı",
    maddeler: [
      "Tıp Elektroniği dersinin ilk dört haftasından 119 soru: fizyolojik sinyaller ve ölçüm zinciri, EKG, EEG, EMG ve biyomedikal sensörler. Her soru ders notundan mı kaynak kitaptan mı geldiğini gösteren bir etiket taşır.",
      "Formüller (ör. $HR = 60 / RR$) düzgün dizilerek gösterilir.",
      "Tek hesap: pratikler.selcukdinc.dev'de açtığın hesapla bütün pratiklerde giriş yapmış olursun; ilerlemen her pratikte ayrı tutulur ve katalog sayfasında hepsini bir arada görürsün. Hesap açmadan misafir olarak çözmek de mümkün.",
    ],
  },
];
