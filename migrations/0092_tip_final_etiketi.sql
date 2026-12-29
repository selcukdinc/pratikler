-- Bu dosya scripts/sorular-sql.ts ile icerik/tip-elektronigi/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('te-u1', 'tip-elektronigi', 'Fizyolojik Sinyaller ve Biyomedikal Ölçüm Sistemleri', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('te-u2', 'tip-elektronigi', 'Biyosinyaller: EKG, EEG ve EMG', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('te-u3', 'tip-elektronigi', 'Biyomedikal Sensörler ve Dönüştürücüler', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('te-u4', 'tip-elektronigi', 'Biyopotansiyel Ölçümü, Filtreleme ve Sayısallaştırma', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('te-u5', 'tip-elektronigi', 'Kalbin Elektriksel Davranışı ve EKG Ölçüm Sistemleri', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-tanim', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notundaki tanıma göre aşağıdakilerden hangisi tıp elektroniğinin kapsamına girmez?', '{"choices":["Fizyolojik büyüklüklerin sensör ve elektrotlarla algılanması","Biyomedikal sinyallerin kuvvetlendirilmesi ve filtrelenmesi","Elektronik sistemlerin tedavi amacıyla kullanılması","İlaç etken maddelerinin kimyasal sentezlenmesi","Ölçüm sonuçlarının tanıya destek amacıyla kullanılması"]}', '{"index":3}', 'Tıp elektroniği fizyolojik süreçlerin **ölçülmesi, izlenmesi, tanıya destek ve tedavi** amacıyla elektronik sistemlerin kullanıldığı alandır. İlaç sentezi elektronik bir ölçüm ya da tedavi sistemi değildir.', 1, 'Ders notu, 1-2. hafta · Tıp elektroniğinin tanımı ve kapsamı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-gelisim', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notuna göre tıp elektroniği, ölçüm ve kayıttan başlayıp görüntüleme, tedavi ve sürekli fizyolojik izlemeye doğru gelişmiştir.', '{}', '{"value":true}', 'Doğru. Alan, ilk ölçüm ve kayıt cihazlarından görüntüleme, tedavi ve giyilebilir cihazlarla sürekli izlemeye doğru genişlemiştir.', 1, 'Ders notu, 1-2. hafta · Tıp elektroniğinin tanımı ve kapsamı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-disiplin', 'tip-elektronigi', 'te-u1', 1, 'fill', 'derived', 'Tıp elektroniği, elektrik-elektronik mühendisliğinin temel bilgi alanlarının insan vücudundan ölçüm alma ve tıbbi sistem geliştirme amacıyla bir araya geldiği ____ bir alandır.', '{"blanks":1}', '{"blanks":[["disiplinler arası","disiplinlerarası","disiplinler arasi","disiplinlerarasi"]]}', 'Ders notu tıp elektroniğini **disiplinler arası** bir alan olarak tanımlar: elektronik, sinyal işleme ve fizyoloji bilgisi birlikte kullanılır.', 1, 'Ders notu, 1-2. hafta · Tıp elektroniğinin tanımı ve kapsamı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sinyal-tanim', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Fizyolojik sinyal için aşağıdaki ifadelerden hangisi ders notundaki tanımla uyuşmaz?', '{"choices":["Kaynağı kalp, beyin ya da kas gibi bir fizyolojik süreçtir","Gerilim, basınç ya da sıcaklık gibi bir büyüklükle gözlenir","Zamanla ya da başka bir bağımsız değişkenle değişebilir","Ölçümün tek amacı sinyalin kendisini kaydetmektir","Canlı sistemdeki bir süreç hakkında bilgi taşır"]}', '{"index":3}', 'Notta özellikle vurgulanır: amaç yalnızca sinyali kaydetmek değil, **taşıdığı fizyolojik bilgiyi** elde etmektir.', 1, 'Ders notu, 1-2. hafta · Fizyolojik sinyal kavramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-biosignal', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notuna göre "biosignal" terimi "physiological signal" teriminden daha dar bir kavramdır.', '{}', '{"value":false}', 'Yanlış. İki terim bağlama göre benzer anlamda kullanılabilir, ancak notta **biosignal daha geniş** bir kavram olarak belirtilir.', 2, 'Ders notu, 1-2. hafta · Fizyolojik sinyal kavramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-kaynak', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'İnsan vücudundaki fizyolojik süreçlerin ürettiği ölçülebilir bilgi ders notunda hangi beş büyüklük türüyle verilir?', '{"choices":["Elektriksel, mekanik, termal, optik, kimyasal","Elektriksel, manyetik, nükleer, akustik, kimyasal","Mekanik, termal, radyoaktif, optik, biyolojik","Elektriksel, mekanik, akustik, nükleer, termal","Kimyasal, optik, manyetik, radyoaktif, mekanik"]}', '{"index":0}', 'Not beş tür sayar: **elektriksel** (EKG), **mekanik** (kan basıncı), **termal** (vücut sıcaklığı), **optik** (PPG) ve **kimyasal** (pH, O₂, glikoz).', 1, 'Ders notu, 1-2. hafta · Fizyolojik sinyal kavramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sinif-ppg', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'PPG ve SpO₂ ölçümü, ders notundaki sınıflandırmada hangi sinyal türüne girer?', '{"choices":["Biyooptik","Biyoelektriksel","Biyomekanik","Biyotermal","Biyokimyasal"]}', '{"index":0}', 'PPG ve SpO₂ **ışığın dokuyla etkileşimine** dayanır; bu yüzden biyooptik sinyallerdir.', 1, 'Ders notu, 1-2. hafta · Fizyolojik sinyallerin sınıflandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sinif-basinc', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Kan basıncı, solunum ve kan akışı ders notunda hangi sinyal türüne örnek verilir?', '{"choices":["Biyomekanik","Biyoelektriksel","Biyooptik","Biyotermal","Biyokimyasal"]}', '{"index":0}', 'Basınç, kuvvet, hareket ve akış **biyomekanik** büyüklüklerdir.', 1, 'Ders notu, 1-2. hafta · Fizyolojik sinyallerin sınıflandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-biyoelektrik', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Biyoelektriksel sinyallerle ilgili hangisi doğrudur?', '{"choices":["Uyarılabilir hücre ve dokuların aktivitesinden doğar, elektrotla ölçülür","Dokudan geçen ışığın şiddetindeki değişimle ölçülür","Yalnızca iğne elektrotlarla vücudun içinden kaydedilebilir","Genlikleri volt mertebesinde olduğu için kuvvetlendirme gerekmez","İyon ya da molekül konsantrasyonu değiştiğinde oluşur"]}', '{"index":0}', 'Biyoelektriksel sinyaller (EKG, EEG, EMG, EOG) **uyarılabilir hücre ve dokulardaki elektriksel aktivitenin** sonucu olan biyopotansiyellerdir ve elektrotlarla ölçülür. Genlikleri küçüktür; kuvvetlendirme ve gürültüden ayırma ortak mühendislik problemidir.', 2, 'Ders notu, 1-2. hafta · Fizyolojik sinyallerin sınıflandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sinif-sensor', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notuna göre sinyalin kaynağı, kullanılacak sensörü ve ölçüm elektroniğinin özelliklerini doğrudan etkiler.', '{}', '{"value":true}', 'Doğru. Her sinyal türü farklı bir algılama yöntemi ve ölçüm sistemi gerektirir.', 1, 'Ders notu, 1-2. hafta · Fizyolojik sinyallerin sınıflandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-genlik-eeg', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', '1-2. hafta notundaki tabloya göre EKG, EEG ve EMG içinde tipik genliği en düşük olan hangisidir?', '{"choices":["EEG","EKG","EMG","Üçünün genliği eşittir","EKG ile EMG eşit, EEG daha büyük"]}', '{"index":0}', 'Tabloda EEG 10–100 µV, EKG 0,5–4 mV, EMG 50 µV–5 mV verilir. **EEG** en düşük genlikli olandır; bu yüzden en yüksek kazanç ve gürültü önlemi gerektirir.', 2, 'Ders notu, 1-2. hafta · Biyosinyallerin genlik ve frekans özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-genlik-ekg-frekans', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', '1-2. hafta notundaki tabloya göre EKG''nin yaklaşık frekans aralığı hangisidir?', '{"choices":["0,05–150 Hz","0,5–100 Hz","10–500 Hz","1–5 kHz","0,01–2 Hz"]}', '{"index":0}', 'EKG için **0,05–150 Hz** verilir. 0,5–100 Hz EEG''nin, 10–500 Hz EMG''nin aralığıdır.', 2, 'Ders notu, 1-2. hafta · Biyosinyallerin genlik ve frekans özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-genlik-emg', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', '1-2. hafta notundaki tabloya göre EMG, üç biyoelektriksel sinyal içinde frekans içeriği en yükseğe uzanan sinyaldir.', '{}', '{"value":true}', 'Doğru. EMG 10–500 Hz ile kas aktivasyonuna bağlı **geniş bantlı** bir sinyaldir; EKG 150 Hz''e, EEG 100 Hz''e kadar uzanır.', 2, 'Ders notu, 1-2. hafta · Biyosinyallerin genlik ve frekans özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-genlik-tasarim', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notuna göre bir sinyalin genlik ve frekans özellikleri en doğrudan neyin tasarımını etkiler?', '{"choices":["Yükselteç, filtre ve veri toplama sisteminin","Hastanın oturma pozisyonunun","Cihazın kasasının renginin","Hastane bilgi sisteminin","Elektrot kablolarının uzunluğunun"]}', '{"index":0}', 'Genlik kazancı, frekans içeriği ise filtre kesimlerini ve örnekleme hızını belirler; bu yüzden **yükselteç, filtre ve veri toplama sistemi** bu özelliklere göre tasarlanır.', 2, 'Ders notu, 1-2. hafta · Biyosinyallerin genlik ve frekans özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-measurand-tanim', 'tip-elektronigi', 'te-u1', 1, 'fill', 'derived', 'Bir ölçüm sisteminin belirlemeyi amaçladığı fiziksel, kimyasal ya da biyolojik büyüklüğe ____ denir.', '{"blanks":1}', '{"blanks":[["measurand","ölçülen büyüklük","olculen buyukluk"]]}', 'Bu büyüklüğe **measurand** (ölçülen büyüklük) denir. Doğru tanımlanması sensör seçimini, ölçüm aralığını ve hassasiyeti belirler.', 1, 'Ders notu, 1-2. hafta · Ölçülen büyüklük (measurand)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-measurand-ekg', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'EKG ölçümünde measurand hangisidir?', '{"choices":["Vücut yüzeyindeki biyopotansiyel farkı","Kalbin pompaladığı kan hacmi","Elektrotun çıkışındaki akım","Ekranda görünen dalga biçimi","Kalp kasındaki sıcaklık değişimi"]}', '{"index":0}', 'EKG''de ölçülmek istenen **vücut yüzeyindeki potansiyel farkıdır**; elektrot ve ölçüm sistemi bunu EKG sinyaline çevirir. Ekrandaki dalga ölçümün sonucudur, measurand değil.', 2, 'Ders notu, 1-2. hafta · Ölçülen büyüklük (measurand)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-measurand-glikoz', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notundaki tabloya göre glikoz ölçümünde elde edilen elektriksel bilgi hangisidir?', '{"choices":["Elektrokimyasal sensör çıkışı","Fotodedektör çıkışı","Termistör direnci","Yüzey biyopotansiyeli","Diyafram deformasyonu"]}', '{"index":0}', 'Glikoz konsantrasyonu kimyasal bir büyüklüktür ve **elektrokimyasal sensör** ile elektriksel çıkışa çevrilir.', 1, 'Ders notu, 1-2. hafta · Ölçülen büyüklük (measurand)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sistem-cevre', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'İnsan–enstrümantasyon sisteminde "çevre" bileşeninin ders notundaki rolü hangisidir?', '{"choices":["Ölçümü bozabilecek girişim ve artefaktların kaynağı olabilir","Ölçülecek fizyolojik büyüklüğün kaynağıdır","Measurand ile elektronik sistem arasındaki arayüzdür","Sinyali uygun biçime getirip çıkış üretir","Hastaya uyarı veren geri besleme bloğudur"]}', '{"index":0}', 'Çevre, ölçümü bozabilecek **girişim ve artefaktların kaynağı** olabilir. Fizyolojik büyüklüğün kaynağı insandır, arayüz sensör/elektrottur, işleme ölçüm sistemindedir.', 1, 'Ders notu, 1-2. hafta · İnsan–enstrümantasyon sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sistem-insan', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notuna göre biyomedikal ölçümde insan yalnızca ölçülen bir kaynaktır; sistemin bir parçası sayılmaz.', '{}', '{"value":false}', 'Yanlış. İnsan; sensör, ölçüm sistemi, çevre ve gerektiğinde geri besleme ile birlikte **bütün bir sistemin parçasıdır**.', 1, 'Ders notu, 1-2. hafta · İnsan–enstrümantasyon sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sistem-arayuz', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'İnsan–enstrümantasyon sisteminde measurand ile elektronik sistem arasındaki arayüz hangisidir?', '{"choices":["Sensör ya da elektrot","Çevre","Çıktı birimi","Geri besleme","Hasta"]}', '{"index":0}', '**Sensör/elektrot**, ölçülen büyüklük ile elektronik ölçüm sistemi arasındaki arayüzdür.', 1, 'Ders notu, 1-2. hafta · İnsan–enstrümantasyon sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-zincir-sira', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Bir EKG cihazında sinyalin izlediği yol hangi sırayla verilir?', '{"choices":["Elektrot → analog işlemler → ADC → sayısal bölüm","ADC → elektrot → analog işlemler → sayısal bölüm","Elektrot → ADC → analog işlemler → sayısal bölüm","Analog işlemler → elektrot → sayısal bölüm → ADC","Sayısal bölüm → ADC → analog işlemler → elektrot"]}', '{"index":0}', 'Elektrot biyopotansiyeli alır, **analog işlemler** kuvvetlendirip istenmeyen bileşenleri azaltır, **ADC** sayısallaştırır, sayısal bölüm işler, gösterir ve depolar.', 1, 'Ders notu, 1-2. hafta · Ölçüm sisteminin blokları, sensör ve elektrot', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-elektrot', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notuna göre elektrotun ölçüm zincirindeki özel görevi hangisidir?', '{"choices":["İyonik iletim ile elektron iletimi arasında arayüz olmak","Sinyali sayısal veriye çevirip bilgisayara aktarmak","Işık şiddetindeki değişimi akıma dönüştürmek","Sıcaklık değişimini direnç değişimine dönüştürmek","Sinyaldeki şebeke girişimini sayısal olarak süzmek"]}', '{"index":0}', 'Elektrot, vücuttaki **iyonik** elektriksel aktivite ile ölçüm sistemindeki **elektron** iletimi arasında arayüz oluşturur.', 2, 'Ders notu, 1-2. hafta · Ölçüm sisteminin blokları, sensör ve elektrot', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-sensor-donusturucu', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Dönüştürücü (transducer), bir enerji ya da fiziksel büyüklük biçimini başka bir biçime dönüştüren elemandır.', '{}', '{"value":true}', 'Doğru. Biyomedikal ölçümde amaç çoğunlukla fizyolojik bilgiyi elektronik sistemin işleyebileceği **elektriksel sinyale** aktarmaktır.', 1, 'Ders notu, 1-2. hafta · Ölçüm sisteminin blokları, sensör ve elektrot', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-termistor', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notundaki tabloya göre termistörün elektriksel çıktısı hangisidir?', '{"choices":["Direnç değişimi","Akım / gerilim","Yük birikimi","Kapasite değişimi","Biyopotansiyel"]}', '{"index":0}', 'Termistör sıcaklıkla **direnci değişen** bir elemandır; fotodedektör akım/gerilim, elektrot ise potansiyel verir.', 1, 'Ders notu, 1-2. hafta · Ölçüm sisteminin blokları, sensör ve elektrot', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-afe', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Analog ön ucun (AFE) ölçüm zincirindeki görevi hangisidir?', '{"choices":["Sensör sinyalini ADC''ye uygulanabilir hale getirmek","Sayısal veriyi ekranda göstermek","Hastayı elektriksel olarak uyarmak","Ölçüm sonuçlarını hastane sistemine göndermek","Kalp hızını RR aralığından hesaplamak"]}', '{"index":0}', 'Sensör ya da elektrottan gelen sinyal çoğu zaman ADC''ye doğrudan uygulanamaz; **AFE** onu sonraki aşamalar için uygun hale getirir.', 1, 'Ders notu, 1-2. hafta · Analog ön uç ve sinyal koşullama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-kosullama-temel', 'tip-elektronigi', 'te-u1', 1, 'fill', 'derived', 'Sinyal koşullamanın iki temel işlemi kuvvetlendirme ve analog ____dir.', '{"blanks":1}', '{"blanks":[["filtreleme","filtrelemedir","süzme"]]}', 'Sinyal koşullamanın temel işlemleri **kuvvetlendirme ve analog filtrelemedir**; parametreleri sinyalin genlik ve frekans özelliklerine göre seçilir.', 1, 'Ders notu, 1-2. hafta · Analog ön uç ve sinyal koşullama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-daq', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notuna göre veri toplama sistemi (DAQ) hangi süreçleri kapsar?', '{"choices":["Koşullama, örnekleme, sayısallaştırma ve işlemciye aktarma","Yalnızca analog sinyalin kuvvetlendirilmesi","Yalnızca sayısal verinin ekranda gösterilmesi","Elektrotun cilde yapıştırılması ve hastanın hazırlanması","Yalnızca klinik yorumun hekime raporlanması"]}', '{"index":0}', 'DAQ; sensörden gelen analog sinyalin **koşullandırılması, örneklenmesi, sayısallaştırılması ve bilgisayara aktarılmasını** kapsar.', 2, 'Ders notu, 1-2. hafta · ADC, örnekleme ve veri toplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-kuantalama', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Giriş aralığı 0–5 V olan 8 bitlik bir ADC''nin kuantalama aralığı yaklaşık kaç volttur?', '{"choices":["0,0195 V","0,625 V","0,0049 V","0,039 V","0,195 V"]}', '{"index":0}', '8 bit $2^8 = 256$ seviye verir. Kuantalama aralığı $\delta = V / 2^N = 5 / 256 \approx 0{,}0195$ V olur.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · ADC, örnekleme ve veri toplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-nyquist', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Bir sinyalin örneklerden doğru biçimde geri elde edilebilmesi için örnekleme frekansı en az ne olmalıdır?', '{"choices":["Sinyaldeki en yüksek frekansın iki katı","Sinyaldeki en yüksek frekansın yarısı","Sinyaldeki en düşük frekansın iki katı","Analog sistemin −3 dB bant genişliğine eşit","Sinyaldeki en yüksek frekansa eşit"]}', '{"index":0}', 'Örnekleme frekansı sinyalde bulunan **en yüksek frekansın iki katı** olmalıdır. Bu frekans gürültüden de gelebilir; bu yüzden ADC''den önce analog filtreyle sinyal sınırlanır. Aksi halde aliasing oluşur ve sonradan düzeltilemez.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · ADC, örnekleme ve veri toplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-aliasing', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Yetersiz örneklemeden doğan hata (aliasing), sayısal sinyal işleme yöntemleriyle sonradan düzeltilebilir.', '{}', '{"value":false}', 'Yanlış. Aliasing sayısal gösterimin içine yerleşir; **hiçbir sayısal işlem** onu düzeltemez. Önlem ADC''den önce alçak geçiren (anti-aliasing) filtre ya da yeterince yüksek örnekleme hızıdır.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · ADC, örnekleme ve veri toplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-filtre-egim', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Bir alçak geçiren filtrenin derecesi (kutup sayısı) 4 ise, kesim frekansının çok üstünde zayıflatma eğimi yaklaşık ne olur?', '{"choices":["80 dB/dekad","20 dB/dekad","40 dB/dekad","60 dB/dekad","120 dB/dekad"]}', '{"index":0}', 'Her kutup eğimi **20 dB/dekad** artırır: $4 \times 20 = 80$ dB/dekad. İkinci dereceden filtre 40 dB/dekad, 12. dereceden filtre kuramsal olarak 240 dB/dekad verir.', 3, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · ADC, örnekleme ve veri toplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-hr', 'tip-elektronigi', 'te-u1', 1, 'fill', 'derived', 'Ardışık R tepeleri arasındaki süre $RR = 0{,}8$ s ise kalp hızı ____ bpm''dir.', '{"blanks":1}', '{"blanks":[["75"]]}', '$HR = 60 / RR = 60 / 0{,}8 = 75$ atım/dakika (bpm).', 2, 'Ders notu, 1-2. hafta · Örnek sistemler: EKG ve PPG zinciri, kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-hr-ters', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Kalp hızı 120 bpm olan birinde ardışık R tepeleri arasındaki süre ne kadardır?', '{"choices":["0,5 s","1,2 s","2 s","0,12 s","0,25 s"]}', '{"index":0}', '$RR = 60 / HR = 60 / 120 = 0{,}5$ s.', 2, 'Ders notu, 1-2. hafta · Örnek sistemler: EKG ve PPG zinciri, kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-ppg-tanim', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Fotopletismografi (PPG) neyi algılayan bir ölçüm yöntemidir?', '{"choices":["Kan hacmi değişimine bağlı ışık şiddeti değişimini","Kalbin vücut yüzeyinde oluşturduğu potansiyel farkını","Kasların kasılırken ürettiği sesi","Deri sıcaklığındaki yavaş değişimleri","Kandaki glikoz konsantrasyonunu"]}', '{"index":0}', 'PPG, dokudaki **kan hacmi değişimlerine bağlı** iletilen ya da yansıyan ışık şiddetindeki değişimi algılayan optik bir yöntemdir.', 1, 'Ders notu, 1-2. hafta · Örnek sistemler: EKG ve PPG zinciri, kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-spo2', 'tip-elektronigi', 'te-u1', 1, 'fill', 'derived', 'Pulse oksimetrenin verdiği SpO₂ değeri, periferik kılcal damar oksijen ____ belirtir.', '{"blanks":1}', '{"blanks":[["satürasyonunu","saturasyonunu","doygunluğunu","doygunlugunu","satürasyonu","doygunluğu"]]}', 'SpO₂, periferik kılcal damar **oksijen satürasyonudur** (doygunluğu).', 1, 'Ders notu, 1-2. hafta · Örnek sistemler: EKG ve PPG zinciri, kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-artefakt', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notunda gürültü ile artefakt arasındaki fark nasıl verilir?', '{"choices":["Artefakt, hedef süreçten kaynaklanmayan bozucu bileşendir","Gürültü ve artefakt aynı kavramın iki farklı adıdır","Artefakt yalnızca ADC''de oluşan kuantalama hatasıdır","Gürültü yalnızca hastanın hareketinden doğan bozulmadır","Artefakt ölçülmek istenen fizyolojik sinyalin kendisidir"]}', '{"index":0}', 'Notta **gürültü ≠ artefakt** yazılır. Gürültü ölçüm sistemine eklenen istenmeyen rastlantısal ya da elektriksel bileşendir; artefakt ise hedef süreçten kaynaklanmayan ama kayıtta görülen bozucu bileşendir (ör. hareket artefaktı).', 2, 'Ders notu, 1-2. hafta · Gürültü, artefakt ve sinyal-gürültü oranı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-zorluk', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notuna göre biyomedikal sinyaller çoğu zaman düşük genlikli ve değişkendir; fizyolojik, çevresel ve elektronik bozucu etkilerle birlikte kaydedilir.', '{}', '{"value":true}', 'Doğru. Sistemin görevi hedef fizyolojik bilgiyi bu bozucu etkiler altında **güvenilir biçimde** elde etmektir.', 1, 'Ders notu, 1-2. hafta · Gürültü, artefakt ve sinyal-gürültü oranı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-snr', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Sinyalin RMS değeri gürültünün RMS değerinin 10 katıysa sinyal-gürültü oranı kaç dB''dir?', '{"choices":["20 dB","10 dB","3 dB","40 dB","100 dB"]}', '{"index":0}', '$SNR = 20 \log_{10}(10) = 20$ dB. 0 dB sinyal ile gürültünün eşit olduğu, −20 dB sinyalin gürültünün onda biri olduğu durumdur.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · Gürültü, artefakt ve sinyal-gürültü oranı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-johnson', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Bir direncin ısıl (Johnson) gürültü gerilimi $V_J = \sqrt{4kTRB}$ ile verilir. Sistemin bant genişliği 4 katına çıkarsa gürültü gerilimi ne olur?', '{"choices":["2 katına çıkar","4 katına çıkar","Değişmez","Yarıya iner","16 katına çıkar"]}', '{"index":0}', 'Gürültü gerilimi bant genişliğinin karekökü ile orantılıdır: $\sqrt{4} = 2$. Bu yüzden ölçüm sisteminin bant genişliğini gereğinden geniş tutmak gürültüyü artırır.', 3, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · Gürültü, artefakt ve sinyal-gürültü oranı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-k-beyaz', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Isıl gürültü ve saçma (shot) gürültüsü enerjisi bütün frekanslara yayılmış beyaz gürültü özelliği gösterir.', '{}', '{"value":true}', 'Doğru. Her iki elektronik gürültü de DC''den çok yüksek frekanslara kadar yayılır; bu yüzden gürültü değeri ancak bant genişliği belirtilince hesaplanabilir (ya da V/√Hz gibi göreli birimle verilir).', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · Gürültü, artefakt ve sinyal-gürültü oranı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-guvenlik', 'tip-elektronigi', 'te-u1', 1, 'mcq', 'derived', 'Ders notuna göre tıbbi elektronik sistemlerde elektriksel güvenliğin neden daha kritik olduğu sorusuna hangisi cevap olamaz?', '{"choices":["Ölçüm sistemi hasta ile elektriksel temas kurabilir","Biyopotansiyel ölçümünde elektrotlar doğrudan vücuda bağlanır","Arıza ve kaçak akım durumları tasarımda dikkate alınmalıdır","Tıbbi cihazlar yalnızca pil ile çalıştığı için risk yoktur","Küçük sinyaller ölçülürken güvenlikten ödün verilemez"]}', '{"index":3}', 'Not; elektriksel temas, vücuda bağlı elektrotlar, küçük sinyaller ve **arıza/kaçak akım** durumlarını sayar. Cihazların yalnızca pille çalıştığı ve riskin olmadığı iddiası notta yoktur.', 1, 'Ders notu, 1-2. hafta · Hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u1-dort-soru', 'tip-elektronigi', 'te-u1', 1, 'tf', 'derived', 'Ders notunun özetine göre her cihazda dönülecek temel sorular şunlardır: ne ölçüyoruz, nasıl algılıyoruz, nasıl işliyoruz ve bunu nasıl güvenli biçimde gerçekleştiriyoruz.', '{}', '{"value":true}', 'Doğru. Dönem boyunca farklı cihazlar bu dört soru üzerinden incelenir.', 1, 'Ders notu, 1-2. hafta · Hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-ekg-ad', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notuna göre "elektrokardiyografi" ile "elektrokardiyogram" arasındaki fark hangisidir?', '{"choices":["Biri kayıt yöntemi, diğeri elde edilen grafiktir","Biri kalbin, diğeri beynin kaydıdır","Biri yüzey, diğeri iğne elektrotla yapılır","Biri analog, diğeri sayısal cihazdır","İkisi aynı şeyi anlatan eş anlamlı terimlerdir"]}', '{"index":0}', 'Kalpteki elektriksel değişimleri kaydetme **yöntemine** elektrokardiyografi, yazılı ya da sayısal ortamda kaydedilen **grafiğe** elektrokardiyogram denir.', 1, 'Ders notu, 3. hafta · EKG''nin tanımı ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-einthoven', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Einthoven üçgeni hangi üç noktaya bağlanan elektrotlarla oluşur?', '{"choices":["Sağ kol, sol kol ve sol bacak","Sağ kol, sağ bacak ve göğüs","Alın, sol kol ve sağ bacak","Sol kol, sağ bacak ve sırt","Göğüs, sırt ve sol bacak"]}', '{"index":0}', 'Elektrotlar **sağ kol, sol kol ve sol bacağa** bağlanır; ortasında kalbin bulunduğu üçgene Einthoven üçgeni denir. Herhangi iki elektrot standart bipolar derivasyonu verir.', 1, 'Ders notu, 3. hafta · EKG''nin tanımı ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-sa', 'tip-elektronigi', 'te-u2', 2, 'fill', 'derived', 'Kalbe yayılan ve EKG''de kaydedilen uyarı ____ düğümden başlar.', '{"blanks":1}', '{"blanks":[["sinoatriyal","SA","sinoatrial","sinüs"]]}', 'Uyarı **sinoatriyal (SA) düğümden** başlar, kalbe yayılır ve vücut üzerinde elektriksel bir değişim yaratır.', 1, 'Ders notu, 3. hafta · EKG''nin tanımı ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-ekg-sure', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Ders notuna göre bir EKG çekimi ortalama 5-10 dakika sürer.', '{}', '{"value":true}', 'Doğru. Standart klinik EKG kısa süreli bir kayıttır; uzun süreli kayıt için Holter kullanılır.', 1, 'Ders notu, 3. hafta · EKG''nin tanımı ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-holter', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Günlük yaşam sırasında taşınabilir bir kayıt ünitesiyle uzun süreli EKG alınmasını sağlayan sistem hangisidir?', '{"choices":["Holter EKG","Standart klinik EKG","Eforlu EKG","10–20 sistemi","İğne EMG"]}', '{"index":0}', '**Holter EKG** taşınabilir bir kayıt ünitesiyle günlük yaşam sırasında uzun süreli kayıt alır.', 1, 'Ders notu, 3. hafta · Standart, Holter ve kablosuz EKG', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-kablosuz', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Standart, Holter ve kablosuz EKG arasındaki fark ölçülen fizyolojik kaynaktadır.', '{}', '{"value":false}', 'Yanlış. Notun vurgusu: fizyolojik kaynak **değişmedi**; ölçüm sisteminin kullanım biçimi ve elektronik mimarisi değişti.', 2, 'Ders notu, 3. hafta · Standart, Holter ve kablosuz EKG', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-ekg-kullanim', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notunda EKG''nin kullanım alanları arasında hangisi sayılmaz?', '{"choices":["Ritim ve iletim bozukluklarının belirlenmesi","Kalp pilinin işlevlerinin değerlendirilmesi","Elektrolit dengesizliğinin etkilerinin görülmesi","Epileptik nöbet odağının belirlenmesi","İnfarktüs tanısı konulması"]}', '{"index":3}', 'EKG kalbin elektriksel aktivitesini kaydeder; ritim bozukluğu, infarktüs, kalp pili ve elektrolit (özellikle potasyum) etkileri bunlar arasındadır. Epilepsi **EEG** ile incelenir.', 1, 'Ders notu, 3. hafta · EKG''nin klinik kullanım alanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-potasyum', 'tip-elektronigi', 'te-u2', 2, 'fill', 'derived', 'Ders notuna göre EKG''de etkisi görülebilen elektrolit dengesizliklerinin başında serum ____ eksikliği ya da fazlalığı gelir.', '{"blanks":1}', '{"blanks":[["potasyum","K"]]}', 'Not özellikle **potasyum** eksikliği ya da fazlalığını anar.', 2, 'Ders notu, 3. hafta · EKG''nin klinik kullanım alanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-p', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'EKG''deki P dalgası neyi temsil eder?', '{"choices":["Uyarının atriyumlara geçişini","Ventriküllerin depolarizasyonunu","His demetinin iletim zamanını","Ventriküllerin repolarizasyonunu","İki kalp atımı arasındaki süreyi"]}', '{"index":0}', 'P dalgası (atriyal kompleks), SA düğümünden çıkan uyarının **atriyumlara geçişini** temsil eder ve yaklaşık 0,1 s sürer.', 1, 'Ders notu, 3. hafta · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-pr', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notuna göre normal bir insanda P-R aralığı ortalama ne kadar sürer?', '{"choices":["0,13–0,16 s","0,08 s","0,4 s","0,8 s","1,2–1,6 s"]}', '{"index":0}', 'P-R aralığı P''nin başından R''nin başına kadardır, His demetinin iletim zamanını temsil eder ve ortalama **0,13–0,16 s** sürer. 0,08 s QRS''nin, 0,4 s QRST''nin süresidir.', 2, 'Ders notu, 3. hafta · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-qrs', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'QRS kompleksi neyi temsil eder ve yaklaşık ne kadar sürer?', '{"choices":["Ventriküllerin depolarizasyonu, yaklaşık 0,08 s","Atriyumların depolarizasyonu, yaklaşık 0,1 s","His demetindeki iletim, yaklaşık 0,16 s","Ventriküllerin depolarizasyonu, yaklaşık 0,4 s","Bir kalp atımının tamamı, yaklaşık 0,8 s"]}', '{"index":0}', 'QRS **ventriküllerin depolarize olmasını** temsil eder ve yaklaşık **0,08 s** sürer; T dalgasıyla birlikte QRST yaklaşık 0,4 s''dir.', 2, 'Ders notu, 3. hafta · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-qrst', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Ders notuna göre QRS kompleksi ile arkasından gelen T dalgasının birlikte süresi (QRST) ortalama 0,4 s kadardır.', '{}', '{"value":true}', 'Doğru. QRS yaklaşık 0,08 s, QRST ise ortalama 0,4 s''dir.', 2, 'Ders notu, 3. hafta · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-bpm', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Ardışık iki QRS kompleksi arasındaki süre kalbin bir atımı için geçen süredir ve dakikadaki atım sayısı buradan hesaplanabilir.', '{}', '{"value":true}', 'Doğru. R tepeleri arasındaki süreden (RR) kalp hızı ve kalp hızı değişimi hesaplanır.', 1, 'Ders notu, 3. hafta · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-k-pr-uzun', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Subasi''ye göre PR aralığının normalden uzun olması neye işaret edebilir?', '{"choices":["Uyarının atriyum ve AV düğümden geçişinin yavaşladığına","Uyarının bağlantı dokusundan başladığına","Ventriküllerin normalden hızlı depolarize olduğuna","Kas gürültüsünün kayda karıştığına","Kalp hızının normalden yüksek olduğuna"]}', '{"index":0}', 'PR aralığı atriyal kasılmanın başlangıcından ventriküler kasılmanın başlangıcına kadardır (normalde yaklaşık 0,16 s). Kalp dokusu hasarlıysa depolarizasyon dalgasının **atriyum ve AV düğümden geçmesi daha uzun sürer** ve PR uzar; kısa PR ise uyarının bağlantı dokusundan geldiğini gösterebilir.', 3, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · EKG dalgaları ve aralıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-gurultu-kaynak', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notunda sayılan EKG gürültü kaynakları arasında hangisi yoktur?', '{"choices":["Elektrik hattı paraziti","Solunumun neden olduğu taban çizgisi kayması","Elektrot hareketinden doğan artefakt","Kalbin SA düğümünden çıkan uyarı","Elektrocerrahi gürültüsü"]}', '{"index":3}', 'SA düğümünden çıkan uyarı ölçülmek istenen **sinyalin kendisidir**. Hat paraziti, cihaz gürültüsü, deri/elektrot empedans değişimi, hareket artefaktı, solunum kayması ve elektrocerrahi gürültüsü notta sayılan kaynaklardır.', 2, 'Ders notu, 3. hafta · EKG gürültüsü, ön işleme ve otomatik analiz', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-bgf', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notunda (Begg ve diğerleri, 2008) EKG filtrelemesi için verilen tek bant geçiren filtrenin geçiş bandı hangisidir?', '{"choices":["10–25 Hz","0,05–150 Hz","0,5–4 Hz","50–150 Hz","10–350 Hz"]}', '{"index":0}', 'Not, QRS tespiti gibi işler için **10 ila 25 Hz** geçiş bandına sahip tek bir bant geçiren filtreyi anar.', 2, 'Ders notu, 3. hafta · EKG gürültüsü, ön işleme ve otomatik analiz', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-cad', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'EKG tabanlı bilgisayar destekli tanı (CAD) sistemleri hangi iki işlevsel bölümden oluşur?', '{"choices":["Özellik çıkarma ve örüntü tanıma","Kuvvetlendirme ve filtreleme","Örnekleme ve kuantalama","Elektrot ve kablo","Kalibrasyon ve doğrulama"]}', '{"index":0}', 'EKG tabanlı CAD sistemleri **özellik çıkarma** ve **örüntü tanıma** bölümlerinden oluşur.', 2, 'Ders notu, 3. hafta · EKG gürültüsü, ön işleme ve otomatik analiz', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-hrv', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'R tepeleri tespit edildikten sonra hesaplanan RR aralıklarından kalp hızı değişkenliği (HRV) özellikleri çıkarılıp sınıflandırmada kullanılabilir.', '{}', '{"value":true}', 'Doğru. Notta anlatılan IoT tabanlı aritmi sisteminde HRV özellikleri sınıflandırılır ve anormal durumda uyarı gönderilir.', 2, 'Ders notu, 3. hafta · EKG gürültüsü, ön işleme ve otomatik analiz', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-mitbih', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notuna göre MIT-BIH Aritmi Veritabanı neyi içerir?', '{"choices":["47 denekten alınmış 48 adet yarım saatlik 2 kanallı EKG kaydı","32 Holter kaydından alınmış 75 adet 30 dakikalık EKG sinyali","Uyku apnesi hastalarından alınmış gece boyu süren EEG kayıtları","Protez kontrolü için yüzey EMG kayıtları","Fetal EKG kayıtları ve doğum bilgileri"]}', '{"index":0}', 'MIT-BIH Aritmi Veritabanı, 1975-1979 arasında **47 denekten** alınmış 2 kanallı ambulatuvar kayıtların **48 adet yarım saatlik** kesitini içerir. 32 Holter kaydından 75 sinyal ikinci örnekteki (INCART) veritabanıdır.', 2, 'Ders notu, 3. hafta · Açık biyosinyal veritabanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-veritabani-eeg', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Ders notundaki örneklere göre EEG sinyalleri epileptik nöbet tespiti, beyin-bilgisayar arayüzü, uyku analizi ve duygu tanıma gibi çalışmalarda kullanılır.', '{}', '{"value":true}', 'Doğru. Notta bu uygulamaların her biri için açık bir veritabanı örneği verilir.', 1, 'Ders notu, 3. hafta · Açık biyosinyal veritabanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-eeg-bilgi', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Ders notuna göre EEG, beynin yapısal özelliklerinden çok fonksiyonel durumu hakkında bilgi verir.', '{}', '{"value":true}', 'Doğru. EEG beynin **fonksiyonel** durumunu yansıtır; yapı için görüntüleme yöntemleri kullanılır.', 1, 'Ders notu, 3. hafta · EEG''nin tanımı, kullanımı ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-eeg-aralik', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', '3. hafta notuna göre EEG potansiyel dalgalanmalarının frekansı ve genliği hangi aralıklarda değişir?', '{"choices":["0,5–70 Hz ve 5–400 µV","0,05–150 Hz ve 0,5–4 mV","10–500 Hz ve 50 µV–5 mV","8–13 Hz ve 2–10 µV","0,01–15 Hz ve 1–10 mV"]}', '{"index":0}', '3. hafta notu EEG için **0,5–70 Hz** ve **5–400 µV** verir. (1-2. hafta notundaki özet tabloda tipik değer 10–100 µV ve 0,5–100 Hz''dir.)', 2, 'Ders notu, 3. hafta · EEG''nin tanımı, kullanımı ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-eeg-empedans', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notuna göre EEG kaydeden cihazın giriş empedansının yüksek olması neden gereklidir?', '{"choices":["Kafatası iyi bir iletken olmadığı için","EEG genliği volt mertebesinde olduğu için","Elektrotlar iğne tipinde olduğu için","EEG yalnızca uykuda kaydedildiği için","Cihaz kablosuz çalıştığı için"]}', '{"index":0}', 'Kafatası iyi bir iletken değildir ve EEG çok küçüktür; bu yüzden aracın **giriş empedansı yüksek** olmalı, çevre ve vücut kaynaklı gürültüler de filtrelenmelidir.', 2, 'Ders notu, 3. hafta · EEG''nin tanımı, kullanımı ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-agagcl', 'tip-elektronigi', 'te-u2', 2, 'fill', 'derived', 'Ders notuna göre EEG''de elektrot malzemesi olarak ____ tercih edilir.', '{"blanks":1}', '{"blanks":[["Ag-AgCl","AgAgCl","Ag/AgCl","gümüş-gümüş klorür","gümüş klorür"]]}', 'EEG elektrotlarında **Ag-AgCl** (gümüş-gümüş klorür) tercih edilir.', 1, 'Ders notu, 3. hafta · EEG''nin tanımı, kullanımı ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-hacim', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Hacim iletkenliği nedeniyle kaydedilen EEG, beynin geniş bölgelerindeki elektriksel aktivitenin toplamıdır.', '{}', '{"value":true}', 'Doğru. Tek bir nöron değil, geniş bölgelerin toplam aktivitesi kaydedilir.', 2, 'Ders notu, 3. hafta · EEG''nin tanımı, kullanımı ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-1020', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'EEG''de kullanılan "10–20" sistemi adını nereden alır?', '{"choices":["Elektrot aralıklarının kafa ölçülerinin %10''u ya da %20''si olmasından","Kaydın 10 ile 20 Hz arasındaki dalgaları içermesinden","Başın çevresine 10 ile 20 adet elektrot takılmasından","Kaydın 10 ile 20 dakika sürmesinden","10 µV ile 20 µV arası sinyalleri ölçmesinden"]}', '{"index":0}', 'Nasion, inion ve iki preauricular nokta belirlenir; elektrotlar arası uzaklık bu noktalar arasındaki mesafenin **%10''u ya da %20''si** olarak tanımlanır.', 2, 'Ders notu, 3. hafta · EEG elektrot yerleşimi (10–20 sistemi)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-yerlesim-neden', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Bir bölgedeki aktivitenin EEG kaydına katkısı elektroda olan uzaklıkla ters orantılı değiştiği için elektrot yerlerinin standart olması gerekir.', '{}', '{"value":true}', 'Doğru. Bu yüzden kayıtları karşılaştırılabilir kılmak için 10–20 sistemi kabul edilmiştir.', 2, 'Ders notu, 3. hafta · EEG elektrot yerleşimi (10–20 sistemi)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-delta', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Derin uyku ve genel anestezi gibi beynin çok düşük aktivite gösterdiği durumlarda gözlenen, 0,5–4 Hz frekanslı dalga hangisidir?', '{"choices":["Delta","Teta","Alfa","Beta","Gama"]}', '{"index":0}', '**Delta** dalgaları 0,5–4 Hz frekanslı, 20–400 µV genlikli dalgalardır ve derin uykuda görülür.', 1, 'Ders notu, 3. hafta · EEG dalgaları (delta, teta, alfa, beta)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-alfa', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Uyanık, dinlenmiş ve gözleri kapalı bir bireyde sıklıkla gözlenen, sinüsoidale benzeyen 8–13 Hz''lik dalga hangisidir?', '{"choices":["Alfa","Beta","Teta","Delta","Gama"]}', '{"index":0}', '**Alfa** dalgaları 8–13 Hz''dir; dış uyarı yokken ve gözler kapalıyken belirginleşir.', 1, 'Ders notu, 3. hafta · EEG dalgaları (delta, teta, alfa, beta)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-beta', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notuna göre beta dalgaları için hangisi doğrudur?', '{"choices":["13 Hz''den yüksek frekanslıdır ve yoğun zihinsel aktivitede görülür","0,5–4 Hz frekanslıdır ve derin uykuda görülür","4–8 Hz frekanslıdır ve rüyalı uykuda görülür","8–13 Hz frekanslıdır ve gözler kapalıyken görülür","En yüksek genlikli EEG dalgasıdır"]}', '{"index":0}', 'Beta dalgaları **13 Hz''den yüksek** frekanslı, 1–5 µV genliklidir; yoğun zihinsel aktivite, odaklanmış dikkat ve REM uykusunda görülür ve beynin en yüksek aktivite düzeyine karşılık gelir.', 2, 'Ders notu, 3. hafta · EEG dalgaları (delta, teta, alfa, beta)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-teta', 'tip-elektronigi', 'te-u2', 2, 'fill', 'derived', 'Frekansı 4–8 Hz olan, rüyalı uykuda, orta derecede anestezide ve stres altında gözlenen EEG dalgasına ____ dalgası denir.', '{"blanks":1}', '{"blanks":[["teta","theta","θ"]]}', '**Teta (θ)** dalgaları 4–8 Hz frekanslı, 5–100 µV genliklidir.', 2, 'Ders notu, 3. hafta · EEG dalgaları (delta, teta, alfa, beta)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-emg-tanim', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Elektromiyografi (EMG) neyin elektriksel aktivitesini kaydeder?', '{"choices":["İskelet kaslarının","Kalp kasının","Beynin","Gözün","Midenin"]}', '{"index":0}', 'EMG **iskelet kaslarının** elektriksel aktivitesinin gözlenmesi ve kaydedilmesidir.', 1, 'Ders notu, 3. hafta · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-emg-baskin', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', '3. hafta notuna göre EMG sinyalinin baskın enerjisi hangi frekans aralığındadır?', '{"choices":["50–150 Hz","0,5–4 Hz","8–13 Hz","500–5000 Hz","0,05–1 Hz"]}', '{"index":0}', 'Kullanılabilir enerji 0–500 Hz''dedir, **baskın enerji 50–150 Hz** aralığındadır. Genlik 0–10 mV (tepeden tepeye) verilir.', 2, 'Ders notu, 3. hafta · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-emg-yuzey', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Yüzey elektrotlarıyla kaydedilen EMG, çok sayıda motor birimin asenkron aktivitesinden doğduğu için ritmik değildir ve rastgele gürültüyü andırır.', '{}', '{"value":true}', 'Doğru. Farklı zaman ve fazlarda çalışan çok sayıda motor birimin toplamı, **ritmik olmayan**, gürültüye benzeyen bir sinyal verir.', 2, 'Ders notu, 3. hafta · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-emg-ozellik', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Ders notunda EMG sinyalinin genel özelliği nasıl verilir?', '{"choices":["Kompleks, durağan olmayan ve gürültülü","Periyodik, durağan ve gürültüsüz","Sinüsoidal, düşük frekanslı ve durağan","Tek frekanslı, düşük genlikli ve periyodik","Sabit genlikli, durağan ve ritmik"]}', '{"index":0}', 'EMG sinyalleri **kompleks, durağan olmayan (non-stationary) ve gürültülü** sinyallerdir.', 2, 'Ders notu, 3. hafta · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-emg-elektrot', 'tip-elektronigi', 'te-u2', 2, 'fill', 'derived', 'Klinik EMG kayıtlarında yüzey ya da ____ tipi elektrotlar kullanılabilir.', '{"blanks":1}', '{"blanks":[["iğne","igne"]]}', 'EMG''de **yüzey** ya da **iğne** elektrotlar kullanılır; kayıt istemli kas hareketiyle ya da motor sinirin elektriksel uyarılmasıyla alınır.', 1, 'Ders notu, 3. hafta · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-k-emg-ornekleme', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'EMG kaydında 10–350 Hz bant geçiren filtre kullanılıyorsa en düşük örnekleme hızı ne olmalıdır?', '{"choices":["700 Hz","350 Hz","175 Hz","360 Hz","3500 Hz"]}', '{"index":0}', 'Nyquist ölçütüne göre örnekleme hızı filtrenin üst kesim frekansının en az iki katı olmalıdır: $2 \times 350 = 700$ Hz. Doğruluk ve çözünürlük için daha yüksek de seçilebilir.', 2, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-k-yuzey-emg', 'tip-elektronigi', 'te-u2', 2, 'tf', 'derived', 'Subasi''ye göre yüzey EMG elektrotları iğne ve tel elektrotlara göre hastayı daha az rahatsız eder ve genellikle Ag/AgCl''den yapılır.', '{}', '{"value":true}', 'Doğru. İğne elektrotların dezavantajı hastaya verdiği rahatsızlıktır; yüzey (sEMG) elektrotları Ag/AgCl''den, çubuk ya da disk biçiminde yapılır.', 2, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-akilli-saat', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Akıllı saatin optik sensörü nabzı doğrudan ölçmez; dokudaki kan hacmi değişiminin ışıkta yarattığı değişimi algılar ve nabız bu sinyalden çıkarılır.', '{}', '{"value":true}', 'Doğru. Notun açılış örneği budur: **sensörün ölçtüğü şey, bizim bilmek istediğimiz şeyle aynı değildir**. Işık → doku → kan hacmi değişimi → fotodedektör → elektriksel sinyal → işleme → nabız.', 2, 'Ders notu, 4. hafta · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-sensor-tanim', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ölçülen büyüklüğe duyarlı olan ve bu büyüklük hakkında bilgi taşıyan bir çıkış oluşturan eleman hangisidir?', '{"choices":["Sensör","Kalibratör","Yükselteç","Analog-sayısal dönüştürücü","Gösterge"]}', '{"index":0}', 'Bu tanım **sensörün** tanımıdır. Dönüştürücü (transducer) ise bir enerji ya da büyüklük biçimini başka bir biçime dönüştüren elemandır.', 1, 'Ders notu, 4. hafta · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-donusum-kapasitif', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ders notundaki dönüştürme tablosuna göre deplasman hangi ilkeyle hangi elektriksel büyüklüğe dönüştürülür?', '{"choices":["Kapasitif ilkeyle kapasiteye","Fotoelektrik ilkeyle akıma","Piezoelektrik ilkeyle yüke","Termorezistif ilkeyle dirence","Elektrokimyasal ilkeyle gerilime"]}', '{"index":0}', 'Tabloda deplasman **kapasitif** ilkeyle **kapasite** değişimine dönüşür. Sıcaklık termorezistif ilkeyle dirence, kuvvet piezoelektrik ilkeyle yüke ya da gerilime, ışık fotoelektrik ilkeyle akıma, kimyasal konsantrasyon elektrokimyasal ilkeyle gerilime ya da akıma dönüşür.', 2, 'Ders notu, 4. hafta · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-donusum-devre', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Sensörün dönüşüm ilkesi, sensörden sonra kullanılacak elektronik ölçüm devresini de belirler.', '{}', '{"value":true}', 'Doğru. Örneğin direnç değişimi veren bir sensör için köprü devresi, yük veren bir sensör için yük yükselteci gerekir.', 1, 'Ders notu, 4. hafta · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-k-elektrot', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Semmlow''a göre ölçüm sistemlerindeki giriş dönüştürücüleri elektriksel olmayan enerjiyi elektronik sinyale çevirir. Bu kuralın istisnası hangisidir?', '{"choices":["Elektrot","Termistör","Fotodedektör","Basınç dönüştürücü","Uzama ölçer"]}', '{"index":0}', '**Elektrot** zaten elektriksel olan enerjiyi **iyonik biçimden elektronik biçime** çevirir. Diğerleri sıcaklık, ışık, basınç ya da deformasyonu elektriksel çıkışa çevirir.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-k-risk', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Semmlow''a göre dönüştürücü, ölçüm sisteminin bütününün riskini (girişimsellik düzeyini) belirleyen elemandır.', '{}', '{"value":true}', 'Doğru. Örneğin kalp içi basınç kateterle ölçülürse sistem girişimsel olur; bu yüzden dönüştürücü çoğu zaman sistemin en kritik elemanıdır.', 2, 'Semmlow, Biosignal and Biomedical Image Processing, 1. bölüm · Measurand, sensör ve dönüştürücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-dogrusal', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'İdeal doğrusal bir sensörün giriş–çıkış ilişkisi $Y = S X + b$ ile verilir. Burada $b$ neyi gösterir?', '{"choices":["Giriş sıfırken alınan çıkışı","Hassasiyeti","Ölçüm aralığını","Çözünürlüğü","Histerezisi"]}', '{"index":0}', '$S$ hassasiyet, $b$ ise giriş sıfırken alınan **çıkıştır (ofset)**.', 2, 'Ders notu, 4. hafta · Giriş–çıkış karakteristiği, ölçüm aralığı ve hassasiyet', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-hassasiyet', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ölçüm aralığı 0–200 mmHg olan bir basınç sensörü bu aralıkta 0–20 mV çıkış veriyor. Sensörün hassasiyeti nedir?', '{"choices":["0,1 mV/mmHg","10 mV/mmHg","0,01 mV/mmHg","1 mV/mmHg","20 mV/mmHg"]}', '{"index":0}', 'Hassasiyet çıkıştaki değişimin girişteki değişime oranıdır: $S = 20 \text{ mV} / 200 \text{ mmHg} = 0{,}1$ mV/mmHg.', 2, 'Ders notu, 4. hafta · Giriş–çıkış karakteristiği, ölçüm aralığı ve hassasiyet', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-aralik', 'tip-elektronigi', 'te-u3', 3, 'fill', 'derived', 'Sensörün belirtilen performans sınırları içinde ölçebildiği en küçük ve en büyük giriş değerleri arasındaki bölgeye ölçüm ____ denir.', '{"blanks":1}', '{"blanks":[["aralığı","araligi","aralık","aralik"]]}', 'Bu bölgeye **ölçüm aralığı** (range) denir.', 1, 'Ders notu, 4. hafta · Giriş–çıkış karakteristiği, ölçüm aralığı ve hassasiyet', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-dogruluk-kesinlik', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Aynı büyüklüğün tekrarlanan ölçümleri birbirine çok yakın ama hepsi gerçek değerden uzaksa sistem için ne söylenir?', '{"choices":["Kesinliği yüksek, doğruluğu düşüktür","Doğruluğu yüksek, kesinliği düşüktür","Hem doğruluğu hem kesinliği yüksektir","Hem doğruluğu hem kesinliği düşüktür","Çözünürlüğü yetersizdir"]}', '{"index":0}', 'Kesinlik (precision) ölçümlerin **birbirine** yakınlığıdır; doğruluk (accuracy) **gerçek değere** yakınlıktır. Birbirine yakın ama gerçekten uzak ölçümler: kesinlik yüksek, doğruluk düşük.', 2, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-cozunurluk', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Yüksek çözünürlüklü bir ölçüm sistemi her zaman doğru ölçüm yapar.', '{}', '{"value":false}', 'Yanlış. Çözünürlük ayırt edilebilen **en küçük değişimdir**; notun vurgusuyla yüksek çözünürlük ölçümün mutlaka doğru olduğu anlamına gelmez.', 2, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-histerezis', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Aynı giriş değerinde, girişe artan ya da azalan yönden ulaşılmasına bağlı olarak farklı çıkış alınmasına ne denir?', '{"choices":["Histerezis","Drift","Doğrusallık hatası","Çözünürlük","Ofset"]}', '{"index":0}', 'Bu, **histerezistir**. Drift ise giriş sabitken çıkışın zamanla değişmesidir.', 2, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-drift', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Giriş büyüklüğü sabitken sensör çıkışının zamanla değişmesi (drift) için ders notunda sayılan nedenler arasında hangisi yoktur?', '{"choices":["Ölçülen büyüklüğün artması","Sıcaklık","Sensörün yaşlanması","Elektronik bileşenler","Çevresel koşullar"]}', '{"index":0}', 'Drift tanım gereği **giriş sabitken** oluşur; ölçülen büyüklüğün artması drift değil gerçek bir değişimdir. Not sıcaklık, yaşlanma, elektronik bileşenler ve çevresel koşulları sayar.', 2, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-drift-onem', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Ders notuna göre drift, uzun süreli hasta izleme ve giyilebilir sistemlerde önemli bir hata kaynağıdır.', '{}', '{"value":true}', 'Doğru. Uzun kayıtlarda çıkıştaki yavaş kayma fizyolojik bir değişim gibi görünebilir.', 1, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-dogrusallik', 'tip-elektronigi', 'te-u3', 3, 'fill', 'derived', 'Gerçek sensör karakteristiğinin ideal doğrudan sapması ____ hatası oluşturur.', '{"blanks":1}', '{"blanks":[["doğrusallık","dogrusallik","doğrusalsızlık","lineerlik"]]}', 'Bu sapma **doğrusallık** (linearity) hatasıdır.', 1, 'Ders notu, 4. hafta · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-kalibrasyon-tanim', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Kalibrasyon nedir?', '{"choices":["Sistem çıkışı ile bilinen referans değerler arasındaki ilişkinin belirlenmesi","Sensörün ayırt edebildiği en küçük giriş değişiminin bulunması","Sinyaldeki gürültünün analog bir filtreyle olabildiğince azaltılması","Analog sinyalin sayısal veriye çevrilmesi","Sensörün hastaya güvenli biçimde bağlanması"]}', '{"index":0}', 'Kalibrasyon, ölçüm sisteminin **çıkışı ile bilinen referans değerler** arasındaki ilişkinin belirlenmesidir.', 1, 'Ders notu, 4. hafta · Kalibrasyon', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-kalibrasyon-egim', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Bir basınç sensörü 0 mmHg''de 0,20 V, 50 mmHg''de 0,70 V, 100 mmHg''de 1,20 V, 150 mmHg''de 1,70 V veriyor. Sensörün hassasiyeti ve ofseti nedir?', '{"choices":["0,01 V/mmHg ve 0,20 V","0,1 V/mmHg ve 0,20 V","0,01 V/mmHg ve 0 V","0,0113 V/mmHg ve 0 V","0,5 V/mmHg ve 0,20 V"]}', '{"index":0}', 'Her 50 mmHg''de çıkış 0,50 V artıyor: $S = 0{,}50 / 50 = 0{,}01$ V/mmHg. Giriş sıfırken çıkış $b = 0{,}20$ V. Yani $V = 0{,}01 P + 0{,}20$.', 3, 'Ders notu, 4. hafta · Kalibrasyon', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-kalibrasyon-ters', 'tip-elektronigi', 'te-u3', 3, 'fill', 'derived', 'Kalibrasyon bağıntısı $V = 0{,}01 P + 0{,}20$ (V, mmHg) olan sensör 1,00 V gösteriyorsa ölçülen basınç ____ mmHg''dir.', '{"blanks":1}', '{"blanks":[["80"]]}', '$P = (V - b) / S = (1{,}00 - 0{,}20) / 0{,}01 = 80$ mmHg.', 3, 'Ders notu, 4. hafta · Kalibrasyon', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-dinamik', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ders notunda sensörlerin temel dinamik özellikleri arasında hangisi sayılmaz?', '{"choices":["Ölçüm aralığı","Cevap süresi","Zaman sabiti","Bant genişliği","Geçici rejim davranışı"]}', '{"index":0}', 'Ölçüm aralığı **statik** bir özelliktir. Dinamik özellikler cevap süresi, zaman sabiti, bant genişliği ve geçici rejim davranışıdır.', 2, 'Ders notu, 4. hafta · Sensörlerin dinamik özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-dinamik-hiz', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Sensörün dinamik cevabı, ölçülen fizyolojik olaydan yeterince hızlı olmalıdır.', '{}', '{"value":true}', 'Doğru. Kalp atımı, solunum ve kan basıncı zamanla değişir; yavaş bir sensör bu değişimleri bozarak kaydeder.', 1, 'Ders notu, 4. hafta · Sensörlerin dinamik özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-rezistif-ornek', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Aşağıdakilerden hangisi rezistif bir sensör değildir?', '{"choices":["Piezoelektrik kristal","Strain gauge","RTD","Termistör","Potansiyometrik sensör"]}', '{"index":0}', 'Piezoelektrik kristal kuvvet altında **elektriksel yük** üretir. Strain gauge, RTD, termistör, potansiyometre ve piezorezistif sensörler direnç değişimi verir.', 1, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-strain', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Strain gauge hangi değişimi direnç değişimine çevirir?', '{"choices":["Mekanik deformasyonu","Işık şiddetini","Kimyasal konsantrasyonu","Manyetik alanı","Ses basıncının frekansını"]}', '{"index":0}', 'Strain gauge **mekanik deformasyon** sonucunda direnci değişen bir sensördür; bağıl direnç değişimi uzamayla orantılıdır: $\Delta R / R = GF \cdot \varepsilon$.', 2, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-strain-hesap', 'tip-elektronigi', 'te-u3', 3, 'fill', 'derived', 'Ayar faktörü $GF = 2$ olan 120 Ω''luk bir strain gauge $\varepsilon = 0{,}001$ uzamaya uğruyor. Direnç değişimi ____ Ω olur.', '{"blanks":1}', '{"blanks":[["0,24","0.24"]]}', '$\Delta R = GF \cdot \varepsilon \cdot R = 2 \cdot 0{,}001 \cdot 120 = 0{,}24$ Ω. Bu kadar küçük değişimler Wheatstone köprüsüyle ölçülür.', 3, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-wheatstone', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Wheatstone köprüsünün sensör ölçümündeki avantajları arasında hangisi yoktur?', '{"choices":["Sensörün ölçüm aralığını genişletmesi","Küçük direnç değişimlerini ölçebilmesi","Diferansiyel çıkış vermesi","Sıcaklık etkilerini azaltabilmesi","Direnç değişimini gerilime çevirmesi"]}', '{"index":0}', 'Köprü küçük direnç değişimlerini **gerilim değişimine** çevirir, diferansiyel çıkış verir ve sıcaklık etkilerini azaltabilir. Sensörün ölçüm aralığını değiştirmez.', 2, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-wheatstone-denge', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Dengeli bir Wheatstone köprüsünde sensör direnci değiştiğinde denge bozulur ve köprü çıkışında bir gerilim oluşur.', '{}', '{"value":true}', 'Doğru. Dengede çıkış sıfırdır ($R_1 / R_2 = R_3 / R_4$); sensör direncindeki değişim dengeyi bozar.', 2, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-piezorezistif', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Piezorezistif basınç sensöründe basınç önce neye dönüşür?', '{"choices":["Diyafram üzerinde mekanik deformasyona","Doğrudan elektriksel yüke","Işık şiddetindeki değişime","Sıcaklık artışına","Kapasite değişimine"]}', '{"index":0}', 'Basınç bir **diyaframda deformasyon** yaratır; diyafram üzerindeki piezorezistif elemanların direnç değişiminden basınç bulunur. Kan basıncı ve kateter tabanlı ölçüm tipik uygulamalardır.', 2, 'Ders notu, 4. hafta · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-ntc', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'NTC tipi bir termistörde sıcaklık arttıkça direnç nasıl değişir?', '{"choices":["Azalır","Artar","Değişmez","Önce artar sonra azalır","Sıfıra düşer"]}', '{"index":0}', 'NTC (negatif sıcaklık katsayılı) termistörde sıcaklık arttıkça direnç **azalır**; PTC''de artar.', 1, 'Ders notu, 4. hafta · Sıcaklık sensörleri: termistör ve RTD', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-rtd-termistor', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ders notuna göre RTD ile termistör karşılaştırıldığında hangisi doğrudur?', '{"choices":["RTD kararlılık ve doğrulukta, termistör hassasiyette öne çıkar","Termistör daha doğrusal, RTD daha hassastır","İkisi de yük üreten aktif sensördür","RTD yarı iletken, termistör metal bir elemandır","Termistör yalnızca çok yüksek sıcaklıkta kullanılır"]}', '{"index":0}', 'RTD metallerin direnç değişimine dayanır; **iyi kararlılık ve doğruluk** sunar. Termistör **yüksek hassasiyetlidir** ama karakteristiği daha belirgin biçimde doğrusal değildir.', 2, 'Ders notu, 4. hafta · Sıcaklık sensörleri: termistör ve RTD', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-piezo-statik', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Piezoelektrik sensörler, statik büyüklüklerin uzun süreli ölçümünde özellikle uygundur.', '{}', '{"value":false}', 'Yanlış. Piezoelektrik sensörler **dinamik** mekanik olaylara uygundur; statik büyüklüklerin uzun süreli ölçümünde uygunlukları sınırlıdır.', 2, 'Ders notu, 4. hafta · Piezoelektrik sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-piezo-uygulama', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ders notunda piezoelektrik sensörlerin uygulamaları arasında hangisi sayılmaz?', '{"choices":["Vücut sıcaklığı ölçümü","Kalp sesleri","Titreşim","Ultrasonik dönüştürücüler","Solunum hareketleri"]}', '{"index":0}', 'Vücut sıcaklığı termistör ya da RTD ile ölçülür. Piezoelektrik sensörler kalp sesleri, titreşim, solunum hareketleri, ultrason ve kuvvet/basınç **değişimleri** için kullanılır.', 1, 'Ders notu, 4. hafta · Piezoelektrik sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-kapasite', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Paralel plakalı bir kapasitede $C = \varepsilon A / d$ dir. Plakalar arası uzaklık $d$ yarıya inerse kapasite ne olur?', '{"choices":["İki katına çıkar","Yarıya iner","Değişmez","Dört katına çıkar","Dörtte birine iner"]}', '{"index":0}', 'Kapasite uzaklıkla ters orantılıdır: $d \to d/2$ iken $C \to 2C$. Kapasitif sensörler deplasmanı bu ilişkiyle kapasite değişimine çevirir.', 2, 'Ders notu, 4. hafta · Kapasitif sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-oksimetri', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Pulse oksimetri hangi ilkeye dayanır?', '{"choices":["Oksi ve deoksihemoglobinin farklı dalga boylarını farklı soğurmasına","Kandaki oksijen moleküllerinin tek tek sayılmasına","Kalbin vücut yüzeyinde oluşturduğu potansiyel farkına","Deri sıcaklığının oksijenle değişmesine","Kan basıncının diyaframda yarattığı deformasyona"]}', '{"index":0}', '**Oksihemoglobin ve deoksihemoglobin** kırmızı ve kızılötesi ışığı farklı miktarda soğurur; iki dalga boyundaki pulsatif ve DC bileşenlerden SpO₂ **tahmin edilir**. Oksimetre oksijen moleküllerini saymaz.', 2, 'Ders notu, 4. hafta · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-iki-dalga', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Pulse oksimetrede genellikle hangi iki ışık kullanılır?', '{"choices":["Kırmızı ve kızılötesi","Mavi ve yeşil","Morötesi ve mavi","Yeşil ve sarı","Beyaz ve morötesi"]}', '{"index":0}', 'Pulse oksimetre genellikle **kırmızı ve kızılötesi** ışık kullanır.', 1, 'Ders notu, 4. hafta · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-k-ppg-acdc', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Subasi''ye göre PPG sinyalindeki pulsatif (AC) bileşen neyi yansıtır?', '{"choices":["Her kalp atımında kan hacminin eşzamanlı değişimini","Solunum ve ısı düzenlemesine bağlı yavaş taban çizgisini","Ortam ışığından gelen sabit bileşeni","Fotodedektörün karanlık akımını","Kas kasılmasından gelen elektriksel aktiviteyi"]}', '{"index":0}', 'AC bileşen **her kalp atımıyla kan hacmindeki eşzamanlı değişimdir**; solunum, sempatik sinir sistemi ve ısı düzenlemesine bağlı yavaş değişimler DC taban çizgisindedir.', 2, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-k-ppg-dalga', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Subasi''ye göre deri kan akışını izleyen bir PPG için iyi bir ışık kaynağı hangi dalga boyu aralığındadır?', '{"choices":["600–700 nm","200–300 nm","400–450 nm","1500–2000 nm","10–20 µm"]}', '{"index":0}', 'Kitap, deri kan akışı için iyi bir vericinin **600–700 nm** aralığında olduğunu ve en iyi AC sinyalinin parmak ucundan alındığını belirtir.', 3, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-k-ppg-jel', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'PPG, EKG''den farklı olarak çevresel bölgelerden alınabilir ve iyi temas için iletken jel gerektirmez; bu yüzden giyilebilir cihazlarda yaygınlaşmıştır.', '{}', '{"value":true}', 'Doğru. Bu yüzden akıllı saatlerde PPG kullanılır; ancak egzersizde hareket artefaktı PPG''yi ciddi biçimde bozar.', 2, 'Subasi, Practical Guide for Biomedical Signals Analysis, 2. bölüm · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-hata-kaynak', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Ders notunda biyomedikal sensörlerde hata ve bozulma kaynakları arasında hangisi sayılmaz?', '{"choices":["Ölçülen fizyolojik büyüklüğün gerçekten değişmesi","Hareket artefaktı","Ortam ışığı","Elektromanyetik girişim","Bireyler arası fizyolojik farklılıklar"]}', '{"index":0}', 'Notun vurgusu: sensör çıkışındaki değişim **her zaman fizyolojik değişimden kaynaklanmaz**. Hata kaynakları hareket artefaktı, temasın değişmesi, sıcaklık, ortam ışığı, girişim, drift, histerezis, kalibrasyon hatası, elektronik gürültü ve bireyler arası farklardır. Gerçek fizyolojik değişim ise ölçülmek istenen şeydir.', 2, 'Ders notu, 4. hafta · Sensör seçimi, hata kaynakları ve giyilebilir sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-secim', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Aşağıdakilerden hangisi ders notunda sensör seçiminde dikkate alınacak özellikler arasında yer almaz?', '{"choices":["Üreticinin reklam bütçesi","Biyouyumluluk","Sterilizasyon gereksinimi","Güç tüketimi","Hasta güvenliği"]}', '{"index":0}', 'Not; aralık, hassasiyet, doğruluk, çözünürlük, doğrusallık, cevap süresi, bant genişliği, drift, boyut, güç, **biyouyumluluk**, güvenlik, sterilizasyon ve uzun süreli kullanımı sayar. Seçim uygulamaya göre yapılır.', 1, 'Ders notu, 4. hafta · Sensör seçimi, hata kaynakları ve giyilebilir sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-giyilebilir', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Giyilebilir ve implante edilebilir sensörlerde düşük güç tüketimi, küçük boyut, kablosuz iletişim, biyouyumluluk ve uzun süreli kararlılık önemlidir.', '{}', '{"value":true}', 'Doğru. Bu sistemler uzun süre vücutta ya da üzerinde, çoğu zaman pille çalışır.', 1, 'Ders notu, 4. hafta · Sensör seçimi, hata kaynakları ve giyilebilir sensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-yukleme-1', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir EKG ölçüm düzeneğinde, elektrot-deri arayüzü Ze = 20 kΩ kaynak empedansı oluştururken kuvvetlendirici giriş empedansı Rin = 100 kΩ olarak belirlenmiştir. Sistem bu iki değer nedeniyle bir gerilim bölücü oluşturmaktadır.

**(a)** Gerilim bölücü etkisinden kaynaklanan ölçüm hatası ε değerini hesaplayınız ve yüzde olarak ifade ediniz.

**(b)** Kuvvetlendirici giriş empedansı Rin = 1 MΩ''a yükseltilseydi, hata oranı ne kadar olurdu? İki durumu karşılaştırarak Rin''i artırmanın sağladığı iyileşmeyi açıklayınız.', '{}', '{}', 'Bağıntı: $\varepsilon = \dfrac{Z_e}{Z_e + R_{in}}$

---

**(a)** ε = 20 / (20 + 100) = 20/120 = 0,167 → **%16,7**. Kabul edilemeyecek kadar büyük bir hata.

---

**(b)** Rin = 1 MΩ = 1000 kΩ. ε = 20 / (20 + 1000) = 20/1020 = 0,0196 → **%1,96**.

---

**Karşılaştırma:** Rin 10 kat arttı, hata yaklaşık 8 kat azaldı (16,7 / 1,96 ≈ 8,5). Tam 10 kat olmaması, paydada Ze''nin de bulunmasındandır. Ana mesaj: Rin, Ze''den çok büyük olmalıdır.', 1, 'Örnek Çözümü sunumu, 1. Elektrot Yüklemesi, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-yukleme-2', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir EEG kayıt sisteminde elektrot empedansı Ze = 50 kΩ olarak ölçülmüştür. Sistem tasarımcısı, ölçüm hatasının her koşulda %0,5''i geçmemesini öngörmektedir.

**(a)** Bu toleransı sağlamak için kuvvetlendirici giriş empedansı Rin en az kaç Ω olmalıdır? ε < 0,005 koşulunu Rin için düzenleyerek çözüm adımlarını gösteriniz.

**(b)** Pratikte Rin = 10 MΩ seçilirse gerçek hata oranı nedir? Hesaplanan değer tasarım hedefini karşılıyor mu ve bu Rin değeri EEG için yeterli sayılabilir mi?', '{}', '{}', '**(a)** Koşulu yaz: 50 / (50 + Rin) < 0,005 (kΩ cinsinden)

---

50 < 0,005 · (50 + Rin) → 0,005 · Rin > 49,75 → Rin > 9950 kΩ. Yani **Rin en az yaklaşık 10 MΩ**.

---

**(b)** Rin = 10 000 kΩ: ε = 50 / 10 050 = 0,00498 → **%0,498**. Hedef karşılanıyor ama sınırda.

---

EEG işareti çok küçük olduğundan pratik hedef **Rin ≥ 100 MΩ**''dur. Bu değerlere JFET/CMOS girişli op-amp ya da bootstrap devresiyle ulaşılır.', 2, 'Örnek Çözümü sunumu, 1. Elektrot Yüklemesi, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-yukleme-3', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir diferansiyel EKG kayıt devresi, empedansları farklı iki elektrota bağlıdır: birinci elektrotta Ze1 = 10 kΩ, ikincisinde Ze2 = 30 kΩ''dur. Şebeke kaynaklı ortak mod akımı her elektrottan Icm = 8 nA akmaktadır. Kuvvetlendirici parametreleri: Rin = 1 MΩ, Ad = 1000.

**(a)** Ortak mod akımı her elektrotta hangi parazit gerilimi oluşturur? V1 ve V2''yi bulunuz.

**(b)** Diferansiyel kanalda oluşan hata gerilimini hesaplayınız ve bu hatanın CMRR tarafından bastırılıp bastırılamayacağını tartışınız.

**(c)** Kuvvetlendirici çıkışında 1 mV EKG sinyalinin büyütülmüş karşılığına göre hata payının yüzdesini bulunuz.

**(d)** Ze1 = Ze2 = 20 kΩ eşit olsaydı sorun çözülür müydü? Pratikte neden gerçekleştirilemeyeceğini açıklayınız.', '{}', '{}', '**(a)** Rin ≫ Ze varsayımıyla V = Icm · Ze:

V1 = 8 nA · 10 kΩ = **80 μV**, V2 = 8 nA · 30 kΩ = **240 μV**

---

**(b)** Vd,hata = V1 − V2 = **−160 μV**. Bu gerilim iki girişin **farkında** görünür; kuvvetlendirici onu gerçek işaret gibi büyütür. CMRR yalnız ortak bileşeni bastırdığı için bu hatayı **bastıramaz**.

---

**(c)** EKG çıkışı: 1000 · 1 mV = 1000 mV. Hata çıkışı: 1000 · 160 μV = 160 mV → **%16**, kabul edilemez.

---

**(d)** V1 = V2 olur ve Vd,hata = 0 çıkar. Ancak elektrot empedansı jel, ter, temas ve hareketle sürekli değişir; eşit tutmak zordur. Gerçek çözüm **yüksek Rin ve DRL devresidir**.', 3, 'Örnek Çözümü sunumu, 1. Elektrot Yüklemesi, 3. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-9', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Elektrot direnci Re = 10 kΩ, kuvvetlendirici giriş direnci Rin = 100 kΩ. Yükleme hatası yüzde kaçtır?', '{"blanks":1}', '{"blanks":[["9.09±0.05"]]}', 'ε = 10 / (10 + 100) = 0,0909 → %9,09. Aynı elektrotta Rin = 10 MΩ olsaydı hata %0,0999''a inerdi.

[[G-S4-10]]', 1, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-gerilim', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Kaynağı 2 mV olan bir EKG işareti Ze = 25 kΩ elektrotla, Rin = 475 kΩ girişli bir kuvvetlendiriciye bağlanıyor. Kuvvetlendiricinin girişinde kaç mV ölçülür?', '{"blanks":1}', '{"blanks":[["1.9±0.005"]]}', 'Vout = Vs · Rin / (Ze + Rin) = 2 · 475/500 = 1,9 mV. Kaybolan 0,1 mV elektrot üzerinde düşer: hata %5.', 2, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-rin', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Ze = 30 kΩ olan bir elektrotta yükleme hatasının en fazla %1 olması isteniyor. Rin en az kaç **MΩ** olmalıdır?', '{"blanks":1}', '{"blanks":[["2.97±0.035"]]}', '30 / (30 + Rin) ≤ 0,01 → Rin ≥ 30/0,01 − 30 = 2970 kΩ = 2,97 MΩ. Kısa yol: Rin ≥ 99 · Ze.', 2, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-ze-artar', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Rin = 1 MΩ sabitken jel kuruyor ve elektrot empedansı 20 kΩ''dan 250 kΩ''a çıkıyor. Yeni yükleme hatası yüzde kaçtır?', '{"blanks":1}', '{"blanks":[["20±0.1"]]}', 'ε = 250 / (250 + 1000) = 0,20 → %20. Başta %1,96 olan hata, elektrot kuruyunca 10 kat büyür. Yüksek Rin bu değişime karşı da pay bırakır.', 2, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-hedef', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Ders notuna göre kuvvetlendirici giriş empedansı için tipik hedefler hangisidir?', '{"choices":["EKG ≥ 10 MΩ, EEG ≥ 100 MΩ","EKG ≥ 100 MΩ, EEG ≥ 10 MΩ","EKG ≥ 10 kΩ, EEG ≥ 100 kΩ","EKG ≥ 1 MΩ, EEG ≥ 1 MΩ"]}', '{"index":0}', 'EEG işareti EKG''den çok daha küçüktür ve elektrot empedansı yüksek olabilir; bu yüzden hedef 10 kat daha yüksektir. Bu, genel tasarım hedefidir; Ze = 50 kΩ ve %0,5 hata gibi sayılar verildiğinde hesaplanan alt sınır yaklaşık 10 MΩ çıkar.', 1, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-ters', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Rin 10 katına çıkarıldığında yükleme hatası her zaman tam olarak 10 kat azalır.', '{}', '{"value":false}', 'Yanlış. ε = Ze/(Ze + Rin)''de payda Ze''yi de içerir. Ze = 20 kΩ''da Rin 100 kΩ''dan 1 MΩ''a çıkınca hata yaklaşık 8,5 kat azalır. Rin ≫ Ze oldukça oran 10''a yaklaşır.', 2, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-frekans', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Elektrot–deri arayüzünün eşdeğer devresinde frekans yükseldikçe empedans nasıl değişir?', '{"choices":["Azalır ve seri direnç değerine yaklaşır.","Artar ve sonsuza doğru gider.","Frekanstan bağımsız, sabit kalır.","Önce sıfıra iner, sonra hızla artar."]}', '{"index":0}', 'Arayüzdeki Cd ve Csc kapasitelerinin reaktansı yüksek frekansta küçülür ve paralel dirençleri kısa devre eder. Geriye seri Rjel + Rdoku kalır.', 2, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-yukleme-ehc', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Elektrot–elektrolit arayüzünde oluşan ve ölçüm sisteminde DC ofsete yol açabilen potansiyelin simgesi hangisidir?', '{"choices":["Ehc","Cd","Rsc","Vcm","Rjel"]}', '{"index":0}', 'Ehc yarı hücre potansiyelidir. İki elektrotun Ehc değerleri farklıysa aradaki fark diferansiyel DC ofset olarak kuvvetlendiriciye girer.', 1, 'Ders notu, 5-7. hafta · Elektrot yüklemesi ve giriş empedansı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-200', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'İki elektrotun empedansları arasında 20 kΩ fark var ve her ikisinden 10 nA ortak mod akımı akıyor. Diferansiyel hata kaç μV''tur?', '{"blanks":1}', '{"blanks":[["200"]]}', 'Vd,hata = Icm · (Ze1 − Ze2) = 10 nA · 20 kΩ = 200 μV. 1 mV''luk EKG''ye göre %20 eder.', 1, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-v1v2', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Ze1 = 15 kΩ, Ze2 = 40 kΩ, Icm = 6 nA. Parazit gerilimler V1 = ____ μV ve V2 = ____ μV, aralarındaki farkın büyüklüğü ____ μV olur.', '{"blanks":3}', '{"blanks":[["90"],["240"],["150"]]}', 'V1 = 6 nA · 15 kΩ = 90 μV; V2 = 6 nA · 40 kΩ = 240 μV; |V1 − V2| = 150 μV. nA · kΩ = μV olduğunu bilmek hesabı hızlandırır.', 2, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-yuzde', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Icm = 5 nA ve empedans farkı 12 kΩ. Oluşan hata, 0,5 mV''luk bir EKG işaretinin yüzde kaçıdır?', '{"blanks":1}', '{"blanks":[["12"]]}', '5 nA · 12 kΩ = 60 μV; 60 / 500 = 0,12 → %12. Kazanç ikisini de aynı oranda büyüttüğü için sonuç kazanca bağlı değildir.', 2, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-izin', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Icm = 10 nA iken 1 mV''luk EKG''de dengesizlik hatasının en fazla %1 olması isteniyor. İki elektrotun empedansları arasında en fazla kaç kΩ fark olabilir?', '{"blanks":1}', '{"blanks":[["1"]]}', 'İzin verilen hata 10 μV. ΔZ = 10 μV / 10 nA = 1 kΩ. Pratikte tutturması zor bir sınırdır; bu yüzden Icm''yi azaltan DRL kullanılır.', 3, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-cmrr', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Elektrot empedans dengesizliğinden doğan hata gerilimi, CMRR''si çok yüksek bir kuvvetlendirici seçilerek yok edilebilir.', '{}', '{"value":false}', 'Yanlış. Dengesizlik, ortak mod akımını iki giriş arasında bir **farka** çevirir. Kuvvetlendirici bunu işaretten ayıramaz ve Ad ile büyütür.', 2, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-denge-cozum', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Dengesizlik kaynaklı 50 Hz girişimini azaltmak için ders notunun önerdiği çözüm hangisidir?', '{"choices":["Yüksek Rin ve DRL devresi","Yalnızca daha yüksek kazanç","ADC''nin bit sayısını artırmak","Örnekleme hızını düşürmek"]}', '{"index":0}', 'Yüksek Rin elektrotlardan akan akımın etkisini, DRL ise ortak mod gerilimini kaynağında azaltır. Kazanç hatayı da işaret kadar büyütür.', 2, 'Ders notu, 5-7. hafta · Elektrot empedans dengesizliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-cmrr-1', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir enstrümantasyon kuvvetlendiricisinin (INA) diferansiyel kazancı Ad = 1000 ve CMRR = 80 dB olarak verilmiştir.

**(a)** CMRR tanımından hareketle ortak mod kazancı Acm''yi hesaplayınız.

**(b)** Vcm = 20 mV büyüklüğünde bir 50 Hz ortak mod gürültüsü uygulandığında, kuvvetlendirici çıkışında oluşan hata gerilimi kaç mV''tur? Bu değer klinik EKG kaydı için kabul edilebilir mi? (Vd = 1 mV)', '{}', '{}', 'Tanım: $\text{CMRR(dB)} = 20 \log_{10}(A_d / A_{cm})$

---

**(a)** 80 = 20 · log₁₀(1000/Acm) → log₁₀(1000/Acm) = 4 → 1000/Acm = 10 000 → **Acm = 0,1**

---

**(b)** Vout,hata = Acm · Vcm = 0,1 · 20 mV = **2 mV**

---

EKG çıkışı 1000 · 1 mV = 1 V. Hata, bunun **%0,2**''sidir. Soruda bir kabul sınırı verilmediği için karar toleransa bağlıdır; %0,2 küçük bir hatadır.', 1, 'Örnek Çözümü sunumu, 2. CMRR, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-cmrr-2', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir EKG sisteminde diferansiyel kazanç Ad = 500, 50 Hz şebeke kökenli ortak mod girişi Vcm = 50 mV''tur. Vd = 1 mV EKG sinyali için izin verilen maksimum ortak mod hatası, sinyal genliğinin en fazla %1''i olabilir.

**(a)** Bu toleransı sağlamak için kuvvetlendiricide izin verilen maksimum ortak mod kazancı Acm nedir?

**(b)** Bu Acm değerine karşılık gelen minimum CMRR değeri kaç dB''dir? Hesaplanan değeri standart EKG gereksinimi (≥ 80 dB) ile karşılaştırınız.', '{}', '{}', '**(a)** EKG çıkışı: 500 · 1 mV = 500 mV. İzin verilen hata: 500 · 0,01 = 5 mV.

---

5 mV = Acm · 50 mV → **Acm,max = 0,1**

---

**(b)** CMRR = 20 · log₁₀(500/0,1) = 20 · log₁₀(5000) = 20 · 3,699 = **73,98 dB**, yani en az yaklaşık 74 dB.

---

Standart hedef olan 80 dB bunun üzerindedir ve pay bırakır. EEG''de Vd = 50 μV olduğu için gereksinim çok daha sıkıdır.', 2, 'Örnek Çözümü sunumu, 2. CMRR, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-cmrr-3', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Bir EEG sistemi şu parametrelere sahiptir: diferansiyel kazanç Ad = 1000, CMRR = 100 dB, EEG sinyal genliği Vd = 50 μV, 50 Hz ortak mod paraziti Vcm = 100 mV.

**(a)** Kuvvetlendirici çıkışındaki EEG sinyali ve ortak mod hatasını bulunuz. Hata kabul edilebilir düzeyde midir?

**(b)** CMRR frekansla bozunarak 60 dB''e düşerse çıkıştaki hata ne olur? Bu durum EEG sinyali için ne anlam ifade eder?

**(c)** Girişe bağlı empedans dengesizliği Ze1 − Ze2 = 15 kΩ ve Icm = 10 nA ise ek diferansiyel hata kaç μV olur? Sistemin efektif CMRR''si nasıl değişir?', '{}', '{}', '**(a)** CMRR = 100 dB → oran 10⁵ → Acm = 1000/10⁵ = 0,01.

EEG çıkışı: 1000 · 50 μV = **50 mV**. Hata: 0,01 · 100 mV = **1 mV** → %2. Kabulü toleransa bağlıdır.

---

**(b)** CMRR = 60 dB → Acm = 1. Hata: 1 · 100 mV = **100 mV**. 50 mV''luk EEG''nin iki katı: işaret gürültüye gömülür.

---

**(c)** Vd,hata = 10 nA · 15 kΩ = **150 μV**: 50 μV''luk EEG''nin 3 katı.

---

Dengesizliğin sınırladığı efektif CMRR: 20 · log₁₀(100 mV / 150 μV) = 20 · log₁₀(667) ≈ **56 dB**. Kuvvetlendirici 100 dB olsa da sistem 56 dB gibi davranır. Yüksek Rin, dengeli elektrotlar ve ortak mod kontrolü bu yüzden önemlidir.', 3, 'Örnek Çözümü sunumu, 2. CMRR, 3. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-acm', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Ad = 1000 ve CMRR = 100 dB olan bir INA''nın ortak mod kazancı Acm kaçtır?', '{"blanks":1}', '{"blanks":[["0.01"]]}', '100 dB → 10⁵. Acm = 1000 / 100 000 = 0,01. Kısa yol: her 20 dB, oranda 10 kat demektir.

[[G-S4-11]]', 1, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-hata', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Ad = 200, CMRR = 80 dB, Vcm = 50 mV. Çıkıştaki ortak mod hatası kaç mV''tur?', '{"blanks":1}', '{"blanks":[["1"]]}', 'Acm = 200 / 10⁴ = 0,02. Hata = 0,02 · 50 = 1 mV.', 2, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-min', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Ad = 1000, Vd = 1 mV, Vcm = 100 mV. Ortak mod hatası çıkıştaki işaretin en fazla %1''i olsun. En az kaç dB CMRR gerekir?', '{"blanks":1}', '{"blanks":[["80±0.1"]]}', 'İşaret çıkışı 1000 mV, izin verilen hata 10 mV → Acm = 10/100 = 0,1. CMRR = 20 log₁₀(1000/0,1) = 20 · 4 = 80 dB.', 3, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-eeg-min', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Bir öncekine benzer bir tasarımda işaret **EEG**: Vd = 50 μV, Vcm = 50 mV, izin verilen hata işaretin %1''i. En az kaç dB CMRR gerekir?', '{"blanks":1}', '{"blanks":[["100±0.1"]]}', 'Girişe indirgenmiş izin: 50 μV · 0,01 = 0,5 μV. CMRR oranı = 50 mV / 0,5 μV = 10⁵ → 100 dB. Kazanç işin içine girmez; notta EEG için verilen ≥ 100 dB hedefi buradan anlaşılır.', 3, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-girise', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'CMRR = 100 dB ve Vcm = 10 mV iken girişe indirgenmiş ortak mod hatası kaç μV''tur?', '{"blanks":1}', '{"blanks":[["0.1"]]}', '10 mV / 10⁵ = 0,1 μV. Ad = 1000 ise çıkışta 100 μV görünür.', 2, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-vd-vcm', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'V₁ = 101 mV ve V₂ = 99 mV için diferansiyel gerilim Vd = ____ mV, ortak mod gerilimi Vcm = ____ mV olur.', '{"blanks":2}', '{"blanks":[["2"],["100"]]}', 'Vd = V₁ − V₂ = 2 mV; Vcm = (V₁ + V₂)/2 = 100 mV.', 1, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-dusus', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'CMRR frekansla 100 dB''den 80 dB''e düşerse çıkıştaki ortak mod hatası kaç katına çıkar?', '{"blanks":1}', '{"blanks":[["10"]]}', '20 dB fark, oranda 10¹ = 10 kat demektir. Veri sayfasında CMRR''nin hangi frekansta verildiğine bu yüzden bakılır.', 2, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-cmrr-efektif', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Vcm = 100 mV iken empedans dengesizliği girişte 100 μV fark oluşturuyor. Dengesizliğin sınırladığı efektif CMRR kaç dB''dir?', '{"blanks":1}', '{"blanks":[["60±0.1"]]}', '20 log₁₀(100 mV / 0,1 mV) = 20 · 3 = 60 dB. INA''nın kendi CMRR''si 120 dB olsa bile sistem bunu aşamaz.', 3, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-drl', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'DRL (sağ bacak sürücü) devresinin görevi nedir?', '{"choices":["Ortak mod gerilimini geri beslemeyle azaltmak","EKG işaretinin genliğini iki katına çıkarmak","ADC''nin örnekleme hızını artırmak","Hastayı şebekeden galvanik olarak ayırmak"]}', '{"index":0}', 'DRL, (V₁ + V₂)/2''yi algılar, tersleyip akım sınırlamasından geçirerek vücuda geri verir. Hasta akımı ve çevrim kararlılığı birlikte denetlenmelidir.', 1, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-notch-doyum', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Kuvvetlendirici 50 Hz girişimi yüzünden doyuma girdiyse, sonradan uygulanan bir çentik filtre kaybolan işareti geri getirir.', '{}', '{"value":false}', 'Yanlış. Doyumda tepeler kırpılır ve bilgi kaybolur. Çentik filtre bunu geri alamaz, üstelik yararlı EKG bileşenlerini de etkileyebilir.', 2, 'Ders notu, 5-7. hafta · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-ina-1', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'Üç op-amp enstrümantasyon kuvvetlendiricisi devresinde direnç değerleri şu şekilde seçilmiştir: R = 10 kΩ, RG = 4 kΩ, R4 = R3 = 10 kΩ.

**(a)** Bu değerlerle devrenin toplam diferansiyel kazancı G nedir? R4 = R3 koşulunun kazanca nasıl yansıdığını açıklayınız.

**(b)** Giriş gerilim farkı V1 − V2 = 2,5 mV ise çıkış gerilimi Vout kaç mV''tur?', '{}', '{}', 'Bağıntı: $G = \left(1 + \dfrac{2R}{R_G}\right) \dfrac{R_4}{R_3}$

---

**(a)** R4 = R3 olduğundan ikinci kademenin kazancı 1''dir; fark alır ama büyütmez.

G = 1 + (2 · 10)/4 = 1 + 5 = **6**

---

**(b)** Vout = G · (V1 − V2) = 6 · 2,5 mV = **15 mV**', 1, 'Örnek Çözümü sunumu, 3. INA Kazancı, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-ina-2', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'INA128 entegresi kullanılmaktadır (G = 1 + 50 kΩ/RG). EKG sinyali Vd = 1 mV olup kullanılan ADC''nin giriş aralığı ±2 V''tur.

**(a)** ADC girişini neredeyse tam doldurmak (±2 V) için gereken ideal kazanç G nedir?

**(b)** Bu kazancı sağlayan teorik RG değerini hesaplayınız.

**(c)** E24 standart direnç dizisinden 100 Ω seçilirse gerçek kazanç nedir ve hedeften sapma yüzde kaçtır?', '{}', '{}', '**(a)** G = 2000 mV / 1 mV = **2000**. Bu ideal tam ölçek hedefidir; pratikte ofset ve doyum için pay bırakılır.

---

**(b)** 2000 = 1 + 50 000/RG → RG = 50 000/1999 ≈ **25,01 Ω**

---

**(c)** G = 1 + 50 000/100 = **501**

---

Sapma = (501 − 2000)/2000 = **−%74,95**. 100 Ω hedef kazancı karşılamaz. Ders: seçilen standart direncin verdiği **gerçek** kazancı her zaman yeniden hesapla.', 2, 'Örnek Çözümü sunumu, 3. INA Kazancı, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-11', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Üç op-amplı INA''da R = 10 kΩ, RG = 2 kΩ, R4/R3 = 1. Giriş farkı 2 mV ise çıkış (VREF''e göre) kaç mV''tur?', '{"blanks":1}', '{"blanks":[["22"]]}', 'G = 1 + 20/2 = 11; 11 · 2 = 22 mV.', 1, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-r4r3', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'R = 25 kΩ, RG = 1 kΩ, R4 = 20 kΩ, R3 = 10 kΩ olan üç op-amplı INA''nın toplam kazancı kaçtır?', '{"blanks":1}', '{"blanks":[["102"]]}', '(1 + 50/1) · (20/10) = 51 · 2 = 102. R4 ≠ R3 olunca ikinci kademe de büyütür.', 2, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-rg', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'INA128 (G = 1 + 50 kΩ/RG) ile G = 101 elde etmek için RG kaç Ω olmalıdır?', '{"blanks":1}', '{"blanks":[["500"]]}', 'RG = 50 000 / (101 − 1) = 500 Ω. Formülde G''den 1 çıkarmayı unutma.', 2, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-gercek', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'INA128 ile G = 500 hedefleniyor ama RG = 120 Ω takılıyor. Gerçek kazanç yaklaşık kaçtır?', '{"blanks":1}', '{"blanks":[["417.7±1"]]}', 'G = 1 + 50 000/120 ≈ 417,7. Hedeften yaklaşık %16,5 düşüktür; hedef için RG ≈ 100,2 Ω gerekir.', 2, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-ad620', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'AD620''de kazanç formülünün katsayısı 50 kΩ değil 49,4 kΩ''dur. RG aynıyken AD620''nin kazancı INA128''e göre nasıldır?', '{"choices":["Biraz daha küçüktür","Biraz daha büyüktür","Tam olarak aynıdır","Yaklaşık iki katıdır"]}', '{"index":0}', 'G = 1 + 49,4 kΩ/RG. Pay küçüldüğü için kazanç yaklaşık %1 düşer. Entegre değiştirilirse RG yeniden hesaplanır.', 2, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ina-tek-direnc', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'RG küçültüldüğünde üç op-amplı INA''nın kazancı artar.', '{}', '{"value":true}', 'Doğru. G = 1 + 2R/RG; RG paydadadır. RG hiç takılmazsa (açık devre) kazanç 1 olur.', 1, 'Ders notu, 5-7. hafta · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ofset-101', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', '1 mV EKG tepesi 100 mV diferansiyel DC ofsetin üstünde. Kazanç G = 1000 doğrudan uygulansa ideal doğrusal çıkış kaç volt olurdu?', '{"blanks":1}', '{"blanks":[["101"]]}', '(100 + 1) mV · 1000 = 101 V. Besleme birkaç volt olduğundan kuvvetlendirici doyuma girer ve EKG görünmez.

[[G-S4-13]]', 1, 'Ders notu, 5-7. hafta · DC ofset, doyum ve kazanç yerleşimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ofset-gmax', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Çıkışı en fazla ±4 V olabilen bir ilk kademede giriş 1 mV EKG + 199 mV ofset. Doyuma girmeden kullanılabilecek en büyük kazanç kaçtır?', '{"blanks":1}', '{"blanks":[["20"]]}', 'G · 200 mV ≤ 4 V → G ≤ 20. Kalan kazanç, DC ofset yüksek geçiren filtreyle kesildikten **sonra** verilir.', 2, 'Ders notu, 5-7. hafta · DC ofset, doyum ve kazanç yerleşimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ofset-sira', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Biyopotansiyel ön uçta doğru kademe sırası hangisidir?', '{"choices":["Düşük kazançlı INA → HPF → yüksek kazanç","Yüksek kazançlı INA → HPF → düşük kazanç","HPF → ADC → düşük kazançlı INA","Yüksek kazanç → ADC → HPF"]}', '{"index":0}', 'Önce ofsetin doyurmayacağı küçük bir kazanç, sonra DC''yi kesen HPF, en son asıl kazanç. Buna kazanç yerleşimi denir.', 2, 'Ders notu, 5-7. hafta · DC ofset, doyum ve kazanç yerleşimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-ofset-toplam', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'İlk kademe G1 = 10, HPF''den sonraki kademe G2 = 100 ise toplam kazanç kaçtır?', '{"blanks":1}', '{"blanks":[["1000"]]}', 'G = G1 · G2 = 1000. Toplam kazanç aynıdır; fark, ofsetin yalnız ilk 10 kat büyütülmesidir.', 1, 'Ders notu, 5-7. hafta · DC ofset, doyum ve kazanç yerleşimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-gurultu-isil', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', '300 K''de 10 kΩ''luk bir direncin 100 Hz gürültü bant genişliğindeki (ENBW) ısıl gürültüsü kaç μV RMS''tir? ($k = 1{,}38 \times 10^{-23}$ J/K)', '{"blanks":1}', '{"blanks":[["0.129±0.003"]]}', '√(4kTRB) = √(4 · 1,38×10⁻²³ · 300 · 10⁴ · 100) = √(1,656×10⁻¹⁴) ≈ 1,29×10⁻⁷ V = 0,129 μV.', 3, 'Ders notu, 5-7. hafta · Isıl gürültü ve artefakt', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-gurultu-r4', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Aynı sıcaklık ve bantta kaynak direnci 10 kΩ''dan 40 kΩ''a çıkarsa ısıl gürültü gerilimi kaç katına çıkar?', '{"blanks":1}', '{"blanks":[["2"]]}', 'Gürültü √R ile orantılıdır: √4 = 2.', 2, 'Ders notu, 5-7. hafta · Isıl gürültü ve artefakt', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-artefakt', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Aşağıdakilerden hangisi elektronik gürültü değil **artefakttır**?', '{"choices":["Elektrotun hareketle kayması","Direncin ısıl gürültüsü","Kuvvetlendiricinin 1/f gürültüsü","Op-amp''ın giriş gürültüsü"]}', '{"index":0}', 'Artefakt hedef dışı hareket ya da temas etkisidir. Diğerleri devrenin kendi gürültüsüdür.', 1, 'Ders notu, 5-7. hafta · Isıl gürültü ve artefakt', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-rc-fc', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'R = 10 kΩ, C = 100 nF olan RC alçak geçiren filtrenin kesim frekansı kaç Hz''dir?', '{"blanks":1}', '{"blanks":[["159.15±1"]]}', 'τ = RC = 1 ms; fc = 1/(2πRC) = 159,15 Hz. EKG''nin 150 Hz üst sınırına yakın bir seçimdir.', 1, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-rc-c', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'R = 10 kΩ ile fc = 40 Hz olan bir RC alçak geçiren filtre için C kaç nF olmalıdır?', '{"blanks":1}', '{"blanks":[["397.9±3"]]}', 'C = 1/(2π · 10⁴ · 40) = 3,98×10⁻⁷ F ≈ 398 nF. fc, 159 Hz''den yaklaşık 4 kat düşük; C de yaklaşık 4 kat büyüktür.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-rc-kesim', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Birinci dereceden RC alçak geçiren filtrede tam kesim frekansında kazanç ve faz nedir?', '{"choices":["−3 dB ve −45°","0 dB ve 0°","−20 dB ve −90°","−6 dB ve −45°","−3 dB ve −90°"]}', '{"index":0}', 'fc''de |H| = 1/√2 ≈ 0,707 → −3,01 dB; faz −45°. Yüksek frekansta eğim −20 dB/dekad, faz −90°''ye yaklaşır.', 1, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-rc-dekad', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'fc = 159 Hz olan birinci dereceden alçak geçiren filtrede 15,9 kHz''deki zayıflatma yaklaşık kaç dB''dir? (pozitif sayı yaz)', '{"blanks":1}', '{"blanks":[["40±0.5"]]}', '15,9 kHz, fc''nin 100 katı: iki dekad. 2 · 20 dB = 40 dB.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-hpf-fc', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'EKG taban kayması için C = 1 μF ve R = 3,3 MΩ ile yüksek geçiren filtre kuruluyor. fc kaç Hz''dir?', '{"blanks":1}', '{"blanks":[["0.0482±0.001"]]}', 'τ = 3,3 s; fc = 1/(2π · 3,3) = 0,0482 Hz: tanısal EKG''nin 0,05 Hz alt sınırına uygundur.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-hpf-solunum', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', '0,048 Hz kesimli yüksek geçiren filtre, 0,2 Hz''lik solunum artefaktını bütünüyle giderir.', '{}', '{"value":false}', 'Yanlış. 0,2 Hz''de |H| ≈ 0,972: artefaktın %97''si geçer. Kesimi yükseltmek ise ST bölümünü bozabilir.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-notch-q', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'f₀ = 50 Hz, Q = 25 olan çentik filtrenin −3 dB bant genişliği kaç Hz''dir?', '{"blanks":1}', '{"blanks":[["2"]]}', 'BW = f₀/Q = 2 Hz; sınırlar yaklaşık 49 ve 51 Hz.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-notch-dar', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Çentik filtrenin Q değeri çok büyütülürse ne olur?', '{"choices":["Çentik daralır, çınlama artar.","Çentik genişler, çınlama azalır.","Merkez frekansı 100 Hz''e kayar.","Filtre alçak geçirene dönüşür."]}', '{"index":0}', 'Dar çentik EKG''ye az dokunur ama şebeke frekansı biraz kayarsa ıskalar ve geçici olaylardan sonra çınlar.', 2, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-bant-emg', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', '5-7. hafta notundaki tabloya göre yüzey EMG için örnek ölçüm bandı hangisidir?', '{"choices":["20–500 Hz","0,05–150 Hz","0,5–100 Hz","0,1–100 Hz","20–2000 Hz"]}', '{"index":0}', 'Sırasıyla: EMG 20–500, EKG 0,05–150, EEG 0,5–100, EOG 0,1–100, PCG 20–2000 Hz. Alt sınırın 20 Hz olması hareket artefaktını azaltır.', 1, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-analog-dijital', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Sayısal filtre, örnekleme sırasında oluşan aliasing''i ve analog kırpılmayı geri alamaz.', '{}', '{"value":true}', 'Doğru. Bu yüzden bant sınırlama ve doyumdan korunma ADC''den **önce**, analog tarafta yapılır.', 1, 'Ders notu, 5-7. hafta · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-c-alias', 'tip-elektronigi', 'te-u4', 4, 'yaz', 'original', 'xₐ(t) = 3 cos(100πt) analog sinyali verilmiştir.

**a)** Örtüşmeyi engelleyecek en düşük örnekleme frekansı nedir?

**b)** Fₛ = 200 Hz ile örneklenirse elde edilecek ayrık sinyal nedir?

**c)** Fₛ = 75 Hz ile örneklenirse elde edilecek ayrık sinyal nedir?

**d)** Fₛ = 75 Hz''de elde edilen ayrık sinyal analoğa dönüştürülürse hangi sinyal elde edilir?', '{}', '{}', '**a)** 2πF = 100π → F = 50 Hz → Fₛ,min = 2 · 50 = **100 Hz**

---

**b)** f = F/Fₛ = 50/200 = 1/4 → **x(n) = 3 cos(πn/2)**

---

**c)** f = 50/75 = 2/3 → x(n) = 3 cos(4πn/3) = 3 cos(2πn − 2πn/3) = **3 cos(2πn/3)**

---

**d)** f = 1/3 → F = 75/3 = 25 Hz → **yₐ(t) = 3 cos(50πt)**

Fₛ = 75 Hz, 100 Hz''in altında olduğu için 50 Hz''lik işaret kaybolmuş, yerine 25 Hz''lik sahte bir işaret gelmiştir.', 2, 'Ders notu, 5-7. hafta · Örnek: Aliasing Hesabı, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-alias-f', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'xₐ(t) = 5 cos(240πt) işareti için Nyquist hızı kaç Hz''dir?', '{"blanks":1}', '{"blanks":[["240"]]}', '2πF = 240π → F = 120 Hz; Nyquist hızı 2F = 240 Hz.', 1, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-alias-100', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', '100 Hz''lik bir işaret 150 örnek/s ile örnekleniyor. Kayıtta kaç Hz''lik bir işaret gibi görünür?', '{"blanks":1}', '{"blanks":[["50"]]}', '|100 − 150| = 50 Hz. Nyquist frekansı 75 Hz olduğu için 100 Hz sığmaz ve katlanır; üstelik şebeke girişimiyle karışır.

[[G-S4-12]]', 2, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-alias-80', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'xₐ(t) = 2 cos(160πt) işareti Fₛ = 100 Hz ile örneklenip yeniden analoğa çevriliyor. Elde edilen işaretin frekansı kaç Hz''dir?', '{"blanks":1}', '{"blanks":[["20"]]}', 'F = 80 Hz > 50 Hz: örtüşme var. |80 − 100| = 20 Hz → 2 cos(40πt).', 2, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-alias-ayrik', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'xₐ(t) = 3 cos(100πt), Fₛ = 400 Hz ile örneklenirse ayrık işaret hangisidir?', '{"choices":["3 cos(πn/4)","3 cos(πn/2)","3 cos(πn/8)","3 cos(4πn)","3 cos(2πn/3)"]}', '{"index":0}', 'f = 50/400 = 1/8 → 3 cos(2πn/8) = 3 cos(πn/4).', 2, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-alias-geri', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Aliasing''e karşı doğru önlem hangisidir?', '{"choices":["ADC''den önce analog alçak geçiren filtre","ADC''den sonra sayısal alçak geçiren filtre","ADC''nin bit sayısını artırmak","Kayıttan sonra örnek sayısını çoğaltmak"]}', '{"index":0}', 'Katlanan bileşen gerçek işaretle aynı örnekleri verir; ayırt etmek artık mümkün değildir. Önlem örneklemeden önce alınır.', 1, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-nyquist-eeg', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Üst sınırı 150 Hz olan bir EEG içeriği için 256 örnek/s yeterlidir.', '{}', '{"value":false}', 'Yanlış. 256/2 = 128 Hz < 150 Hz. Nottaki örnek 512 örnek/s kullanır (Nyquist frekansı 256 Hz).', 2, 'Ders notu, 5-7. hafta · Örnekleme teoremi ve aliasing', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-adc-adim', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', 'Giriş aralığı −2 V ile +2 V olan 12 bitlik ADC''nin adım büyüklüğü (a = (Vmax − Vmin)/2ⁿ) kaç mV''tur?', '{"blanks":1}', '{"blanks":[["0.977±0.002"]]}', '4 V / 4096 = 0,977 mV. Bipolar aralıkta açıklığın 2 V değil 4 V olduğuna dikkat et.', 1, 'Ders notu, 5-7. hafta · Kuantalama ve kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-adc-bit', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', '5 V açıklıklı bir ADC''de adımın 1 mV''tan küçük olması için en az kaç bit gerekir?', '{"blanks":1}', '{"blanks":[["13"]]}', '2ⁿ > 5000. 2¹² = 4096 yetmez, 2¹³ = 8192 yeter: 13 bit (adım ≈ 0,61 mV).', 2, 'Ders notu, 5-7. hafta · Kuantalama ve kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-adc-kisim', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Ders notuna göre ADC''nin üç ana kısmı hangi sırayla çalışır?', '{"choices":["Örnekleme, nicemleme, kodlama","Nicemleme, örnekleme, kodlama","Kodlama, örnekleme, nicemleme","Örnekleme, kodlama, nicemleme"]}', '{"index":0}', 'Önce zaman ayrıklaştırılır, sonra genlik basamaklara yuvarlanır, en son her basamağa ikili kod verilir.', 1, 'Ders notu, 5-7. hafta · Kuantalama ve kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-izolasyon', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Veri hattına dijital izolatör koymak, hasta güvenliği için tek başına yeterlidir.', '{}', '{"value":false}', 'Yanlış. Güç beslemesi, referans (toprak) ve kaçak yollar da ayrılmalıdır; hepsi birlikte değerlendirilir.', 2, 'Ders notu, 5-7. hafta · Hasta tarafı ve izolasyon sınırı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-izolasyon-ref', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Nottaki blok şemada galvanik izolasyon sınırının hasta tarafında hangisi **bulunmaz**?', '{"choices":["Harici MCU ve ekran","INA","Analog filtre","ADC","Giriş koruma"]}', '{"index":0}', 'Hasta tarafı: elektrot, koruma, INA, filtre, ADC ve izolatörün bir yüzü. MCU ve ekran harici taraftadır; iki tarafın toprakları (GNDhasta, GNDharici) ayrıdır.', 2, 'Ders notu, 5-7. hafta · Hasta tarafı ve izolasyon sınırı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-c-kalibrasyon', 'tip-elektronigi', 'te-u5', 5, 'yaz', 'original', '[[G-S5-1]]

25 mm/s → 1 mm = 40 ms, 5 mm = 200 ms. 10 mm/mV → 1 mm = 0,10 mV, 5 mm = 0,50 mV.

RR uzaklığı 20 mm, R yüksekliği 8 mm. RR, kalp hızı ve R genliği nedir?', '{}', '{}', '**RR:** 20 mm · 40 ms = **800 ms = 0,8 s**

---

**Kalp hızı:** HR = 1500/Nküçük = 1500/20 = **75 atım/dk**. Aynı sonuç 300/Nbüyük = 300/4 = 75 ya da 60/0,8 = 75 ile de bulunur.

---

**R genliği:** 8 mm · 0,10 mV = **0,8 mV**

> **Not:** Sunumda bu sorunun çözümü verilmemiştir; çözüm bizimdir.', 1, 'Ders notu, 8-9. hafta · Sınıf uygulaması, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-c-derivasyon', 'tip-elektronigi', 'te-u5', 5, 'yaz', 'original', 'RA = −0,3 mV, LA = +0,2 mV, LL = +0,9 mV.

Aynı ölçüm anında DI, DII ve DIII değerlerini hesaplayın. DII = DI + DIII bağıntısını sayısal olarak sınayın.', '{}', '{}', 'DI = LA − RA = 0,2 − (−0,3) = **+0,5 mV**

---

DII = LL − RA = 0,9 − (−0,3) = **+1,2 mV**

---

DIII = LL − LA = 0,9 − 0,2 = **+0,7 mV**

---

Sınama: DI + DIII = 0,5 + 0,7 = 1,2 mV = DII ✓

> **Not:** Sunumda bu sorunun çözümü verilmemiştir; çözüm bizimdir.', 1, 'Ders notu, 8-9. hafta · Sınıf uygulaması, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-c-ornekleme', 'tip-elektronigi', 'te-u5', 5, 'yaz', 'original', 'Korunacak bant 0,05–150 Hz. Seçenekler 200, 300, 500 ve 1000 örnek/s.

Hangi seçeneklerde gerçek analog filtreye geçiş alanı kalır?', '{}', '{}', 'Ölçüt: Nyquist frekansı fₛ/2, 150 Hz''den **belirgin biçimde** büyük olmalı.

---

- 200 → 100 Hz: 150 Hz''in altında, aliasing olur ✗
- 300 → 150 Hz: tam sınırda, geçiş alanı sıfır; sonsuz dik bir filtre gerekirdi ✗
- 500 → 250 Hz: 150–250 Hz arası geçiş alanı ✓
- 1000 → 500 Hz: 150–500 Hz arası, daha rahat ✓

---

Cevap: **500 ve 1000 örnek/s**. 500''de filtre daha dik olmalı, 1000''de veri iki katına çıkar.

> **Not:** Sunumda bu sorunun çözümü verilmemiştir; çözüm bizimdir.', 2, 'Ders notu, 8-9. hafta · Sınıf uygulaması, 3. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-c-adc', 'tip-elektronigi', 'te-u5', 5, 'yaz', 'original', 'EKG 1 mV tepe. ADC 12 bit, 0–3,3 V. Toplam analog kazanç 100. Diferansiyel DC ofset yönetilmiş, çıkış uygun referans çevresinde merkezlenmiştir.

ADC adımını, çıkış tepesini, tepeye karşılık gelen adımı ve girişe indirgenmiş adımı bulun.', '{}', '{}', '**ADC adımı:** q = 3,3 V / 4096 = **0,806 mV**

---

**Çıkış tepesi:** 1 mV · 100 = **100 mV**

---

**Tepeye karşılık gelen adım:** 100 / 0,806 ≈ **124 adım**. Kazanç olmasaydı yalnız 1,24 adım olurdu.

---

**Girişe indirgenmiş adım:** 0,806 mV / 100 = **8,06 μV**

> **Not:** Sunumda bu sorunun çözümü verilmemiştir; çözüm bizimdir.', 2, 'Ders notu, 8-9. hafta · Sınıf uygulaması, 4. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-kal-100', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '[[G-S5-2]]

Kağıt hızı 25 mm/s, duyarlık 10 mm/mV. RR uzaklığı 15 mm, R yüksekliği 12 mm. Kalp hızı ____ atım/dk, R genliği ____ mV''tur.', '{"blanks":2}', '{"blanks":[["100"],["1.2"]]}', 'HR = 1500/15 = 100 atım/dk (RR = 15 · 40 ms = 0,6 s). R = 12 · 0,1 = 1,2 mV.', 1, 'Ders notu, 8-9. hafta · EKG kağıdı, kalibrasyon ve kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-kal-buyuk', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '25 mm/s hızında iki R tepesi arasında 5 büyük kare var. Kalp hızı kaç atım/dk''dır?', '{"blanks":1}', '{"blanks":[["60"]]}', '300/5 = 60. Bir büyük kare 0,2 s''dir: 5 · 0,2 = 1 s.', 1, 'Ders notu, 8-9. hafta · EKG kağıdı, kalibrasyon ve kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-kal-50', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Kağıt hızı yanlışlıkla **50 mm/s**''ye alınmış. RR uzaklığı 40 mm ölçülüyor. Gerçek kalp hızı kaç atım/dk''dır?', '{"blanks":1}', '{"blanks":[["75"]]}', 'RR = 40/50 = 0,8 s → 60/0,8 = 75. 1500/N formülü yalnız 25 mm/s içindir; burada kullanılsa 37,5 çıkardı.', 3, 'Ders notu, 8-9. hafta · EKG kağıdı, kalibrasyon ve kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-kal-qrs', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '25 mm/s hızında QRS genişliği 2,5 mm ölçülüyor. QRS süresi kaç ms''dir?', '{"blanks":1}', '{"blanks":[["100"]]}', '2,5 · 40 ms = 100 ms.', 1, 'Ders notu, 8-9. hafta · EKG kağıdı, kalibrasyon ve kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-kal-darbe', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Kayıttaki 1 mV''luk kalibrasyon darbesi 5 mm yüksekliğinde. R tepesi 6 mm ise R genliği kaç mV''tur?', '{"choices":["1,2 mV","0,6 mV","0,3 mV","6 mV","3 mV"]}', '{"index":0}', 'Duyarlık bu kayıtta 5 mm/mV: 6/5 = 1,2 mV. Genlik okumadan önce kalibrasyon darbesine bakılır.', 2, 'Ders notu, 8-9. hafta · EKG kağıdı, kalibrasyon ve kalp hızı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-hesap', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'RA = −0,2 mV, LA = +0,1 mV, LL = +0,6 mV. DI = ____ mV, DII = ____ mV, DIII = ____ mV.', '{"blanks":3}', '{"blanks":[["0.3"],["0.8"],["0.5"]]}', 'DI = LA − RA = 0,3; DII = LL − RA = 0,8; DIII = LL − LA = 0,5. Sınama: 0,3 + 0,5 = 0,8.

[[G-S5-11]]', 1, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-eksik', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Aynı anda DI = +0,4 mV ve DII = +0,9 mV ölçülüyor. DIII kaç mV''tur?', '{"blanks":1}', '{"blanks":[["0.5"]]}', 'DII = DI + DIII → DIII = 0,9 − 0,4 = 0,5 mV. Cihaz bu yüzden bazı derivasyonları ölçmez, hesaplar.', 2, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-negatif', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'RA = +0,1 mV, LA = +0,5 mV, LL = +0,2 mV ise DIII kaç mV''tur?', '{"blanks":1}', '{"blanks":[["-0.3"]]}', 'DIII = LL − LA = 0,2 − 0,5 = −0,3 mV. Negatif sonuç hata değildir: vektörün DIII yönündeki izdüşümü negatiftir. Kontrol: DI = 0,4, DII = 0,1 = 0,4 + (−0,3).', 2, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-wct', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'RA = −0,3 mV, LA = +0,2 mV, LL = +0,9 mV ve V4 göğüs elektrotu +1,0 mV. Wilson merkezi terminali ____ mV, V4 derivasyonu yaklaşık ____ mV olur.', '{"blanks":2}', '{"blanks":[["0.267±0.004"],["0.733±0.005"]]}', 'WCT = (−0,3 + 0,2 + 0,9)/3 = 0,267 mV. V4 = 1,0 − 0,267 = 0,733 mV.', 2, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-on', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', '12 derivasyonlu EKG''de kaç fiziksel elektrot kullanılır?', '{"choices":["10","12","6","8","9"]}', '{"index":0}', '3 ekstremite + 6 göğüs + 1 sağ bacak = 10. Derivasyon bir elektrot değil, tanımlı yönde bir potansiyel **farkıdır**; bu yüzden 10 temastan 12 iz çıkar.', 1, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-bagimsiz', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'İdeal modelde 12 derivasyonun kaç tanesi birbirinden bağımsız farktır?', '{"blanks":1}', '{"blanks":[["8"]]}', 'DI, DII ve V1–V6. DIII, aVR, aVL ve aVF bunlardan cebirle türetilir. 8 kanallı AFE''lerin (ADS1298) 12 iz verebilmesinin nedeni budur.', 3, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-der-aci', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Frontal düzlemde DI, DII ve DIII eksenlerinin açıları sırasıyla nedir?', '{"choices":["0°, +60°, +120°","0°, +120°, +60°","+60°, 0°, +120°","−30°, +60°, +90°","0°, +90°, +180°"]}', '{"index":0}', 'DI yatay (sağ koldan sol kola), DII +60°, DIII +120° yönündedir. Oklar eksi uçtan artı uca gider.', 1, 'Ders notu, 8-9. hafta · Elektrot, derivasyon ve Einthoven üçgeni', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-vek-60', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Kalp vektörünün büyüklüğü 1,6 mV ve DI eksenine göre açısı 60°. DI''de görülen gerilim (V ≈ |M| cos θ) kaç mV''tur?', '{"blanks":1}', '{"blanks":[["0.8"]]}', '1,6 · cos 60° = 1,6 · 0,5 = 0,8 mV. Bu vektör DII eksenine (60°) paraleldir ve DII''de tam 1,6 mV görünür.', 2, 'Ders notu, 8-9. hafta · Kalbin elektriksel vektörü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-vek-sifir', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Kalp vektörü bir derivasyon eksenine dik ise o derivasyonda ne görülür?', '{"choices":["Yaklaşık sıfır gerilim","En büyük pozitif tepe","En büyük negatif tepe","İki katına çıkmış genlik"]}', '{"index":0}', 'cos 90° = 0. Aynı kalp aktivitesi bir derivasyonda büyük, başka birinde neredeyse düz görünebilir; çok derivasyon bu yüzden kullanılır.', 1, 'Ders notu, 8-9. hafta · Kalbin elektriksel vektörü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-vek-fark', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Pozitif elektrot +0,55 mV, negatif elektrot −0,25 mV''ta. Diferansiyel ölçüm v = φ₊ − φ₋ kaç mV verir?', '{"blanks":1}', '{"blanks":[["0.8"]]}', '0,55 − (−0,25) = 0,80 mV. Eksi işaretin çıkarılmasıyla toplama dönüştüğüne dikkat et.', 1, 'Ders notu, 8-9. hafta · Kalbin elektriksel vektörü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hucre-sira', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Kalp kasında olayların doğru sırası hangisidir?', '{"choices":["Elektriksel uyarı, Ca²⁺ artışı, kasılma","Kasılma, Ca²⁺ artışı, elektriksel uyarı","Ca²⁺ artışı, kasılma, elektriksel uyarı","Elektriksel uyarı, kasılma, Ca²⁺ artışı"]}', '{"index":0}', 'Kasılma elektriksel olayın **ardından** gelir. EKG kasılmayı değil, onu tetikleyen elektriksel aktiviteyi gösterir.', 1, 'Ders notu, 8-9. hafta · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hucre-vm', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'Membran gerilimi Vₘ = Viç − Vdış olarak tanımlanır ve depolarizasyonda yükselir.', '{}', '{"value":true}', 'Doğru. Dinlenimde içerisi dışarıya göre eksidir (yaklaşık −90 mV); depolarizasyonda Na⁺ (SA düğümde Ca²⁺) girişiyle Vₘ yükselir, repolarizasyonda K⁺ çıkışıyla geri döner.', 1, 'Ders notu, 8-9. hafta · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hucre-sa', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'SA düğüm hücresinin aksiyon potansiyelini ventrikül hücresininkinden ayıran özellik hangisidir?', '{"choices":["Kendiliğinden, yavaşça eşiğe yükselmesi","Daha uzun ve belirgin bir platosu olması","Dinlenim geriliminin daha negatif olması","Hızlı Na⁺ yükselişiyle başlaması"]}', '{"index":0}', 'SA düğümün sabit bir dinlenim gerilimi yoktur; spontan yükselip kendi kendini uyarır ve kalbin ritmini belirler. Plato ve hızlı Na⁺ yükselişi ventrikül hücresine özgüdür.', 2, 'Ders notu, 8-9. hafta · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-iletim', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Kalbin elektriksel iletim sırası hangisidir?', '{"choices":["SA düğüm, AV düğüm, His demeti, dallar, Purkinje","AV düğüm, SA düğüm, His demeti, Purkinje, dallar","SA düğüm, His demeti, AV düğüm, dallar, Purkinje","Purkinje, dallar, His demeti, AV düğüm, SA düğüm"]}', '{"index":0}', 'Uyarı SA düğümde başlar, atriyumlara yayılır, AV düğümde gecikir, sonra ventriküllere hızla dağılır.

[[G-S5-10]]', 1, 'Ders notu, 8-9. hafta · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-av-gecikme', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'AV düğümün iletimi geciktirmesi ne işe yarar?', '{"choices":["Atriyal kasılmanın ventrikül dolumuna katkı vermesine","Ventriküllerin atriyumlardan önce kasılmasına","QRS kompleksinin daha geniş görünmesine","T dalgasının P dalgasıyla örtüşmesine"]}', '{"index":0}', 'Atriyumlar kasılıp kanı ventriküllere göndermek için zaman bulur. Bu gecikme EKG''de PR aralığının içindedir.', 2, 'Ders notu, 8-9. hafta · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-dalga-qt', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', '8-9. hafta notuna göre QT aralığı nereden nereye ölçülür?', '{"choices":["QRS başlangıcından T sonuna","QRS başlangıcından T tepesine","J noktasından T başlangıcına","P başlangıcından T sonuna","R tepesinden T tepesine"]}', '{"index":0}', 'QT, ventrikülün aktivasyonunu ve repolarizasyonunu kapsar.', 1, 'Ders notu, 8-9. hafta · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-dalga-st', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'ST bölümü boyunca ventriküllerin durumu nedir?', '{"choices":["Bütünüyle depolarizedir","Bütünüyle dinlenimdedir","Depolarizasyon yeni başlar","Atriyumlar uyarılmaktadır"]}', '{"index":0}', 'J noktasından T başlangıcına kadar ventrikül hücreleri aksiyon potansiyelinin platosundadır; aralarında gerilim farkı az olduğundan iz neredeyse düzdür.', 2, 'Ders notu, 8-9. hafta · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-dalga-bant', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', '8-9. hafta notunda erişkin **tanısal** EKG ve **ritim izleme** için verilen örnek bantlar hangisidir?', '{"choices":["0,05–150 Hz ve 0,5–40 Hz","0,5–40 Hz ve 0,05–150 Hz","0,05–40 Hz ve 0,5–150 Hz","20–500 Hz ve 0,5–100 Hz"]}', '{"index":0}', 'Tanıda ST gibi yavaş ve QRS gibi hızlı ayrıntılar korunur: geniş bant. Ritimde R tepelerini görmek yeter: dar bant, daha az artefakt.', 1, 'Ders notu, 8-9. hafta · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-orn-gecis', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Korunacak bandın üst sınırı 150 Hz, örnekleme hızı 800 örnek/s. Nyquist frekansına kadar analog filtreye kaç Hz''lik geçiş alanı kalır?', '{"blanks":1}', '{"blanks":[["250"]]}', 'fₛ/2 = 400 Hz; 400 − 150 = 250 Hz.', 2, 'Ders notu, 8-9. hafta · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-orn-ritim', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Ritim izlemede korunacak bant 0,5–40 Hz. Aşağıdaki hızlardan hangisinde analog filtreye geçiş alanı **kalmaz**?', '{"choices":["80 örnek/s","125 örnek/s","250 örnek/s","500 örnek/s"]}', '{"index":0}', '80/2 = 40 Hz: tam sınırda, geçiş alanı sıfır. 125 örnek/s''de 62,5 − 40 = 22,5 Hz kalır.', 2, 'Ders notu, 8-9. hafta · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-orn-qrs', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', '360 örnek/s ile alınmış bir EKG''yi sonradan 500 örnek/s''ye interpole etmek yeni fizyolojik bilgi ekler.', '{}', '{"value":false}', 'Yanlış. Eğri daha pürüzsüz görünür ama ara değerler eldeki örneklerden hesaplanır; kaybolan yüksek frekanslar geri gelmez.', 2, 'Ders notu, 8-9. hafta · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-orn-ts', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '250 örnek/s ile kaydedilen bir EKG''de 100 ms süren QRS boyunca kaç örnek aralığı bulunur?', '{"blanks":1}', '{"blanks":[["25"]]}', 'Tₛ = 1/250 = 4 ms; 100/4 = 25. 50 örnek/s olsaydı yalnız 5 aralık olurdu ve R tepesi kaçabilirdi.', 1, 'Ders notu, 8-9. hafta · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-16', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'EKG 2 mV tepe, kazanç 200, ADC 10 bit ve 0–3,3 V. ADC adımı ____ mV, çıkış tepesi ____ mV, tepe yaklaşık ____ adıma karşılık gelir.', '{"blanks":3}', '{"blanks":[["3.22±0.01"],["400"],["124±0.6"]]}', 'q = 3300/1024 = 3,22 mV; 2 · 200 = 400 mV; 400/3,22 ≈ 124 adım.', 2, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-girise', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '12 bit, 0–3,3 V ADC''de kazanç 500 ise girişe indirgenmiş adım kaç μV''tur?', '{"blanks":1}', '{"blanks":[["1.61±0.01"]]}', '0,806 mV / 500 = 1,61 μV. Kazanç arttıkça girişte ayırt edilen adım küçülür, ama ofset ve doyum payı da azalır.', 2, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-kod', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'VFS = 8 V ve N = 3 bit olan ideal ADC''ye 5,3 V uygulanıyor. Çıkış kodu nedir?', '{"choices":["101","100","110","011","111"]}', '{"index":0}', 'q = 8/8 = 1 V. 5,3 V, 5–6 V aralığındadır: seviye 5 → 101. Temsil değeri aralığın ortası 5,5 V''tur.', 2, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-8bit', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '1 mV''luk EKG, kazanç olmadan 0–3,3 V aralıklı 8 bitlik ADC''ye verilirse kaç adıma karşılık gelir?', '{"blanks":1}', '{"blanks":[["0.0776±0.001"]]}', 'q = 3300/256 = 12,89 mV; 1/12,89 ≈ 0,078 adım. İşaret bir adımı bile doldurmaz, kayıtta hiç görünmez.', 2, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-enob', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'SINAD = 74 dB ölçülen bir ADC''nin etkin bit sayısı (ENOB) kaçtır?', '{"blanks":1}', '{"blanks":[["12±0.02"]]}', 'ENOB = (74 − 1,76)/6,02 = 12,0. Nottaki örnekte 86 dB → yaklaşık 14 bit. Nominal "24 bit" yalnız kod genişliğidir.', 2, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-rms', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Adımı q = 0,806 mV olan ideal ADC''de kuantalama hatasının RMS değeri kaç mV''tur?', '{"blanks":1}', '{"blanks":[["0.233±0.003"]]}', 'q/√12 = 0,806/3,464 = 0,233 mV. En büyük hata ise ±q/2 = ±0,403 mV''tur.', 3, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-adc-iki-eksen', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Örnekleme ve kuantalama sırasıyla neyi ayrıklaştırır?', '{"choices":["Zamanı ve genliği","Genliği ve zamanı","Frekansı ve fazı","Zamanı ve frekansı"]}', '{"index":0}', 'fₛ zaman adımını, bit sayısı N genlik adımını belirler. Biri yetersizken diğerini artırmak sorunu çözmez.', 1, 'Ders notu, 8-9. hafta · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-kademe', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '1 mV EKG + 100 mV diferansiyel DC ofset önce ×10 kazançtan geçiyor; ofset giderildikten sonra ×100 uygulanıyor. İlk kademe çıkışında tepe ____ V, son çıkışta EKG tepesi ____ V olur.', '{"blanks":2}', '{"blanks":[["1.01"],["1"]]}', '101 mV · 10 = 1,01 V (doyum yok). Ofset gidince 10 mV''luk EKG kalır; · 100 = 1 V.', 2, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-kademe2', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '0,5 mV EKG + 150 mV diferansiyel DC ofset, ×12 kazançlı bir ilk kademeye giriyor. Çıkış tepesi kaç V''tur?', '{"blanks":1}', '{"blanks":[["1.806±0.006"]]}', '150,5 mV · 12 = 1,806 V. Bunun yalnız 6 mV''u EKG''dir; geri kalanı ofsettir.', 2, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-ofset-ortak', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'Diferansiyel DC ofset, ortak mod gerilimi gibi iki girişte birlikte değiştiği için yüksek CMRR ile bastırılır.', '{}', '{"value":false}', 'Yanlış. Diferansiyel ofset iki girişin **farkına** eklenir ve işaretle birlikte büyütülür. Çare düşük ilk kazanç ve yüksek geçiren filtredir.', 2, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-zincir', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Bütünleşik EKG ölçüm zincirinde analog filtrenin yeri neresidir?', '{"choices":["INA/PGA ile ADC arasında","ADC ile işlemci arasında","Elektrot ile koruma arasında","İşlemci ile kayıt arasında"]}', '{"index":0}', 'Bant dışı girişim örneklemeden önce bastırılmalıdır. Sıra: elektrot, koruma, INA/PGA, analog filtre, ADC, sayısal işleme, kayıt.', 1, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-batarya', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'Cihazın pille çalışması hasta güvenliğini tek başına garanti etmez.', '{}', '{"value":true}', 'Doğru. Şarj, USB bağlantısı ve izolasyon bariyerinin kapasitansı kaçak akım yolu oluşturabilir.', 2, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-onuc-ads', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Notta örnek verilen ADS1298 için hangisi doğrudur?', '{"choices":["8 eşzamanlı kanallı, 24 bit ΔΣ ADC''li EKG ön ucudur.","Tek kanallı, 8 bitlik genel amaçlı bir ADC''dir.","Yalnız optik nabız ölçen bir PPG sensörüdür.","Şebeke geriliminden hasta tarafını besleyen DC/DC''dir."]}', '{"index":0}', 'PGA, ADC, Wilson terminali ve RLD sürücüsü tek yongadadır. 8 kanal, 8 bağımsız derivasyon farkına yeter.', 2, 'Ders notu, 8-9. hafta · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hiz-ornek', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'fₛ = 500 Hz. Ardışık R tepeleri n₁ = 120 ve n₂ = 520. örneklerde. RR = ____ s, kalp hızı = ____ atım/dk.', '{"blanks":2}', '{"blanks":[["0.8"],["75"]]}', 'RR = (520 − 120)/500 = 0,8 s; HR = 60/0,8 = 75.', 1, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hiz-360', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'MIT-BIH kaydında (360 örnek/s) ardışık R tepeleri 77. ve 370. örneklerde. Kalp hızı yaklaşık kaç atım/dk''dır?', '{"blanks":1}', '{"blanks":[["73.7±0.5"]]}', 'RR = 293/360 = 0,814 s; 60/0,814 ≈ 73,7. Örnekleme hızını 500 almak sık yapılan hatadır.', 2, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-rmssd', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Ardışık NN aralıkları 800, 830, 790 ms. RMSSD kaç ms''dir?', '{"blanks":1}', '{"blanks":[["35.4±0.2"]]}', 'Farklar +30 ve −40. Kareleri 900 ve 1600, ortalaması 1250, karekökü ≈ 35,4 ms.', 3, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-hrv', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'SDNN neyi ölçer?', '{"choices":["NN aralıklarının standart sapmasını","Ardışık NN farklarının RMS değerini","R tepelerinin ortalama genliğini","QRS sürelerinin toplamını"]}', '{"index":0}', 'SDNN toplam değişkenliği, RMSSD ise atımdan atıma olan değişkenliği anlatır.', 2, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-pan', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Pan–Tompkins QRS tespit zincirinin doğru sırası hangisidir?', '{"choices":["Bant geçiren, türev, kare alma, integrasyon, eşik","Türev, eşik, bant geçiren, kare alma, integrasyon","Kare alma, bant geçiren, eşik, türev, integrasyon","Eşik, integrasyon, kare alma, türev, bant geçiren"]}', '{"index":0}', 'Bant QRS''i öne çıkarır, türev dik eğimi bulur, kare alma hepsini pozitif yapar, pencere integrasyonu enerjiyi toplar, uyarlamalı eşik karar verir.', 2, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-st-hpf', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Taban kaymasını azaltmak için yüksek geçiren filtrenin kesimi 0,05 Hz''den 1 Hz''e çıkarılırsa ne riski doğar?', '{"choices":["ST bölümü bozulabilir.","QRS tamamen silinir.","50 Hz girişimi artar.","Aliasing ortaya çıkar."]}', '{"index":0}', 'ST yavaş değişir, yani düşük frekans içerir. Yüksek kesim onu kaydırır ve yanlış yorum doğurabilir; tanısal EKG''de 0,05 Hz bu yüzden kullanılır.', 2, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-artefakt-kaynak', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Kayıtta 0,3 Hz''lik yavaş bir dalgalanma görülüyor. En olası kaynak hangisidir?', '{"choices":["Solunuma bağlı taban kayması","Şebeke girişimi","Kas aktivitesi","Kuantalama hatası"]}', '{"index":0}', '0,3 Hz dakikada 18 soluğa karşılık gelir. Şebeke 50 Hz''de, kas geniş bantta ve daha yüksek frekanslardadır.', 1, 'Ders notu, 8-9. hafta · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-sis-holter', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Günde bir iki kez, kısa süreli çarpıntı yaşayan bir hastada hangi sistem daha uygundur?', '{"choices":["Holter","Klinik 12 derivasyonlu EKG","Yalnız nabız sayan PPG bileklik","Tek atımlık kalibrasyon kaydı"]}', '{"index":0}', 'Klinik EKG çok yönlü ama birkaç saniyeliktir; seyrek olayı kaçırır. Holter saatler, günler boyunca kaydeder.', 1, 'Ders notu, 8-9. hafta · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-sis-saat', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Akıllı saatte EKG almak için neden karşı elin parmağı kurma koluna konur?', '{"choices":["İki kol arasındaki farkı ölçmek için","Optik sensörü karartmak için","Saatin pilini şarj etmek için","Wilson terminalini kurmak için"]}', '{"index":0}', 'Arka elektrot bir bilekte, kurma kolu karşı elde: iki temas arasında DI benzeri tek bir iz oluşur.', 2, 'Ders notu, 8-9. hafta · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-sis-ppg', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'Akıllı saatin PPG sensörü ile EKG uygulaması aynı fiziksel büyüklüğü ölçer.', '{}', '{"value":false}', 'Yanlış. PPG ışıkla periferik kan hacmi değişimini, EKG ise elektriksel gerilim farkını ölçer.', 1, 'Ders notu, 8-9. hafta · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-sis-tek', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'Akıllı saatin tek derivasyonlu kaydı, 12 derivasyonlu EKG''nin uzamsal bilgisinin yerini tutmaz.', '{}', '{"value":true}', 'Doğru. Tek eksen ritim hakkında bilgi verir; kalbin farklı bölgelerini görmek için farklı yönlerden bakan derivasyonlar gerekir.', 2, 'Ders notu, 8-9. hafta · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u2-f-protez', 'tip-elektronigi', 'te-u2', 2, 'mcq', 'derived', 'Kol protezinin, kullanıcının kasını kasmasıyla açılıp kapanması isteniyor. Denetim sinyali olarak hangisi kullanılır?', '{"choices":["EMG","EEG","EKG","PPG","EOG"]}', '{"index":0}', '**EMG** iskelet kasının elektriksel aktivitesidir; kas kasılınca büyür. Bu yüzden protez kontrolünde ve rehabilitasyon robotlarında kullanılır.', 1, 'Final çalışma notu, bölüm 1.4 · EMG''nin özellikleri ve kaydı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-ppg-bant', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'PPG sinyalinin nabızla değişen (AC) bileşeni yaklaşık hangi frekans bandındadır?', '{"choices":["0,5–4 Hz","0,05–150 Hz","20–500 Hz","50–150 Hz","0,5–70 Hz"]}', '{"index":0}', 'Bu bileşen kalp atımıyla aynı hızda değişir. 0,5 Hz dakikada 30, 4 Hz dakikada 240 atımdır; nabız bu aralığa sığar. DC bileşen ise doku, kemik ve venöz kandan gelir.', 2, 'Final çalışma notu, bölüm 1.2 · Optik sensörler: PPG ve pulse oksimetre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-model', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Gerçek bir sensörün çıkışı $y = Sx + b + n + \delta_L + \delta_T + \delta_H + \delta_D$ ile modelleniyor. $\delta_D$ neyi gösterir?', '{"choices":["Kaymayı","Hassasiyeti","Nem etkisini","Sıcaklık etkisini","Doğrusalsızlığı"]}', '{"index":0}', '$\delta_D$ **drift**, yani giriş sabitken çıkışın zamanla kaymasıdır. $S$ hassasiyet, $b$ sıfır noktası kayması, $n$ gürültü, $\delta_L$ doğrusalsızlık, $\delta_T$ sıcaklık, $\delta_H$ nem etkisidir.', 2, 'Final çalışma notu, bölüm 3.1 · Doğruluk, kesinlik, çözünürlük, doğrusallık, histerezis ve drift', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-pt100', 'tip-elektronigi', 'te-u3', 3, 'num', 'derived', 'Pt100 sensöründe 0 °C''deki direnç $R_0 = 100\ \Omega$, sıcaklık katsayısı $\alpha = 3{,}85 \times 10^{-3}$ /°C''dir. Sensör 40 °C''de kaç Ω gösterir?', '{"blanks":1}', '{"blanks":[["115.4±0.1"]]}', '$R(T) = R_0(1 + \alpha T)$

---

$R = 100 \cdot (1 + 0{,}00385 \cdot 40) = 100 \cdot 1{,}154 =$ **115,4 Ω**', 2, 'Final çalışma notu, bölüm 3.3 · Sıcaklık sensörleri: termistör ve RTD', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-pt100-ters', 'tip-elektronigi', 'te-u3', 3, 'num', 'derived', '$R_0 = 100\ \Omega$ ve $\alpha = 3{,}85 \times 10^{-3}$ /°C olan bir Pt100''ün direnci 107,7 Ω ölçülüyor. Sıcaklık kaç °C''dir?', '{"blanks":1}', '{"blanks":[["20±0.1"]]}', '$R(T) = R_0(1 + \alpha T)$ bağıntısından $T = \dfrac{R/R_0 - 1}{\alpha}$

---

$T = 0{,}077 / 0{,}00385 =$ **20 °C**', 3, 'Final çalışma notu, bölüm 3.3 · Sıcaklık sensörleri: termistör ve RTD', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-kopru', 'tip-elektronigi', 'te-u3', 3, 'num', 'derived', 'Tek kolunda strain gauge bulunan bir Wheatstone köprüsü 5 V ile besleniyor. $\Delta R/R = 0{,}002$ olduğunda çıkış yaklaşık kaç mV olur?', '{"blanks":1}', '{"blanks":[["2.5±0.01"]]}', '$V_o \approx \dfrac{V_{exc}}{4} \cdot \dfrac{\Delta R}{R}$

---

$V_o = 1{,}25 \cdot 0{,}002 = 0{,}0025$ V = **2,5 mV**', 2, 'Final çalışma notu, bölüm 3.4 · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-kopru-tam', 'tip-elektronigi', 'te-u3', 3, 'num', 'derived', '5 V ile beslenen bir Wheatstone köprüsünün dört kolu da aktif: ikisi gerilmeye, ikisi sıkışmaya doğru yerleştirilmiş. Her kolda $\Delta R/R$ büyüklüğü 0,002 ise çıkış kaç mV olur?', '{"blanks":1}', '{"blanks":[["10±0.05"]]}', 'Tek aktif kolda çıkış $\dfrac{5}{4} \cdot 0{,}002 = 2{,}5$ mV olurdu. Doğru yerleştirilmiş dört aktif kol hassasiyeti **4 katına** çıkarır: $4 \cdot 2{,}5 =$ **10 mV**.', 3, 'Final çalışma notu, bölüm 3.4 · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-kopru-yon', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Wheatstone köprüsünün dört koluna da aktif strain gauge takmak, gauge''ler hangi yönde zorlanırsa zorlansın hassasiyeti dört katına çıkarır.', '{}', '{"value":false}', 'Yanlış. İki kol **gerilmeli**, iki kol **sıkışmalı** ve karşılıklı doğru yerlerde olmalıdır. Dördü de aynı yönde aynı miktarda değişirse etkiler birbirini götürür ve köprü dengede kalır.', 2, 'Final çalışma notu, bölüm 3.4 · Rezistif sensörler, strain gauge ve Wheatstone köprüsü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-god', 'tip-elektronigi', 'te-u3', 3, 'mcq', 'derived', 'Elektrokimyasal glukoz sensöründe glukozu seçici olarak tepkimeye sokan enzim hangisidir?', '{"choices":["Glukoz oksidaz","Hemoglobin","Amilaz","Lipaz","Pepsin"]}', '{"index":0}', '**Glukoz oksidaz (GOD)** glukozun oksidasyonunu hızlandırır. Oluşan ürünlerin elektrottaki tepkimesi bir akım üretir.', 1, 'Final çalışma notu, bölüm 3.8 · Elektrokimyasal biyosensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u3-f-god-akim', 'tip-elektronigi', 'te-u3', 3, 'tf', 'derived', 'Elektrokimyasal glukoz sensöründe ölçülen akım, glukoz konsantrasyonuyla orantılıdır.', '{}', '{"value":true}', 'Doğru. Glukoz arttıkça enzim tepkimesi ve onunla birlikte akım artar; konsantrasyon bu akımdan bulunur.', 1, 'Final çalışma notu, bölüm 3.8 · Elektrokimyasal biyosensörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-cmrr-eeg', 'tip-elektronigi', 'te-u4', 4, 'num', 'derived', '50 µV''luk bir EEG ölçülürken elektrotlarda $V_{cm} = 1{,}5$ V, 50 Hz ortak mod gerilimi var. Çıkıştaki 50 Hz bileşeninin EEG''nin %1''ini geçmemesi için CMRR en az yaklaşık kaç dB olmalıdır?', '{"blanks":1}', '{"blanks":[["130±1"]]}', 'Girişe indirgenmiş izin verilen hata: 50 µV''un %1''i = 0,5 µV

---

Gereken oran: $1{,}5\ \text{V} / 0{,}5\ \mu\text{V} = 3 \times 10^6$

---

$20\log_{10}(3 \times 10^6) \approx 129{,}5$, yani yaklaşık **130 dB**. Kazanç hem sinyali hem hatayı büyüttüğü için sonucu değiştirmez.', 3, 'Final çalışma notu, bölüm 5.2 · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-cmrr-acm', 'tip-elektronigi', 'te-u4', 4, 'tf', 'derived', 'Bir kuvvetlendiricinin yalnızca CMRR değeri (dB) biliniyorsa ortak mod kazancı $A_{cm}$ hesaplanabilir.', '{}', '{"value":false}', 'Yanlış. $A_{cm} = A_d / \text{CMRR}$ olduğundan diferansiyel kazanç $A_d$ de bilinmelidir. CMRR yalnızca iki kazancın **oranıdır**.', 2, 'Final çalışma notu, bölüm 5.2 · Ortak mod baskılama (CMRR) ve DRL', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-ina-e24', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'INA128 ($G = 1 + 50\ \text{k}\Omega / R_G$) ile 1 mV tepe sinyal, giriş aralığı ±2 V olan ADC''ye verilecek. Teorik $R_G$ 25,01 Ω çıkıyor. E24 dizisindeki 24 Ω ve 27 Ω''dan hangisi, neden seçilir?', '{"choices":["27 Ω; çıkış yaklaşık 1,85 V olur, sınır aşılmaz","24 Ω; çıkış yaklaşık 1,85 V olur, sınır aşılmaz","24 Ω; kazanç 2000''e daha yakın, sınır aşılmaz","27 Ω; kazanç 2000''den büyük olur, sinyal güçlenir"]}', '{"index":0}', '24 Ω ile $G \approx 2084$ olur ve 1 mV tepe yaklaşık 2,084 V''a çıkar: ±2 V **aşılır**, tepe kırpılır.

---

27 Ω ile $G \approx 1853$ ve çıkış yaklaşık **1,853 V** olur. 24 Ω hedefe daha yakındır (+%4,2''ye karşı −%7,4) ama önemli olan sınırı aşmamaktır.', 3, 'Final çalışma notu, bölüm 6.2 · Enstrümantasyon kuvvetlendiricisi kazancı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-bpf', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Tanısal EKG için 0,05–150 Hz bant geçiren filtre RC devrelerle nasıl kurulur?', '{"choices":["0,05 Hz HPF ile 150 Hz LPF seri bağlanır","0,05 Hz LPF ile 150 Hz HPF seri bağlanır","0,05 Hz ve 150 Hz iki LPF seri bağlanır","150 Hz merkezli bir çentik filtre kullanılır"]}', '{"index":0}', 'HPF 0,05 Hz''in **altını**, LPF 150 Hz''in **üstünü** zayıflatır; arada kalan bant geçer. Yerleri değişirse iki filtre birlikte neredeyse her şeyi keser.', 1, 'Final çalışma notu, bölüm 7 · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-lpf50', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Kesim frekansı 150 Hz olan birinci dereceden bir LPF, 50 Hz şebeke girişimini nasıl etkiler?', '{"choices":["Yaklaşık %95''ini geçirir","Yaklaşık %70''ini geçirir","Yaklaşık %33''ünü geçirir","Tamamen bastırır"]}', '{"index":0}', '$|H| = \dfrac{1}{\sqrt{1 + (50/150)^2}} \approx 0{,}949$. 50 Hz geçirme bandının **içindedir**, yani neredeyse olduğu gibi geçer. Şebeke girişimi çentik filtre ve DRL ile azaltılır.', 2, 'Final çalışma notu, bölüm 7 · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u4-f-fir', 'tip-elektronigi', 'te-u4', 4, 'mcq', 'derived', 'Hangisi dijital filtrenin analog filtreye göre üstünlüğüdür?', '{"choices":["FIR yapısıyla tam doğrusal faz elde edilebilmesi","ADC''den önce aliasing''i önleyebilmesi","Kırpılmış sinyali geri getirebilmesi","İşlemci gücü gerektirmemesi"]}', '{"index":0}', 'Doğrusal fazda bütün frekanslar aynı süre gecikir, dalga biçimi bozulmaz; **FIR** filtre bunu sağlayabilir. Ayrıca katsayılar yazılımla değişir. Aliasing''i önlemek ise ADC''den önceki **analog** filtrenin işidir.', 2, 'Final çalışma notu, bölüm 7 · RC, bant geçiren ve çentik filtreler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-sa60', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'SA düğüm hücresinin gerilimi yaklaşık hangi değerden kendiliğinden yükselmeye başlar?', '{"choices":["−60 mV","−90 mV","0 mV","+30 mV","−120 mV"]}', '{"index":0}', 'SA düğümü yaklaşık **−60 mV**''tan yavaşça eşiğe yükselir. −90 mV, ventrikül hücresinin dinlenim gerilimidir.', 2, 'Final çalışma notu, bölüm 2.1–2.2 · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-plato', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Ventrikül hücresinin aksiyon potansiyelindeki uzun platoda hangi iyonun akımı rol oynar?', '{"choices":["Ca²⁺","Cl⁻","Mg²⁺","H⁺"]}', '{"index":0}', 'Hızlı yükselişi Na⁺ girişi, platoyu **Ca²⁺ akımları**, repolarizasyonu K⁺ çıkışı oluşturur.', 2, 'Final çalışma notu, bölüm 2.1–2.2 · Kardiyak aksiyon potansiyeli ve iletim sistemi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-qrs-sinir', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Normal bir EKG''de QRS süresi hangi sınırın altındadır?', '{"choices":["120 ms","40 ms","200 ms","350 ms","440 ms"]}', '{"index":0}', 'Normal QRS **120 ms''den kısadır**. 200 ms PR aralığının, 440 ms QT aralığının üst sınırıdır.', 1, 'Final çalışma notu, bölüm 2.5 · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-qt-sinir', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Final çalışma notuna göre 350–440 ms hangi EKG süresinin normal aralığıdır?', '{"choices":["QT aralığı","PR aralığı","QRS süresi","ST segmenti","RR aralığı"]}', '{"index":0}', '**QT**, ventrikülün depolarizasyonunu ve repolarizasyonunu birlikte kapsadığı için uzundur. PR 120–200 ms, QRS < 120 ms, ST 80–120 ms, RR 600–1000 ms''dir.', 1, 'Final çalışma notu, bölüm 2.5 · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-rr-sinir', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', 'Normal RR aralığı 600–1000 ms''dir. Bu sınırlar hangi kalp hızlarına karşılık gelir?

1. boşluk: 1000 ms için atım/dk

2. boşluk: 600 ms için atım/dk', '{"blanks":2}', '{"blanks":[["60"],["100"]]}', '$HR = 60/RR$ (RR saniye): $60/1 =$ **60** ve $60/0{,}6 =$ **100** atım/dk. RR uzadıkça kalp yavaşlar.', 2, 'Final çalışma notu, bölüm 2.5 · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-anormal', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Bir kayıtta şu süreler ölçülüyor. Hangisi normal sınırların **dışındadır**?', '{"choices":["QRS = 150 ms","PR = 160 ms","QT = 400 ms","ST = 100 ms","RR = 800 ms"]}', '{"index":0}', 'QRS 120 ms''den kısa olmalıdır; **150 ms** ventrikül aktivasyonunun geciktiğini gösterir. Öteki değerler sınırların içindedir: PR 120–200, QT 350–440, ST 80–120, RR 600–1000 ms.', 2, 'Final çalışma notu, bölüm 2.5 · EKG aralıkları ve bandı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-qrs50', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'EKG 50 örnek/s ile kaydedilirse QRS kompleksi neden kötü temsil edilir?', '{"choices":["Keskin kenarlarındaki yüksek frekanslar kaybolur","Genliği ADC''nin giriş aralığını aşar","Elektrot empedansı bu hızda yükselir","Kuantalama adımı bu hızda büyür"]}', '{"index":0}', '50 örnek/s ile yalnızca 25 Hz''in altı temsil edilir ve örnekler 20 ms arayla alınır; 80–120 ms süren QRS''e **4–6 örnek** düşer. Örnekleme hızı genliği ya da kuantalama adımını değiştirmez.', 2, 'Final çalışma notu, bölüm 8.4 · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-hiz-sec', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Final çalışma notunda tanısal kayıt örneği olarak verilen örnekleme hızı hangisidir?', '{"choices":["500 örnek/s","250 örnek/s","100 örnek/s","50 örnek/s"]}', '{"index":0}', '50 yetersiz, 100 sınırlı ritim izleme, 250 genel izleme için kabul edilebilir, **500** ise ayrıntılı morfoloji için verilir. 150 Hz bant için Nyquist sınırı 300''dür; 500, filtreye geçiş payı bırakır.', 1, 'Final çalışma notu, bölüm 8.4 · EKG''de örnekleme hızı ve analog filtre', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-adim16', 'tip-elektronigi', 'te-u5', 5, 'num', 'derived', '1 mV''luk EKG, **kazanç uygulanmadan** 0–3,3 V aralıklı 16 bit ADC''ye verilirse yaklaşık kaç adımla temsil edilir?', '{"blanks":1}', '{"blanks":[["19.9±0.2"]]}', '$q = 3{,}3 / 2^{16} \approx 50{,}4\ \mu\text{V}$

---

$1000 / 50{,}4 \approx$ **19,9 adım**. Aynı koşulda 12 bitte 1,24, 24 bitte yaklaşık 5084 adım olur.', 2, 'Final çalışma notu, bölüm 9.3 · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-adim8', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', '3,3 V aralıklı 8 bit ADC, kazanç uygulanmamış 1 mV''luk EKG''yi en az bir adımla gösterebilir.', '{}', '{"value":false}', 'Yanlış. $q = 3{,}3/256 \approx 12{,}9$ mV''tur; 1 mV yalnızca **0,078 adım** eder, yani kaybolur. Bu yüzden ADC''den önce kazanç gerekir.', 2, 'Final çalışma notu, bölüm 9.3 · ADC çözünürlüğü, kazanç ve ENOB', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-ads-izolasyon', 'tip-elektronigi', 'te-u5', 5, 'tf', 'derived', 'ADS1298 kullanılan bir EKG cihazında galvanik izolasyon yonganın içinde bulunduğu için ayrıca sağlanmasına gerek yoktur.', '{}', '{"value":false}', 'Yanlış. ADS1298 galvanik izolasyon **içermez**. Veri için izolasyon bariyeri, besleme için izole DC/DC dönüştürücü dışarıdan eklenir.', 2, 'Final çalışma notu, bölüm 10.2 · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-ads-mux', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'ADS1298''de sekiz kanalın **aynı anda** örneklenebilmesini sağlayan nedir?', '{"choices":["Her kanalın kendi ADC''sinin olması","MUX''un kanalları hızla taraması","SPI hattının hızlı olması","Kazancın programlanabilmesi"]}', '{"index":0}', 'Her kanalda **ayrı bir 24 bit ΔΣ ADC** vardır. Buradaki MUX yalnızca kanalın giriş kaynağını seçer; kanalları sırayla tek bir ADC''ye bağlamaz.', 3, 'Final çalışma notu, bölüm 10.2 · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-ads-spi', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'ADS1298''den veri okumak ve ayarlarını yazmak için hangi arayüz kullanılır?', '{"choices":["SPI","HDMI","USB","Bluetooth","Ethernet"]}', '{"index":0}', 'ADS1298 mikrodenetleyiciyle **SPI** üzerinden haberleşir: hem örnekler okunur hem de kazanç gibi ayarlar yazılır.', 1, 'Final çalışma notu, bölüm 10.2 · EKG ön ucu, ofset ve hasta güvenliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-derin', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'EKG''den otomatik aritmi tespitinde kullanılan derin öğrenme yöntemi hangisidir?', '{"choices":["CNN","SDNN","RMSSD","SINAD","CMRR"]}', '{"index":0}', '**CNN**, RNN ve Transformer derin öğrenme mimarileridir; genellikle MIT-BIH veri setiyle karşılaştırılır. SDNN ve RMSSD kalp hızı değişkenliği ölçüsüdür; adları benzer ama sinir ağı değildir.', 1, 'Final çalışma notu, bölüm 11.4 · Artefaktlar, QRS tespiti ve HRV', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-yama', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Hastanın ritmi, az kanallı bir cihazla **günler ya da haftalar** boyunca kesintisiz izlenecek. En uygun sistem hangisidir?', '{"choices":["Yama EKG","Klinik EKG","Akıllı saat","Pulse oksimetre"]}', '{"index":0}', '**Yama (patch) EKG** göğse yapışır ve günler, haftalar boyunca kaydeder; bu yüzden enerji tüketimi ve temasın sürekliliği kritiktir. Klinik EKG kısa sürer, akıllı saat yaklaşık 30 saniye kaydeder.', 2, 'Final çalışma notu, bölüm 2.10 · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('te-u5-f-saat30', 'tip-elektronigi', 'te-u5', 5, 'mcq', 'derived', 'Akıllı saatle alınan tek derivasyonlu EKG kaydı yaklaşık ne kadar sürer?', '{"choices":["30 saniye","1 saniye","30 dakika","24 saat"]}', '{"index":0}', 'Kişi iki temas noktasına dokunduğu sürece, yaklaşık **30 saniye** kayıt alınır. Hızlı tarama içindir; seyrek ritim bozukluklarını kaçırabilir.', 1, 'Final çalışma notu, bölüm 2.10 · Klinik EKG, Holter ve akıllı saat', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-tanim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-tanim';
UPDATE questions SET kavram = 'u1-tanim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-gelisim';
UPDATE questions SET kavram = 'u1-tanim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-disiplin';
UPDATE questions SET kavram = 'u1-sinyal', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sinyal-tanim';
UPDATE questions SET kavram = 'u1-sinyal', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-biosignal';
UPDATE questions SET kavram = 'u1-sinyal', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-kaynak';
UPDATE questions SET kavram = 'u1-sinif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u1-sinif-ppg';
UPDATE questions SET kavram = 'u1-sinif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sinif-basinc';
UPDATE questions SET kavram = 'u1-sinif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-biyoelektrik';
UPDATE questions SET kavram = 'u1-sinif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sinif-sensor';
UPDATE questions SET kavram = 'u1-genlik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u1-genlik-eeg';
UPDATE questions SET kavram = 'u1-genlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-genlik-ekg-frekans';
UPDATE questions SET kavram = 'u1-genlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-genlik-emg';
UPDATE questions SET kavram = 'u1-genlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-genlik-tasarim';
UPDATE questions SET kavram = 'u1-measurand', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-measurand-tanim';
UPDATE questions SET kavram = 'u1-measurand', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u1-measurand-ekg';
UPDATE questions SET kavram = 'u1-measurand', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-measurand-glikoz';
UPDATE questions SET kavram = 'u1-sistem', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sistem-cevre';
UPDATE questions SET kavram = 'u1-sistem', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sistem-insan';
UPDATE questions SET kavram = 'u1-sistem', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sistem-arayuz';
UPDATE questions SET kavram = 'u1-zincir', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u1-zincir-sira';
UPDATE questions SET kavram = 'u1-zincir', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u1-elektrot';
UPDATE questions SET kavram = 'u1-zincir', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-sensor-donusturucu';
UPDATE questions SET kavram = 'u1-zincir', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-termistor';
UPDATE questions SET kavram = 'u1-kosullama', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-afe';
UPDATE questions SET kavram = 'u1-kosullama', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-kosullama-temel';
UPDATE questions SET kavram = 'u1-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-daq';
UPDATE questions SET kavram = 'u1-adc', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-kuantalama';
UPDATE questions SET kavram = 'u1-adc', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-nyquist';
UPDATE questions SET kavram = 'u1-adc', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-aliasing';
UPDATE questions SET kavram = 'u1-adc', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-filtre-egim';
UPDATE questions SET kavram = 'u1-ornek', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-hr';
UPDATE questions SET kavram = 'u1-ornek', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-hr-ters';
UPDATE questions SET kavram = 'u1-ornek', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-ppg-tanim';
UPDATE questions SET kavram = 'u1-ornek', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-spo2';
UPDATE questions SET kavram = 'u1-gurultu', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-artefakt';
UPDATE questions SET kavram = 'u1-gurultu', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-zorluk';
UPDATE questions SET kavram = 'u1-gurultu', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-snr';
UPDATE questions SET kavram = 'u1-gurultu', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-johnson';
UPDATE questions SET kavram = 'u1-gurultu', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u1-k-beyaz';
UPDATE questions SET kavram = 'u1-guvenlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-guvenlik';
UPDATE questions SET kavram = 'u1-guvenlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u1-dort-soru';
UPDATE questions SET kavram = 'u2-ekg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-ekg-ad';
UPDATE questions SET kavram = 'u2-ekg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-einthoven';
UPDATE questions SET kavram = 'u2-ekg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-sa';
UPDATE questions SET kavram = 'u2-ekg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-ekg-sure';
UPDATE questions SET kavram = 'u2-ekg-tur', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-holter';
UPDATE questions SET kavram = 'u2-ekg-tur', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-kablosuz';
UPDATE questions SET kavram = 'u2-ekg-kullanim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-ekg-kullanim';
UPDATE questions SET kavram = 'u2-ekg-kullanim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-potasyum';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-p';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-pr';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-qrs';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-qrst';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-bpm';
UPDATE questions SET kavram = 'u2-ekg-dalga', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u2-k-pr-uzun';
UPDATE questions SET kavram = 'u2-ekg-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-gurultu-kaynak';
UPDATE questions SET kavram = 'u2-ekg-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-bgf';
UPDATE questions SET kavram = 'u2-ekg-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-cad';
UPDATE questions SET kavram = 'u2-ekg-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-hrv';
UPDATE questions SET kavram = 'u2-veritabani', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-mitbih';
UPDATE questions SET kavram = 'u2-veritabani', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-veritabani-eeg';
UPDATE questions SET kavram = 'u2-eeg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-eeg-bilgi';
UPDATE questions SET kavram = 'u2-eeg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-eeg-aralik';
UPDATE questions SET kavram = 'u2-eeg-temel', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-eeg-empedans';
UPDATE questions SET kavram = 'u2-eeg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-agagcl';
UPDATE questions SET kavram = 'u2-eeg-temel', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-hacim';
UPDATE questions SET kavram = 'u2-eeg-yerlesim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-1020';
UPDATE questions SET kavram = 'u2-eeg-yerlesim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-yerlesim-neden';
UPDATE questions SET kavram = 'u2-eeg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-delta';
UPDATE questions SET kavram = 'u2-eeg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-alfa';
UPDATE questions SET kavram = 'u2-eeg-dalga', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-beta';
UPDATE questions SET kavram = 'u2-eeg-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-teta';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-emg-tanim';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-emg-baskin';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-emg-yuzey';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-emg-ozellik';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders' WHERE id = 'te-u2-emg-elektrot';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u2-k-emg-ornekleme';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u2-k-yuzey-emg';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-akilli-saat';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-sensor-tanim';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-donusum-kapasitif';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-donusum-devre';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u3-k-elektrot';
UPDATE questions SET kavram = 'u3-donusum', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u3-k-risk';
UPDATE questions SET kavram = 'u3-statik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-dogrusal';
UPDATE questions SET kavram = 'u3-statik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-hassasiyet';
UPDATE questions SET kavram = 'u3-statik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-aralik';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-dogruluk-kesinlik';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-cozunurluk';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-histerezis';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-drift';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-drift-onem';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-dogrusallik';
UPDATE questions SET kavram = 'u3-kalibrasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-kalibrasyon-tanim';
UPDATE questions SET kavram = 'u3-kalibrasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-kalibrasyon-egim';
UPDATE questions SET kavram = 'u3-kalibrasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-kalibrasyon-ters';
UPDATE questions SET kavram = 'u3-dinamik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-dinamik';
UPDATE questions SET kavram = 'u3-dinamik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-dinamik-hiz';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-rezistif-ornek';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-strain';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-strain-hesap';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-wheatstone';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-wheatstone-denge';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-piezorezistif';
UPDATE questions SET kavram = 'u3-sicaklik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-ntc';
UPDATE questions SET kavram = 'u3-sicaklik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-rtd-termistor';
UPDATE questions SET kavram = 'u3-piezo', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-piezo-statik';
UPDATE questions SET kavram = 'u3-piezo', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-piezo-uygulama';
UPDATE questions SET kavram = 'u3-kapasitif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-kapasite';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-oksimetri';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-iki-dalga';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u3-k-ppg-acdc';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u3-k-ppg-dalga';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'kitap' WHERE id = 'te-u3-k-ppg-jel';
UPDATE questions SET kavram = 'u3-secim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-hata-kaynak';
UPDATE questions SET kavram = 'u3-secim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-secim';
UPDATE questions SET kavram = 'u3-secim', yedek = 0, etiketler = 'ders' WHERE id = 'te-u3-giyilebilir';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-yukleme-1';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-yukleme-2';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-yukleme-3';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-yukleme-9';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-yukleme-gerilim';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-yukleme-rin';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-yukleme-ze-artar';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-yukleme-hedef';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-yukleme-ters';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-yukleme-frekans';
UPDATE questions SET kavram = 'u4-yukleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-yukleme-ehc';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-denge-200';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-denge-v1v2';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-denge-yuzde';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-denge-izin';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-denge-cmrr';
UPDATE questions SET kavram = 'u4-dengesizlik', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-denge-cozum';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-cmrr-1';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-cmrr-2';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-cmrr-3';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-cmrr-acm';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-cmrr-hata';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-cmrr-min';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-cmrr-eeg-min';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-cmrr-girise';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-cmrr-vd-vcm';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-cmrr-dusus';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-cmrr-efektif';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-drl';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-notch-doyum';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-ina-1';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-ina-2';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-ina-11';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-ina-r4r3';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-ina-rg';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-ina-gercek';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-ina-ad620';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-ina-tek-direnc';
UPDATE questions SET kavram = 'u4-ofset', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-ofset-101';
UPDATE questions SET kavram = 'u4-ofset', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-ofset-gmax';
UPDATE questions SET kavram = 'u4-ofset', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-ofset-sira';
UPDATE questions SET kavram = 'u4-ofset', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-ofset-toplam';
UPDATE questions SET kavram = 'u4-gurultu', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-gurultu-isil';
UPDATE questions SET kavram = 'u4-gurultu', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-gurultu-r4';
UPDATE questions SET kavram = 'u4-gurultu', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-artefakt';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-rc-fc';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-rc-c';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-rc-kesim';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-rc-dekad';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-hpf-fc';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-hpf-solunum';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-notch-q';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-notch-dar';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-bant-emg';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-analog-dijital';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u4-c-alias';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-alias-f';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-alias-100';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-alias-80';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-alias-ayrik';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-alias-geri';
UPDATE questions SET kavram = 'u4-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-nyquist-eeg';
UPDATE questions SET kavram = 'u4-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-adc-adim';
UPDATE questions SET kavram = 'u4-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-adc-bit';
UPDATE questions SET kavram = 'u4-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-adc-kisim';
UPDATE questions SET kavram = 'u4-izolasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-izolasyon';
UPDATE questions SET kavram = 'u4-izolasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u4-izolasyon-ref';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u5-c-kalibrasyon';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u5-c-derivasyon';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u5-c-ornekleme';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'cozumlu,final' WHERE id = 'te-u5-c-adc';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-kal-100';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-kal-buyuk';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-kal-50';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-kal-qrs';
UPDATE questions SET kavram = 'u5-kalibrasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-kal-darbe';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-der-hesap';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-der-eksik';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-der-negatif';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-der-wct';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-der-on';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-der-bagimsiz';
UPDATE questions SET kavram = 'u5-derivasyon', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-der-aci';
UPDATE questions SET kavram = 'u5-vektor', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-vek-60';
UPDATE questions SET kavram = 'u5-vektor', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-vek-sifir';
UPDATE questions SET kavram = 'u5-vektor', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-vek-fark';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-hucre-sira';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-hucre-vm';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-hucre-sa';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-iletim';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-av-gecikme';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-dalga-qt';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-dalga-st';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-dalga-bant';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-orn-gecis';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-orn-ritim';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-orn-qrs';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-orn-ts';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-adc-16';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-adc-girise';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-adc-kod';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-adc-8bit';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-adc-enob';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-adc-rms';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-adc-iki-eksen';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-onuc-kademe';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-onuc-kademe2';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-onuc-ofset-ortak';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-onuc-zincir';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-onuc-batarya';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-onuc-ads';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-hiz-ornek';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-hiz-360';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-rmssd';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-hrv';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-pan';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-st-hpf';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-artefakt-kaynak';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-sis-holter';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-sis-saat';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-sis-ppg';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders' WHERE id = 'te-u5-sis-tek';
UPDATE questions SET kavram = 'u2-emg', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u2-f-protez';
UPDATE questions SET kavram = 'u3-optik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-ppg-bant';
UPDATE questions SET kavram = 'u3-hata', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-model';
UPDATE questions SET kavram = 'u3-sicaklik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-pt100';
UPDATE questions SET kavram = 'u3-sicaklik', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-pt100-ters';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-kopru';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-kopru-tam';
UPDATE questions SET kavram = 'u3-rezistif', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-kopru-yon';
UPDATE questions SET kavram = 'u3-kimyasal', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-god';
UPDATE questions SET kavram = 'u3-kimyasal', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u3-f-god-akim';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-cmrr-eeg';
UPDATE questions SET kavram = 'u4-cmrr', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-cmrr-acm';
UPDATE questions SET kavram = 'u4-ina', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-ina-e24';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-bpf';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-lpf50';
UPDATE questions SET kavram = 'u4-filtre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u4-f-fir';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-sa60';
UPDATE questions SET kavram = 'u5-hucre', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-plato';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-qrs-sinir';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-qt-sinir';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-rr-sinir';
UPDATE questions SET kavram = 'u5-dalga', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-anormal';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-qrs50';
UPDATE questions SET kavram = 'u5-ornekleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-hiz-sec';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-adim16';
UPDATE questions SET kavram = 'u5-adc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-adim8';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-ads-izolasyon';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-ads-mux';
UPDATE questions SET kavram = 'u5-onuc', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-ads-spi';
UPDATE questions SET kavram = 'u5-isleme', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-derin';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-yama';
UPDATE questions SET kavram = 'u5-sistem', yedek = 0, etiketler = 'ders,final' WHERE id = 'te-u5-f-saat30';
