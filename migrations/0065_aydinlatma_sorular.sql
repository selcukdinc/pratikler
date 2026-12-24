-- Bu dosya scripts/sorular-sql.ts ile icerik/aydinlatma/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('at-u1', 'aydinlatma', 'Tesisat Tarifleri', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('at-u2', 'aydinlatma', 'Anahtar Bağlantıları', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('at-u3', 'aydinlatma', 'Kaçak Akım Rölesi', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('at-u4', 'aydinlatma', 'Gerilim Düşümü', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-hatlar', 'aydinlatma', 'at-u1', 1, 'yaz', 'original', 'Ana kolon hattı, kolon hattı, linye hattı ve sorti hattını tarif ediniz.', '{}', '{}', '- **Ana kolon hattı:** Dağıtım şirketinin besleme noktasından tüketicinin ilk dağıtım noktasına (ana tablo, ana pano, sayaç) kadar olan hat.
- **Kolon hattı:** İlk dağıtım noktasından diğer dağıtım tablolarına giden hatlar.
- **Linye hattı:** Dağıtım tablosundan son buata kadar olan hat (sigorta ile buat arası).
- **Sorti hattı:** Linye üzerindeki buattan aydınlatma armatürüne ya da prize kadar olan hat.

Enerjinin yolu: şebeke → yapı bağlantı hattı → yapı giriş hattı → yapı bağlantı kutusu → **ana kolon** → ana pano → **kolon** → dağıtım tablosu → **linye** → son buat → **sorti** → lamba ya da priz.', 2, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-yapi', 'aydinlatma', 'at-u1', 1, 'yaz', 'original', 'Yapı bağlantı hattı ile yapı giriş hattını tarif ediniz.', '{}', '{}', '- **Yapı bağlantı hattı** (besleme, irtibat ya da rakordman hattı): Dağıtım şebekesi ile yapı giriş hattı arasındaki bağlantıdır; dağıtım direğinden ya da kablosundan binaya gelen bölüm.
- **Yapı giriş hattı:** Havai hatta, yapının dışındaki izolatörler ile yapı bağlantı kutusu arasındaki hattır. Yer altından girişte, kablonun yapıya girdiği nokta ile yapı bağlantı kutusu arasıdır.

İkisinin sınırı yapının kendisidir: bağlantı hattı dışarıda, giriş hattı yapıya girişten kutuya kadardır.', 2, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-tesisler', 'aydinlatma', 'at-u1', 1, 'yaz', 'original', 'Kuvvetli akım tesisi, zayıf akım tesisi, şebeke, dağıtım şebekesi ve tüketici tesisini tarif ediniz.', '{}', '{}', '- **Kuvvetli akım tesisi:** İnsanlar, hayvanlar ve eşyalar için bazı durumlarda tehlikeli olabilen ve elektrik enerjisinin üretimi, dönüştürülmesi, iletimi, dağıtımı ve kullanılmasını sağlayan tesis.
- **Zayıf akım tesisi:** Normal durumda insan ve eşya için tehlikeli olmayan akımların geçtiği tesis: telefon, zil, anten, yangın alarmı.
- **Şebeke:** Akım kaynağından tüketim araçlarının bağlantı ucuna kadar olan hava hatları ve kabloların tümü.
- **Dağıtım şebekesi:** Akım kaynağından tüketici tesisine kadar olan bölüm.
- **Tüketici tesisi:** Yapı bağlantı kutusundan sonraki bölüm.', 2, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-zayif', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi zayıf akım tesisidir?', '{"choices":["Yangın alarm tesisatı","Priz tesisatı","Motor besleme hattı","Aydınlatma linyesi"]}', '{"index":0}', 'Telefon, zil, anten ve yangın alarmı zayıf akım; aydınlatma, priz ve motor devreleri kuvvetli akım tesisidir.', 1, '1. ünite, Kuvvetli ve zayıf akım tesisleri, şebeke, tüketici tesisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-tuketici', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Tüketici tesisi nereden başlar?', '{"choices":["Yapı bağlantı kutusundan sonra","Dağıtım trafosundan sonra","Şebeke direğinden sonra","Son buattan sonra"]}', '{"index":0}', 'Yapı bağlantı kutusu, dağıtım şebekesi ile tüketici tesisi arasındaki sınırdır.', 2, '1. ünite, Kuvvetli ve zayıf akım tesisleri, şebeke, tüketici tesisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-rakordman', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', '"Rakordman hattı" ya da "irtibat hattı" hangi hattın başka adıdır?', '{"choices":["Yapı bağlantı hattı","Yapı giriş hattı","Kolon hattı","Linye hattı"]}', '{"index":0}', 'Dağıtım şebekesini yapı giriş hattına bağlayan hattır.', 1, '1. ünite, Yapı bağlantı hattı ve yapı giriş hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-giris-yeri', 'aydinlatma', 'at-u1', 1, 'tf', 'derived', 'Havai hatla beslenen yapıda, izolatörler ile yapı bağlantı kutusu arasındaki hat yapı giriş hattıdır.', '{}', '{"value":true}', 'Yer altından beslemede ise kablonun yapıya girdiği nokta ile kutu arasıdır.', 2, '1. ünite, Yapı bağlantı hattı ve yapı giriş hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-ana-kolon', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Dağıtım şirketinin besleme noktasından ana panoya kadar olan hat hangisidir?', '{"choices":["Ana kolon hattı","Kolon hattı","Linye hattı","Sorti hattı"]}', '{"index":0}', 'Enerjinin yolu: şebeke → yapı bağlantı hattı → yapı giriş hattı → yapı bağlantı kutusu → **ana kolon** → ana pano → **kolon** → dağıtım tablosu → **linye** → son buat → **sorti** → lamba ya da priz.', 1, '1. ünite, Ana kolon ve kolon hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-kolon', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Apartmanın ana panosundan 3. kattaki dairenin dağıtım tablosuna giden hat hangisidir?', '{"choices":["Kolon hattı","Ana kolon hattı","Sorti hattı","Yapı giriş hattı"]}', '{"index":0}', 'İlk dağıtım noktasından diğer tablolara giden hatlar kolon hattıdır.', 1, '1. ünite, Ana kolon ve kolon hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-sorti', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Buattan prize kadar olan hat hangisidir?', '{"choices":["Sorti hattı","Linye hattı","Kolon hattı","Ana kolon hattı"]}', '{"index":0}', 'Linye tablodan son buata kadardır; buattan lambaya ya da prize giden son parça sortidir.', 1, '1. ünite, Linye ve sorti hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-siralama', 'aydinlatma', 'at-u1', 1, 'mcq', 'derived', 'Enerjinin tüketiciye geliş sırası hangisinde doğrudur?', '{"choices":["Ana kolon, kolon, linye, sorti","Kolon, ana kolon, linye, sorti","Ana kolon, linye, kolon, sorti","Linye, sorti, ana kolon, kolon"]}', '{"index":0}', 'Enerjinin yolu: şebeke → yapı bağlantı hattı → yapı giriş hattı → yapı bağlantı kutusu → **ana kolon** → ana pano → **kolon** → dağıtım tablosu → **linye** → son buat → **sorti** → lamba ya da priz.', 2, '1. ünite, Linye ve sorti hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t1-linye-sigorta', 'aydinlatma', 'at-u1', 1, 'tf', 'derived', 'Linye hattı, dağıtım tablosundaki sigortadan başlayıp son buatta biter.', '{}', '{"value":true}', 'Her linyenin tabloda kendi sigortası vardır; aydınlatma ve priz linyeleri ayrılır.', 1, '1. ünite, Linye ve sorti hattı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-basit', 'aydinlatma', 'at-u2', 2, 'yaz', 'original', 'Basit (tek kutuplu) anahtar bağlantısının **açık** ve **kapalı** şemasını çiziniz, ne işe yaradığını yazınız.

(Kâğıda çiz, sonra örnek çözümdeki şemayla karşılaştır.)', '{}', '{}', '[[G-S2-1]]

Bir lambayı ya da bir lamba grubunu tek yerden yakıp söndürür. Nötr doğrudan lambaya gider; faz sigortadan sonra anahtara girer, anahtardan çıkan iletken lambaya gider.

Kapalı şemada bütün iletkenler tek çizgidir; çizginin üstündeki çentikler iletken sayısını gösterir. Burada her parçada 2 iletken vardır.', 1, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-komutator', 'aydinlatma', 'at-u2', 2, 'yaz', 'original', 'Komütatör anahtar bağlantısının **açık** ve **kapalı** şemasını çiziniz, ne işe yaradığını yazınız.

(Kâğıda çiz, sonra örnek çözümdeki şemayla karşılaştır.)', '{}', '{}', '[[G-S2-2]]

İki lamba grubunu **tek yerden**, ayrı ayrı ya da birlikte yakar (ör. 1 + 2 lambalı avize). Nötr doğrudan lambaya gider; faz sigortadan sonra anahtara girer, anahtardan çıkan iletken lambaya gider.

Anahtara bir faz girer, iki dönüş iletkeni çıkar: anahtar inişinde 3, lambaya giden hatta nötr ile birlikte 3 iletken vardır.', 2, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-vaviyen', 'aydinlatma', 'at-u2', 2, 'yaz', 'original', 'Vaviyen anahtar bağlantısının **açık** ve **kapalı** şemasını çiziniz, ne işe yaradığını yazınız.

(Kâğıda çiz, sonra örnek çözümdeki şemayla karşılaştır.)', '{}', '{}', '[[G-S2-3]]

Bir lambayı **iki ayrı yerden** yakıp söndürür (uzun koridor, merdiven, iki kapılı oda).

Faz birinci anahtarın ortak ucuna girer. İki anahtarın diğer uçları iki ara iletkenle birbirine bağlanır. İkinci anahtarın ortak ucu lambaya, nötr doğrudan lambaya gider. İki anahtar aynı ara iletkene basıyorsa lamba yanar; birinin konumu değişince söner.

Kapalı şemada anahtar inişlerinde 3''er, iki buat arasında 3 (nötr ve iki ara iletken), lambaya giden parçada 2 iletken vardır.', 3, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-deviyator', 'aydinlatma', 'at-u2', 2, 'yaz', 'original', 'Deviyatör (ara vaviyen) bağlantısının **açık** ve **kapalı** şemasını çiziniz, ne işe yaradığını yazınız.

(Kâğıda çiz, sonra örnek çözümdeki şemayla karşılaştır.)', '{}', '{}', '[[G-S2-4]]

Bir lambayı **üç ya da daha çok yerden** kumanda eder (çok katlı merdiven, uzun koridor).

Uçlarda birer vaviyen, aralarında ara vaviyen vardır. Ara vaviyenin dört ucu vardır: bir konumda iki ara iletkeni düz geçirir, öbüründe çaprazlar. Her çaprazlama lambanın durumunu değiştirir. Kumanda yeri arttıkça araya bir ara vaviyen daha eklenir.

Kapalı şemada ara vaviyen inişinde 4, vaviyen inişlerinde 3 iletken vardır.', 3, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-faz-anahtar', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Aydınlatma devresinde anahtar hangi iletkene konur?', '{"choices":["Faz iletkenine","Nötr iletkenine","Toprak iletkenine","Faz ve toprak iletkenine"]}', '{"index":0}', 'Anahtar nötre konursa lamba söner, ama duyda faz kalır; lambayı değiştiren kişi çarpılabilir.', 1, '2. ünite, Basit (tek kutuplu) anahtar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-avize', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Bir avizenin 1 lambası ile diğer 2 lambasını tek yerden, ayrı ayrı yakmak için hangi anahtar kullanılır?', '{"choices":["Komütatör","Vaviyen","Ara vaviyen","Basit anahtar"]}', '{"index":0}', 'Komütatör, tek kutuda iki bağımsız devre açıp kapar.', 1, '2. ünite, Komütatör anahtar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-komutator-iletken', 'aydinlatma', 'at-u2', 2, 'num', 'derived', 'Komütatör anahtarın buattan anahtara inen borusunda kaç iletken bulunur?', '{"blanks":1}', '{"blanks":[["3±0"]]}', 'Bir faz girişi ve iki lamba dönüşü. Nötr anahtara inmez.', 2, '2. ünite, Komütatör anahtar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-koridor', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Uzun bir koridorun iki başından aynı lambayı yakıp söndürmek için ne gerekir?', '{"choices":["İki vaviyen anahtar","İki basit anahtar","Bir komütatör anahtar","Bir ara vaviyen anahtar"]}', '{"index":0}', 'İki basit anahtar seri bağlansa lamba ancak ikisi de kapalıyken, paralel bağlansa biri kapalıyken hep yanardı.', 1, '2. ünite, Vaviyen anahtar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-vaviyen-durum', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Vaviyen bağlantıda lamba yanıyorken iki anahtarın **ikisinin de** konumu değiştirilirse lamba ne olur?', '{"choices":["Yanmaya devam eder","Söner","Sigorta atar","Yarı parlak yanar"]}', '{"index":0}', 'Birinci değişiklik söndürür, ikincisi yeniden yakar: iki anahtar yine aynı ara iletkene basar.', 2, '2. ünite, Vaviyen anahtar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-bes-yer', 'aydinlatma', 'at-u2', 2, 'num', 'derived', 'Bir lamba 5 ayrı yerden kumanda edilecek. Kaç vaviyen ve kaç ara vaviyen gerekir?

Boşluk 1: vaviyen, Boşluk 2: ara vaviyen', '{"blanks":2}', '{"blanks":[["2±0"],["3±0"]]}', 'Uçlarda her zaman 2 vaviyen bulunur; geri kalan 5 − 2 = 3 yere ara vaviyen konur.', 2, '2. ünite, Deviyatör (ara vaviyen) bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-ara-uc', 'aydinlatma', 'at-u2', 2, 'num', 'derived', 'Ara vaviyen anahtarın kaç bağlantı ucu vardır?', '{"blanks":1}', '{"blanks":[["4±0"]]}', 'İki giriş ve iki çıkış; konumuna göre düz ya da çapraz bağlar.', 1, '2. ünite, Deviyatör (ara vaviyen) bağlantısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-centik', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Kapalı şemada hat çizgisinin üstündeki çentikler neyi gösterir?', '{"choices":["Borudaki iletken sayısını","İletkenin kesitini","Hattın uzunluğunu","Sigortanın akımını"]}', '{"index":0}', 'Üç çentik üç iletken demektir. Kesit ve boru çapı ayrıca yazılır.', 1, '2. ünite, Açık ve kapalı şema okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-etiket', 'aydinlatma', 'at-u2', 2, 'mcq', 'derived', 'Kapalı şemadaki "PØ18" yazısı ne anlama gelir?', '{"choices":["18 mm çaplı plastik boru","18 mm² kesitli iletken","18 A anma akımlı sigorta","18 W güçlü lamba"]}', '{"index":0}', 'P plastik (PVC) boruyu, Ø18 çapını gösterir. Aydınlatma hattında yanında 1,5 mm² iletken ve 6 A sigorta yazar.', 2, '2. ünite, Açık ve kapalı şema okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t2-acik-kapali', 'aydinlatma', 'at-u2', 2, 'tf', 'derived', 'Açık şemada her iletken ayrı ayrı çizilir; kapalı şemada aynı borudaki iletkenler tek çizgiyle gösterilir.', '{}', '{"value":true}', 'Açık şema bağlantının nasıl yapılacağını, kapalı şema (tek hat) tesisatın plandaki yerini anlatır.', 1, '2. ünite, Açık ve kapalı şema okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-c-kakr', 'aydinlatma', 'at-u3', 3, 'yaz', 'original', 'Kaçak akım rölesi nedir? Yapısını, çalışmasını, çeşitlerini ve kullanıldığı yerleri ayrıntılı olarak anlatınız.', '{}', '{}', '**Nedir:** Devreye giden akımla devreden dönen akım arasındaki farkı izleyen ve fark, anma kaçak akımını aşınca devreyi çok kısa sürede açan koruma düzenidir (KAKR).

**Yapısı:** Faz ve nötr iletkenlerinin birlikte geçtiği toroidal akım trafosu, bunun sekonder sargısı, açma bobini, kontaklar ve test düğmesi.

**Çalışması:** Sağlam devrede giden ve dönen akımlar eşittir; trafonun çekirdeğinde oluşturdukları manyetik alanlar birbirini yok eder. Yalıtım hatasında ya da bir insan faza dokunduğunda akımın bir bölümü toprağa akar, nötrden dönen akım azalır. Fark, sekonder sargıda gerilim oluşturur, açma bobini kontakları açar.

**Çeşitleri:** Tek fazlı (2 kutuplu) ve üç fazlı (4 kutuplu). 30 mA **hayat koruma**, 300 mA **yangın koruma** içindir.

**Kullanımı:** Ana panoya ya da dağıtım tablosunun girişine 300 mA, prizlere ve ıslak yerlere (banyo, mutfak) giden devrelere 30 mA konur. Cihazların topraklanmış olması gerekir. Test düğmesine düzenli olarak basılıp çalıştığı denenir.

**Sınırları:** Aşırı yük ve kısa devreye karşı korumaz, bu yüzden sigortayla birlikte kullanılır. Faz ile nötre aynı anda dokunan kişiyi de korumaz; çünkü giden ve dönen akım eşittir.', 2, '2025 finalinde çıkan yerler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-fark', 'aydinlatma', 'at-u3', 3, 'mcq', 'derived', 'Kaçak akım rölesi neyi karşılaştırır?', '{"choices":["Giden ve dönen akımı","Faz ve nötr gerilimini","İletken ve ortam sıcaklığını","Aktif ve reaktif gücü"]}', '{"index":0}', 'Aradaki fark, toprağa kaçan akımdır.', 1, '3. ünite, Kaçak akım rölesinin yapısı ve çalışması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-ornek', 'aydinlatma', 'at-u3', 3, 'num', 'derived', 'Faz iletkeninden 8,000 A gidiyor, nötrden 7,960 A dönüyor. Kaçak akım kaç mA''dir?', '{"blanks":1}', '{"blanks":[["40±0.1"]]}', '8,000 − 7,960 = 0,040 A = 40 mA. 30 mA''lik röle açar, 300 mA''lik röle açmaz.', 2, '3. ünite, Kaçak akım rölesinin yapısı ve çalışması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-sagla', 'aydinlatma', 'at-u3', 3, 'tf', 'derived', 'Kaçak olmayan bir devrede akım trafosunun sekonderinde gerilim oluşmaz.', '{}', '{"value":true}', 'Eşit ve zıt yönlü iki akımın manyetik alanları birbirini götürür.', 1, '3. ünite, Kaçak akım rölesinin yapısı ve çalışması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-hayat', 'aydinlatma', 'at-u3', 3, 'mcq', 'derived', 'İnsan hayatını korumak için prizlerde kullanılan kaçak akım rölesinin anma kaçak akımı kaçtır?', '{"choices":["30 mA","300 mA","3 A","30 A"]}', '{"index":0}', '300 mA''lik röle yangın koruma içindir; insan için tehlikeli olan akımların çoğunda açmaz.', 1, '3. ünite, Anma kaçak akımı ve bağlantı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-notr', 'aydinlatma', 'at-u3', 3, 'mcq', 'derived', 'Rölenin **çıkışındaki** nötr, başka bir devrenin nötrüyle birleştirilirse ne olur?', '{"choices":["Röle kaçak olmadan da açabilir","Rölenin akım sınırı yükselir","Röle kısa devreyi de korur","Hiçbir şey değişmez"]}', '{"index":0}', 'Dönen akımın bir bölümü röleden geçmez, fark oluşur. Bu yüzden rölenin korunduğu devrenin nötrü ayrı tutulur.', 2, '3. ünite, Anma kaçak akımı ve bağlantı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-iki-iletken', 'aydinlatma', 'at-u3', 3, 'mcq', 'derived', 'Kaçak akım rölesi hangi durumda **açmaz**?', '{"choices":["Yalıtılmış zeminde faz ve nötre dokununca","Kişi toprağa basarken faza dokununca","Faz iletkeni topraklı gövdeye değince","Islak prizde akım toprağa kaçınca"]}', '{"index":0}', 'Akım kişiden geçip nötrden döndüğü için giden ve dönen akım eşittir; röle bunu bir lamba gibi görür.', 2, '3. ünite, Kaçak akım rölesinin korumadığı durumlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t3-asiri', 'aydinlatma', 'at-u3', 3, 'tf', 'derived', 'Kaçak akım rölesi takılan devrede sigortaya gerek kalmaz.', '{}', '{"value":false}', 'Yalnız kaçak akım koruması yapan röle aşırı yükü ve kısa devreyi algılamaz; sigorta (otomatik) ayrıca gerekir.', 1, '3. ünite, Kaçak akım rölesinin korumadığı durumlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-tek-faz', 'aydinlatma', 'at-u4', 4, 'num', 'derived', '230 V tek fazlı, 20 m uzunluğundaki linye 2,5 mm² bakır iletkenle çekilmiş ve 2000 W''lık yükü besliyor. κ = 56 m/Ω·mm².

Boşluk 1: yüzde gerilim düşümü (%), Boşluk 2: gerilim düşümü (V)', '{"blanks":2}', '{"blanks":[["1.08±0.01"],["2.48±0.02"]]}', 'Tek fazda akım iki iletkenden geçtiği için çarpan 200''dür: $\%e = \frac{200 \cdot L \cdot P}{\kappa \cdot S \cdot U^2}$
---
$\%e = \frac{200 \cdot 20 \cdot 2000}{56 \cdot 2{,}5 \cdot 230^2} = 1{,}08$
---
$\Delta U = 230 \cdot 0{,}0108 = 2{,}48$ V. %1,5 sınırının altındadır.', 2, '4. ünite, Yüzde gerilim düşümü hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-uc-faz', 'aydinlatma', 'at-u4', 4, 'num', 'derived', '400 V üç fazlı, 30 m uzunluğundaki kolon hattı 6 mm² bakır iletkenle çekilmiş ve 15 kW''lık yükü besliyor. κ = 56 m/Ω·mm². Yüzde gerilim düşümü kaçtır?', '{"blanks":1}', '{"blanks":[["0.84±0.01"]]}', 'Üç fazda çarpan 100, gerilim fazlar arası gerilimdir: $\%e = \frac{100 \cdot L \cdot P}{\kappa \cdot S \cdot U^2}$
---
$\%e = \frac{100 \cdot 30 \cdot 15000}{56 \cdot 6 \cdot 400^2} = 0{,}84$', 2, '4. ünite, Yüzde gerilim düşümü hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-toplam', 'aydinlatma', 'at-u4', 4, 'num', 'derived', 'Kolon hattı üç fazlı (400 V, 25 m, 10 mm², 12 kW), buna bağlı en uzak linye tek fazlıdır (230 V, 15 m, 2,5 mm², 1500 W). İletkenler bakır, κ = 56 m/Ω·mm². En uzak noktadaki toplam yüzde gerilim düşümü kaçtır?', '{"blanks":1}', '{"blanks":[["0.94±0.01"]]}', 'Enerjinin geçtiği hatların yüzdeleri toplanır.
---
Kolon: $\frac{100 \cdot 25 \cdot 12000}{56 \cdot 10 \cdot 400^2} = 0{,}335$
---
Linye: $\frac{200 \cdot 15 \cdot 1500}{56 \cdot 2{,}5 \cdot 230^2} = 0{,}608$
---
Toplam %0,94; %1,5 sınırının altında.', 3, '4. ünite, Yüzde gerilim düşümü hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-iki-kat-boy', 'aydinlatma', 'at-u4', 4, 'mcq', 'derived', 'Güç ve kesit aynı kalıp hattın uzunluğu iki katına çıkarsa yüzde gerilim düşümü ne olur?', '{"choices":["İki katına çıkar","Dört katına çıkar","Yarıya iner","Değişmez"]}', '{"index":0}', 'Düşüm uzunluk ve güçle doğru, kesitle ters orantılıdır.', 1, '4. ünite, Yüzde gerilim düşümü hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-sinirlar', 'aydinlatma', 'at-u4', 4, 'mcq', 'derived', 'İç tesislerde yapı bağlantı kutusundan sonraki gerilim düşümü sınırları hangisinde doğrudur?', '{"choices":["Aydınlatma ve priz %1,5, motor %3","Aydınlatma ve priz %3, motor %1,5","Aydınlatma ve priz %5, motor %10","Hepsi için %10"],"sabit":true}', '{"index":0}', 'Elektrik İç Tesisleri Yönetmeliği''ndeki sınırlardır. Lambalar gerilim değişiminden daha çok etkilendiği için sınırları daha dardır.', 1, '4. ünite, Sınır değerler ve kesit seçimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-kesit-bul', 'aydinlatma', 'at-u4', 4, 'num', 'derived', '230 V tek fazlı, 35 m uzunluğundaki priz linyesi 3000 W besleyecek. Gerilim düşümü %1,5''i geçmeyecek; bakır için κ = 56 m/Ω·mm².

(Standart kesitler: 1,5 - 2,5 - 4 - 6 - 10 mm²)

Boşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)', '{"blanks":2}', '{"blanks":[["4.73±0.03"],["6±0"]]}', '$\%e = \frac{200 \cdot L \cdot P}{\kappa \cdot S \cdot U^2}$ formülünden S çekilir:
---
$S = \frac{200 \cdot 35 \cdot 3000}{56 \cdot 1{,}5 \cdot 230^2} = 4{,}73$ mm²
---
Bir üst standart kesit 6 mm² seçilir.', 3, '4. ünite, Sınır değerler ve kesit seçimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('at-t4-motor', 'aydinlatma', 'at-u4', 4, 'num', 'derived', '400 V üç fazlı, 40 m uzunluğundaki 4 mm² bakır hat 11 kW''lık motoru besliyor (κ = 56 m/Ω·mm²). Yüzde gerilim düşümü kaçtır?', '{"blanks":1}', '{"blanks":[["1.23±0.01"]]}', '$\%e = \frac{100 \cdot 40 \cdot 11000}{56 \cdot 4 \cdot 400^2} = 1{,}23$. Motor sınırı olan %3''ün altındadır. Kesitin akım taşıma kapasitesi ayrıca denetlenir.', 2, '4. ünite, Sınır değerler ve kesit seçimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-linye', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-hatlar';
UPDATE questions SET kavram = 'u1-giris', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-yapi';
UPDATE questions SET kavram = 'u1-tesis', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-tesisler';
UPDATE questions SET kavram = 'u1-tesis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-zayif';
UPDATE questions SET kavram = 'u1-tesis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-tuketici';
UPDATE questions SET kavram = 'u1-giris', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-rakordman';
UPDATE questions SET kavram = 'u1-giris', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-giris-yeri';
UPDATE questions SET kavram = 'u1-kolon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-ana-kolon';
UPDATE questions SET kavram = 'u1-kolon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-kolon';
UPDATE questions SET kavram = 'u1-linye', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-sorti';
UPDATE questions SET kavram = 'u1-linye', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-siralama';
UPDATE questions SET kavram = 'u1-linye', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t1-linye-sigorta';
UPDATE questions SET kavram = 'u2-basit', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-basit';
UPDATE questions SET kavram = 'u2-komutator', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-komutator';
UPDATE questions SET kavram = 'u2-vaviyen', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-vaviyen';
UPDATE questions SET kavram = 'u2-deviyator', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-deviyator';
UPDATE questions SET kavram = 'u2-basit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-faz-anahtar';
UPDATE questions SET kavram = 'u2-komutator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-avize';
UPDATE questions SET kavram = 'u2-komutator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-komutator-iletken';
UPDATE questions SET kavram = 'u2-vaviyen', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-koridor';
UPDATE questions SET kavram = 'u2-vaviyen', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-vaviyen-durum';
UPDATE questions SET kavram = 'u2-deviyator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-bes-yer';
UPDATE questions SET kavram = 'u2-deviyator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-ara-uc';
UPDATE questions SET kavram = 'u2-sema', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-centik';
UPDATE questions SET kavram = 'u2-sema', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-etiket';
UPDATE questions SET kavram = 'u2-sema', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t2-acik-kapali';
UPDATE questions SET kavram = 'u3-ilke', yedek = 0, etiketler = 'cikmis' WHERE id = 'at-c-kakr';
UPDATE questions SET kavram = 'u3-ilke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-fark';
UPDATE questions SET kavram = 'u3-ilke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-ornek';
UPDATE questions SET kavram = 'u3-ilke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-sagla';
UPDATE questions SET kavram = 'u3-secim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-hayat';
UPDATE questions SET kavram = 'u3-secim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-notr';
UPDATE questions SET kavram = 'u3-sinir', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-iki-iletken';
UPDATE questions SET kavram = 'u3-sinir', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t3-asiri';
UPDATE questions SET kavram = 'u4-hesap', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-tek-faz';
UPDATE questions SET kavram = 'u4-hesap', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-uc-faz';
UPDATE questions SET kavram = 'u4-hesap', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-toplam';
UPDATE questions SET kavram = 'u4-hesap', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-iki-kat-boy';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-sinirlar';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-kesit-bul';
UPDATE questions SET kavram = 'u4-kesit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'at-t4-motor';
