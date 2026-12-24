-- Bu dosya scripts/sorular-sql.ts ile icerik/enerji-dagitimi/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u1', 'enerji-dagitimi', 'Şebeke Yapıları', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u2', 'enerji-dagitimi', 'İletkenler, Kablolar ve Direkler', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u3', 'enerji-dagitimi', 'Kompanzasyon', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u4', 'enerji-dagitimi', 'Gerilim Düşümü ve Kesit Seçimi', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u5', 'enerji-dagitimi', 'İki Taraftan Beslenen Hatlar', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ed-u6', 'enerji-dagitimi', 'Güç Kaybı ve Yayılı Yük', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-dal-budak', 'enerji-dagitimi', 'ed-u1', 1, 'yaz', 'original', 'Dal-budak şebeke yapısını çiziniz (sözle anlatabilirsin) ve özelliklerini yazınız.', '{}', '{}', '**Yapı:** Tek bir trafodan çıkan ana hat, ağacın gövdesi gibi ilerler; ondan kollar, kollardan daha ince dallar ayrılır. Tüketiciler dallara bağlıdır, dallar birbirine bağlanmaz.

**Özellikleri**

- Tek yerden beslenir, her tüketiciye tek yol vardır
- Kuruluşu basit ve ucuzdur, hesabı ve korunması kolaydır
- Bir noktadaki arızada o noktadan sonraki bütün tüketiciler enerjisiz kalır
- Gerilim düşümü hat sonuna doğru artar
- Kesit, trafodan uzaklaştıkça küçültülebilir
- Köy ve küçük yerleşimlerde, önemi az yüklerde kullanılır', 2, 'Final, 15.01.2018, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-terimler', 'enerji-dagitimi', 'ed-u1', 1, 'yaz', 'original', 'Radyal şebeke, eşit yayılı yük, masif iletken ve nihayet direği terimlerini açıklayınız.', '{}', '{}', '- **Radyal şebeke:** Tüketicilerin tek kaynaktan, tek yoldan beslendiği, hatların kaynaktan dışa doğru açıldığı şebeke. Basit ve ucuzdur; arızada hattın gerisi enerjisiz kalır.
- **Eşit yayılı yük:** Hat boyunca her metrede aynı akımın çekildiği kabul edilen yük (ör. sık aralıklı benzer evler, sokak aydınlatması). Metre başına akımla, J (A/m) ile verilir.
- **Masif iletken:** Tek telden yapılmış iletken. Küçük kesitlerde kullanılır; bükülmesi zordur.
- **Nihayet direği:** Hattın başında ve sonunda bulunan, iletkenlerin tek taraflı çekme kuvvetinin tamamını taşıyan sağlam direk.', 2, 'Bütünleme, 21.06.2017, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-ariza', 'enerji-dagitimi', 'ed-u1', 1, 'mcq', 'derived', 'Dal-budak şebekede ana hattın ortasında bir kopma olursa ne olur?', '{"choices":["Kopma noktasından sonraki tüketiciler enerjisiz kalır","Hiçbir tüketici etkilenmez","Yalnızca trafoya en yakın tüketici etkilenir","Tüketiciler otomatik olarak öbür uçtan beslenir"]}', '{"index":0}', 'Her tüketiciye tek yol vardır; yol kesilince geride kalanların başka kaynağı yoktur.', 1, '1. ünite, Radyal ve dal-budak şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-son-gerilim', 'enerji-dagitimi', 'ed-u1', 1, 'tf', 'derived', 'Tek taraftan beslenen, yalnızca omik yük çeken bir hatta gerilim, kaynaktan uzaklaştıkça düşer.', '{}', '{"value":true}', 'Her hat parçası üzerinde akım aktığı sürece gerilim düşer; en düşük gerilim hattın sonundadır.', 1, '1. ünite, Radyal ve dal-budak şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-kesit-dal', 'enerji-dagitimi', 'ed-u1', 1, 'mcq', 'derived', 'Dal-budak şebekede kesitin trafodan uzaklaştıkça küçültülebilmesinin nedeni nedir?', '{"choices":["Uzaktaki hat parçalarının daha az akım taşıması","Uzaktaki hat parçalarının daha soğuk olması","Uzakta gerilimin daha yüksek olması","Uzakta frekansın düşmesi"]}', '{"index":0}', 'Trafoya yakın parça gerideki bütün tüketicilerin akımını, en uçtaki parça yalnızca son tüketicininkini taşır.', 2, '1. ünite, Radyal ve dal-budak şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-ring', 'enerji-dagitimi', 'ed-u1', 1, 'mcq', 'derived', 'Ring şebekenin dal-budak şebekeye göre en önemli üstünlüğü nedir?', '{"choices":["Arızada diğer tüketicilerin beslenebilmesi","Her durumda daha az iletken kullanılması","Koruma düzeninin daha basit olması","Kompanzasyona hiç gerek kalmaması"]}', '{"index":0}', 'Halka iki yönden beslenebilir. Buna karşılık koruması daha karmaşık, kuruluşu daha pahalıdır.', 1, '1. ünite, Ring ve gözlü şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-gozlu', 'enerji-dagitimi', 'ed-u1', 1, 'mcq', 'derived', 'Süreklilik açısından en güvenilir, ama kısa devre akımı ve kuruluş maliyeti en yüksek şebeke hangisidir?', '{"choices":["Gözlü şebeke","Radyal şebeke","Dal-budak şebeke","Tek taraftan beslenen hat"]}', '{"index":0}', 'Gözlü şebekede birçok kaynak ve yol paraleldir; bu yüzden hem kesinti riski azdır hem de arıza noktasına çok akım akar.', 2, '1. ünite, Ring ve gözlü şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t1-ring-iki-taraf', 'enerji-dagitimi', 'ed-u1', 1, 'tf', 'derived', 'Tek trafodan beslenen bir ring hat, besleme noktasından açılırsa uçları eşit gerilimli, iki taraftan beslenen bir hat gibi hesaplanır.', '{}', '{"value":true}', 'Halkanın iki ucu da aynı baraya bağlıdır; gerilimleri eşittir. Hesap 5. ünitedeki gibidir.', 2, '1. ünite, Ring ve gözlü şebeke', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-al-cu', 'enerji-dagitimi', 'ed-u2', 2, 'yaz', 'original', 'Havai hatlardaki iletkenlerin alüminyum veya bakır olması durumlarını karşılaştırınız.', '{}', '{}', '| | Bakır | Alüminyum |
| --- | --- | --- |
| Özgül iletkenlik (m/Ω·mm²) | 56 | yaklaşık 35 |
| Yoğunluk (g/cm³) | 8,9 | 2,7 |
| Çekme dayanımı | yüksek | düşük |
| Fiyat | pahalı | ucuz |

Aynı direnç için alüminyumun kesiti yaklaşık 1,6 kat büyük olmalıdır (56/35), ama ağırlığı yine de bakırın yaklaşık yarısıdır. Direklere daha az yük biner. Büyük çap yüksek gerilimde korona kaybını azaltır.

Alüminyumun zayıf yanları: mekanik dayanımı azdır (bu yüzden çelik özlü alüminyum, St-Al, kullanılır), yüzeyindeki oksit tabakası yalıtkandır ve ek yerleri özel klemens ister. Bakır daha dayanıklı ve ek yeri daha güvenilirdir ama pahalı ve ağırdır; bu yüzden havai hatlarda alüminyum yaygındır.', 2, 'Bütünleme, 21.06.2017, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-orgulu', 'enerji-dagitimi', 'ed-u2', 2, 'yaz', 'original', 'Dağıtım şebekelerindeki havai hatlarda kullanılan "örgülü iletken" ifadesini açıklayınız.', '{}', '{}', 'Örgülü iletken, tek kalın tel yerine birçok ince telin merkezdeki telin etrafına katlar halinde, helis biçiminde sarılmasıyla yapılan iletkendir. Komşu katlar ters yönde sarılır.

Masif iletkene göre daha esnektir, çekilmesi ve makaraya sarılması kolaydır, rüzgâr titreşiminde kırılmaya daha dayanıklıdır; bir telin kopması bütün hattı koparmaz. Bu yüzden büyük kesitlerde ve havai hatlarda örgülü iletken kullanılır.', 1, 'Bütünleme, 11.02.2021, soru 1a', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-kum', 'enerji-dagitimi', 'ed-u2', 2, 'yaz', 'original', 'Yer altı kablosu yerleştirilirken kablonun altına ve üstüne kum serilmesinin sebebini yazınız.', '{}', '{}', '- **Mekanik koruma:** Kum, kablonun dış kılıfını taş ve sert toprak parçalarının ezmesinden ve çizmesinden korur, toprağın yükünü kabloya eşit dağıtır.
- **Isı iletimi:** Kabloyu boşluk kalmadan sarar; kabloda oluşan ısının toprağa düzgün yayılmasına yardım eder.
- Toprak oturduğunda kablonun küçük hareketlerine izin verir.

Kumun üstüne ayrıca koruyucu tuğla ya da plaka ve ikaz bandı konur.', 1, 'Bütünleme, 11.02.2021, soru 1b', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-direk', 'enerji-dagitimi', 'ed-u2', 2, 'yaz', 'original', '"Nihai direk" ile "durdurucu direk" arasındaki temel fark nedir?', '{}', '{}', '**Nihai (nihayet) direği** hattın başında ve sonunda bulunur; iletkenler yalnızca bir tarafındadır ve çekme kuvvetinin tamamını sürekli, tek taraflı taşır.

**Durdurucu direk** hattın arasında bulunur; iletkenler iki taraftadır, normalde iki yandaki çekme kuvvetleri birbirini dengeler. Görevi iletkenleri sabitleyip hattı bölümlere ayırmak ve bir bölümdeki kopmanın öbür bölümlere yayılmasını durdurmaktır.

Temel fark: nihayet direği sürekli tek taraflı kuvvet altındadır, durdurucu direk ise ancak iki yanındaki kuvvetler eşit olmadığında (ör. kopmada) fark kuvvetini taşır.', 2, 'Bütünleme, 11.02.2021, soru 1c', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-al-kesit', 'enerji-dagitimi', 'ed-u2', 2, 'num', 'derived', '35 mm² bakır iletkenle aynı dirence sahip, aynı uzunlukta alüminyum iletkenin kesiti kaç mm² olmalıdır? (bakır 56, alüminyum 35 m/Ω·mm²)', '{"blanks":1}', '{"blanks":[["56±0.5"]]}', 'Direnç $R = \frac{l}{\kappa q}$ olduğundan $\kappa q$ eşit olmalı: $q = \frac{56 \cdot 35}{35} = 56$ mm².', 2, '2. ünite, Bakır ve alüminyum iletken', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-stal', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'Çelik özlü alüminyum (St-Al) iletkende çelik özün görevi nedir?', '{"choices":["Çekme dayanımını artırmak","İletkenliği artırmak","Ağırlığı azaltmak","Yalıtım sağlamak"]}', '{"index":0}', 'Akımın hemen tamamını dıştaki alüminyum teller, mekanik yükü ise ortadaki çelik taşır.', 1, '2. ünite, Bakır ve alüminyum iletken', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-direnc', 'enerji-dagitimi', 'ed-u2', 2, 'num', 'derived', '280 m uzunluğunda, 50 mm² bakır iletkenin direnci kaç ohm''dur? (κ = 56 m/Ω·mm²)', '{"blanks":1}', '{"blanks":[["0.1±0.001"]]}', '$R = \frac{l}{\kappa q} = \frac{280}{56 \cdot 50} = 0{,}1\ \Omega$.', 1, '2. ünite, Bakır ve alüminyum iletken', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-masif', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'Tek telden yapılmış iletkene ne ad verilir?', '{"choices":["Masif iletken","Örgülü iletken","Demet iletken","Çelik özlü iletken"]}', '{"index":0}', 'Masif iletken küçük kesitlerde kullanılır; kesit büyüdükçe bükülmesi zorlaştığı için örgülü iletkene geçilir.', 1, '2. ünite, Masif ve örgülü iletken', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-orgulu-neden', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'Havai hatlarda masif yerine örgülü iletken seçilmesinin başlıca nedeni hangisidir?', '{"choices":["Esnek olması ve titreşime dayanması","Özgül iletkenliğinin daha yüksek olması","Yalıtımının daha kalın olması","Reaktif güç üretmesi"]}', '{"index":0}', 'Malzeme aynıdır, özgül iletkenlik değişmez; kazanç mekaniktir.', 1, '2. ünite, Masif ve örgülü iletken', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-tek-tarafli', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'İletkenlerin çekme kuvvetinin tamamını sürekli tek taraflı taşıyan direk hangisidir?', '{"choices":["Nihayet direği","Taşıyıcı direk","Durdurucu direk","Köşede durdurucu direk"]}', '{"index":0}', 'Nihayet direğinde iletken bir taraftadır. Taşıyıcı direk yalnızca iletkenin ağırlığını ve rüzgârı taşır.', 1, '2. ünite, Direk türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-durdurucu', 'enerji-dagitimi', 'ed-u2', 2, 'tf', 'derived', 'Durdurucu direk, bir bölümde iletken koptuğunda etkinin hattın tamamına yayılmasını önler.', '{}', '{"value":true}', 'İletkenler durdurucu direkte sabitlenir; hat, bölümlere ayrılmış olur.', 2, '2. ünite, Direk türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-tasiyici', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'Düz giden hatta en çok kullanılan, görevi iletkenleri yalnızca taşımak olan direk hangisidir?', '{"choices":["Taşıyıcı direk","Nihayet direği","Branşman direği","Durdurucu direk"]}', '{"index":0}', 'Düz hatta iki yandaki çekme kuvvetleri dengelidir; bu yüzden en hafif direk türü yeter.', 1, '2. ünite, Direk türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t2-yeralti', 'enerji-dagitimi', 'ed-u2', 2, 'mcq', 'derived', 'Yer altı kablosunun havai hatta göre **dezavantajı** hangisidir?', '{"choices":["Arıza yerinin bulunması ve onarımının zor olması","Rüzgâr ve buzdan daha çok etkilenmesi","Şehir içinde görüntüyü bozması","Yıldırımdan daha çok etkilenmesi"]}', '{"index":0}', 'Yer altı kablosu hava koşullarından ve yıldırımdan korunur, görüntüyü bozmaz; ama pahalıdır ve arızası zor bulunur.', 2, '2. ünite, Yer altı kablosu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-komp-17', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'original', '3 fazlı bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz, U_n = 380 V''luk bir yük var. Güç faktörünün **1** yapılması isteniyor. Gereken reaktif gücü ve **üçgen** bağlı kondansatörlerin her birinin değerini bulunuz.

Boşluk 1: Q (kVAr), Boşluk 2: üçgen bağlantıda faz başına C (µF)', '{"blanks":2}', '{"blanks":[["10.21±0.05"],["75±0.6"]]}', '$\varphi_1 = \arccos 0{,}86 = 30{,}68°$, $P = 20 \cdot 0{,}86 = 17{,}2$ kW, $Q = 20 \cdot \sin\varphi_1 = 10{,}21$ kVAr.
---
cos φ = 1 için reaktif gücün tamamı karşılanır: $Q_C = 10{,}21$ kVAr.
---
Üçgende her kondansatörün üzerinde 380 V vardır: $C = \frac{Q_C}{3 \cdot 2\pi f \cdot U^2} = \frac{10206}{3 \cdot 314{,}16 \cdot 380^2} = 75$ µF.

Yıldız bağlansaydı 3 katı, 225 µF gerekirdi. Kondansatörler yükün hemen yanına, yüke **paralel** bağlanır; böylece reaktif akım hattan akmaz.', 3, 'Bütünleme, 21.06.2017, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-komp-18', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'original', '3 fazlı bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz, U_n = 380 V''luk bir yük var. Güç faktörünün **0,97** yapılması isteniyor. Gereken reaktif gücü ve **üçgen** bağlı kondansatörlerin her birinin değerini bulunuz.

Boşluk 1: Q_C (kVAr), Boşluk 2: üçgen bağlantıda faz başına C (µF)', '{"blanks":2}', '{"blanks":[["5.9±0.05"],["43.3±0.5"]]}', '$\varphi_1 = \arccos 0{,}86 = 30{,}68°$, $P = 20 \cdot 0{,}86 = 17{,}2$ kW, $Q = 20 \cdot \sin\varphi_1 = 10{,}21$ kVAr.
---
$Q_C = P(\tan\varphi_1 - \tan\varphi_2) = 17{,}2 \cdot (0{,}5934 - 0{,}2506) = 5{,}90$ kVAr.
---
$C = \frac{5895}{3 \cdot 314{,}16 \cdot 380^2} = 43{,}3$ µF. Yıldız bağlansaydı 130 µF gerekirdi. Kondansatörler yükün hemen yanına, yüke **paralel** bağlanır; böylece reaktif akım hattan akmaz.', 3, 'Final, 15.01.2018, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-komp-21', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'original', '**Tek fazlı** bir dağıtım hattının sonunda S = 20 kVA, cos φ = 0,86, f = 50 Hz''lik bir yük var; hattın nominal gerilimi 220 V. Güç faktörünün 1 yapılması için bağlanması gereken kondansatörün değeri kaç µF''dır?', '{"blanks":1}', '{"blanks":[["671±4"]]}', '$\varphi_1 = \arccos 0{,}86 = 30{,}68°$, $P = 20 \cdot 0{,}86 = 17{,}2$ kW, $Q = 20 \cdot \sin\varphi_1 = 10{,}21$ kVAr.
---
Tek fazda tek kondansatör vardır: $C = \frac{Q}{2\pi f U^2} = \frac{10206}{314{,}16 \cdot 220^2} = 6{,}71 \cdot 10^{-4}$ F = 671 µF. Kondansatörler yükün hemen yanına, yüke **paralel** bağlanır; böylece reaktif akım hattan akmaz.', 2, 'Bütünleme, 11.02.2021, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-neden', 'enerji-dagitimi', 'ed-u3', 3, 'mcq', 'derived', 'Yükün yanında kompanzasyon yapmak hattı nasıl etkiler?', '{"choices":["Hat akımını ve kaybı azaltır","Yükün aktif gücünü azaltır","Hattın direncini azaltır","Şebeke frekansını yükseltir"]}', '{"index":0}', 'Reaktif akım artık hattan akmaz. Yükün çektiği aktif güç aynı kalır; toplam akım, dolayısıyla $I^2R$ kaybı ve gerilim düşümü azalır.', 1, '3. ünite, Güç faktörü ve reaktif güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-q', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'derived', 'S = 50 kVA, cos φ = 0,8 olan yükün aktif ve reaktif gücünü bulunuz.

Boşluk 1: P (kW), Boşluk 2: Q (kVAr)', '{"blanks":2}', '{"blanks":[["40"],["30"]]}', 'P = 50·0,8 = 40 kW; sin φ = 0,6, Q = 50·0,6 = 30 kVAr.', 1, '3. ünite, Güç faktörü ve reaktif güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-akim-oran', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'derived', 'Aktif gücü değişmeyen bir yükün güç faktörü 0,8''den 1''e çıkarılırsa hat akımı yüzde kaç azalır?', '{"blanks":1}', '{"blanks":[["20±0.1"]]}', 'Akım, P sabitken cos φ ile ters orantılıdır: yeni akım eskisinin 0,8 katı olur, yani %20 azalır. Kayıp ise 0,8² = 0,64 katına iner.', 2, '3. ünite, Güç faktörü ve reaktif güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-asiri', 'enerji-dagitimi', 'ed-u3', 3, 'tf', 'derived', 'Yükün reaktif gücünden daha büyük kondansatör bağlanırsa sistem kapasitif çalışmaya geçer.', '{}', '{"value":true}', 'Buna aşırı kompanzasyon denir; gerilimi yükseltebilir ve kapasitif reaktif de ücretlendirilir.', 2, '3. ünite, Güç faktörü ve reaktif güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-ucgen-yildiz', 'enerji-dagitimi', 'ed-u3', 3, 'mcq', 'derived', 'Aynı reaktif güç için yıldız bağlı kondansatörün sığası üçgen bağlınınkinin kaç katıdır?', '{"choices":["3","$\\sqrt{3}$","1/3","1"]}', '{"index":0}', 'Yıldızda kondansatörün gerilimi $U/\sqrt{3}$''tür; güç gerilimin karesiyle orantılı olduğundan 3 kat sığa gerekir. Alçak gerilimde bu yüzden üçgen bağlantı seçilir.', 2, '3. ünite, Kondansatör hesabı ve bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-qc', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'derived', 'P = 50 kW''lık bir yükün güç faktörü 0,80''den 0,95''e çıkarılacak. Kaç kVAr''lık kondansatör gerekir?', '{"blanks":1}', '{"blanks":[["21.07±0.1"]]}', 'tan φ₁ = 0,75 ve tan φ₂ = 0,3287. $Q_C = 50 \cdot (0{,}75 - 0{,}3287) = 21{,}07$ kVAr.', 2, '3. ünite, Kondansatör hesabı ve bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-c-ucgen', 'enerji-dagitimi', 'ed-u3', 3, 'num', 'derived', '400 V, 50 Hz''lik 3 fazlı şebekede 15 kVAr üretecek **üçgen** bağlı kondansatörlerin her biri kaç µF olmalıdır?', '{"blanks":1}', '{"blanks":[["99.5±0.7"]]}', '$C = \frac{15000}{3 \cdot 314{,}16 \cdot 400^2} = 99{,}5$ µF.', 2, '3. ünite, Kondansatör hesabı ve bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t3-gerilim-kare', 'enerji-dagitimi', 'ed-u3', 3, 'mcq', 'derived', 'Bir kondansatörün uçlarındaki gerilim yarıya inerse ürettiği reaktif güç ne olur?', '{"choices":["Dörtte birine iner","Yarıya iner","Değişmez","İki katına çıkar"]}', '{"index":0}', '$Q = 2\pi f C U^2$; güç gerilimin karesiyle orantılıdır.', 2, '3. ünite, Kondansatör hesabı ve bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-kesit-18', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'original', '3 fazlı, tek taraftan beslenen bakır hatta 380 V''luk kaynaktan 100 m sonra A (i_{p1} = 30 A), 200 m sonra B (i_{p2} = 20 A), 300 m sonra C (i_{p3} = 25 A) noktasında yük var. Kesit her yerde aynı olacak ve en fazla %5 gerilim düşümüne izin veriliyor. f(φ) = 1, κ = 56 m/Ω·mm². Hesaplanan en küçük kesiti ve seçilecek standart kesiti bulunuz.

(Standart kesitler: 4, 6, 10, 16, 25, 35, 50, 70, 95 mm²)

Boşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)', '{"blanks":2}', '{"blanks":[["23.6±0.2"],["25±0"]]}', 'İzin verilen düşüm: %5·380 = 19 V.
---
Kaynağa göre akım momentleri: 100·30 + 200·20 + 300·25 = 14 500 A·m.
---
$\Delta U = \frac{\sqrt{3}}{\kappa q} \sum l_k i_{pk}$ formülünden $q = \frac{\sqrt{3} \cdot 14500}{56 \cdot 19} = 23{,}6$ mm².
---
Bir üst standart kesit **25 mm²** seçilir. Denetim: 25 mm² ile düşüm 17,9 V, yani %4,72.', 2, 'Final, 15.01.2018, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-yuzde-21', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'original', '3 fazlı bakır hatta 380 V''luk kaynaktan 100 m sonra A (i_{p1} = 30 A), 200 m sonra B (i_{p2} = 20 A), 300 m sonra C (i_{p3} = 25 A) noktasında yük var. Reaktif akımlar sırayla 10 A, 6 A ve 0 A''dir. Kesit her yerde 35 mm², f(φ) = 1, κ = 56 m/Ω·mm². Hat boyunca oluşacak gerilim düşümünü bulunuz.

Boşluk 1: ΔU (V), Boşluk 2: yüzde gerilim düşümü (%)', '{"blanks":2}', '{"blanks":[["12.81±0.1"],["3.37±0.03"]]}', 'f(φ) = 1 kabulü hat reaktansını ihmal etmek demektir; reaktif akımlar gerilim düşümüne girmez, yalnızca aktif akımlar kullanılır.
---
Kaynağa göre akım momentleri: 100·30 + 200·20 + 300·25 = 14 500 A·m.
---
$\Delta U = \frac{\sqrt{3} \cdot 14500}{56 \cdot 35} = 12{,}81$ V.
---
%ΔU = 12,81/380·100 = %3,37.', 2, 'Bütünleme, 11.02.2021, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-dalli-21', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'original', '3 fazlı, 380 V''luk bakır hatta kesit her yerde aynı olacak. Ana hatta kaynaktan 100 m sonra 10 A''lik yük, ondan 50 m sonra bir ayrım noktası var. Ayrımdan ana hat 400 m daha gidip 20 A''lik yükü besliyor. Ayrımdan çıkan dalda 80 m sonra 15 A, ondan 70 m sonra 10 A''lik yük var. Akımlar aktiftir, f(φ) = 1, κ = 56 m/Ω·mm² ve izin verilen düşüm %5''tir. Kesiti belirleyiniz.

(Standart kesitler: 4, 6, 10, 16, 25, 35, 50, 70, 95 mm²)

Boşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)', '{"blanks":2}', '{"blanks":[["25.64±0.2"],["35±0"]]}', 'Önce hangi uçta düşümün en büyük olduğu bulunur. Her parçadan geçen akım, gerisindeki yüklerin toplamıdır.
---
Ortak kısım: 100 m''de 10 + 20 + 15 + 10 = 55 A, 50 m''de 45 A. Moment: 100·55 + 50·45 = 7 750 A·m.
---
- Ana hattın ucu: 7 750 + 400·20 = **15 750 A·m**.
- Dalın ucu: 7 750 + 80·25 + 70·10 = 10 450 A·m.

En büyük düşüm ana hattın ucundadır.
---
$q = \frac{\sqrt{3} \cdot 15750}{56 \cdot 19} = 25{,}64$ mm². 25 mm² yetmez; **35 mm²** seçilir (düşüm 13,9 V, %3,66).', 3, 'Bütünleme, 11.02.2021, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-tek-yuk', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'derived', '3 fazlı bakır hattın 150 m uzağındaki tek yük 20 A aktif akım çekiyor. Kesit 16 mm², κ = 56 m/Ω·mm², f(φ) = 1. Gerilim düşümü kaç volttur?', '{"blanks":1}', '{"blanks":[["5.8±0.04"]]}', '$\Delta U = \frac{\sqrt{3} \cdot 150 \cdot 20}{56 \cdot 16} = 5{,}80$ V.', 1, '4. ünite, Tek taraftan beslenen hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-tek-faz', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'derived', '**Tek fazlı** 220 V''luk hatta 40 m uzakta 10 A''lik omik yük var. İletken 2,5 mm² bakır (κ = 56 m/Ω·mm²). Gerilim düşümü kaç volttur?', '{"blanks":1}', '{"blanks":[["5.71±0.04"]]}', 'Tek fazda akım gidiş ve dönüş iletkeninden geçer, çarpan $\sqrt{3}$ yerine 2''dir: $\Delta U = \frac{2 \cdot 40 \cdot 10}{56 \cdot 2{,}5} = 5{,}71$ V (%2,6).', 2, '4. ünite, Tek taraftan beslenen hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-kesit-iki-kat', 'enerji-dagitimi', 'ed-u4', 4, 'mcq', 'derived', 'Yükler ve uzunluk aynı kalıp kesit iki katına çıkarılırsa gerilim düşümü ne olur? (f(φ) = 1)', '{"choices":["Yarıya iner","İki katına çıkar","Değişmez","Dörtte birine iner"]}', '{"index":0}', 'Düşüm kesitle ters orantılıdır. (Akımın karesine bağlı olan güç kaybı da aynı akımda yarıya iner, çünkü direnç yarılanır.)', 1, '4. ünite, Tek taraftan beslenen hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-f-fi', 'enerji-dagitimi', 'ed-u4', 4, 'mcq', 'derived', 'Gerilim düşümü hesabında f(φ) = 1 almak ne anlama gelir?', '{"choices":["Hattın reaktansının ihmal edilmesi","Yükün saf kapasitif olması","Hattın direncinin sıfır alınması","Şebeke frekansının sıfır alınması"]}', '{"index":0}', '$f(\varphi) = 1 + \frac{x}{r}\tan\varphi$; x/r küçükse (küçük kesitli hatlar, kablolar) 1''e çok yakındır.', 2, '4. ünite, Tek taraftan beslenen hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-kesit-bul', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'derived', '3 fazlı 380 V''luk bakır hatta kaynaktan 50 m sonra 40 A, 150 m sonra 20 A aktif akım çekiliyor. En fazla %3 düşüme izin var, f(φ) = 1, κ = 56 m/Ω·mm².

Boşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)', '{"blanks":2}', '{"blanks":[["13.57±0.1"],["16±0"]]}', 'İzin verilen düşüm 11,4 V; moment 50·40 + 150·20 = 5 000 A·m. $q = \frac{\sqrt{3} \cdot 5000}{56 \cdot 11{,}4} = 13{,}57$ mm², bir üst standart kesit 16 mm².', 2, '4. ünite, Gerilim düşümüne göre kesit seçimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-ust-kesit', 'enerji-dagitimi', 'ed-u4', 4, 'tf', 'derived', 'Hesap 23,6 mm² verirse 16 mm² ile 25 mm² arasından 25 mm² seçilir.', '{}', '{"value":true}', 'Küçük kesit seçilirse düşüm sınırı aşar; her zaman bir üst standart kesit alınır. Seçilen kesitin akım taşıma kapasitesi de ayrıca denetlenir.', 1, '4. ünite, Gerilim düşümüne göre kesit seçimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-dalli-yontem', 'enerji-dagitimi', 'ed-u4', 4, 'mcq', 'derived', 'Dallı bir hatta kesit gerilim düşümüne göre seçilirken hangi yol esas alınır?', '{"choices":["Toplam gerilim düşümü en büyük olan yol","Metre olarak en uzun olan yol","En çok yük bağlı olan dal","Kaynağa en yakın dal"]}', '{"index":0}', 'Belirleyici olan yalnızca uzunluk ya da akım değil, ikisinin çarpımlarının toplamıdır; her uç için hesaplanıp en büyüğü alınır.', 2, '4. ünite, Dallı hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t4-dalli-hesap', 'enerji-dagitimi', 'ed-u4', 4, 'num', 'derived', 'Kaynaktan 100 m sonra hat ikiye ayrılıyor. Birinci dal 60 m sonra 30 A, ikinci dal 150 m sonra 10 A''lik yükü besliyor. En büyük akım momenti kaç A·m''dir?', '{"blanks":1}', '{"blanks":[["5800"]]}', 'Ortak kısım 100·40 = 4 000. Birinci uç: 4 000 + 60·30 = 5 800. İkinci uç: 4 000 + 150·10 = 5 500. Kısa dal daha büyük düşüm verir.', 2, '4. ünite, Dallı hatta gerilim düşümü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-iki-18', 'enerji-dagitimi', 'ed-u5', 5, 'num', 'original', '3 fazlı, iki ucundan farklı gerilimle beslenen bakır hatta sol uç 380 V, sağ uç 386 V''tur. Soldan sağa: 150 m sonra A (27 A), 100 m sonra B (20 A), 100 m sonra C (12 A), 100 m sonra D (32 A), 50 m sonra sağ uç. Akımlar aktiftir, kesit 35 mm², f(φ) = 1, κ = 56 m/Ω·mm².

a) En büyük gerilim düşümünün oluşacağı yeri belirleyiniz.
b) Bu noktadaki düşümü 380 V''luk uca göre hesaplayınız.

Boşluk 1: sol kaynağın verdiği akım (A), Boşluk 2: gerilimin en düşük olduğu noktanın sol uca uzaklığı (m), Boşluk 3: 380 V''a göre düşüm (V)', '{"blanks":3}', '{"blanks":[["22.12±0.1"],["150±0"],["2.93±0.03"]]}', 'Hat uzunluğu 500 m. Sol kaynağın akımı, sağ uca göre momentlerden ve gerilim farkından bulunur:
---
$I_A = \frac{\sum i_k (L - l_k)}{L} + \frac{(U_A - U_B) \kappa q}{\sqrt{3} L}$
---
- Moment: 27·350 + 20·250 + 12·150 + 32·50 = 17 850 A·m, yani 35,70 A.
- Gerilim farkı payı: $\frac{(380 - 386) \cdot 56 \cdot 35}{\sqrt{3} \cdot 500} = -13{,}58$ A.
- $I_A = 22{,}12$ A, sağ kaynak 91 − 22,12 = 68,88 A verir.
---
A noktasından sonra soldan gelen akım 22,12 − 27 = −4,88 A: yön değişir. Gerilimin en düşük olduğu yer **A noktasıdır** (akım iki taraftan da oraya gelir).
---
$\Delta U = \frac{\sqrt{3} \cdot 150 \cdot 22{,}12}{56 \cdot 35} = 2{,}93$ V. A''nın gerilimi 377,07 V; sağ uca göre düşüm 8,93 V''tur.', 3, 'Final, 15.01.2018, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-iki-17', 'enerji-dagitimi', 'ed-u5', 5, 'num', 'original', '3 fazlı, iki taraftan beslenen bakır şebekede sol uç 380 V, sağ uç 376 V''tur. Soldan sağa: 100 m sonra A (30 A), 100 m sonra B (20 A), 100 m sonra C (25 A), 150 m sonra D (30 A), 50 m sonra sağ uç. Akımlar aktiftir, kesit 50 mm², f(φ) = 1, κ = 56 m/Ω·mm². Maksimum gerilim düşümünü (380 V''a göre) hesaplayınız.

Boşluk 1: sol kaynağın verdiği akım (A), Boşluk 2: maksimum gerilim düşümü (V)', '{"blanks":2}', '{"blanks":[["61.93±0.2"],["6.54±0.05"]]}', 'Hat uzunluğu 500 m. Sağ uca göre moment: 30·400 + 20·300 + 25·200 + 30·50 = 24 500 A·m, yani 49 A.
---
Gerilim farkı payı: $\frac{(380 - 376) \cdot 56 \cdot 50}{\sqrt{3} \cdot 500} = 12{,}93$ A. Sol kaynak: $I_A = 61{,}93$ A.
---
Parçalardaki akımlar: 61,93 → A''dan sonra 31,93 → B''den sonra 11,93 → C''den sonra −13,07 A. Yön C''de değişir, gerilim **C noktasında** en düşüktür.
---
$\Delta U = \frac{\sqrt{3} \cdot 100 \cdot (61{,}93 + 31{,}93 + 11{,}93)}{56 \cdot 50} = 6{,}54$ V. C''nin gerilimi 373,46 V.', 3, 'Bütünleme, 21.06.2017, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t5-tek-yuk', 'enerji-dagitimi', 'ed-u5', 5, 'num', 'derived', 'İki ucundan eşit gerilimle beslenen 300 m''lik hatta sol uçtan 100 m uzakta 30 A''lik tek yük var. Kaynakların verdiği akımları bulunuz.

Boşluk 1: sol kaynak (A), Boşluk 2: sağ kaynak (A)', '{"blanks":2}', '{"blanks":[["20"],["10"]]}', 'Sol kaynak: 30·200/300 = 20 A; kalan 10 A sağdan gelir. Yüke yakın kaynak daha çok akım verir.', 1, '5. ünite, Eşit gerilimle iki taraftan besleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t5-iki-yuk', 'enerji-dagitimi', 'ed-u5', 5, 'num', 'derived', 'İki ucundan eşit gerilimle beslenen 400 m''lik hatta sol uçtan 100 m sonra 40 A, 300 m sonra 20 A çekiliyor.

Boşluk 1: sol kaynağın akımı (A), Boşluk 2: gerilimin en düşük olduğu noktanın sol uca uzaklığı (m)', '{"blanks":2}', '{"blanks":[["35"],["100±0"]]}', '$I_A = \frac{40 \cdot 300 + 20 \cdot 100}{400} = 35$ A. İlk yükten sonra 35 − 40 = −5 A: akım yön değiştirir, yani 40 A''lik yük iki taraftan beslenir ve en düşük gerilim 100 m''dedir.', 2, '5. ünite, Eşit gerilimle iki taraftan besleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t5-nokta', 'enerji-dagitimi', 'ed-u5', 5, 'mcq', 'derived', 'İki taraftan beslenen hatta gerilimin en düşük olduğu nokta nasıl bulunur?', '{"choices":["Akımın iki yönden geldiği yük noktasıdır","Her zaman hattın tam ortasıdır","Her zaman en büyük yükün noktasıdır","Her zaman sağ uçtur"]}', '{"index":0}', 'Bir kaynaktan ilerlerken parça akımının işaret değiştirdiği yük noktasıdır. Hat bu noktadan kesilip iki ayrı tek taraflı hat gibi hesaplanabilir.', 1, '5. ünite, Eşit gerilimle iki taraftan besleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t5-buyuk-gerilim', 'enerji-dagitimi', 'ed-u5', 5, 'mcq', 'derived', 'İki uçtan eşit gerilimle beslenen hatta sağ ucun gerilimi biraz yükseltilirse ne olur?', '{"choices":["Sağ kaynağın akımı artar, solunki azalır","İki kaynağın akımı da artar","İki kaynağın akımı da azalır","Akım dağılımı değişmez"]}', '{"index":0}', 'Yük toplamı aynı kalır; gerilimi yüksek olan kaynak daha çok pay alır.', 2, '5. ünite, Farklı gerilimle iki taraftan besleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t5-sirkulasyon', 'enerji-dagitimi', 'ed-u5', 5, 'num', 'derived', '3 fazlı, 500 m''lik, 50 mm² bakır hattın sol ucu 382 V, sağ ucu 380 V''tur ve hatta **hiç yük yoktur**. Soldan sağa akan akım kaç amperdir? (κ = 56 m/Ω·mm², f(φ) = 1)', '{"blanks":1}', '{"blanks":[["6.47±0.05"]]}', '$I = \frac{(382 - 380) \cdot 56 \cdot 50}{\sqrt{3} \cdot 500} = 6{,}47$ A. Gerilim farkı, yük olmasa da hatta bir dolaşım akımı oluşturur.', 3, '5. ünite, Farklı gerilimle iki taraftan besleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-kayip-21', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'original', '3 fazlı, 380 V''luk bakır hat 360 m uzunluğunda ve kesiti 50 mm²''dir. Hat boyunca J = 0,2 A/m (cos φ = 1) eşit yayılı yük, ayrıca kaynaktan 100 m sonra i_p = 30 A, i_q = 10 A çeken bir yük var. κ = 56 m/Ω·mm². Hatta harcanan toplam kayıp güç kaç watt''tır?', '{"blanks":1}', '{"blanks":[["1172±8"]]}', 'Metre başına direnç: $r = \frac{1}{56 \cdot 50} = 3{,}571 \cdot 10^{-4}$ Ω/m.
---
Yayılı yükün toplamı 0,2·360 = 72 A. Kaynaktan x metre uzakta aktif akım:
- 0-100 m: 102 − 0,2x (102 A''den 82 A''e)
- 100-360 m: 72 − 0,2x (52 A''den 0''a)

Reaktif akım ilk 100 m''de 10 A.
---
Akım karelerinin hat boyunca integrali:
- 0-100 m aktif: $\frac{102^3 - 82^3}{3 \cdot 0{,}2} = 849\,733$
- 100-360 m aktif: $\frac{52^3}{3 \cdot 0{,}2} = 234\,347$
- reaktif: 10²·100 = 10 000

Toplam 1 094 080 A²·m.
---
$P_k = 3 r \int i^2 dx = 3 \cdot 3{,}571 \cdot 10^{-4} \cdot 1\,094\,080 = 1172$ W.', 3, 'Bütünleme, 11.02.2021, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-kayip-18', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'original', '3 fazlı, 380 V''luk bakır hattın kesiti her yerde 50 mm²''dir. Kaynaktan 100 m sonra 32 kVA (cos φ = 0,8), 50 m daha sonra 12 kW (cos φ = 0,6) yük var; ikinci yükten sonra 150 m boyunca J = 0,1 A/m (cos φ = 1) eşit yayılı yük bulunuyor. κ = 56 m/Ω·mm². Hatta harcanan toplam kayıp güç kaç watt''tır?', '{"blanks":1}', '{"blanks":[["967±7"]]}', '- 32 kVA (cos φ = 0,8): $I = \frac{32000}{\sqrt{3} \cdot 380} = 48{,}62$ A, i_p = 38,90 A, i_q = 29,17 A.
- 12 kW (cos φ = 0,6): $I = \frac{12000}{\sqrt{3} \cdot 380 \cdot 0{,}6} = 30{,}39$ A, i_p = 18,23 A, i_q = 24,31 A.
- Yayılı yük: 0,1·150 = 15 A. Metre başına direnç: $r = \frac{1}{56 \cdot 50} = 3{,}571 \cdot 10^{-4}$ Ω/m.
---
1. parça (100 m): i_p = 38,90 + 18,23 + 15 = 72,13 A, i_q = 53,48 A. Kayıp $3 \cdot r \cdot 100 \cdot (72{,}13^2 + 53{,}48^2) = 863{,}8$ W.
---
2. parça (50 m): i_p = 33,23 A, i_q = 24,31 A. Kayıp 90,8 W.
---
3. parça (yayılı, 150 m): yayılı yükte kayıp, aynı akım uçta toplansaydı oluşacak kaybın üçte biridir: $\frac{1}{3} \cdot 3 \cdot r \cdot 150 \cdot 15^2 = 12{,}1$ W.
---
Toplam 863,8 + 90,8 + 12,1 = **967 W**.', 3, 'Final, 15.01.2018, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-c-kayip-17', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'original', '3 fazlı, iki ucundan **eşit** gerilimle beslenen 300 m''lik bakır hattın kesiti her yerde 50 mm², nominal gerilimi 380 V''tur. Sol uçtan 100 m sonra 32 kVA (cos φ = 0,8), 150 m sonra 12 kW (cos φ = 0,6) yük var; 100 m ile 200 m arasında J = 0,1 A/m (cos φ = 1) eşit yayılı yük bulunuyor. κ = 56 m/Ω·mm². Toplam kayıp gücü hesaplayınız.

Boşluk 1: sol kaynağın aktif akımı (A), Boşluk 2: sol kaynağın reaktif akımı (A), Boşluk 3: toplam kayıp (W)', '{"blanks":3}', '{"blanks":[["40.05±0.2"],["31.6±0.2"],["467±4"]]}', '- 32 kVA (cos φ = 0,8): $I = \frac{32000}{\sqrt{3} \cdot 380} = 48{,}62$ A, i_p = 38,90 A, i_q = 29,17 A.
- 12 kW (cos φ = 0,6): $I = \frac{12000}{\sqrt{3} \cdot 380 \cdot 0{,}6} = 30{,}39$ A, i_p = 18,23 A, i_q = 24,31 A.
- Yayılı yükün toplamı 10 A, ağırlık merkezi 150 m''dedir. Metre başına direnç: $r = \frac{1}{56 \cdot 50} = 3{,}571 \cdot 10^{-4}$ Ω/m.
---
Sol kaynak (sağ uca göre moment):
- $I_{pA} = \frac{38{,}90 \cdot 200 + (18{,}23 + 10) \cdot 150}{300} = 40{,}05$ A
- $I_{qA} = \frac{29{,}17 \cdot 200 + 24{,}31 \cdot 150}{300} = 31{,}60$ A
---
Parçalardaki akımlar:
- 0-100 m: i_p = 40,05, i_q = 31,60, kayıp 278,8 W
- 100-150 m: i_p 1,15''ten −3,85''e, i_q = 2,43, kayıp 0,5 W
- 150-200 m: i_p −22,08''den −27,08''e, i_q = −21,88, kayıp 58,1 W
- 200-300 m: i_p = −27,08, i_q = −21,88, kayıp 129,9 W
---
Toplam **467 W**.', 3, 'Bütünleme, 21.06.2017, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-kayip-basit', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'derived', '3 fazlı hatta 200 m boyunca 20 A akıyor. Kesit 25 mm² bakır (κ = 56 m/Ω·mm²). Toplam kayıp güç kaç watt''tır?', '{"blanks":1}', '{"blanks":[["171.4±1"]]}', '$R = \frac{200}{56 \cdot 25} = 0{,}1429$ Ω; $P_k = 3 I^2 R = 3 \cdot 400 \cdot 0{,}1429 = 171{,}4$ W.', 1, '6. ünite, Hatta güç kaybı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-akim-iki-kat', 'enerji-dagitimi', 'ed-u6', 6, 'mcq', 'derived', 'Hat akımı iki katına çıkarsa hattaki güç kaybı ne olur?', '{"choices":["Dört katına çıkar","İki katına çıkar","Değişmez","Sekiz katına çıkar"]}', '{"index":0}', 'Kayıp akımın karesiyle orantılıdır.', 1, '6. ünite, Hatta güç kaybı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-reaktif-kayip', 'enerji-dagitimi', 'ed-u6', 6, 'tf', 'derived', 'Reaktif akım iş yapmadığı için hatta güç kaybı oluşturmaz.', '{}', '{"value":false}', 'Reaktif akım da iletkenin direncinden geçer ve ısı üretir: $P_k = 3R(i_p^2 + i_q^2)$. Kompanzasyonun kazancı da budur.', 2, '6. ünite, Hatta güç kaybı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-yayili-dusum', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'derived', '3 fazlı, 200 m''lik, 35 mm² bakır hat boyunca J = 0,2 A/m (cos φ = 1) eşit yayılı yük var. Hat sonundaki gerilim düşümü kaç volttur? (κ = 56 m/Ω·mm²)', '{"blanks":1}', '{"blanks":[["3.53±0.03"]]}', 'Yayılı yük, toplam akımı (40 A) hattın **ortasında** toplanmış gibi gerilim düşümü yapar: $\Delta U = \frac{\sqrt{3} \cdot 40 \cdot 100}{56 \cdot 35} = 3{,}53$ V.', 2, '6. ünite, Eşit yayılı yük', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-yayili-kayip', 'enerji-dagitimi', 'ed-u6', 6, 'num', 'derived', 'Aynı hatta (3 fazlı, 200 m, 35 mm² bakır, J = 0,2 A/m, cos φ = 1, κ = 56 m/Ω·mm²) toplam kayıp güç kaç watt''tır?', '{"blanks":1}', '{"blanks":[["163.3±1.2"]]}', '$R = \frac{200}{56 \cdot 35} = 0{,}102$ Ω. 40 A uçta toplansaydı kayıp 3·40²·0,102 = 489,8 W olurdu; eşit yayılı yükte üçte biridir: 163,3 W.', 3, '6. ünite, Eşit yayılı yük', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ed-t6-ucte-bir', 'enerji-dagitimi', 'ed-u6', 6, 'mcq', 'derived', 'Toplam akımı I olan eşit yayılı yük, aynı akımın hat sonunda toplandığı duruma göre ne kadar güç kaybı oluşturur?', '{"choices":["Üçte biri","Yarısı","Dörtte biri","Aynısı"]}', '{"index":0}', 'Akım kaynaktan uca doğru doğrusal azalır; karesinin ortalaması I²/3''tür. Gerilim düşümü ise yarısıdır.', 2, '6. ünite, Eşit yayılı yük', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-radyal', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-dal-budak';
UPDATE questions SET kavram = 'u1-radyal', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-terimler';
UPDATE questions SET kavram = 'u1-radyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-ariza';
UPDATE questions SET kavram = 'u1-radyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-son-gerilim';
UPDATE questions SET kavram = 'u1-radyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-kesit-dal';
UPDATE questions SET kavram = 'u1-ring', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-ring';
UPDATE questions SET kavram = 'u1-ring', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-gozlu';
UPDATE questions SET kavram = 'u1-ring', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t1-ring-iki-taraf';
UPDATE questions SET kavram = 'u2-malzeme', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-al-cu';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-orgulu';
UPDATE questions SET kavram = 'u2-kablo', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-kum';
UPDATE questions SET kavram = 'u2-direk', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-direk';
UPDATE questions SET kavram = 'u2-malzeme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-al-kesit';
UPDATE questions SET kavram = 'u2-malzeme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-stal';
UPDATE questions SET kavram = 'u2-malzeme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-direnc';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-masif';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-orgulu-neden';
UPDATE questions SET kavram = 'u2-direk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-tek-tarafli';
UPDATE questions SET kavram = 'u2-direk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-durdurucu';
UPDATE questions SET kavram = 'u2-direk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-tasiyici';
UPDATE questions SET kavram = 'u2-kablo', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t2-yeralti';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-komp-17';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-komp-18';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-komp-21';
UPDATE questions SET kavram = 'u3-reaktif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-neden';
UPDATE questions SET kavram = 'u3-reaktif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-q';
UPDATE questions SET kavram = 'u3-reaktif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-akim-oran';
UPDATE questions SET kavram = 'u3-reaktif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-asiri';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-ucgen-yildiz';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-qc';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-c-ucgen';
UPDATE questions SET kavram = 'u3-kondansator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t3-gerilim-kare';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-kesit-18';
UPDATE questions SET kavram = 'u4-dusum', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-yuzde-21';
UPDATE questions SET kavram = 'u4-dalli', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-dalli-21';
UPDATE questions SET kavram = 'u4-dusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-tek-yuk';
UPDATE questions SET kavram = 'u4-dusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-tek-faz';
UPDATE questions SET kavram = 'u4-dusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-kesit-iki-kat';
UPDATE questions SET kavram = 'u4-dusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-f-fi';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-kesit-bul';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-ust-kesit';
UPDATE questions SET kavram = 'u4-dalli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-dalli-yontem';
UPDATE questions SET kavram = 'u4-dalli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t4-dalli-hesap';
UPDATE questions SET kavram = 'u5-farkli', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-iki-18';
UPDATE questions SET kavram = 'u5-farkli', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-iki-17';
UPDATE questions SET kavram = 'u5-esit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t5-tek-yuk';
UPDATE questions SET kavram = 'u5-esit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t5-iki-yuk';
UPDATE questions SET kavram = 'u5-esit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t5-nokta';
UPDATE questions SET kavram = 'u5-farkli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t5-buyuk-gerilim';
UPDATE questions SET kavram = 'u5-farkli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t5-sirkulasyon';
UPDATE questions SET kavram = 'u6-yayili', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-kayip-21';
UPDATE questions SET kavram = 'u6-kayip', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-kayip-18';
UPDATE questions SET kavram = 'u6-kayip', yedek = 0, etiketler = 'cikmis' WHERE id = 'ed-c-kayip-17';
UPDATE questions SET kavram = 'u6-kayip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-kayip-basit';
UPDATE questions SET kavram = 'u6-kayip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-akim-iki-kat';
UPDATE questions SET kavram = 'u6-kayip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-reaktif-kayip';
UPDATE questions SET kavram = 'u6-yayili', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-yayili-dusum';
UPDATE questions SET kavram = 'u6-yayili', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-yayili-kayip';
UPDATE questions SET kavram = 'u6-yayili', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ed-t6-ucte-bir';
