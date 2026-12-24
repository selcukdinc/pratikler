// 1. ünite (şebeke yapıları) ve 2. ünite (iletkenler, kablolar, direkler): kavram soruları
import { sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

export const kavramUniteleri: Soru[] = [
  ...sinav(1, [
    {
      id: "ed-c-dal-budak", tip: "yaz", zorluk: 2, kavram: "u1-radyal", sinav: sinavAdi("final18", 1),
      soru: "Dal-budak şebeke yapısını çiziniz (sözle anlatabilirsin) ve özelliklerini yazınız.",
      aciklama: "**Yapı:** Tek bir trafodan çıkan ana hat, ağacın gövdesi gibi ilerler; ondan kollar, kollardan daha ince dallar ayrılır. Tüketiciler dallara bağlıdır, dallar birbirine bağlanmaz.\n\n**Özellikleri**\n\n- Tek yerden beslenir, her tüketiciye tek yol vardır\n- Kuruluşu basit ve ucuzdur, hesabı ve korunması kolaydır\n- Bir noktadaki arızada o noktadan sonraki bütün tüketiciler enerjisiz kalır\n- Gerilim düşümü hat sonuna doğru artar\n- Kesit, trafodan uzaklaştıkça küçültülebilir\n- Köy ve küçük yerleşimlerde, önemi az yüklerde kullanılır",
    },
    {
      id: "ed-c-terimler", tip: "yaz", zorluk: 2, kavram: "u1-radyal", sinav: sinavAdi("but17", 2),
      soru: "Radyal şebeke, eşit yayılı yük, masif iletken ve nihayet direği terimlerini açıklayınız.",
      aciklama: "- **Radyal şebeke:** Tüketicilerin tek kaynaktan, tek yoldan beslendiği, hatların kaynaktan dışa doğru açıldığı şebeke. Basit ve ucuzdur; arızada hattın gerisi enerjisiz kalır.\n- **Eşit yayılı yük:** Hat boyunca her metrede aynı akımın çekildiği kabul edilen yük (ör. sık aralıklı benzer evler, sokak aydınlatması). Metre başına akımla, J (A/m) ile verilir.\n- **Masif iletken:** Tek telden yapılmış iletken. Küçük kesitlerde kullanılır; bükülmesi zordur.\n- **Nihayet direği:** Hattın başında ve sonunda bulunan, iletkenlerin tek taraflı çekme kuvvetinin tamamını taşıyan sağlam direk.",
    },
  ]),
  ...turet(1, "u1-radyal", [
    {
      id: "ed-t1-ariza", tip: "mcq", zorluk: 1,
      soru: "Dal-budak şebekede ana hattın ortasında bir kopma olursa ne olur?",
      secenekler: ["Kopma noktasından sonraki tüketiciler enerjisiz kalır", "Hiçbir tüketici etkilenmez", "Yalnızca trafoya en yakın tüketici etkilenir", "Tüketiciler otomatik olarak öbür uçtan beslenir"],
      dogru: 0,
      aciklama: "Her tüketiciye tek yol vardır; yol kesilince geride kalanların başka kaynağı yoktur.",
    },
    {
      id: "ed-t1-son-gerilim", tip: "tf", zorluk: 1,
      soru: "Tek taraftan beslenen, yalnızca omik yük çeken bir hatta gerilim, kaynaktan uzaklaştıkça düşer.",
      dogru: true,
      aciklama: "Her hat parçası üzerinde akım aktığı sürece gerilim düşer; en düşük gerilim hattın sonundadır.",
    },
    {
      id: "ed-t1-kesit-dal", tip: "mcq", zorluk: 2,
      soru: "Dal-budak şebekede kesitin trafodan uzaklaştıkça küçültülebilmesinin nedeni nedir?",
      secenekler: ["Uzaktaki hat parçalarının daha az akım taşıması", "Uzaktaki hat parçalarının daha soğuk olması", "Uzakta gerilimin daha yüksek olması", "Uzakta frekansın düşmesi"],
      dogru: 0,
      aciklama: "Trafoya yakın parça gerideki bütün tüketicilerin akımını, en uçtaki parça yalnızca son tüketicininkini taşır.",
    },
  ]),
  ...turet(1, "u1-ring", [
    {
      id: "ed-t1-ring", tip: "mcq", zorluk: 1,
      soru: "Ring şebekenin dal-budak şebekeye göre en önemli üstünlüğü nedir?",
      secenekler: ["Arızada diğer tüketicilerin beslenebilmesi", "Her durumda daha az iletken kullanılması", "Koruma düzeninin daha basit olması", "Kompanzasyona hiç gerek kalmaması"],
      dogru: 0,
      aciklama: "Halka iki yönden beslenebilir. Buna karşılık koruması daha karmaşık, kuruluşu daha pahalıdır.",
    },
    {
      id: "ed-t1-gozlu", tip: "mcq", zorluk: 2,
      soru: "Süreklilik açısından en güvenilir, ama kısa devre akımı ve kuruluş maliyeti en yüksek şebeke hangisidir?",
      secenekler: ["Gözlü şebeke", "Radyal şebeke", "Dal-budak şebeke", "Tek taraftan beslenen hat"],
      dogru: 0,
      aciklama: "Gözlü şebekede birçok kaynak ve yol paraleldir; bu yüzden hem kesinti riski azdır hem de arıza noktasına çok akım akar.",
    },
    {
      id: "ed-t1-ring-iki-taraf", tip: "tf", zorluk: 2,
      soru: "Tek trafodan beslenen bir ring hat, besleme noktasından açılırsa uçları eşit gerilimli, iki taraftan beslenen bir hat gibi hesaplanır.",
      dogru: true,
      aciklama: "Halkanın iki ucu da aynı baraya bağlıdır; gerilimleri eşittir. Hesap 5. ünitedeki gibidir.",
    },
  ]),

  ...sinav(2, [
    {
      id: "ed-c-al-cu", tip: "yaz", zorluk: 2, kavram: "u2-malzeme", sinav: sinavAdi("but17", 1),
      soru: "Havai hatlardaki iletkenlerin alüminyum veya bakır olması durumlarını karşılaştırınız.",
      aciklama: "| | Bakır | Alüminyum |\n| --- | --- | --- |\n| Özgül iletkenlik (m/Ω·mm²) | 56 | yaklaşık 35 |\n| Yoğunluk (g/cm³) | 8,9 | 2,7 |\n| Çekme dayanımı | yüksek | düşük |\n| Fiyat | pahalı | ucuz |\n\nAynı direnç için alüminyumun kesiti yaklaşık 1,6 kat büyük olmalıdır (56/35), ama ağırlığı yine de bakırın yaklaşık yarısıdır. Direklere daha az yük biner. Büyük çap yüksek gerilimde korona kaybını azaltır.\n\nAlüminyumun zayıf yanları: mekanik dayanımı azdır (bu yüzden çelik özlü alüminyum, St-Al, kullanılır), yüzeyindeki oksit tabakası yalıtkandır ve ek yerleri özel klemens ister. Bakır daha dayanıklı ve ek yeri daha güvenilirdir ama pahalı ve ağırdır; bu yüzden havai hatlarda alüminyum yaygındır.",
    },
    {
      id: "ed-c-orgulu", tip: "yaz", zorluk: 1, kavram: "u2-yapi", sinav: `${sinavAdi("but21", 1)}a`,
      soru: "Dağıtım şebekelerindeki havai hatlarda kullanılan \"örgülü iletken\" ifadesini açıklayınız.",
      aciklama: "Örgülü iletken, tek kalın tel yerine birçok ince telin merkezdeki telin etrafına katlar halinde, helis biçiminde sarılmasıyla yapılan iletkendir. Komşu katlar ters yönde sarılır.\n\nMasif iletkene göre daha esnektir, çekilmesi ve makaraya sarılması kolaydır, rüzgâr titreşiminde kırılmaya daha dayanıklıdır; bir telin kopması bütün hattı koparmaz. Bu yüzden büyük kesitlerde ve havai hatlarda örgülü iletken kullanılır.",
    },
    {
      id: "ed-c-kum", tip: "yaz", zorluk: 1, kavram: "u2-kablo", sinav: `${sinavAdi("but21", 1)}b`,
      soru: "Yer altı kablosu yerleştirilirken kablonun altına ve üstüne kum serilmesinin sebebini yazınız.",
      aciklama: "- **Mekanik koruma:** Kum, kablonun dış kılıfını taş ve sert toprak parçalarının ezmesinden ve çizmesinden korur, toprağın yükünü kabloya eşit dağıtır.\n- **Isı iletimi:** Kabloyu boşluk kalmadan sarar; kabloda oluşan ısının toprağa düzgün yayılmasına yardım eder.\n- Toprak oturduğunda kablonun küçük hareketlerine izin verir.\n\nKumun üstüne ayrıca koruyucu tuğla ya da plaka ve ikaz bandı konur.",
    },
    {
      id: "ed-c-direk", tip: "yaz", zorluk: 2, kavram: "u2-direk", sinav: `${sinavAdi("but21", 1)}c`,
      soru: "\"Nihai direk\" ile \"durdurucu direk\" arasındaki temel fark nedir?",
      aciklama: "**Nihai (nihayet) direği** hattın başında ve sonunda bulunur; iletkenler yalnızca bir tarafındadır ve çekme kuvvetinin tamamını sürekli, tek taraflı taşır.\n\n**Durdurucu direk** hattın arasında bulunur; iletkenler iki taraftadır, normalde iki yandaki çekme kuvvetleri birbirini dengeler. Görevi iletkenleri sabitleyip hattı bölümlere ayırmak ve bir bölümdeki kopmanın öbür bölümlere yayılmasını durdurmaktır.\n\nTemel fark: nihayet direği sürekli tek taraflı kuvvet altındadır, durdurucu direk ise ancak iki yanındaki kuvvetler eşit olmadığında (ör. kopmada) fark kuvvetini taşır.",
    },
  ]),
  ...turet(2, "u2-malzeme", [
    {
      id: "ed-t2-al-kesit", tip: "num", zorluk: 2,
      soru: "35 mm² bakır iletkenle aynı dirence sahip, aynı uzunlukta alüminyum iletkenin kesiti kaç mm² olmalıdır? (bakır 56, alüminyum 35 m/Ω·mm²)",
      bosluklar: [["56±0.5"]],
      aciklama: "Direnç $R = \\frac{l}{\\kappa q}$ olduğundan $\\kappa q$ eşit olmalı: $q = \\frac{56 \\cdot 35}{35} = 56$ mm².",
    },
    {
      id: "ed-t2-stal", tip: "mcq", zorluk: 1,
      soru: "Çelik özlü alüminyum (St-Al) iletkende çelik özün görevi nedir?",
      secenekler: ["Çekme dayanımını artırmak", "İletkenliği artırmak", "Ağırlığı azaltmak", "Yalıtım sağlamak"],
      dogru: 0,
      aciklama: "Akımın hemen tamamını dıştaki alüminyum teller, mekanik yükü ise ortadaki çelik taşır.",
    },
    {
      id: "ed-t2-direnc", tip: "num", zorluk: 1,
      soru: "280 m uzunluğunda, 50 mm² bakır iletkenin direnci kaç ohm'dur? (κ = 56 m/Ω·mm²)",
      bosluklar: [["0.1±0.001"]],
      aciklama: "$R = \\frac{l}{\\kappa q} = \\frac{280}{56 \\cdot 50} = 0{,}1\\ \\Omega$.",
    },
  ]),
  ...turet(2, "u2-yapi", [
    {
      id: "ed-t2-masif", tip: "mcq", zorluk: 1,
      soru: "Tek telden yapılmış iletkene ne ad verilir?",
      secenekler: ["Masif iletken", "Örgülü iletken", "Demet iletken", "Çelik özlü iletken"],
      dogru: 0,
      aciklama: "Masif iletken küçük kesitlerde kullanılır; kesit büyüdükçe bükülmesi zorlaştığı için örgülü iletkene geçilir.",
    },
    {
      id: "ed-t2-orgulu-neden", tip: "mcq", zorluk: 1,
      soru: "Havai hatlarda masif yerine örgülü iletken seçilmesinin başlıca nedeni hangisidir?",
      secenekler: ["Esnek olması ve titreşime dayanması", "Özgül iletkenliğinin daha yüksek olması", "Yalıtımının daha kalın olması", "Reaktif güç üretmesi"],
      dogru: 0,
      aciklama: "Malzeme aynıdır, özgül iletkenlik değişmez; kazanç mekaniktir.",
    },
  ]),
  ...turet(2, "u2-direk", [
    {
      id: "ed-t2-tek-tarafli", tip: "mcq", zorluk: 1,
      soru: "İletkenlerin çekme kuvvetinin tamamını sürekli tek taraflı taşıyan direk hangisidir?",
      secenekler: ["Nihayet direği", "Taşıyıcı direk", "Durdurucu direk", "Köşede durdurucu direk"],
      dogru: 0,
      aciklama: "Nihayet direğinde iletken bir taraftadır. Taşıyıcı direk yalnızca iletkenin ağırlığını ve rüzgârı taşır.",
    },
    {
      id: "ed-t2-durdurucu", tip: "tf", zorluk: 2,
      soru: "Durdurucu direk, bir bölümde iletken koptuğunda etkinin hattın tamamına yayılmasını önler.",
      dogru: true,
      aciklama: "İletkenler durdurucu direkte sabitlenir; hat, bölümlere ayrılmış olur.",
    },
    {
      id: "ed-t2-tasiyici", tip: "mcq", zorluk: 1,
      soru: "Düz giden hatta en çok kullanılan, görevi iletkenleri yalnızca taşımak olan direk hangisidir?",
      secenekler: ["Taşıyıcı direk", "Nihayet direği", "Branşman direği", "Durdurucu direk"],
      dogru: 0,
      aciklama: "Düz hatta iki yandaki çekme kuvvetleri dengelidir; bu yüzden en hafif direk türü yeter.",
    },
  ]),
  ...turet(2, "u2-kablo", [
    {
      id: "ed-t2-yeralti", tip: "mcq", zorluk: 2,
      soru: "Yer altı kablosunun havai hatta göre **dezavantajı** hangisidir?",
      secenekler: ["Arıza yerinin bulunması ve onarımının zor olması", "Rüzgâr ve buzdan daha çok etkilenmesi", "Şehir içinde görüntüyü bozması", "Yıldırımdan daha çok etkilenmesi"],
      dogru: 0,
      aciklama: "Yer altı kablosu hava koşullarından ve yıldırımdan korunur, görüntüyü bozmaz; ama pahalıdır ve arızası zor bulunur.",
    },
  ]),
];
