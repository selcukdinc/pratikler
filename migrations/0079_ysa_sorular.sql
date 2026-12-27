-- Bu dosya scripts/sorular-sql.ts ile icerik/ysa/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u1', 'ysa', 'Yapay Zekâ ve YSA''ya Giriş', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u2', 'ysa', 'Yapay Sinir Hücresi ve Aktivasyon Fonksiyonları', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u3', 'ysa', 'Ağ Yapısı, Öğrenme ve Eğitim', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u4', 'ysa', 'Perceptron', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u5', 'ysa', 'ADALINE ve MADALINE', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u6', 'ysa', 'Çok Katmanlı Algılayıcı ve Geri Yayılım', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u7', 'ysa', 'ÇKA Çözümlü Örnekler ve Uygulama', 7, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u8', 'ysa', 'SOM ve LVQ', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u9', 'ysa', 'ART Ağları', 9, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ys-u10', 'ysa', 'Elman ve Hopfield Ağları', 10, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-v20-1', 'ysa', 'ys-u1', 1, 'yaz', 'original', 'Yapay zeka nedir, yapay sinir ağı nedir? Kısaca açıklayınız. (10 p)', '{}', '{}', '**Yapay zekâ:** canlı bir organizmadan yararlanmadan, tümüyle yapay araçlarla insan gibi davranış ve hareket sergileyen makineler geliştirme teknolojisidir. Uzman sistemler, makine öğrenmesi ve YSA bu teknolojinin dallarıdır.

**Yapay sinir ağı:** insan beyninin öğrenme yoluyla yeni bilgi türetme yeteneğini kendiliğinden gerçekleştirmek için geliştirilen bilgisayar sistemidir. Birbirine ağırlıklı bağlarla bağlı işlem elemanlarından oluşur; örneklerden öğrenir ve bilgiyi ağırlıklarında saklar.

**Puan getiren noktalar:** insan gibi davranma, örneklerden öğrenme, ağırlıklı bağlantılar.', 1, '2020 Vize, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-9', 'ysa', 'ys-u1', 1, 'tf', 'original', 'İyi eğitilmiş ve genelleme kapasitesi yüksek bir sinir ağı kendisine sunulan veriler eksik bile olsa karar verme işlemine devam eder.', '{}', '{"value":true}', 'Doğru. YSA eksik bilgiyle çalışabilir ve hata toleransına sahiptir. Eksik bilgi önemliyse başarım düşebilir, ama ağ çalışmayı bırakmaz.', 1, 'Soru derlemesi 1, soru 9', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-16', 'ysa', 'ys-u1', 1, 'mcq', 'original', 'Aşağıdakilerden hangisi ysa''nın özelliklerinden biri olamaz?', '{"choices":["Kendi kendine organize etme ve öğrenebilme yeteneği vardır.","Hata toleransına sahiptir.","Belirsiz ve tam olmayan bilgileri işleyemez.","Sadece nümerik bilgilerle çalışabilmektedir.","Ysa normal yollarla çözülmesi zor olan problemleri çözmek için tasarlanmıştır"]}', '{"index":2}', 'YSA belirsiz ve tam olmayan bilgileri **işleyebilir**; bu cümle özelliğin tersini söyler. Yalnızca sayısal bilgiyle çalışması da gerçek bir özelliktir (kısıttır).', 1, 'Soru derlemesi 1, soru 16', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-23', 'ysa', 'ys-u1', 1, 'tf', 'original', 'Yapay sinir ağları biyolojik sinir sisteminden esinlenir.', '{}', '{"value":true}', 'Doğru. Yapay sinir hücresi, biyolojik hücrenin sadeleştirilmiş bir benzetimidir.', 1, 'Soru derlemesi 1, soru 23', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-30', 'ysa', 'ys-u1', 1, 'mcq', 'original', 'Aşağıdakilerden hangisi YSA''nın avantajları arasında gösterilemez?', '{"choices":["Bilgiler ağın tamamında saklanır","Non-lineer problemlerin çözümü mümkündür","Algılamaya yönelik olaylarda kullanılabilirler","Örüntü ilişkilendirme ve sınıflandırma yapabilirler","Eğitim iterasyonunun bir sınırı yoktur,"]}', '{"index":4}', 'Eğitimin ne zaman biteceğini söyleyen kesin bir kural olmaması bir **dezavantajdır**. Ötekiler YSA''nın bilinen üstünlükleridir.', 1, 'Soru derlemesi 2, soru 30', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-41', 'ysa', 'ys-u1', 1, 'mcq', 'original', 'Çağdaş ysa devrinin başlama tarihi aşağıdakilerden hangisidir?', '{"choices":["1982","1979","1943","1935","1984"]}', '{"index":0}', 'Hopfield''in 1982''deki çalışması çağdaş YSA devrinin başlangıcı sayılır. 1943 (McCulloch ve Pitts) ilk hücre modelinin yılıdır.', 1, 'Soru derlemesi 2, soru 41', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-uzman-eleman', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir uzman sistemin dört temel elemanından biri **değildir**?', '{"choices":["Çıkarım mekanizması","Bilgi tabanı","Kullanıcı arabirimi","Ara katman"]}', '{"index":3}', 'Uzman sistem: bilginin temin edilmesi, bilgi tabanı, çıkarım mekanizması ve kullanıcı arabirimi. **Ara katman** bir sinir ağının parçasıdır.', 2, 'Sunum 1-2 · Yapay zekâ, uzman sistem ve makine öğrenmesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-uzman-fark', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Bir hastalık teşhis programında kurallar doktorlarla konuşularak yazılıp bilgi tabanına konmuş, karar bu kurallardan çıkarılıyor. Bu hangi yapay zekâ teknolojisidir?', '{"choices":["Yapay sinir ağı","Uzman sistem","Danışmansız öğrenme","Genetik algoritma"]}', '{"index":1}', 'Bilgi bir uzmandan alınıp açıkça yazılıyorsa **uzman sistemdir**. YSA''da kural yazılmaz, bilgi örneklerden öğrenilip ağırlıklara yerleşir.', 2, 'Sunum 1-2 · Yapay zekâ, uzman sistem ve makine öğrenmesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-mo-hedef', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Makine öğrenmesinde kurulan modelin asıl hedefi nedir?', '{"choices":["Eğitim verisini sıkıştırmak","Uzman kurallarını saklamak","Daha önce görülmemiş kayıtları doğru tahmin etmek","Eğitim kayıtlarını eksiksiz hatırlamak"]}', '{"index":2}', 'Hedef iyi **genelleme** kabiliyetidir: model, eğitimde görmediği kayıtların sınıf etiketini doğru tahmin etmelidir.', 1, 'Sunum 1-2 · Yapay zekâ, uzman sistem ve makine öğrenmesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-mcculloch', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Biyolojik nöronun temel işlevinin basit bir eşik cihazıyla modellenebileceğini 1940''larda kimler gösterdi?', '{"choices":["Widrow ve Hoff","McCulloch ve Pitts","Minsky ve Papert","Rumelhart ve arkadaşları"]}', '{"index":1}', 'İlk hücre modeli **McCulloch ve Pitts**''indir. Widrow-Hoff delta kuralını, Minsky-Papert XOR eleştirisini, Rumelhart geri yayılımı anlatır.', 1, 'Sunum 1-2 · YSA''nın tarihi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-duraklama', 'ysa', 'ys-u1', 1, 'mcq', 'derived', '1969''da YSA çalışmalarını yıllarca yavaşlatan sonuç neydi?', '{"choices":["Hopfield ağının kararsız çalışması","Geri yayılımın çok yavaş olması","Basit perceptronun XOR''u çözememesi","Hebb kuralının yanlışlanması"]}', '{"index":2}', 'Minsky ve Papert, basit perceptronun yalnızca doğrusal bir sınırla ayrılabilen sınıfları ayırdığını, **XOR**''u çözemediğini gösterdi.', 1, 'Sunum 1-2 · YSA''nın tarihi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-delta-kim', 'ysa', 'ys-u1', 1, 'fill', 'derived', 'Beklenen çıkış ile gerçek çıkış arasındaki farkı kullanarak ağırlıkları değiştiren ve Widrow ile Hoff''un 1960''larda ortaya koyduğu öğrenme kuralına ____ kuralı denir.', '{"blanks":1}', '{"blanks":[["delta"]]}', '**Delta kuralı** ADALINE''ın öğrenme kuralıdır; genelleştirilmiş biçimi çok katmanlı ağlarda kullanılır.', 1, 'Sunum 1-2 · YSA''nın tarihi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-sira', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Hangi sıralama eskiden yeniye doğrudur?', '{"choices":["Hebb kuralı, Perceptron, Hopfield ağı, Geri yayılım","Perceptron, Hebb kuralı, Geri yayılım, Hopfield ağı","Hebb kuralı, Hopfield ağı, Perceptron, Geri yayılım","Perceptron, Hopfield ağı, Hebb kuralı, Geri yayılım"]}', '{"index":0}', 'Hebb 1949, Perceptron 1950''lerin sonu, Hopfield 1982, geri yayılım (Rumelhart ve arkadaşları) 1986.', 2, 'Sunum 1-2 · YSA''nın tarihi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-dereceli', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Eğitilmiş bir ağın birkaç bağlantısı bozulunca ağ birden durmuyor, başarımı yavaş yavaş düşüyor. Bu özelliğin adı nedir?', '{"choices":["Dereceli bozulma","Örüntü tamamlama","Ezberleme","Dinamik öğrenme"]}', '{"index":0}', 'Bilgi bütün ağa dağıldığı için birkaç bağın kaybı bütün bilgiyi götürmez; başarım **dereceli** düşer.', 2, 'Sunum 1-2 · YSA''nın genel özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-tamamlama', 'ysa', 'ys-u1', 1, 'tf', 'derived', 'Bir kısmı silinmiş bir harf görüntüsünden harfin tamamını çıkarmak, YSA''nın örüntü tamamlama özelliğine örnektir.', '{}', '{"value":true}', 'Doğru. Örüntü tamamlama, eksik verilen bir desenin geri kalanını üretmektir. 10. ünitedeki Hopfield ağı tam olarak bunu yapar.', 1, 'Sunum 1-2 · YSA''nın genel özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-program', 'ysa', 'ys-u1', 1, 'tf', 'derived', 'YSA ile çözülen bir problemde programcı, çözüm adımlarını klasik programlamadaki gibi tek tek yazar.', '{}', '{"value":false}', 'Yanlış. Çözüm adımları yazılmaz; ağa örnekler gösterilir ve ağ, örneklerdeki ilişkiyi ağırlıklarını değiştirerek öğrenir.', 1, 'Sunum 1-2 · YSA''nın genel özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-aciklanamaz', 'ysa', 'ys-u1', 1, 'mcq', 'derived', 'Sunuma göre YSA''nın **en önemli** sorunu hangisidir?', '{"choices":["Yalnızca doğrusal problemleri çözmesi","Davranışının açıklanamaması","Örnek gerektirmesi","Görüntü işleyememesi"]}', '{"index":1}', 'Ağ bir çözüm ürettiğinde bunun **neden ve nasıl** olduğu söylenemez; bu da ağa güveni azaltır.', 1, 'Sunum 1-2 · YSA''nın dezavantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-topoloji', 'ysa', 'ys-u1', 1, 'tf', 'derived', 'Bir problem için kaç ara katman ve kaç eleman gerektiğini veren kesin bir kural vardır.', '{}', '{"value":false}', 'Yanlış. Uygun ağ yapısı da öğrenme ve momentum katsayıları da **deneme yanılmayla** bulunur.', 1, 'Sunum 1-2 · YSA''nın dezavantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u1-sayisal', 'ysa', 'ys-u1', 1, 'mcq', 'derived', '"Renk: kırmızı, mavi, yeşil" bilgisini ağa vermeden önce ne yapmak gerekir?', '{"choices":["Öğrenme katsayısını büyütmek","Renk sayısı kadar ara katman eklemek","Bilgiyi sayısal bir gösterime çevirmek","Renkleri alfabetik sıraya koymak"]}', '{"index":2}', 'YSA yalnızca sayısal bilgiyle çalışır. Gösterimin nasıl seçildiği ağın başarımını doğrudan etkiler; bu yüzden dezavantajlar arasında sayılır.', 2, 'Sunum 1-2 · YSA''nın dezavantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-v20-2', 'ysa', 'ys-u2', 2, 'yaz', 'original', 'Bir yapay sinir hücresinin yapısını çiziniz, hangi bileşenlerden oluşur belirtiniz (15 p)', '{}', '{}', '**Çizim:** solda $x_1, x_2, \dots, x_n$ girişleri; her birinden hücreye giden okun üstünde $w_1, w_2, \dots, w_n$; ortada toplama ($\Sigma$) ve aktivasyon ($f$) bölümleri; sağda $y$ çıkışı.

**Beş bileşen:**

1. **Girişler:** dış dünyadan ya da başka hücrelerden gelen bilgiler.
2. **Ağırlıklar:** her girişin çıkışa etkisi; işareti etkinin yönünü gösterir.
3. **Toplama fonksiyonu:** net girdiyi hesaplar, çoğunlukla $NET = \sum x_i w_i$.
4. **Aktivasyon (transfer) fonksiyonu:** net girdiyi çıktıya çevirir, $y = f(NET)$.
5. **Çıkış:** başka hücreye, dış dünyaya ya da geri beslemeyle hücrenin kendisine gider.', 1, '2020 Vize, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-f20-1', 'ysa', 'ys-u2', 2, 'yaz', 'original', 'Tanjant Hiperbolik, Sigmoid, Eşik Değer ve Adım (step) aktivasyon fonksiyonları hakkında bilgi veriniz. (20 p)', '{}', '{}', 'Her biri için formül, çıkış aralığı ve bir cümle açıklama yaz; küçük bir grafik eklemek iyi olur.

**Tanjant hiperbolik:** $f(NET) = \frac{e^{NET} - e^{-NET}}{e^{NET} + e^{-NET}}$. Sigmoide benzer, çıkışı **−1 ile 1** arasındadır. Sürekli ve türevlenebilir.

**Sigmoid:** $f(NET) = \frac{1}{1 + e^{-NET}}$. Çıkışı **0 ile 1** arasındadır. Sürekli, türevi kolay ($f(1-f)$) ve doğrusal olmadığı için ÇKA''da en çok kullanılan fonksiyondur.

**Eşik değer:** $NET \le 0$ ise 0, $0 < NET < 1$ ise $NET$, $NET \ge 1$ ise 1. Arada doğrusaldır, uçlarda sınırlanır (rampa).

**Adım (step):** $NET$ belirlenen eşikten büyükse 1, değilse 0. Yalnızca iki değer üretir; türevi işe yaramadığı için geri yayılımda kullanılmaz, perceptronda kullanılır.', 2, '2020 Final, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-2', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Aşağıdakilerden hangisi biyolojik nöronun şematik yapısında bulunmaz', '{"choices":["Dentritler","Aksonlar","Soma","Yerel bellek","Sinapslar"]}', '{"index":3}', '**Yerel bellek** yapay işlem elemanına ait bir kavramdır. Biyolojik hücrede dentrit, soma (hücre gövdesi), akson ve sinaps vardır.', 1, 'Soru derlemesi 1, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-7', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Aşağıdakilerden hangisi ysa''da eşik fonksiyon olarak kullanılmaz?', '{"choices":["Rampa","Sigmoid","Sinh(x)","Tanh(x)","Liner"]}', '{"index":2}', 'Derlemede "eşik fonksiyon" aktivasyon fonksiyonu anlamındadır. **sinh(x)** sınırsız ve üstel büyür, aktivasyon fonksiyonu olarak kullanılmaz; karıştırılan tanh(x) ise −1 ile 1 arasında kalır.', 2, 'Soru derlemesi 1, soru 7', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-20', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Aşağıdakilerden hangisi yapay nöron yapısında bulunmaz.', '{"choices":["Trans fonk.","Akson","İşlem elemanı","Local bellek","Yerel bellek"]}', '{"index":1}', '**Akson** biyolojik hücrenin parçasıdır; yapay hücredeki karşılığı çıkıştır. (Asıl soruda "local bellek" ile "yerel bellek" aynı şeyi iki kez yazar; ikisi de doğru cevap değildir.)', 1, 'Soru derlemesi 1, soru 20', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-1', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Bir ………… kendine gelen girişleri toplayan ve sadece girişlerin toplamı iç eşik değerini aştığında bir çıkış üreten elemandır.

Yukarıdaki boşluğa aşağıdakilerden hangisi gelmelidir?', '{"choices":["dentrit","soma","akson","snaps","nöron(işlem elemanı)"]}', '{"index":4}', 'Toplama ve eşikle karşılaştırma işinin bütününü yapan eleman **nörondur**. Soma yalnızca toplama kısmıdır.', 1, 'Soru derlemesi 2, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-20', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Biyolojik nöron yapısında bulunan birimlerden hangisi yeni üretilen sinyalleri diğer sinir hücrelerine iletir?', '{"choices":["Akson","Dentrit","Sinaps","Çekirdek","Soma"]}', '{"index":2}', 'İki hücre arasındaki geçiş noktası **sinapstır**. Akson sinyali hücre gövdesinden sinapslara kadar taşır; "diğer hücrelere" ifadesi iki hücre arasındaki aktarımı sorduğu için cevap sinapstır.', 2, 'Soru derlemesi 2, soru 20', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-27', 'ysa', 'ys-u2', 2, 'fill', 'original', '____ kendisine gelen elektrik sinyallerini toplayarak aksona aktarırlar', '{"blanks":1}', '{"blanks":[["soma","somalar","hücre gövdesi","çekirdek (soma)"]]}', '**Soma** (hücre gövdesi) dentritlerden gelen sinyalleri toplar; yapay hücrede bu işi toplama ve aktivasyon fonksiyonları yapar.', 1, 'Soru derlemesi 2, soru 27', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-31', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'I- Nöron – Eleman Çıkışı
II- Sinaps – Ağırlık
III- Hücre Gövdesi – Transfer Fonksiyonu
IV- Aksonlar – İşlem Birimi

Biyolojik ve yapay sinir sistemlerindeki benzer görevlerden sorumlu bileşenler eşleştirildiğinde hangi eşleşme/eşleşmeler yanlış olur?', '{"choices":["I ve IV","III ve IV","II ve IV","I, II ve IV","I, III ve IV"],"sabit":true}', '{"index":0}', 'I ile IV''ün karşılıkları yer değiştirmiştir: **nöron – işlem birimi**, **akson – eleman çıkışı** olmalıdır. II ve III doğrudur.', 2, 'Soru derlemesi 2, soru 31', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-34', 'ysa', 'ys-u2', 2, 'mcq', 'original', 'Hangisi yapay hücre modelini oluşturan bileşenlerden değildir?', '{"choices":["Birleştirme Fonksiyonu","Aktivasyon Fonksiyonu","Ağırlıklar","Girdiler","Veri Yolu"]}', '{"index":4}', '**Veri yolu** bilgisayar donanımına ait bir terimdir. Birleştirme fonksiyonu, toplama fonksiyonunun öbür adıdır.', 1, 'Soru derlemesi 2, soru 34', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-sinir-sistemi', 'ysa', 'ys-u2', 2, 'mcq', 'derived', 'Merkezi sinir sistemini hangi ikili oluşturur?', '{"choices":["Beyin ve duyu organları","Beyin ve omurilik","Omurilik ve kaslar","Kaslar ve salgı bezleri"]}', '{"index":1}', 'Merkezi sinir sistemi **beyin ve omuriliktir**. Çevresel sinir sistemi algılayıcılardan bilgiyi merkeze, emirleri kas ve bezlere taşır.', 1, 'Sunum 2 · Biyolojik sinir hücresi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-dentrit', 'ysa', 'ys-u2', 2, 'mcq', 'derived', 'Biyolojik hücredeki dentritlerin yapay sinir hücresindeki karşılığı hangisidir?', '{"choices":["Ağırlıklar","Aktivasyon fonksiyonu","Çıkış","Girdiler"]}', '{"index":3}', 'Dentrit sinyali hücreye getirir: **girdiler**. Sinaps ağırlığa, gövde transfer fonksiyonuna, akson çıkışa karşılık gelir.', 1, 'Sunum 2 · Yapay sinir hücresinin elemanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-eksi-agirlik', 'ysa', 'ys-u2', 2, 'tf', 'derived', 'Ağırlığı −2 olan bir giriş, ağırlığı 0.1 olan bir girişten daha az önemlidir.', '{}', '{"value":false}', 'Yanlış. Eksi işaret önemsizlik değil **etkinin yönünü** gösterir. Aynı büyüklükteki girişlerde −2''lik ağırlık net girdiyi 0.1''den yirmi kat fazla değiştirir.', 2, 'Sunum 2 · Yapay sinir hücresinin elemanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-net', 'ysa', 'ys-u2', 2, 'num', 'derived', 'Girişleri $x = (2, -1, 3)$, ağırlıkları $w = (0.5, 0.4, 0.1)$ olan hücrede ağırlıklı toplam kullanılıyor (bias yok). NET kaçtır?', '{"blanks":1}', '{"blanks":[["0.9"]]}', '$NET = \sum x_i w_i$
---
Çarpımlar: $2 \cdot 0.5 = 1$, $-1 \cdot 0.4 = -0.4$, $3 \cdot 0.1 = 0.3$.
---
Toplam: $1 - 0.4 + 0.3 = 0.9$.', 1, 'Sunum 2 · Toplama fonksiyonları ve NET girdi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-diger-toplama', 'ysa', 'ys-u2', 2, 'num', 'derived', '$x = (2, -1, 3)$ ve $w = (0.5, 0.4, 0.1)$ için NET''i üç ayrı toplama fonksiyonuyla bul.

Boşluk 1: maksimum, Boşluk 2: minimum, Boşluk 3: çarpım', '{"blanks":3}', '{"blanks":[["1"],["-0.4"],["-0.12"]]}', 'Üçü de önce $x_i w_i$ çarpımlarını hesaplar: $1$, $-0.4$, $0.3$.
---
Maksimum: en büyüğü, $1$.
---
Minimum: en küçüğü, $-0.4$.
---
Çarpım: $1 \cdot (-0.4) \cdot 0.3 = -0.12$.', 2, 'Sunum 2 · Toplama fonksiyonları ve NET girdi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-kumulatif', 'ysa', 'ys-u2', 2, 'num', 'derived', 'Kümülatif toplam kullanan bir hücrede $NET(\text{eski}) = 0.4$. Yeni gelen girdilerin ağırlıklı toplamı $0.9$ ise yeni NET kaçtır?', '{"blanks":1}', '{"blanks":[["1.3"]]}', 'Kümülatif toplamda hücre eski değerini unutmaz: $NET = NET(\text{eski}) + \sum x_i w_i = 0.4 + 0.9 = 1.3$.', 2, 'Sunum 2 · Toplama fonksiyonları ve NET girdi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-toplama-yaygin', 'ysa', 'ys-u2', 2, 'mcq', 'derived', 'Yapay sinir hücresinde en çok tercih edilen toplama fonksiyonu hangisidir?', '{"choices":["Ağırlıklı toplam","Maksimum","Çoğunluk","Çarpım"]}', '{"index":0}', 'En yaygın olan **ağırlıklı toplamdır**. Hangi fonksiyonun uygun olduğunu belirleyen bir kural yoktur; ötekiler özel durumlarda denenir.', 1, 'Sunum 2 · Toplama fonksiyonları ve NET girdi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-sigmoid', 'ysa', 'ys-u2', 2, 'num', 'derived', 'NET girdisi $0.9$ olan hücrenin sigmoid çıktısı kaçtır? (En az üç ondalık yaz.)', '{"blanks":1}', '{"blanks":[["0.711±0.002"]]}', '$f(NET) = \frac{1}{1 + e^{-NET}}$
---
$e^{-0.9} \approx 0.4066$
---
$\frac{1}{1 + 0.4066} \approx 0.711$', 1, 'Sunum 2 · Aktivasyon fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-tanh', 'ysa', 'ys-u2', 2, 'num', 'derived', 'NET girdisi $1$ olan hücrenin tanjant hiperbolik çıktısı kaçtır? (En az üç ondalık yaz.)', '{"blanks":1}', '{"blanks":[["0.762±0.002"]]}', '$f(NET) = \frac{e^{NET} - e^{-NET}}{e^{NET} + e^{-NET}}$
---
$e^{1} \approx 2.7183$, $e^{-1} \approx 0.3679$
---
$\frac{2.3504}{3.0862} \approx 0.762$', 1, 'Sunum 2 · Aktivasyon fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-adim-esik', 'ysa', 'ys-u2', 2, 'num', 'derived', 'NET $= 0.35$ olsun. Adım fonksiyonunun eşiği $0.5$''tir; eşik değer fonksiyonu sunumdaki gibi 0 ile 1 arasında NET''in kendisini verir. İki çıktıyı bul.

Boşluk 1: adım fonksiyonu, Boşluk 2: eşik değer fonksiyonu', '{"blanks":2}', '{"blanks":[["0±0"],["0.35"]]}', 'Adım fonksiyonu yalnızca 0 ya da 1 üretir: $0.35 \le 0.5$ olduğu için **0**.
---
Eşik değer fonksiyonunda $0 < 0.35 < 1$ olduğu için çıktı NET''in kendisidir: **0.35**.', 2, 'Sunum 2 · Aktivasyon fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-aralik', 'ysa', 'ys-u2', 2, 'mcq', 'derived', 'Çıktısı −1 ile 1 arasında sürekli değişen aktivasyon fonksiyonu hangisidir?', '{"choices":["Sigmoid","Eşik değer","Tanjant hiperbolik","Adım"]}', '{"index":2}', '**Tanjant hiperbolik** −1 ile 1 arasındadır. Sigmoid ve eşik değer 0 ile 1 arasında kalır; adım yalnızca iki değer alır.', 1, 'Sunum 2 · Aktivasyon fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-sigmoid-sifir', 'ysa', 'ys-u2', 2, 'mcq', 'derived', '$NET = 0$ iken sigmoid ve tanjant hiperbolik sırasıyla hangi değerleri verir?', '{"choices":["0 ve 0","0.5 ve 0","0.5 ve 0.5","1 ve 0"]}', '{"index":1}', 'Sigmoid: $\frac{1}{1+1} = 0.5$. Tanh: $\frac{1-1}{1+1} = 0$. İki eğrinin ortası bu noktalardır.', 1, 'Sunum 2 · Aktivasyon fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-turev-neden', 'ysa', 'ys-u2', 2, 'mcq', 'derived', 'Geri yayılımla eğitilen bir ağda aktivasyon fonksiyonunun türevinin kolay hesaplanması neden istenir?', '{"choices":["Ağırlıklar rastgele atanabilsin diye","Ağırlık değişimi hesabında türev kullanıldığı için","Giriş sayısı azaltılabilsin diye","Ağın ayrı bir test setine gerek duymaması için"]}', '{"index":1}', 'Hata geriye dağıtılırken her elemanda $f''(NET)$ hesaplanır. Türev kolaysa eğitim yavaşlamaz.', 2, 'Sunum 2 · Aktivasyon fonksiyonunun seçimi ve türevi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-turev', 'ysa', 'ys-u2', 2, 'num', 'derived', 'Sigmoid kullanan bir hücrenin çıktısı $\text{Ç} = 0.8$. Bu noktada sigmoidin türevi kaçtır?', '{"blanks":1}', '{"blanks":[["0.16"]]}', 'Sigmoidin türevi çıktının kendisiyle yazılır: $f''(NET) = \text{Ç}(1 - \text{Ç})$.
---
$0.8 \cdot (1 - 0.8) = 0.8 \cdot 0.2 = 0.16$', 2, 'Sunum 2 · Aktivasyon fonksiyonunun seçimi ve türevi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u2-cka-aktivasyon', 'ysa', 'ys-u2', 2, 'tf', 'derived', 'Aktivasyon fonksiyonu genellikle doğrusal olmayan bir fonksiyon seçilir.', '{}', '{"value":true}', 'Doğru. Doğrusal olmayan problemler ancak doğrusal olmayan aktivasyonla çözülür; ÇKA''da en yaygın seçim sigmoiddir.', 1, 'Sunum 2 · Aktivasyon fonksiyonunun seçimi ve türevi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-v20-3', 'ysa', 'ys-u3', 3, 'yaz', 'original', 'Öğrenme algoritmalarına göre YSA kaça ayrılır, bunları kısaca açıklayınız. (15 p)', '{}', '{}', '**Üçe ayrılır:**

1. **Danışmanlı (öğreticili) öğrenme:** ağa girdiyle birlikte beklenen çıktı da verilir. Ağ, çıktısıyla beklenen arasındaki hataya göre ağırlıklarını değiştirir. Örnek: perceptron, ADALINE, ÇKA.
2. **Danışmansız (öğreticisiz) öğrenme:** yalnızca girdiler verilir. Ağ, benzer örnekleri kendi kurallarıyla gruplar. Örnek: SOM, ART.
3. **Destekleyici öğrenme (skorla eğitme):** beklenen çıktı verilmez, üretilen sonucun iyi ya da kötü olduğu (skor) söylenir. Ağ kendini buna göre düzenler.', 1, '2020 Vize, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-5', 'ysa', 'ys-u3', 3, 'fill', 'original', 'Herbir katmandaki hücreler sadece önceki katmanın hücrelerince beslenir ve dolayısıyle bilgi akışı sadece ileriye doğru olan ağın adı ____', '{"blanks":1}', '{"blanks":[["ileri beslemeli","ileri beslemeli ağ","ileri beslemelidir","ileri"]]}', 'Bilgi yalnızca girişten çıkışa akıyorsa ağ **ileri beslemelidir**.', 1, 'Soru derlemesi 1, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-6', 'ysa', 'ys-u3', 3, 'fill', 'original', 'En az bir hücre sonraki katmanlardaki hücrelerce beslenir. Bir katmandan diğerine veya kendisine doğru uzanan ağırlıklar yoluyla geri besleme bağlantılarına izin veren daha genel bir ağ yapısı gösterir. Buna ____ denir', '{"blanks":1}', '{"blanks":[["geri beslemeli","geri beslemeli ağ","geri"]]}', 'Bir elemanın çıktısı önceki katmana ya da kendi katmanına dönebiliyorsa ağ **geri beslemelidir**.', 1, 'Soru derlemesi 1, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-8', 'ysa', 'ys-u3', 3, 'tf', 'original', 'Probleme ait veri girişlerine karşın çıkışlar mevcut değildir. Bu yüzden bu tür bir eğitme, giriş verilerini gruplandırarak eğittikten sonra verilen herhangi bir girişin eğitme sınıflarından hangi sınıfa ait olduğunu gösterebilir. Kendini düzenleyen ağ, giriş işaretine göre kendini düzenleyerek organize eder. Bu tür eğitmeye Öğreticili eğitme denir.', '{}', '{"value":false}', 'Yanlış. Anlatılan **öğreticisiz (danışmansız)** eğitmedir: beklenen çıkış yoktur, ağ girişleri kendi gruplar.', 2, 'Soru derlemesi 1, soru 8', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-18', 'ysa', 'ys-u3', 3, 'yaz', 'original', 'Ysa''da öğrenme nedir?', '{}', '{}', 'Bağlantı ağırlıklarının belirlenmesi işlemine **ağın eğitilmesi** denir. Ağ, gösterilen örneklere göre ağırlıklarını değiştirir; doğru değerlere ulaşıp örneklerin temsil ettiği olay hakkında **genelleme yapabilir** duruma gelmesine **ağın öğrenmesi** denir. Öğrenip öğrenmediği, eğitimde görmediği örneklerle test edilerek anlaşılır.', 1, 'Soru derlemesi 1, soru 18', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-28', 'ysa', 'ys-u3', 3, 'fill', 'original', 'giriş işaretinin türevlerininde öğrenme de kullanılması gerektiğini öne süren kural ____', '{"blanks":1}', '{"blanks":[["Kosko ve Klopf","Klopf ve Kosko","Kosko-Klopf","Klopf-Kosko","Kosko Klopf","spatiotemporal"]]}', '**Kosko ve Klopf** kuralı (spatiotemporal öğrenme) işaretin değerinin yanında zamana göre değişimini de kullanır. Bu ad sunumlarda geçmez, derlemedeki sorularda geçer.', 2, 'Soru derlemesi 1, soru 28', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-10', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'Aşağıdakilerden hangisi eğitme Algoritmalarından bir tanesidir.', '{"choices":["Skor ile eğitme","Rastlantısal","Performans","Filtreleme","Kohonen"]}', '{"index":0}', 'Eğitme algoritmaları üçtür: öğreticili, öğreticisiz ve **skor ile eğitme**. Öteki dördü birer öğrenme **kuralıdır**.', 2, 'Soru derlemesi 2, soru 10', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-11', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'Aşağıdakilerden hangisi Öğrenme kurallarından değildir.', '{"choices":["Filtreleme","Rastlantısal","Spotitemporal","Kohonen","Sigmoid"]}', '{"index":4}', '**Sigmoid** bir aktivasyon fonksiyonudur. Ötekiler Grossberg (filtreleme), Hebb (rastlantısal), Kosko-Klopf (spatiotemporal) ve Kohonen (rekabetçi) kurallarıdır.', 1, 'Soru derlemesi 2, soru 11', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-12', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'Aşağıdakilerden hangisi Ağ tiplerindendir.', '{"choices":["İleri beslemeli","Filtreleme","Performans","Grossberg","Kohonen"]}', '{"index":0}', 'Yapılarına göre ağlar **ileri beslemeli** ve geri beslemeli olarak ayrılır. Öteki şıklar öğrenme kuralı adlarıdır.', 1, 'Soru derlemesi 2, soru 12', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-18', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'İşlem biriminin yapısındaki lokal bellek hangi bilgiyi saklamaktadır?', '{"choices":["Son ağırlıkları","Giriş işaretleri","Çıkış işaretleri","Gizli katman sayısı","Standart sapmaları"]}', '{"index":0}', 'Ağın öğrendiği bilgi ağırlıklardadır; işlem elemanının yerel belleği de **son ağırlıkları** tutar. Derlemede bu sorunun anahtarı yoktur, cevap bizim çözümümüzdür.', 2, 'Soru derlemesi 2, soru 18', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-19', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'Aşağıdakilerden hangisi bağlantı demetlerinde olması gereken kurallardan değildir?', '{"choices":["Bağlantı demetini oluşturan işlem elemanları aynı bölgeden çıkmalıdır","Bağlantı demetleri nxn matris boyutlarında olmalıdır","Bağlantı demetinin işaretleri aynı matematiksel tipten olmalıdır","Bağlantı demetinin işaretleri aynı sınıftan olmalıdır","Bağlantı demetinin bir seçim fonksiyonu olmalıdır"]}', '{"index":1}', 'Demetler için **kare matris koşulu yoktur**; katmanların eleman sayıları farklı olabilir. Öteki dördü bir demetin ortak özellikleridir.', 3, 'Soru derlemesi 2, soru 19', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-37', 'ysa', 'ys-u3', 3, 'mcq', 'original', 'Basit bir ysa ağ mimarisinde kaç katman bulunur?', '{"choices":["2","4","3","6","7"]}', '{"index":2}', 'Genel yapı **üç** ana katmandır: giriş, ara (gizli) ve çıkış. Perceptron gibi ara katmanı olmayan ağlara tek katmanlı denir; soru genel yapıyı sorar.', 1, 'Soru derlemesi 2, soru 37', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-43', 'ysa', 'ys-u3', 3, 'fill', 'original', 'Aşağıda verilen işlem elemanı ____ işlem elemanıdır ve ____ Öğrenme kuralına ait bir yapıdır.

[[G-S3-1]]', '{"blanks":2}', '{"blanks":[["resiprok","reciprocal","karşılıklı"],["Kosko ve Klopf","Klopf ve Kosko","Kosko-Klopf","Klopf-Kosko","Kosko Klopf"]]}', 'İki elemanın çıktısı birbirine girdi olduğu için elemanlar karşılıklı (**resiprok**) bağlıdır. Bu düzen **Kosko ve Klopf** kuralını anlatmak için kullanılır. Şekil asıl sorudaki şemanın yeniden çizimidir.', 3, 'Soru derlemesi 2, soru 43', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-giris-islem', 'ysa', 'ys-u3', 3, 'tf', 'derived', 'Giriş katmanındaki elemanlar genellikle girdiyi işlemeden sonraki katmana iletir.', '{}', '{"value":true}', 'Doğru. Giriş katmanında giriş sayısı kadar eleman bulunur ve bilgi çoğunlukla olduğu gibi geçer; hesap ara ve çıkış katmanında yapılır.', 1, 'Sunum 3 · Giriş, ara ve çıkış katmanı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-baglanti-sayisi', 'ysa', 'ys-u3', 3, 'num', 'derived', '4 girişli, 3 ara elemanlı, 2 çıkışlı tam bağlı ileri beslemeli bir ağ kuruluyor. Her ara ve çıkış elemanının ayrıca bir bias ağırlığı var.

Boşluk 1: katmanlar arası bağlantı sayısı, Boşluk 2: bias dahil eğitilecek ağırlık sayısı', '{"blanks":2}', '{"blanks":[["18±0"],["23±0"]]}', 'Tam bağlı ağda ardışık iki katmanın eleman sayıları çarpılır.
---
Giriş-ara: $4 \cdot 3 = 12$. Ara-çıkış: $3 \cdot 2 = 6$. Toplam **18**.
---
Bias: ara katmanda 3, çıkışta 2 ek ağırlık. $18 + 5 = 23$.', 2, 'Sunum 3 · Giriş, ara ve çıkış katmanı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-destekleyici', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Bir robotu denetleyen ağa doğru hareketin ne olduğu söylenmiyor; her denemeden sonra yalnızca "iyi" ya da "kötü" bilgisi veriliyor. Bu hangi öğrenmedir?', '{"choices":["Danışmanlı öğrenme","Danışmansız öğrenme","Statik öğrenme","Destekleyici öğrenme"]}', '{"index":3}', 'Beklenen çıktı yerine bir değerlendirme (skor) verildiği için **destekleyici öğrenmedir**. Kontrol uygulamaları için uygundur.', 2, 'Sunum 3 · Danışmanlı, danışmansız ve destekleyici öğrenme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-danismanli-veri', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Danışmanlı öğrenmede eğitim setinin her satırında ne bulunur?', '{"choices":["Yalnızca girdi","Girdi ve beklenen çıktı","Yalnızca beklenen çıktı","Girdi ve bir skor"]}', '{"index":1}', 'Örnekler **girdi / çıktı** çifti olarak verilir; hata ancak beklenen çıktı bilinirse hesaplanabilir.', 1, 'Sunum 3 · Danışmanlı, danışmansız ve destekleyici öğrenme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-statik', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Eğitimi bittikten sonra kullanılırken ağırlıkları hiç değişmeyen ağ hangi öğrenmeye göre çalışır?', '{"choices":["Dinamik öğrenme","Statik öğrenme","Destekleyici öğrenme","Danışmansız öğrenme"]}', '{"index":1}', '**Statik** öğrenmede eğitim ve kullanım ayrıdır. **Dinamik** öğrenmede ağ kullanılırken de ağırlıklarını değiştirir (ART gibi).', 1, 'Sunum 3 · Statik ve dinamik öğrenme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-test-agirlik', 'ysa', 'ys-u3', 3, 'tf', 'derived', 'Ağ test edilirken yanlış bilinen örneklerde ağırlıklar düzeltilir.', '{}', '{"value":false}', 'Yanlış. Test yalnızca ölçümdür: ağın **görmediği** örnekler verilir ve ağırlıklara dokunulmaz.', 1, 'Sunum 3 · Eğitim, test ve genelleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-asama-sira', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Eğitim döngüsünde bir örnek ağa gösterildikten sonra hangi sıra izlenir?', '{"choices":["Ağırlık değişimi, ileri hesaplama, karşılaştırma","Karşılaştırma, ileri hesaplama, ağırlık değişimi","İleri hesaplama, karşılaştırma, ağırlık değişimi","İleri hesaplama, ağırlık değişimi, karşılaştırma"]}', '{"index":2}', 'Önce çıktı hesaplanır, beklenenle karşılaştırılıp hata bulunur, sonra ağırlıklar hatayı azaltacak biçimde değiştirilir.', 2, 'Sunum 3 · Eğitim, test ve genelleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-topoloji-asama', 'ysa', 'ys-u3', 3, 'mcq', 'derived', '"Kaç ara katman, her katmanda kaç eleman?" sorusu eğitimin hangi aşamasında cevaplanır?', '{"choices":["Örneklerin toplanması","Topolojik yapının belirlenmesi","Öğrenme parametrelerinin belirlenmesi","Ağırlıkların değiştirilmesi"]}', '{"index":1}', 'Eleman ve katman sayıları **topoloji** kararıdır. Öğrenme ve momentum katsayısı bir sonraki aşamada, parametrelerle seçilir.', 1, 'Sunum 3 · Eğitim, test ve genelleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-genelleme', 'ysa', 'ys-u3', 3, 'fill', 'derived', 'Ağın, öğrendiği örneklerden yola çıkarak görmediği örnekler hakkında doğru yorum yapabilmesine ____ denir.', '{"blanks":1}', '{"blanks":[["genelleme","genelleştirme","genelleme yapabilme"]]}', 'Öğrenmenin ölçüsü **genellemedir**. Sunum bu yeteneğe adaptif öğrenme adını da verir.', 1, 'Sunum 3 · Eğitim, test ve genelleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-bilgi-nerede', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Eğitilmiş bir ağın öğrendiği bilgi nerede durur?', '{"choices":["Giriş katmanının elemanlarında","Eğitim dosyasında","Aktivasyon fonksiyonunda","Bağlantı ağırlıklarında"]}', '{"index":3}', 'Bilgi bütün ağa yayılmış **ağırlıklardadır** (dağıtık bellek). Tek bir ağırlık tek başına anlam taşımaz.', 1, 'Sunum 3 · Bilginin ağırlıklarda saklanması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-karakterize', 'ysa', 'ys-u3', 3, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir YSA modelini tanımlayan (karakterize eden) bilgilerden **değildir**?', '{"choices":["Ağın topolojisi","Öğrenme kuralı","Bilgisayarın işlemci hızı","Aktivasyon fonksiyonu"]}', '{"index":2}', 'Model şu beş bilgiyle tanımlanır: topoloji, toplama fonksiyonu, aktivasyon fonksiyonu, öğrenme stratejisi, öğrenme kuralı.', 2, 'Sunum 3 · Bilginin ağırlıklarda saklanması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u3-hebb', 'ysa', 'ys-u3', 3, 'mcq', 'derived', '"Birlikte etkin olan iki hücre arasındaki bağ güçlenir" düşüncesi hangi kurala aittir?', '{"choices":["Hebb kuralı","Delta kuralı","Kohonen kuralı","Kosko-Klopf kuralı"]}', '{"index":0}', 'Bu 1949''da anlatılan **Hebb** kuralıdır; derlemedeki sorularda "rastlantısal öğrenme" adıyla geçer. Delta kuralı hatayı, Kohonen kuralı yarışmayı kullanır.', 2, 'Sunum 3 · Öğrenme kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-v20-4', 'ysa', 'ys-u4', 4, 'num', 'original', '| X1 | X2 | HEDEF |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

Başlangıç ağırlık değerleri; w1=0.5, w2=0.5, bias_w=-0.5, Öğrenme katsayısı: 0,5

ÇIKIŞ = 1 eğer NET > 1, 0 eğer NET <= 1

Yukarıda verilen değerleri ve perceptron algoritmasını kullanarak ağı eğitiniz, ağırlık değerlerini bulunuz (30p).

Boşluk 1: eğitim sonunda [w1 w2 bias_w]', '{"blanks":1}', '{"blanks":[["[1 1 0.5]±0.005"]]}', '$NET = w_1x_1 + w_2x_2 + b$ (bias girişi 1). Hata varsa $w \leftarrow w + \eta E x$ ve $b \leftarrow b + \eta E$, $E = \text{hedef} - \text{çıkış}$. Eşik $NET > 1$''dir.
---
**1. epok, (0, 0):** $NET = -0.5$, çıkış 0, hedef 0. Değişmez.
---
**(0, 1):** $NET = 0.5 - 0.5 = 0$, çıkış 0, hedef 1, $E = 1$. $w_2 = 1$, $b = 0$ ($x_1 = 0$ olduğu için $w_1$ değişmez).
---
**(1, 0):** $NET = 0.5$, eşiği geçmez, çıkış 0, $E = 1$. $w_1 = 1$, $b = 0.5$.
---
**(1, 1):** $NET = 1 + 1 + 0.5 = 2.5$, çıkış 1. Değişmez.
---
**2. epok:** NET değerleri $0.5,\ 1.5,\ 1.5,\ 2.5$; çıkışlar 0, 1, 1, 1. Hata kalmadı, eğitim biter: $w_1 = 1$, $w_2 = 1$, $b = 0.5$.', 3, '2020 Vize, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-1', 'ysa', 'ys-u4', 4, 'mcq', 'original', 'Perceptron model kaç katmanlıdır?', '{"choices":["bir katmanlı","iki katmanlı","üç katmanlı","katmansız","dört katmanlı"]}', '{"index":0}', 'Perceptron **tek katmanlı** ağdır. Girdi katmanı hesap yapmadığı için bu adlandırmada sayılmaz; hesap yapan tek katman çıktıdır.', 1, 'Soru derlemesi 1, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-11', 'ysa', 'ys-u4', 4, 'tf', 'original', 'Perceptron XOR işlemini gerçekleştirebilmektedir.', '{}', '{"value":false}', 'Yanlış. XOR''un iki sınıfı tek bir doğruyla ayrılamaz; tek katmanlı perceptron ise yalnızca doğrusal sınır çizebilir.', 1, 'Soru derlemesi 1, soru 11', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-bias-giris', 'ysa', 'ys-u4', 4, 'mcq', 'derived', 'Tek katmanlı algılayıcıda bias''ın girişi hangi değerdedir?', '{"choices":["Her zaman 0","Her zaman 1","Öğrenme katsayısı kadar","Beklenen çıktı kadar"]}', '{"index":1}', 'Bias girişi **sabit 1**''dir; değişen, onun ağırlığıdır. Bias, bütün girdiler 0 olduğunda da net girdinin sıfırdan farklı olabilmesini sağlar.', 1, 'Sunum 3-4 · Tek katmanlı algılayıcı ve bias', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-rosenblatt', 'ysa', 'ys-u4', 4, 'mcq', 'derived', 'Perceptron kim tarafından, hangi amaçla geliştirildi?', '{"choices":["Hopfield, eniyileme için","Kohonen, kümeleme için","Rosenblatt, şekil sınıflandırma için","Widrow, gürültü süzme için"]}', '{"index":2}', 'Perceptron 1958''de **Rosenblatt** tarafından şekil sınıflandırma amacıyla geliştirildi.', 1, 'Sunum 3-4 · Tek katmanlı algılayıcı ve bias', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-katmanlar', 'ysa', 'ys-u4', 4, 'tf', 'derived', 'Tek katmanlı algılayıcıda her çıktı elemanı bütün girdi elemanlarına bağlıdır.', '{}', '{"value":true}', 'Doğru. Ara katman yoktur; her girdi-çıktı bağının kendi ağırlığı vardır.', 1, 'Sunum 3-4 · Tek katmanlı algılayıcı ve bias', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-yon', 'ysa', 'ys-u4', 4, 'mcq', 'derived', 'Hedef 0 iken perceptron 1 ürettiyse ağırlıklar nasıl değişir?', '{"choices":["$w_i + \\eta x_i$","$w_i - \\eta x_i$","$w_i \\cdot \\eta x_i$","Değişmez"]}', '{"index":1}', 'Çıktı fazla büyük çıkmıştır, NET azalmalıdır: $w_i \leftarrow w_i - \eta x_i$. Tek formülle $E = B - \text{Ç} = -1$ alınır ve $w_i + \eta E x_i$ yazılır.', 1, 'Sunum 3-4 · Perceptron öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-adim', 'ysa', 'ys-u4', 4, 'num', 'derived', 'Ağın çıktısı $NET = w_1x_1 + w_2x_2 + b$ için $NET > 0$ ise 1, değilse 0''dır; bias ağırlığı da güncellenir.

$w = (0.4, -0.2)$, $b = 0.1$, $\eta = 0.3$. Ağa $x = (1, 2)$ örneği gösteriliyor, hedef 0. Bu adımdan sonraki değerleri bul.

Boşluk 1: NET, Boşluk 2: yeni [w1 w2 b]', '{"blanks":2}', '{"blanks":[["0.1"],["[0.1 -0.8 -0.2]±0.005"]]}', 'Önce çıktı bulunur, hata varsa her ağırlık kendi girdisiyle orantılı değiştirilir.
---
$NET = 0.4 \cdot 1 + (-0.2) \cdot 2 + 0.1 = 0.1$. $NET > 0$ olduğu için çıktı 1.
---
$E = 0 - 1 = -1$.
---
$w_1 = 0.4 - 0.3 \cdot 1 = 0.1$, $w_2 = -0.2 - 0.3 \cdot 2 = -0.8$, $b = 0.1 - 0.3 = -0.2$.', 2, 'Sunum 3-4 · Perceptron öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-sifir-girdi', 'ysa', 'ys-u4', 4, 'mcq', 'derived', '$x = (0, 1)$ örneğinde perceptron yanlış sonuç verdi. Hangi değerler güncellenir?', '{"choices":["Yalnızca $w_1$","$w_1$ ve $w_2$","$w_1$ ve bias","$w_2$ ve bias"]}', '{"index":3}', 'Değişim $\eta E x_i$''dir. $x_1 = 0$ olduğu için $w_1$ değişmez; bias girişi 1 olduğu için bias değişir.', 2, 'Sunum 3-4 · Perceptron öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-dogru-cikti', 'ysa', 'ys-u4', 4, 'tf', 'derived', 'Perceptron bir örnekte hedefle aynı çıktıyı üretirse ağırlıklar yine de küçük bir miktar değiştirilir.', '{}', '{"value":false}', 'Yanlış. $E = 0$ olduğu için değişim de 0''dır; sınıf ayracı o örnek için doğru yerdedir.', 1, 'Sunum 3-4 · Perceptron öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-esik-sabit', 'ysa', 'ys-u4', 4, 'num', 'derived', 'Bias''sız bir perceptronda $w = (1, 2)$, eşik $\phi = -1$ (sabit, güncellenmiyor), $\eta = 0.5$. $NET > \phi$ ise çıktı 1, değilse 0. Örnekler: $(1, 0) \to 1$ ve $(0, 1) \to 0$. Eğitim bitene kadar sırayla gösteriliyor.

Boşluk 1: son w2, Boşluk 2: yapılan toplam güncelleme sayısı', '{"blanks":2}', '{"blanks":[["-1"],["6±0"]]}', 'İlk örnekte $NET = w_1 = 1 > -1$, çıktı 1, doğru. $w_1$ hiç değişmez.
---
İkinci örnekte $NET = w_2$''dir. Hedef 0 olduğu için $w_2 \le -1$ olmalıdır; yanlış oldukça $w_2$ her seferinde $0.5$ azalır.
---
$2 \to 1.5 \to 1 \to 0.5 \to 0 \to -0.5 \to -1$: **6 güncelleme**.
---
$w_2 = -1$ iken $NET = -1 > -1$ sağlanmaz, çıktı 0 olur ve eğitim biter.', 2, 'Sunum 3-4 · Perceptronu epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-and', 'ysa', 'ys-u4', 4, 'num', 'derived', 'Ağın çıktısı $NET = w_1x_1 + w_2x_2 + b$ için $NET > 0$ ise 1, değilse 0''dır; bias ağırlığı da güncellenir.

AND işlemi öğretiliyor: örnekler sırasıyla $(0,0) \to 0$, $(0,1) \to 0$, $(1,0) \to 0$, $(1,1) \to 1$. Başlangıç: $w = (0.4, 0.3)$, $b = -0.2$, $\eta = 0.2$. **Birinci epok** sonunda değerler ne olur?

Boşluk 1: [w1 w2 b]', '{"blanks":1}', '{"blanks":[["[0.4 0.1 -0.4]±0.005"]]}', 'Dört örnek sırayla gösterilir; ağırlık değiştiyse sonraki örnek **yeni** ağırlıklarla hesaplanır.
---
$(0,0)$: $NET = -0.2$, çıktı 0, doğru.
---
$(0,1)$: $NET = 0.3 - 0.2 = 0.1$, çıktı 1, hedef 0, $E = -1$. $w_2 = 0.1$, $b = -0.4$.
---
$(1,0)$: $NET = 0.4 - 0.4 = 0$; $0 > 0$ sağlanmaz, çıktı 0, doğru.
---
$(1,1)$: $NET = 0.4 + 0.1 - 0.4 = 0.1$, çıktı 1, doğru. Sonuç $[0.4\ 0.1\ {-0.4}]$; ikinci epok hatasız geçer.', 3, 'Sunum 3-4 · Perceptronu epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-and-iki-hata', 'ysa', 'ys-u4', 4, 'num', 'derived', 'Ağın çıktısı $NET = w_1x_1 + w_2x_2 + b$ için $NET > 0$ ise 1, değilse 0''dır; bias ağırlığı da güncellenir.

AND işlemi öğretiliyor: örnekler sırasıyla $(0,0) \to 0$, $(0,1) \to 0$, $(1,0) \to 0$, $(1,1) \to 1$. Başlangıç: $w = (0.5, 0.5)$, $b = 0$, $\eta = 0.5$. Birinci epoku yap.

Boşluk 1: epok sonunda [w1 w2 b], Boşluk 2: epoktaki hatalı örnek sayısı', '{"blanks":2}', '{"blanks":[["[1 0.5 0]±0.005"],["2±0"]]}', '$(0,0)$: $NET = 0$, çıktı 0, doğru.
---
$(0,1)$: $NET = 0.5$, çıktı 1, $E = -1$. $w_2 = 0$, $b = -0.5$.
---
$(1,0)$: $NET = 0.5 - 0.5 = 0$, çıktı 0, doğru.
---
$(1,1)$: $NET = 0.5 + 0 - 0.5 = 0$, çıktı 0, hedef 1, $E = 1$. $w_1 = 1$, $w_2 = 0.5$, $b = 0$. İki örnekte hata oldu.', 3, 'Sunum 3-4 · Perceptronu epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-dur', 'ysa', 'ys-u4', 4, 'mcq', 'derived', 'Perceptron eğitimi ne zaman tamamlanmış sayılır?', '{"choices":["İlk epok bittiğinde","Bir örnek doğru bilindiğinde","Bütün ağırlıklar pozitif olduğunda","Bir epok boyunca hiç hata olmadığında"]}', '{"index":3}', 'Bir örneği düzeltmek ötekini bozabilir. Bu yüzden **bütün** örneklerin aynı ağırlıklarla doğru çıktığı bir epok gerekir.', 1, 'Sunum 3-4 · Perceptronu epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-kesim', 'ysa', 'ys-u4', 4, 'num', 'derived', '$w = (2, 4)$, $b = -4$ olan perceptronun karar doğrusu $NET = 0$''dır. Doğru eksenleri nerede keser?

Boşluk 1: x2 = 0 iken x1, Boşluk 2: x1 = 0 iken x2', '{"blanks":2}', '{"blanks":[["2"],["1"]]}', 'Karar doğrusu: $2x_1 + 4x_2 - 4 = 0$.
---
$x_2 = 0$: $2x_1 = 4$, $x_1 = 2$.
---
$x_1 = 0$: $4x_2 = 4$, $x_2 = 1$. Doğrunun bir yanında çıktı 1, öteki yanında 0''dır.', 2, 'Sunum 3-4 · Karar doğrusu, doğrusal ayrılabilirlik ve XOR', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-hangi-kapi', 'ysa', 'ys-u4', 4, 'mcq', 'derived', '$w = (1, 1)$, $b = -1.5$ ve $NET > 0 \Rightarrow 1$ kuralıyla çalışan perceptron hangi mantık işlemini yapar?', '{"choices":["OR","AND","XOR","NAND"]}', '{"index":1}', 'NET değerleri: $(0,0)$ için $-1.5$, tek 1 için $-0.5$, $(1,1)$ için $0.5$. Yalnızca $(1,1)$ çıktı 1 verir: **AND**. $b = -0.5$ olsaydı OR olurdu.', 2, 'Sunum 3-4 · Karar doğrusu, doğrusal ayrılabilirlik ve XOR', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u4-ayrilabilir', 'ysa', 'ys-u4', 4, 'mcq', 'derived', 'Bir veri kümesinin **doğrusal ayrılabilir** olması ne demektir?', '{"choices":["Bütün noktalar bir doğru üzerindedir","Sınıflar eşit sayıda örnek içerir","Sınıfları bir doğru ya da düzlem ayırabilir","Girdiler yalnızca 0 ve 1 değerini alır"]}', '{"index":2}', 'İki sınıf bir doğrunun (çok girdide bir düzlemin) iki yanında kalabiliyorsa küme doğrusal ayrılabilirdir; perceptron yalnızca böyle kümeleri öğrenir.', 1, 'Sunum 3-4 · Karar doğrusu, doğrusal ayrılabilirlik ve XOR', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-v20-5', 'ysa', 'ys-u5', 5, 'num', 'original', '| X1 | X2 | HEDEF |
|---|---|---|
| 0 | 0 | -1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | -1 |

Başlangıç ağırlık değerleri; w1=0.2, w2=0.7, Öğrenme katsayısı: 0.1

ÇIKIŞ = 1 eğer NET > 0, -1 eğer NET <= 0

Yukarıda verilen değerleri ve adaline algoritmasını kullanarak ağı eğitiniz, ağırlık değerlerini bulunuz (2 epok yeterli) (30p).

Boşluk 1: 2. epok sonunda [w1 w2]', '{"blanks":1}', '{"blanks":[["[0 0.3]±0.005"]]}', 'Bias verilmediği için $NET = w_1x_1 + w_2x_2$. Sunumdaki kuralda hata çıktıdan hesaplanır: $E = B - \text{Ç}$, $w \leftarrow w + \alpha E x$. Çıkış ±1 olduğundan hata 0 ya da ±2''dir.
---
**1. epok:** $(0,0)$: $NET = 0$, çıkış −1, doğru. $(0,1)$: $0.7$, çıkış 1, doğru. $(1,0)$: $0.2$, çıkış 1, doğru.
---
$(1,1)$: $NET = 0.9$, çıkış 1, hedef −1, $E = -2$. $w_1 = 0.2 - 0.2 = 0$, $w_2 = 0.7 - 0.2 = 0.5$.
---
**2. epok:** $(0,0)$ ve $(0,1)$ doğru. $(1,0)$: $NET = 0$, çıkış −1, hedef 1, $E = 2$. $w_1 = 0.2$.
---
$(1,1)$: $NET = 0.2 + 0.5 = 0.7$, çıkış 1, $E = -2$. $w_1 = 0$, $w_2 = 0.3$.
---
Sonuç $w = (0,\ 0.3)$. Tablo XOR olduğu için eğitim sürse de hata sıfırlanmaz; soru bu yüzden "2 epok yeterli" der.', 3, '2020 Vize, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-acilim', 'ysa', 'ys-u5', 5, 'mcq', 'derived', 'ADALINE adı hangi ifadenin kısaltmasıdır?', '{"choices":["Advanced Linear Network","Additive Line Estimator","Adaptive Linear Element","Adapted Line Equation"]}', '{"index":2}', '**ADAptive LINear Element**, uyarlanabilir doğrusal eleman. Widrow ve Hoff, 1959.', 1, 'Sunum 4 · ADALINE''ın yapısı ve en küçük kareler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-lms', 'ysa', 'ys-u5', 5, 'fill', 'derived', 'ADALINE, hatanın karesini en aza indirmeye dayanan en küçük ____ yöntemini kullanır.', '{"blanks":1}', '{"blanks":[["kareler","ortalama kareler","kare"]]}', 'En küçük **kareler** (least mean square, LMS). Bu yöntemden çıkan öğrenme kuralı delta kuralıdır.', 1, 'Sunum 4 · ADALINE''ın yapısı ve en küçük kareler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-fark', 'ysa', 'ys-u5', 5, 'mcq', 'derived', 'Perceptron ile ADALINE arasındaki kuramsal fark hangisidir?', '{"choices":["ADALINE hatanın karesini en aza indirir","ADALINE danışmansız öğrenir","ADALINE bias kullanamaz","ADALINE birden çok ara katman üzerinden öğrenir"]}', '{"index":0}', 'İkisi de tek katmanlı ve danışmanlıdır. Perceptron yalnızca yanlış sınıflandırınca düzeltir; ADALINE''ın kuralı **kare hatayı en aza indirme** düşüncesinden türetilir.', 2, 'Sunum 4 · ADALINE''ın yapısı ve en küçük kareler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-formul', 'ysa', 'ys-u5', 5, 'mcq', 'derived', 'Delta kuralı hangisidir? ($B$ beklenen, $\text{Ç}$ gerçekleşen çıktı)', '{"choices":["$W_{yeni} = W_{eski} + \\alpha (\\text{Ç} - B) X$","$W_{yeni} = W_{eski} + \\alpha (B - \\text{Ç}) X$","$W_{yeni} = \\alpha (B - \\text{Ç}) X$","$W_{yeni} = W_{eski} + \\alpha (B \\, \\text{Ç}) X$"]}', '{"index":1}', '$E = B - \text{Ç}$ sırası önemlidir: çıktı küçük kaldıysa $E > 0$ olur ve pozitif girdinin ağırlığı artar.', 1, 'Sunum 4 · Delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-hata-degerleri', 'ysa', 'ys-u5', 5, 'mcq', 'derived', 'Hedefi ve çıktısı yalnızca 1 ya da −1 olabilen bir ADALINE''da $E = B - \text{Ç}$ hangi değerleri alabilir?', '{"choices":["−1, 0, 1","0, 1","−2, −1, 1, 2","−2, 0, 2"]}', '{"index":3}', 'Doğruysa 0; hedef 1 çıktı −1 ise 2; hedef −1 çıktı 1 ise −2. Ağırlık değişimi bu yüzden perceptrondakinin (0/1) iki katıdır.', 2, 'Sunum 4 · Delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-adim', 'ysa', 'ys-u5', 5, 'num', 'derived', 'ADALINE: $NET = w_1x_1 + w_2x_2 + b$; $NET \ge 0$ ise $\text{Ç} = 1$, değilse $\text{Ç} = -1$; $E = B - \text{Ç}$. $w = (0.4, -0.3)$, $b = 0.2$, $\alpha = 0.2$. $x = (1, 1)$, $B = -1$ örneği gösterildikten sonra değerler ne olur?

Boşluk 1: NET, Boşluk 2: yeni [w1 w2 b]', '{"blanks":2}', '{"blanks":[["0.3"],["[0 -0.7 -0.2]±0.005"]]}', '$NET = 0.4 - 0.3 + 0.2 = 0.3 \ge 0$, çıktı $\text{Ç} = 1$.
---
$E = B - \text{Ç} = -1 - 1 = -2$. Değişim: $\alpha E x_i = 0.2 \cdot (-2) \cdot 1 = -0.4$.
---
$w_1 = 0.4 - 0.4 = 0$, $w_2 = -0.3 - 0.4 = -0.7$, $b = 0.2 - 0.4 = -0.2$.', 2, 'Sunum 4 · Delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-dogrusal', 'ysa', 'ys-u5', 5, 'num', 'derived', 'Çıktısı doğrudan NET olan (aktivasyonu doğrusal, $\text{Ç} = NET$) tek girişli bir ADALINE''da $w = 0.5$, $b = 0.1$, $\alpha = 0.1$. $x = 2$, $B = 2$ için delta kuralını uygula.

Boşluk 1: E, Boşluk 2: yeni w, Boşluk 3: yeni b', '{"blanks":3}', '{"blanks":[["0.9"],["0.68"],["0.19"]]}', 'Çıktı eşiklenmediği için hata ara değerler alabilir.
---
$\text{Ç} = NET = 0.5 \cdot 2 + 0.1 = 1.1$, $E = 2 - 1.1 = 0.9$.
---
$w = 0.5 + 0.1 \cdot 0.9 \cdot 2 = 0.68$
---
$b = 0.1 + 0.1 \cdot 0.9 = 0.19$. Yeni çıktı $1.55$ olur; hedefe yaklaşmıştır.', 2, 'Sunum 4 · Delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-epok', 'ysa', 'ys-u5', 5, 'num', 'derived', 'ADALINE: $NET = w_1x_1 + w_2x_2 + b$; $NET \ge 0$ ise $\text{Ç} = 1$, değilse $-1$; $E = B - \text{Ç}$. Örnekler sırasıyla $(-1,-1) \to -1$, $(-1,1) \to -1$, $(1,-1) \to -1$, $(1,1) \to 1$. Başlangıç: $w = (0.2, -0.4)$, $b = 0.1$, $\alpha = 0.2$. Birinci epok sonunda değerler ne olur?

Boşluk 1: [w1 w2 b]', '{"blanks":1}', '{"blanks":[["[0.6 0.8 -0.3]±0.005"]]}', 'Hata olduğunda değişim $\alpha E x_i = \pm 0.4 \cdot x_i$''dir. Girdi −1 ise değişimin işareti de döner.
---
$(-1,-1)$: $NET = -0.2 + 0.4 + 0.1 = 0.3$, $\text{Ç} = 1$, $E = -2$. $w = (0.6,\ 0)$, $b = -0.3$.
---
$(-1,1)$: $NET = -0.6 + 0 - 0.3 = -0.9$, $\text{Ç} = -1$, doğru.
---
$(1,-1)$: $NET = 0.6 - 0 - 0.3 = 0.3$, $\text{Ç} = 1$, $E = -2$. $w = (0.2,\ 0.4)$, $b = -0.7$.
---
$(1,1)$: $NET = 0.2 + 0.4 - 0.7 = -0.1$, $\text{Ç} = -1$, $E = 2$. $w = (0.6,\ 0.8)$, $b = -0.3$. İkinci epok hatasızdır.', 3, 'Sunum 4 · ADALINE''ı epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-isaret', 'ysa', 'ys-u5', 5, 'mcq', 'derived', '$E = -2$ ve $x_1 = -1$ ise delta kuralına göre $w_1$ nasıl değişir? ($\alpha > 0$)', '{"choices":["Artar","Azalır","Değişmez","Sıfırlanır"]}', '{"index":0}', '$\Delta w_1 = \alpha E x_1 = \alpha \cdot (-2) \cdot (-1) = 2\alpha > 0$. Hatanın değil, **hata ile girdinin çarpımının** işareti belirler.', 2, 'Sunum 4 · ADALINE''ı epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-sira', 'ysa', 'ys-u5', 5, 'tf', 'derived', 'Bir örnekte ağırlıklar güncellendiyse, aynı epoktaki sonraki örnek yeni ağırlıklarla hesaplanır.', '{}', '{"value":true}', 'Doğru. Vizedeki hesaplarda her örnekten sonra güncelleme yapılır; sonraki örneği eski ağırlıkla hesaplamak en sık yapılan hatadır.', 1, 'Sunum 4 · ADALINE''ı epok epok eğitme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-madaline', 'ysa', 'ys-u5', 5, 'fill', 'derived', 'Birden fazla ADALINE ünitesinin bir araya gelmesiyle oluşan ağa ____ denir.', '{"blanks":1}', '{"blanks":[["MADALINE"]]}', '**MADALINE**, "çok sayıda ADALINE" anlamındadır.', 1, 'Sunum 4 · MADALINE', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-madaline-birlestir', 'ysa', 'ys-u5', 5, 'mcq', 'derived', 'Sunumdaki MADALINE yapısında ADALINE''ların çıktıları son elemanda nasıl birleştirilir?', '{"choices":["Ortalaması alınarak","En büyüğü seçilerek","Sigmoidden geçirilerek","AND ya da OR işlemiyle"]}', '{"index":3}', 'Son eleman ±1 olan çıktıları **AND ya da OR** ile tek karara indirir.', 1, 'Sunum 4 · MADALINE', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u5-madaline-xor', 'ysa', 'ys-u5', 5, 'num', 'derived', 'İki ADALINE ve OR birleştiricisi olan bir MADALINE''da birinci hücre $NET_1 = x_1 - x_2 - 0.5$, ikinci hücre $NET_2 = -x_1 + x_2 - 0.5$ hesaplıyor. $NET \ge 0$ ise çıktı 1, değilse −1; OR''un çıktısı da ±1. $(x_1, x_2) = (1, 0)$ için değerleri bul.

Boşluk 1: birinci çıktı, Boşluk 2: ikinci çıktı, Boşluk 3: ağın çıktısı', '{"blanks":3}', '{"blanks":[["1±0"],["-1±0"],["1±0"]]}', '$NET_1 = 1 - 0 - 0.5 = 0.5$, çıktı 1.
---
$NET_2 = -1 + 0 - 0.5 = -1.5$, çıktı −1.
---
OR: en az biri 1 olduğu için ağın çıktısı 1.
---
Dört girdiyi de denersen $(0,1)$ ve $(1,0)$ için 1, ötekiler için −1 bulunur: iki doğru birlikte **XOR**''u çözer.', 3, 'Sunum 4 · MADALINE', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-22', 'ysa', 'ys-u6', 6, 'fill', 'original', 'Multi layer perceptron katmanları ____, ____ ve ____ dır. (Girişten çıkışa sırayla yaz.)', '{"blanks":3}', '{"blanks":[["giriş katmanı","giriş","girdi katmanı","girdi"],["gizli katman","gizli","ara katman","ara"],["çıkış katmanı","çıkış","çıktı katmanı","çıktı"]]}', '**Giriş, gizli (ara) ve çıkış** katmanı. Ara katman birden fazla olabilir.', 1, 'Soru derlemesi 1, soru 22', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-3', 'ysa', 'ys-u6', 6, 'mcq', 'original', 'C,T,I,H karakterleri 3x3 lük matris karakter setinde tanınmak istenmiştir. Bu işlem için MLP(Multi Layer Perceptron) ağı kullanılmıştır. Ağın giriş ve çıkış katman sayıları aşağıda verilenlerden hangisi olabilir.', '{"choices":["Giriş 3, çıkış 4","Giriş 9, çıkış 4","Giriş 3, çıkış 9","Giriş 9, çıkış 3","Giriş 4, çıkış 3"]}', '{"index":1}', 'Soru katmanlardaki **eleman** sayısını sorar. $3 \times 3 = 9$ hücrenin her biri bir giriş, dört karakterin her biri bir çıkış elemanıdır: **9 giriş, 4 çıkış**.', 2, 'Soru derlemesi 2, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-4', 'ysa', 'ys-u6', 6, 'mcq', 'original', 'Aşağıdakilerden hangisi XOR problemi için en uygun perceptron yapısıdır?', '{"choices":["Tek katmanlı","İki katmanlı","Üç katmanlı","Dört katmanlı","Beş katmanlı"]}', '{"index":2}', 'Giriş, bir ara katman ve çıkış: **üç katman** yeter. Bu sayım girişi de sayar. Yalnızca ağırlıklı katmanları sayan kaynaklar aynı ağa "iki katmanlı" der; anahtar ve ders gösterimi giriş dahil sayar.', 2, 'Soru derlemesi 2, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-5', 'ysa', 'ys-u6', 6, 'mcq', 'original', 'MLP yapısında aşağıdakilerden hangisi yoktur?', '{"choices":["Transfer fonksiyonu","İşlem elemanı","Çıkış katmanı","Gizli katman","Hata katmanı"]}', '{"index":4}', 'Hata ayrı bir katmanda değil, çıkış katmanında hesaplanır ve ağırlıklar üzerinden geriye dağıtılır.', 1, 'Soru derlemesi 2, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-14', 'ysa', 'ys-u6', 6, 'mcq', 'original', 'MLP için hangisi yanlıştır?', '{"choices":["İleri yayılımlıdır.","Gizli katmanlara sahiptir.","Kullanılan ilk ağırlıklar hiçbir zaman değişmez.","Giriş ve çıkış katmanları birbirleri ile doğrudan bağlı değildir.","Sonuçlar çıkış katmanında oluşur."]}', '{"index":2}', 'İlk ağırlıklar yalnızca başlangıç noktasıdır; öğrenme onların **değişmesidir**.', 1, 'Soru derlemesi 2, soru 14', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-29', 'ysa', 'ys-u6', 6, 'mcq', 'original', 'BP algoritması için düşünüldüğünde aşağıdaki sıralı işlem adımlarından hangisi yanlış olur?', '{"choices":["Çıkış Nöronları için hata katsayılarını hesapla","Çıkış katmanı ağırlıklarını güncelle","Giriş değerlerini değiştir","Gizli katman hatalarını (geriye yayılım) hesapla","Gizli katman ağırlıklarını güncelle"]}', '{"index":2}', 'Giriş örneğin kendisidir, **değiştirilmez**; değişen yalnızca ağırlıklardır. Gizli katman hatası hesaplanırken çıkış ağırlıklarının güncellenmeden önceki değeri kullanılır.', 1, 'Soru derlemesi 2, soru 29', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-33', 'ysa', 'ys-u6', 6, 'fill', 'original', 'Çok katmanlı Perceptron giriş ve çıkış katmanları arasında birden fazla katmanın kullanıldığı ____ yayılımlı YSA sistemidir.', '{"blanks":1}', '{"blanks":[["ileri"]]}', 'Bilgi girişten çıkışa akar: **ileri** yayılımlı. Geriye yayılan bilgi değil, eğitim sırasındaki hatadır. (Ara katman sayısı bir de olabilir.)', 1, 'Soru derlemesi 2, soru 33', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-iki-asama', 'ysa', 'ys-u6', 6, 'fill', 'derived', 'Genelleştirilmiş delta kuralının iki aşaması vardır: ____ doğru hesaplama ve ____ doğru hesaplama.', '{"blanks":2}', '{"blanks":[["ileri"],["geri","geriye"]]}', '**İleri** aşamada çıktı, **geri** aşamada hatanın ağırlıklara dağıtılması hesaplanır.', 1, 'Sunum 5 · ÇKA''nın yapısı ve genelleştirilmiş delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-neden-cka', 'ysa', 'ys-u6', 6, 'mcq', 'derived', 'ÇKA''nın geliştirilmesindeki başlıca neden neydi?', '{"choices":["Eğitim verisini azaltmak","Doğrusal olmayan problemleri çözmek","Beklenen çıktıya gerek kalmaması","Bias kullanımını kaldırmak"]}', '{"index":1}', 'Tek katmanlı ağlar XOR gibi **doğrusal olmayan** problemleri çözemez; ara katman bu sınırı kaldırır.', 1, 'Sunum 5 · ÇKA''nın yapısı ve genelleştirilmiş delta kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-ileri', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Bias''sız 2-2-1 ağı, sigmoid. Girdi → ara: $A_{11} = 0.5$, $A_{12} = -0.4$, $A_{21} = 0.3$, $A_{22} = 0.6$ (ilk indis girdi, ikinci indis ara eleman). Ara → çıktı: $W_{1} = 0.8$, $W_{2} = -0.5$. $x = (1, 1)$ için ileri hesabı yap (en az üç ondalık).

Boşluk 1: ara elemanların NET değerleri [NET1 NET2], Boşluk 2: ara çıktılar [Ç1 Ç2], Boşluk 3: ağın çıktısı', '{"blanks":3}', '{"blanks":[["[0.8 0.2]±0.002"],["[0.690 0.550]±0.002"],["0.569±0.002"]]}', 'Her elemanda önce NET, sonra sigmoid.
---
$NET_1 = 0.5 + 0.3 = 0.8$, $NET_2 = -0.4 + 0.6 = 0.2$.
---
$\text{Ç}_1 = \frac{1}{1+e^{-0.8}} \approx 0.690$, $\text{Ç}_2 = \frac{1}{1+e^{-0.2}} \approx 0.550$.
---
$NET = 0.8 \cdot 0.690 - 0.5 \cdot 0.550 \approx 0.277$, çıktı $\approx 0.569$.', 2, 'Sunum 5 · İleri doğru hesaplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-girdi-elemani', 'ysa', 'ys-u6', 6, 'tf', 'derived', 'ÇKA''da girdi elemanının çıktısı, aldığı girdinin sigmoidden geçirilmiş halidir.', '{}', '{"value":false}', 'Yanlış. Girdi katmanı bilgiyi değiştirmeden geçirir: $\text{Ç}_k = G_k$. Sigmoid ara ve çıktı elemanlarında uygulanır.', 1, 'Sunum 5 · İleri doğru hesaplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-doyma', 'ysa', 'ys-u6', 6, 'mcq', 'derived', 'Girdileri 10, 30, 20 olan bir ağda bir ara elemanın NET''i 7, çıktısı 0.999 çıkıyor. Bu elemanın δ''sı neden çok küçük olur?', '{"choices":["Öğrenme katsayısı küçük olduğu için","Beklenen çıktı 1 olduğu için","Sigmoidin türevi burada sıfıra yakın olduğu için","Girdi değerleri negatif olmadığı için"]}', '{"index":2}', '$\text{Ç}(1 - \text{Ç}) = 0.999 \cdot 0.001 \approx 0.001$. Sigmoid **doymuştur**; bu yüzden girdiler çoğunlukla küçük bir aralığa ölçeklenir.', 3, 'Sunum 5 · İleri doğru hesaplama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-th', 'ysa', 'ys-u6', 6, 'num', 'derived', 'İki çıktılı bir ağ $(0.8, 0.3)$ üretti, beklenen $(1, 0)$. Toplam hata $TH = \frac{1}{2}\sum E_m^2$ kaçtır?', '{"blanks":1}', '{"blanks":[["0.065"]]}', '$E_1 = 1 - 0.8 = 0.2$, $E_2 = 0 - 0.3 = -0.3$.
---
Kareler: $0.04$ ve $0.09$, toplam $0.13$.
---
$TH = 0.13 / 2 = 0.065$.', 1, 'Sunum 5 · Çıktı hatası ve toplam hata', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-kare-neden', 'ysa', 'ys-u6', 6, 'mcq', 'derived', 'Toplam hatada elemanların hataları neden doğrudan toplanmaz da kareleri alınır?', '{"choices":["Kareler daha hızlı hesaplandığı için","Zıt işaretli hatalar birbirini götürmesin diye","Çıktı 0 ile 1 arasında kalsın diye","Öğrenme katsayısı küçülsün diye"]}', '{"index":1}', '$0.3$ ve $-0.3$ hatalarının toplamı 0''dır, oysa ağ iki çıktıda da yanılmıştır. **Kare** alınca hatalar birbirini götürmez.', 2, 'Sunum 5 · Çıktı hatası ve toplam hata', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-delta-cikti', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Sigmoid kullanan bir çıktı elemanının çıktısı $0.6$, beklenen değer 1. δ kaçtır?', '{"blanks":1}', '{"blanks":[["0.096"]]}', '$\delta_m = \text{Ç}_m (1 - \text{Ç}_m) E_m$
---
$E = 1 - 0.6 = 0.4$
---
$0.6 \cdot 0.4 \cdot 0.4 = 0.096$', 1, 'Sunum 5 · Çıktı katmanı δ''sı, ağırlık değişimi ve momentum', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-momentum', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Ara → çıktı bağının ağırlığı $0.3$. $\delta = 0.096$, ara elemanın çıktısı $0.7$, $\lambda = 0.5$, momentum $\alpha = 0.8$ ve bir önceki değişim $\Delta A(t-1) = 0.02$. (En az dört ondalık yaz.)

Boşluk 1: yeni değişim, Boşluk 2: yeni ağırlık', '{"blanks":2}', '{"blanks":[["0.0496±0.0002"],["0.3496±0.0002"]]}', '$\Delta A(t) = \lambda \delta \text{Ç} + \alpha \Delta A(t-1)$
---
Delta kısmı: $0.5 \cdot 0.096 \cdot 0.7 = 0.0336$
---
Momentum kısmı: $0.8 \cdot 0.02 = 0.016$. Toplam $0.0496$.
---
$A(t) = 0.3 + 0.0496 = 0.3496$', 2, 'Sunum 5 · Çıktı katmanı δ''sı, ağırlık değişimi ve momentum', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-delta-isaret', 'ysa', 'ys-u6', 6, 'mcq', 'derived', 'Beklenen çıktı 0, sigmoid elemanın çıktısı 0.7. Bu elemana gelen ağırlıklar bir adımda nasıl değişir? (Ara çıktılar pozitif, momentum yok.)', '{"choices":["Hepsi artar","Bir kısmı artar","Hiçbiri değişmez","Hepsi azalır"]}', '{"index":3}', '$E = -0.7$, δ negatiftir. $\lambda \delta \text{Ç}_j$ de negatif olur; hepsi azalır ve çıktı 0''a yaklaşır.', 2, 'Sunum 5 · Çıktı katmanı δ''sı, ağırlık değişimi ve momentum', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-delta-ara', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Ara elemanın çıktısı $0.7$. Bu eleman, δ değerleri $0.1$ ve $-0.05$ olan iki çıktı elemanına sırasıyla $0.5$ ve $0.4$ ağırlıklarıyla bağlı. Ara elemanın δ''sı kaçtır? (En az dört ondalık yaz.)', '{"blanks":1}', '{"blanks":[["0.0063±0.0001"]]}', '$\delta_j = \text{Ç}_j(1 - \text{Ç}_j)\sum_m \delta_m A_{jm}$
---
$\sum = 0.1 \cdot 0.5 + (-0.05) \cdot 0.4 = 0.05 - 0.02 = 0.03$
---
$\text{Ç}_j(1-\text{Ç}_j) = 0.7 \cdot 0.3 = 0.21$
---
$0.21 \cdot 0.03 = 0.0063$', 2, 'Sunum 5 · Ara katman δ''sı ve girdi ağırlıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-ara-beklenen', 'ysa', 'ys-u6', 6, 'mcq', 'derived', 'Ara katmandaki bir elemanın hatası neden $E = B - \text{Ç}$ ile bulunmaz?', '{"choices":["Ara elemanın beklenen çıktısı bilinmediği için","Ara elemanın çıktısı hep 1 olduğu için","Ara katmanda aktivasyon kullanılmadığı için","Ara ağırlıklar eğitilmediği için"]}', '{"index":0}', 'Eğitim setinde yalnızca **çıktı katmanının** beklenen değeri vardır. Ara elemanın payı, bağlı olduğu çıktıların δ''ları ağırlıklarla geriye taşınarak bulunur.', 2, 'Sunum 5 · Ara katman δ''sı ve girdi ağırlıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-zincir', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Her katmanda bir eleman olan 1-1-1 ağı, sigmoid, $\lambda = 0.5$, momentum yok. Girdi → ara ağırlığı $0.4$, ara bias $0.1$; ara → çıktı ağırlığı $0.6$, çıktı bias $-0.2$. $x = 1.5$, $B = 1$ için bir adım uygula (en az üç ondalık).

Boşluk 1: ağın çıktısı, Boşluk 2: çıktı δ''sı, Boşluk 3: yeni ara → çıktı ağırlığı, Boşluk 4: yeni girdi → ara ağırlığı', '{"blanks":4}', '{"blanks":[["0.550±0.002"],["0.111±0.001"],["0.637±0.001"],["0.411±0.001"]]}', '**İleri:** $NET_a = 0.4 \cdot 1.5 + 0.1 = 0.7$, $\text{Ç}_a \approx 0.6682$. $NET_{\text{ç}} = 0.6 \cdot 0.6682 - 0.2 \approx 0.2009$, $\text{Ç} \approx 0.5501$.
---
**Çıktı δ''sı:** $E = 0.4499$; $\delta = 0.5501 \cdot 0.4499 \cdot 0.4499 \approx 0.1114$.
---
**Ara δ''sı** (eski ağırlıkla): $0.6682 \cdot 0.3318 \cdot 0.1114 \cdot 0.6 \approx 0.0148$.
---
**Ara → çıktı:** $0.6 + 0.5 \cdot 0.1114 \cdot 0.6682 \approx 0.6372$.
---
**Girdi → ara:** $0.4 + 0.5 \cdot 0.0148 \cdot 1.5 \approx 0.4111$.', 3, 'Sunum 5 · Ara katman δ''sı ve girdi ağırlıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-ornek-net', 'ysa', 'ys-u6', 6, 'num', 'derived', '3-2-2 ağında birinci ara elemana gelen ağırlıklar $0.2$, $-0.1$, $0.4$; ikinciye gelenler $0.7$, $-1.2$, $1.2$. Girdi $(10, 30, 20)$ için ara elemanların NET değerlerini bul.

Boşluk 1: NET1, Boşluk 2: NET2', '{"blanks":2}', '{"blanks":[["7"],["-5"]]}', '$NET_1 = 0.2 \cdot 10 - 0.1 \cdot 30 + 0.4 \cdot 20 = 2 - 3 + 8 = 7$
---
$NET_2 = 0.7 \cdot 10 - 1.2 \cdot 30 + 1.2 \cdot 20 = 7 - 36 + 24 = -5$', 1, 'Sunum 5 · 3-2-2 ağında tam bir geri yayılım adımı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u6-ornek-delta', 'ysa', 'ys-u6', 6, 'num', 'derived', 'Bir ağın iki sigmoid çıktısı $0.750$ ve $0.957$, beklenenler 1 ve 0. Çıktı δ''larını bul (en az üç ondalık).

Boşluk 1: birinci δ, Boşluk 2: ikinci δ', '{"blanks":2}', '{"blanks":[["0.0469±0.0005"],["-0.0394±0.0005"]]}', '$\delta = \text{Ç}(1 - \text{Ç})(B - \text{Ç})$
---
$0.750 \cdot 0.250 \cdot 0.250 \approx 0.0469$
---
$0.957 \cdot 0.043 \cdot (-0.957) \approx -0.0394$. İkinci çıktının hatası çok daha büyüktür, ama sigmoid doyduğu için δ''sı küçük kalır.', 2, 'Sunum 5 · 3-2-2 ağında tam bir geri yayılım adımı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-f20-4', 'ysa', 'ys-u7', 7, 'num', 'original', 'Soru 4 ve Soru 5 için sağda gösterilen YSA yapısı ve aşağıda belirtilen ağırlık değerlerini kullanınız.

[[G-S7-1]]

- Wxa11= 0.5, Wxa12= 0.2, Wxa21= - 0.5, Wxa22= 0.1
- Waç11= 0.4, Waç12= 0.7, Waç21= 0.6, Waç22= - 0.2

| X1 | X2 | Y1 | Y2 |
|---|---|---|---|
| 4 | 2 | 0 | 1 |

öğrenme katsayısı=0.9

geri yayılım algoritması, sigmoid fonksiyon ve yukarıda tabloda verilen değerleri kullanarak;

SORU 4) Toplam Hatayı hesaplayınız (15p).

Boşluk 1: toplam hata (en az üç ondalık)', '{"blanks":1}', '{"blanks":[["0.312±0.002"]]}', 'Önce ileri hesap yapılır, sonra $TH = \frac{1}{2}\sum E_m^2$. Bias verilmediği için yoktur. Wxa12, X1''den A2''ye giden ağırlıktır.
---
**Ara NET:** $A_1$: $0.5 \cdot 4 + (-0.5) \cdot 2 = 1$. $A_2$: $0.2 \cdot 4 + 0.1 \cdot 2 = 1$.
---
**Ara çıktı:** ikisi de $\frac{1}{1 + e^{-1}} \approx 0.7311$.
---
**Çıktı NET:** $\text{Ç}_1$: $0.4 \cdot 0.7311 + 0.6 \cdot 0.7311 \approx 0.7311$. $\text{Ç}_2$: $0.7 \cdot 0.7311 - 0.2 \cdot 0.7311 \approx 0.3655$.
---
**Çıktılar:** $\text{Ç}_1 \approx 0.6750$, $\text{Ç}_2 \approx 0.5904$.
---
**Hatalar:** $E_1 = 0 - 0.6750 = -0.6750$, $E_2 = 1 - 0.5904 = 0.4096$.
---
$TH = \frac{1}{2}(0.4557 + 0.1678) \approx 0.3117$', 3, '2020 Final, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-f20-5', 'ysa', 'ys-u7', 7, 'num', 'original', 'Soru 4 ve Soru 5 için sağda gösterilen YSA yapısı ve aşağıda belirtilen ağırlık değerlerini kullanınız.

[[G-S7-1]]

- Wxa11= 0.5, Wxa12= 0.2, Wxa21= - 0.5, Wxa22= 0.1
- Waç11= 0.4, Waç12= 0.7, Waç21= 0.6, Waç22= - 0.2

| X1 | X2 | Y1 | Y2 |
|---|---|---|---|
| 4 | 2 | 0 | 1 |

öğrenme katsayısı=0.9

geri yayılım algoritması, sigmoid fonksiyon ve yukarıda tabloda verilen değerleri kullanarak;

SORU 5) Ağırlık değerlerini güncelleyiniz (25p).

(Köşeli parantez içinde, noktalı ondalıkla ve en az üç ondalıkla yaz.)

Boşluk 1: yeni [Waç11 Waç12 Waç21 Waç22], Boşluk 2: yeni [Wxa11 Wxa12 Wxa21 Wxa22]', '{"blanks":2}', '{"blanks":[["[0.3026 0.7652 0.5026 -0.1348]±0.0015"],["[0.5072 0.1231 -0.4964 0.0615]±0.0015"]]}', 'İleri hesap 4. sorudaki gibidir: $a_1 = a_2 \approx 0.7311$, $\text{Ç}_1 \approx 0.6750$, $\text{Ç}_2 \approx 0.5904$, $E_1 \approx -0.6750$, $E_2 \approx 0.4096$. Momentum verilmediği için $\Delta W = \lambda \delta \text{Ç}$.
---
**Çıktı δ:** $\delta_1 = 0.6750 \cdot 0.3250 \cdot (-0.6750) \approx -0.1481$. $\delta_2 = 0.5904 \cdot 0.4096 \cdot 0.4096 \approx 0.0991$.
---
**Ara δ** (eski Waç ile), $a(1-a) \approx 0.1966$:

$\delta_{A1} = 0.1966 \cdot (-0.1481 \cdot 0.4 + 0.0991 \cdot 0.7) \approx 0.0020$

$\delta_{A2} = 0.1966 \cdot (-0.1481 \cdot 0.6 + 0.0991 \cdot (-0.2)) \approx -0.0214$
---
**Ara → çıktı:** $\Delta = 0.9 \cdot \delta \cdot 0.7311$; birinci çıktıya gidenler $-0.0974$, ikinciye gidenler $+0.0652$ değişir.

Waç11 $= 0.3026$, Waç12 $= 0.7652$, Waç21 $= 0.5026$, Waç22 $= -0.1348$
---
**Girdi → ara:** $\Delta = 0.9 \cdot \delta_A \cdot x$

Wxa11 $= 0.5 + 0.9 \cdot 0.0020 \cdot 4 \approx 0.5072$, Wxa21 $= -0.5 + 0.9 \cdot 0.0020 \cdot 2 \approx -0.4964$

Wxa12 $= 0.2 - 0.9 \cdot 0.0214 \cdot 4 \approx 0.1231$, Wxa22 $= 0.1 - 0.9 \cdot 0.0214 \cdot 2 \approx 0.0615$', 3, '2020 Final, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-b-ileri', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bias''sız 2-2-2 ağı, sigmoid. Girdi → ara: $A_{11} = 0.3$, $A_{12} = -0.1$, $A_{21} = 0.2$, $A_{22} = 0.3$. Ara → çıktı: $W_{11} = 0.5$, $W_{12} = -0.3$, $W_{21} = 0.2$, $W_{22} = 0.6$ (ilk indis kaynak, ikinci indis hedef eleman). Girdi $x = (1, 2)$, beklenen $B = (1, 0)$, $\lambda = 0.5$.

İleri hesabı yap (en az üç ondalık).

Boşluk 1: ara çıktılar [a1 a2], Boşluk 2: ağ çıktıları [Ç1 Ç2]', '{"blanks":2}', '{"blanks":[["[0.668 0.622]±0.002"],["[0.613 0.543]±0.002"]]}', '**Ara NET:** $0.3 \cdot 1 + 0.2 \cdot 2 = 0.7$ ve $-0.1 \cdot 1 + 0.3 \cdot 2 = 0.5$.
---
**Ara çıktı:** $\sigma(0.7) \approx 0.6682$, $\sigma(0.5) \approx 0.6225$.
---
**Çıktı NET:** $0.5 \cdot 0.6682 + 0.2 \cdot 0.6225 \approx 0.4586$ ve $-0.3 \cdot 0.6682 + 0.6 \cdot 0.6225 \approx 0.1730$.
---
**Çıktılar:** $0.6127$ ve $0.5431$.', 2, 'Sunum 6-7 · 2-2-2 ağında final tipi geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-b-th', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bias''sız 2-2-2 ağı, sigmoid. Girdi → ara: $A_{11} = 0.3$, $A_{12} = -0.1$, $A_{21} = 0.2$, $A_{22} = 0.3$. Ara → çıktı: $W_{11} = 0.5$, $W_{12} = -0.3$, $W_{21} = 0.2$, $W_{22} = 0.6$ (ilk indis kaynak, ikinci indis hedef eleman). Girdi $x = (1, 2)$, beklenen $B = (1, 0)$, $\lambda = 0.5$.

İleri hesapta çıktılar $\text{Ç} = (0.6127, 0.5431)$ bulundu. Toplam hata ve çıktı δ''ları nedir? (En az üç ondalık.)

Boşluk 1: toplam hata, Boşluk 2: δ değerleri [δ1 δ2]', '{"blanks":2}', '{"blanks":[["0.2225±0.001"],["[0.0919 -0.1348]±0.0008"]]}', '$E_1 = 1 - 0.6127 = 0.3873$, $E_2 = 0 - 0.5431 = -0.5431$.
---
$TH = \frac{1}{2}(0.1500 + 0.2950) \approx 0.2225$
---
$\delta_1 = 0.6127 \cdot 0.3873 \cdot 0.3873 \approx 0.0919$
---
$\delta_2 = 0.5431 \cdot 0.4569 \cdot (-0.5431) \approx -0.1348$', 2, 'Sunum 6-7 · 2-2-2 ağında final tipi geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-b-cikti-agirlik', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bias''sız 2-2-2 ağı, sigmoid. Girdi → ara: $A_{11} = 0.3$, $A_{12} = -0.1$, $A_{21} = 0.2$, $A_{22} = 0.3$. Ara → çıktı: $W_{11} = 0.5$, $W_{12} = -0.3$, $W_{21} = 0.2$, $W_{22} = 0.6$ (ilk indis kaynak, ikinci indis hedef eleman). Girdi $x = (1, 2)$, beklenen $B = (1, 0)$, $\lambda = 0.5$.

Ara çıktılar $(0.6682, 0.6225)$, çıktı δ''ları $(0.0919, -0.1348)$ bulundu. Ara → çıktı ağırlıklarını güncelle (en az üç ondalık).

Boşluk 1: yeni [W11 W12 W21 W22]', '{"blanks":1}', '{"blanks":[["[0.5307 -0.3450 0.2286 0.5581]±0.001"]]}', '$\Delta W_{jm} = \lambda \delta_m a_j$; indisler karışmasın diye önce kaynağı, sonra hedefi belirle.
---
$W_{11} = 0.5 + 0.5 \cdot 0.0919 \cdot 0.6682 \approx 0.5307$
---
$W_{12} = -0.3 + 0.5 \cdot (-0.1348) \cdot 0.6682 \approx -0.3450$
---
$W_{21} = 0.2 + 0.5 \cdot 0.0919 \cdot 0.6225 \approx 0.2286$
---
$W_{22} = 0.6 + 0.5 \cdot (-0.1348) \cdot 0.6225 \approx 0.5581$', 3, 'Sunum 6-7 · 2-2-2 ağında final tipi geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-b-ara-agirlik', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bias''sız 2-2-2 ağı, sigmoid. Girdi → ara: $A_{11} = 0.3$, $A_{12} = -0.1$, $A_{21} = 0.2$, $A_{22} = 0.3$. Ara → çıktı: $W_{11} = 0.5$, $W_{12} = -0.3$, $W_{21} = 0.2$, $W_{22} = 0.6$ (ilk indis kaynak, ikinci indis hedef eleman). Girdi $x = (1, 2)$, beklenen $B = (1, 0)$, $\lambda = 0.5$.

Ara çıktılar $(0.6682, 0.6225)$, çıktı δ''ları $(0.0919, -0.1348)$ bulundu. Ara δ''ları ve yeni girdi → ara ağırlıklarını bul (δ için dört, ağırlık için en az üç ondalık).

Boşluk 1: ara δ [δa1 δa2], Boşluk 2: yeni [A11 A12 A21 A22]', '{"blanks":2}', '{"blanks":[["[0.0192 -0.0147]±0.0003"],["[0.3096 -0.1073 0.2192 0.2853]±0.001"]]}', 'Ara δ hesaplanırken $W$''nin **güncellenmemiş** değerleri kullanılır.
---
$\delta_{a1} = 0.6682 \cdot 0.3318 \cdot (0.0919 \cdot 0.5 + (-0.1348)(-0.3)) \approx 0.0192$
---
$\delta_{a2} = 0.6225 \cdot 0.3775 \cdot (0.0919 \cdot 0.2 + (-0.1348) \cdot 0.6) \approx -0.0147$
---
$A_{11} = 0.3 + 0.5 \cdot 0.0192 \cdot 1 \approx 0.3096$, $A_{21} = 0.2 + 0.5 \cdot 0.0192 \cdot 2 \approx 0.2192$
---
$A_{12} = -0.1 - 0.5 \cdot 0.0147 \cdot 1 \approx -0.1073$, $A_{22} = 0.3 - 0.5 \cdot 0.0147 \cdot 2 \approx 0.2853$', 3, 'Sunum 6-7 · 2-2-2 ağında final tipi geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-eski-agirlik', 'ysa', 'ys-u7', 7, 'tf', 'derived', 'Aynı adımda ara elemanın δ''sı hesaplanırken ara → çıktı ağırlıklarının yeni (güncellenmiş) değerleri kullanılır.', '{}', '{"value":false}', 'Yanlış. Hata, o çıktıyı üreten **eski** ağırlıklarla oluşmuştur; geriye de onlarla taşınır. Güvenli yol: önce bütün δ''ları hesapla, sonra bütün ağırlıkları güncelle.', 2, 'Sunum 6-7 · 2-2-2 ağında final tipi geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-xor-bias', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'XOR ağına $(0, 0)$ örneği gösteriliyor, hata sıfırdan farklı, momentum için önceki değişim 0. Girdi katmanından ara katmana giden ağırlıklardan hangileri değişir?', '{"choices":["Yalnızca bias''tan gelenler","Yalnızca iki girdiden gelenler","Yalnızca birinci girdiden gelenler","Girdilerden ve bias''tan gelenler"]}', '{"index":0}', 'Değişim $\lambda \delta_j x_k$''dir. İki girdi de 0 olduğu için onların ağırlıkları değişmez; bias girişi 1 olduğu için **bias ağırlıkları** değişir.', 2, 'Sunum 6-7 · Bias''lı XOR ağında geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-xor-ileri', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bias''lı bir XOR ağında $(0,0)$ örneği için ara çıktılar $0.5845$ ve $0.4712$. Çıktı elemanına gelen ağırlıklar: ilk aradan $0.1647$, ikinciden $0.7526$, bias''tan $-0.9934$. Çıktı elemanında sigmoid var. (En az üç ondalık.)

Boşluk 1: NET, Boşluk 2: çıktı', '{"blanks":2}', '{"blanks":[["-0.5425±0.002"],["0.3676±0.002"]]}', 'Bias girişi 1 olduğundan ağırlığı doğrudan toplanır.
---
$NET = 0.5845 \cdot 0.1647 + 0.4712 \cdot 0.7526 + 1 \cdot (-0.9934)$
---
$= 0.0963 + 0.3546 - 0.9934 \approx -0.5425$
---
$\text{Ç} = \frac{1}{1 + e^{0.5425}} \approx 0.3676$. Beklenen 0 olduğu için $E = -0.3676$.', 2, 'Sunum 6-7 · Bias''lı XOR ağında geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-xor-momentum', 'ysa', 'ys-u7', 7, 'num', 'derived', 'XOR ağının ikinci adımında bir ara → çıktı ağırlığı $0.1398$; önceki adımdaki değişimi $-0.025$. Bu adımda $\delta = 0.1481$, ara çıktı $0.3581$, $\lambda = 0.5$, $\alpha = 0.8$. (En az dört ondalık.)

Boşluk 1: yeni değişim, Boşluk 2: yeni ağırlık', '{"blanks":2}', '{"blanks":[["0.0065±0.0002"],["0.1463±0.0003"]]}', 'Delta kısmı: $0.5 \cdot 0.1481 \cdot 0.3581 \approx 0.0265$.
---
Momentum kısmı: $0.8 \cdot (-0.025) = -0.02$.
---
$\Delta \approx 0.0065$. Önceki değişim ters yönde olduğu için adım küçüldü.
---
Yeni ağırlık: $0.1398 + 0.0065 = 0.1463$.', 3, 'Sunum 6-7 · Bias''lı XOR ağında geri yayılım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-p', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Test setindeki 50 örneğin 42''sine doğru cevap veren ağın performans oranı $P$ yüzde kaçtır?', '{"blanks":1}', '{"blanks":[["84"]]}', '$P = \frac{D}{T} \times 100 = \frac{42}{50} \times 100 = 84$. $D$ ve $T$ yalnızca **test setinden** sayılır.', 1, 'Sunum 6-7 · Performans ölçümü ve ezberleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-ezber', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'Bir ağ eğitim örneklerinin %100''ünü, test örneklerinin %15''ini doğru biliyor. Ne söylenir?', '{"choices":["Ağ iyi genelliyor","Ağ ezberlemiş","Test seti çok büyük","Öğrenme henüz başlamamış"]}', '{"index":1}', 'Eğitimde çok iyi, görmediği örneklerde çok kötü: ağ öğrenmemiş, **ezberlemiştir**.', 1, 'Sunum 6-7 · Performans ölçümü ve ezberleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-olcek', 'ysa', 'ys-u7', 7, 'num', 'derived', 'Bir girdi eğitim setinde en az 20, en çok 70 değerini alıyor. $x'' = \frac{x - x_{min}}{x_{max} - x_{min}}$ ile 0-1 aralığına ölçeklenirse 35 hangi değere dönüşür?', '{"blanks":1}', '{"blanks":[["0.3"]]}', '$\frac{35 - 20}{70 - 20} = \frac{15}{50} = 0.3$. Ölçekleme büyük sayıların sigmoidi doyurmasını ve bir girdinin ötekileri bastırmasını önler.', 2, 'Sunum 6-7 · Örnek seçimi, sayısal gösterim ve ölçekleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-ornek-secimi', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'ÇKA''nın eğitim örnekleri nasıl seçilmelidir?', '{"choices":["Yalnızca en kolay örneklerden","Yalnızca birbirine çok benzeyenlerden","Yalnızca sınıf sınırındakilerden","Problem uzayının her bölgesinden"]}', '{"index":3}', 'Ağ yalnızca gördüğü bölgeleri öğrenir; örnekler problem uzayının **tamamını temsil etmelidir**.', 1, 'Sunum 6-7 · Örnek seçimi, sayısal gösterim ve ölçekleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-cikti-sayisal', 'ysa', 'ys-u7', 7, 'tf', 'derived', 'Çıktılar sayısal olarak gösterilmezse çıktı ile beklenen değer arasındaki hata hesaplanamaz.', '{}', '{"value":true}', 'Doğru. $E = B - \text{Ç}$ bir çıkarma işlemidir; "iyi/kötü" gibi çıktılar da önce sayıya çevrilir.', 1, 'Sunum 6-7 · Örnek seçimi, sayısal gösterim ve ölçekleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-lambda-buyuk', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'Öğrenme katsayısının çok **büyük** seçilmesi neye yol açar?', '{"choices":["Ağ yerel çözümler arasında dolaşır","Ağırlıklar hiç değişmez","Öğrenme süresi gereksiz uzar","Momentum terimi sıfırlanır"]}', '{"index":0}', 'Adımlar büyük olunca ağ çözümün üstünden atlar ve **dolaşır**. Çok küçük katsayı ise öğrenme süresini uzatır.', 2, 'Sunum 6-7 · Başlangıç değerleri, öğrenme ve momentum katsayısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-momentum-kucuk', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'Momentum katsayısı çok küçük seçilirse ne zorlaşır?', '{"choices":["Test setini ayırmak","Yerel çözümlerden kurtulmak","Girdileri ölçeklemek","Toplam hatayı hesaplamak"]}', '{"index":1}', 'Momentum, önceki değişimin bir bölümünü ekleyerek ağın **yerel çözümden** çıkmasına yardım eder. Çok büyüğü de tek bir çözüme yerleşmeyi zorlaştırır.', 2, 'Sunum 6-7 · Başlangıç değerleri, öğrenme ve momentum katsayısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-baslangic', 'ysa', 'ys-u7', 7, 'tf', 'derived', 'Aynı ağ aynı örneklerle eğitilse bile farklı başlangıç ağırlıkları farklı sonuçlara götürebilir.', '{}', '{"value":true}', 'Doğru. Hata eğrisinin birçok çukuru vardır; başlangıç noktası hangi çukura inileceğini belirler ve biri kabul edilebilir hatanın altına inmeyebilir.', 2, 'Sunum 6-7 · Başlangıç değerleri, öğrenme ve momentum katsayısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-guncelleme-sayisi', 'ysa', 'ys-u7', 7, 'num', 'derived', '120 örnekli eğitim seti 5 epok gösteriliyor. Ağırlıklar üç ayrı yöntemle kaç kez değişir?

Boşluk 1: her örnekte (pattern based), Boşluk 2: her 30 örnekte (batch based), Boşluk 3: bütün set bitince (epoch based)', '{"blanks":3}', '{"blanks":[["600±0"],["20±0"],["5±0"]]}', 'Her örnekte: $120 \cdot 5 = 600$.
---
Her 30 örnekte: epok başına $120/30 = 4$, toplam $4 \cdot 5 = 20$.
---
Bütün set bitince: epok başına 1, toplam 5.', 2, 'Sunum 6-7 · Örnek sunumu, güncelleme zamanı ve durdurma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-durdurma', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'Sunumda sayılan iki durdurma kriteri hangi ikilidir?', '{"choices":["Ağırlıkların sıfırlanması ve sürenin dolması","Test hatasının artması ve örneklerin bitmesi","Hatanın eşiğin altına inmesi ve iterasyon sayısının dolması","Momentumun sıfırlanması ve ağın budanması"]}', '{"index":2}', 'Eğitim ya **hata belirlenen değerin altına düşünce** ya da **belirlenen iterasyon sayısı tamamlanınca** durdurulur.', 1, 'Sunum 6-7 · Örnek sunumu, güncelleme zamanı ve durdurma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-budama', 'ysa', 'ys-u7', 7, 'fill', 'derived', 'Büyük bir ağdan başlayıp eğitim sırasında elemanları tek tek çıkararak ağı küçültmeye ağın ____ denir.', '{"blanks":1}', '{"blanks":[["budanması","budama"]]}', '**Budama** büyükten küçüğe, **büyütme** küçükten büyüğe gider. İkisi de gereken eleman sayısını bulmak içindir.', 1, 'Sunum 6-7 · Ara katman boyutu, büyütme ve budama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u7-ara-katman', 'ysa', 'ys-u7', 7, 'mcq', 'derived', 'Ara katman sayısı ve eleman sayıları nasıl belirlenir?', '{"choices":["Örnek sayısının karekökü alınarak","Tecrübe ve deneme yanılmayla","Girdi sayısı ikiyle çarpılarak","Öğrenme katsayısından hesaplanarak"]}', '{"index":1}', 'Kesin formül yoktur; tasarımcı **tecrübesine ve denemelere** dayanır, büyütme ve budama bu aramayı düzenli hale getirir.', 1, 'Sunum 6-7 · Ara katman boyutu, büyütme ve budama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-12', 'ysa', 'ys-u8', 8, 'tf', 'original', 'Kohonen öğreticisiz öğrenme çeşididir.', '{}', '{"value":true}', 'Doğru. Kohonen ağına (SOM) beklenen çıktı verilmez; elemanlar yarışır ve kazanan güncellenir.', 1, 'Soru derlemesi 1, soru 12', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-29', 'ysa', 'ys-u8', 8, 'mcq', 'original', 'Giriş vektörü; X= [0.208, 0.590, 0.780] olan, Kohonen ağına ait ağırlık vektörlerinin girişide şöyle olsun; W1= [0.530, 0.270, 0.801], W2= [0.424, 0.566, 0.707], W3=[0.440, 0.871, 0.220] ve α sabitini 0.3 olsun. Yeni ağırlık değeri ve kazanan ağırlık vektörü nedir?', '{"choices":["W1 kazanandır. W1=[0.456, 0.543, 0.729]","W3 kazanandır. W3=[0.342, 0.786, 0.324]","W2 kazanandır. W2=[0.434, 0.871, 0.222]","W2 kazanandır. W2=[0.359, 0.573, 0.729]","W3 kazanandır. W3=[0.359, 0.573, 0.729]"]}', '{"index":3}', 'Önce girdiye en yakın ağırlık vektörü, sonra $W \leftarrow W + \alpha(X - W)$.
---
Öklid uzaklıkları: $d_1 \approx 0.454$, $d_2 \approx 0.229$, $d_3 \approx 0.668$. Kazanan **W2**.
---
$0.424 + 0.3(0.208 - 0.424) = 0.359$
---
$0.566 + 0.3(0.590 - 0.566) = 0.573$
---
$0.707 + 0.3(0.780 - 0.707) = 0.729$', 3, 'Soru derlemesi 1, soru 29', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-30', 'ysa', 'ys-u8', 8, 'mcq', 'original', 'Aşağıdakilerden hangisi Kohonen öğrenme kuralı formülüdür?(a=sabittir. x=giriş vektörü)', '{"choices":["Wi(yeni)=Wi(eski)","Wi(yeni)=Wi(eski)- a(x-Wi(eski))","Wi(yeni)=Wi(eski)+a(x-Wi(eski))","Wi(yeni)=Wi(eski)+a(x+Wi(eski))","Wi(yeni)=a(x-Wi(eski))"]}', '{"index":2}', 'Ağırlık, girdiyle arasındaki farkın $a$ katı kadar girdiye **yaklaşır**. Eksi işaretli olan uzaklaştırır; onu LVQ yanlış sınıflandırmada kullanır.', 1, 'Soru derlemesi 1, soru 30', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-7', 'ysa', 'ys-u8', 8, 'mcq', 'original', 'I) Yarış sonucu kazananı tespit et.

II) Yarışı kazananın ağırlığını güncelle.

III) Kohonen öğrenme kuralına göre hesaplama yap.

Yukarıdaki maddelerin Kohonen öğrenme kuralına göre gerekli sıralaması hangisidir?', '{"choices":["I-II-III","III-II-I","I-III-II","III-I-II","II-III-I"],"sabit":true}', '{"index":3}', 'Buradaki "hesaplama" elemanların girdiye uzaklığının (ya da çıktısının) bulunmasıdır: önce **hesapla**, sonra **kazananı bul**, sonra **ağırlığını güncelle**.', 2, 'Soru derlemesi 2, soru 7', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-28', 'ysa', 'ys-u8', 8, 'fill', 'original', '____ öğrenmede işlem elemanları yarışma stratejisine tabi tutulur. Kazanan işlem elemanlarının en yakın komşu ağırlıkları güncellenir.', '{"blanks":1}', '{"blanks":[["Kohonen","Kohonen öğrenme","Kohonen kuralı","yarışmacı","rekabetçi","kompetitif"]]}', '**Kohonen** öğrenme. Kazananla birlikte komşularının ağırlıkları da güncellenir.', 1, 'Soru derlemesi 2, soru 28', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-katman', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'Tipik bir SOM hangi katmanlardan oluşur?', '{"choices":["Girdi, ara ve çıktı katmanı","Girdi katmanı ve iki boyutlu Kohonen katmanı","Girdi katmanı, Kohonen katmanı ve sınıf katmanı","Özellik ve kategori katmanı"]}', '{"index":1}', 'SOM **iki** katmanlıdır; çıktı katmanı iki boyutlu bir haritadır. Üç katmanlı olan LVQ, özellik ve kategori katmanlı olan ART''tır.', 1, 'Sunum 8 · SOM''un yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-wta', 'ysa', 'ys-u8', 8, 'mcq', 'derived', '"Kazanan hepsini alır" stratejisinde elemanların çıktısı ne olur?', '{"choices":["Kazanan 1, ötekiler 0","Kazanan 1, ötekiler −1","Hepsi uzaklığı kadar","Kazanan ve komşuları 0.5"]}', '{"index":0}', 'Yalnızca **kazanan 1** olur. Komşuluk çıktıyı değil, eğitimde hangi ağırlıkların güncelleneceğini etkiler.', 1, 'Sunum 8 · SOM''un yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-uzaklik', 'ysa', 'ys-u8', 8, 'num', 'derived', 'SOM''da ağırlık vektörleri $W_1 = (0.2, 0.8)$, $W_2 = (0.9, 0.3)$, $W_3 = (0.5, 0.5)$. $X = (0.6, 0.4)$ için Öklid uzaklıklarını ve kazananı bul (en az üç ondalık).

Boşluk 1: [d1 d2 d3], Boşluk 2: kazananın numarası', '{"blanks":2}', '{"blanks":[["[0.566 0.316 0.141]±0.002"],["3±0"]]}', '$d_i = \sqrt{\sum_j (W_{ij} - x_j)^2}$; en küçük uzaklık kazanır.
---
$d_1 = \sqrt{0.4^2 + 0.4^2} = \sqrt{0.32} \approx 0.566$
---
$d_2 = \sqrt{0.3^2 + 0.1^2} = \sqrt{0.10} \approx 0.316$
---
$d_3 = \sqrt{0.1^2 + 0.1^2} = \sqrt{0.02} \approx 0.141$. Kazanan **3**.', 2, 'Sunum 8 · Kazanan elemanın bulunması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-ic-carpim', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Vektörlerin hepsi normalize (uzunluğu 1). Kazanan, ağırlıklı toplam $y_i = \sum_j w_{ij}x_j$ ile bulunuyor. $X = (0.28, 0.96)$, $W_1 = (0.6, 0.8)$, $W_2 = (0.8, 0.6)$, $W_3 = (1, 0)$.

Boşluk 1: [y1 y2 y3], Boşluk 2: kazananın numarası', '{"blanks":2}', '{"blanks":[["[0.936 0.8 0.28]±0.002"],["1±0"]]}', '$y_1 = 0.6 \cdot 0.28 + 0.8 \cdot 0.96 = 0.168 + 0.768 = 0.936$
---
$y_2 = 0.8 \cdot 0.28 + 0.6 \cdot 0.96 = 0.224 + 0.576 = 0.8$
---
$y_3 = 0.28$
---
Bu yöntemde **en büyük** çıktı kazanır: 1. eleman.', 2, 'Sunum 8 · Kazanan elemanın bulunması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-iki-yontem', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'Kazananı bulmanın iki yönteminde hangi eleman kazanır?', '{"choices":["İkisinde de değeri en büyük olan","İkisinde de değeri en küçük olan","Ağırlıklı toplamda en küçük, uzaklıkta en büyük","Ağırlıklı toplamda en büyük, uzaklıkta en küçük"]}', '{"index":3}', 'Ağırlıklı toplam **benzerliği**, Öklid uzaklığı **farkı** ölçer. Vektörler normalizeyse iki yöntem aynı kazananı verir.', 2, 'Sunum 8 · Kazanan elemanın bulunması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-guncelle', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Kazanan elemanın ağırlığı $(0.5, 0.5)$, girdi $X = (0.6, 0.4)$, öğrenme katsayısı $\alpha = 0.5$. SOM''un yeni ağırlığı nedir?

Boşluk 1: [w1 w2]', '{"blanks":1}', '{"blanks":[["[0.55 0.45]±0.002"]]}', '$W_{yeni} = W + \alpha(X - W)$
---
$0.5 + 0.5 \cdot (0.6 - 0.5) = 0.55$
---
$0.5 + 0.5 \cdot (0.4 - 0.5) = 0.45$. $\alpha = 0.5$ olduğu için ağırlık tam yarı yola geldi.', 1, 'Sunum 8 · Kohonen kuralı ve komşuluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-komsu', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Kazananın bir komşusunun ağırlığı $(0.43, 0.21)$, girdi $X = (0.52, 0.12)$. Komşular $\alpha = 0.1$ ile güncelleniyor. Komşunun yeni ağırlığı nedir?

Boşluk 1: [w1 w2]', '{"blanks":1}', '{"blanks":[["[0.439 0.201]±0.001"]]}', 'Komşu da aynı kuralla girdiye yaklaşır; çoğunlukla katsayısı kazananınkinden küçüktür.
---
$0.43 + 0.1 \cdot 0.09 = 0.439$
---
$0.21 + 0.1 \cdot (-0.09) = 0.201$', 2, 'Sunum 8 · Kohonen kuralı ve komşuluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-azalma', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'SOM eğitimi ilerledikçe öğrenme katsayısı ve komşuluk alanı nasıl değiştirilir?', '{"choices":["İkisi de büyütülür","Katsayı büyür, komşuluk daralır","İkisi de küçültülür","Katsayı küçülür, komşuluk genişler"]}', '{"index":2}', 'Geniş bölgelerle kaba düzen kurulur, sonra bölge **daraltılır** ve katsayı **düşürülür**; harita ince ayara geçer.', 1, 'Sunum 8 · Kohonen kuralı ve komşuluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-yakin-uzak', 'ysa', 'ys-u8', 8, 'tf', 'derived', 'SOM''da kazanana yakın elemanlar destekleyici, uzak elemanlar engelleyicidir.', '{}', '{"value":true}', 'Doğru. Yakın elemanlar (excitatory) kazananla aynı cevabı vermeye yönlendirilir, uzak elemanlar (inhibitory) bastırılır.', 1, 'Sunum 8 · Kohonen kuralı ve komşuluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq-sabit', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'LVQ ağında eğitim sırasında değişmeyen ve değeri 1 olan ağırlıklar hangileridir?', '{"choices":["Girdi ile Kohonen katmanı arasındakiler","Kohonen ile çıktı katmanı arasındakiler","Çıktı ile girdi katmanı arasındakiler","Kohonen katmanının kendi içindekiler"]}', '{"index":1}', 'Her Kohonen elemanı tek bir çıktı elemanına (sınıfa) **sabit 1** ağırlıkla bağlıdır. Öğrenen kısım girdi–Kohonen ağırlıkları, yani referans vektörleridir.', 1, 'Sunum 8 · LVQ''nun yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq-bilgi', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'LVQ eğitilirken ağa çıktı üretildikten sonra ne söylenir?', '{"choices":["Her çıktının tam olarak kaç olması gerektiği","Hiçbir şey söylenmez","Üretilen sınıfın doğru mu yanlış mı olduğu","Kaç epok daha gerektiği"]}', '{"index":2}', 'LVQ yalnızca **doğru/yanlış** bilgisini kullanır; bu yönüyle destekleyici öğrenmeye benzer, danışmansız SOM''dan ayrılır.', 2, 'Sunum 8 · LVQ''nun yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-referans', 'ysa', 'ys-u8', 8, 'fill', 'derived', 'LVQ''da bir Kohonen elemanına girdi katmanından gelen ağırlıkların oluşturduğu vektöre ____ vektörü denir.', '{"blanks":1}', '{"blanks":[["referans"]]}', '**Referans** vektörü, problem uzayının bir bölgesini temsil eder; girdi en yakın referansın sınıfına atanır.', 1, 'Sunum 8 · LVQ''nun yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq-yanlis', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Bir LVQ ağında üç referans vektörü var: $R_1 = (0.2, 0.3)$ A sınıfı, $R_2 = (0.7, 0.8)$ B sınıfı, $R_3 = (0.6, 0.2)$ B sınıfı. $\alpha = 0.1$. Girdi $X = (0.5, 0.3)$, doğru sınıfı **A**. Standart LVQ ile bir adım uygula.

Boşluk 1: kazanan referansın numarası, Boşluk 2: kazananın yeni değeri [r1 r2]', '{"blanks":2}', '{"blanks":[["3±0"],["[0.61 0.19]±0.001"]]}', 'Önce kazanan, sonra sınıf denetimi, sonra yön.
---
Uzaklıklar: $d_1 = 0.3$, $d_2 \approx 0.539$, $d_3 \approx 0.141$. Kazanan $R_3$.
---
$R_3$ B sınıfında, girdi A sınıfında: **yanlış**, uzaklaştır: $R \leftarrow R - \alpha(X - R)$.
---
$0.6 - 0.1(0.5 - 0.6) = 0.61$, $0.2 - 0.1(0.3 - 0.2) = 0.19$', 3, 'Sunum 8 · LVQ öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq-dogru', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Bir LVQ ağında üç referans vektörü var: $R_1 = (0.2, 0.3)$ A sınıfı, $R_2 = (0.7, 0.8)$ B sınıfı, $R_3 = (0.6, 0.2)$ B sınıfı. $\alpha = 0.1$. Girdi $X = (0.5, 0.3)$, doğru sınıfı **B**; kazanan $R_3$. Standart LVQ''ya göre $R_3$''ün yeni değeri nedir?

Boşluk 1: [r1 r2]', '{"blanks":1}', '{"blanks":[["[0.59 0.21]±0.001"]]}', 'Kazananın sınıfı doğru: girdiye **yaklaştır**, $R \leftarrow R + \alpha(X - R)$.
---
$0.6 + 0.1(0.5 - 0.6) = 0.59$
---
$0.2 + 0.1(0.3 - 0.2) = 0.21$', 2, 'Sunum 8 · LVQ öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq-eksik', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'Aşağıdakilerden hangisi standart LVQ''nun dezavantajlarındandır?', '{"choices":["Sınıra çok yakın girdilerin sınıfının belirsiz kalması","Danışmansız olduğu için sınıf üretememesi","Yalnızca ikili girdi kabul etmesi","Her girdide bütün referans vektörlerinin değişmesi"]}', '{"index":0}', 'Ötekiler LVQ için doğru değildir. Öbür dezavantajları: öğrenme katsayısı zamanında 0''a inmezse doğru değerlerden uzaklaşması ve **hep aynı vektörün** kazanabilmesi.', 2, 'Sunum 8 · LVQ öğrenme kuralı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvq2', 'ysa', 'ys-u8', 8, 'mcq', 'derived', 'LVQ2''de iki referans vektörünün birlikte güncellenmesi için hangi durum gerekir?', '{"choices":["En yakın doğru, ikinci yakın yanlış sınıfta; girdi iki sınıftan da uzakta","En yakın yanlış, ikinci yakın doğru sınıfta; girdi ikisinin arasındaki aralıkta","En yakın iki vektör de doğru sınıfta; girdi ikisinin arasındaki aralıkta","En yakın iki vektör de yanlış sınıfta; girdi herhangi bir yerde"]}', '{"index":1}', 'LVQ2 **sınırdaki** hataları düzeltir: yanlış olan en yakın vektör uzaklaştırılır, doğru olan ikinci yaklaştırılır.', 2, 'Sunum 8 · LVQ2, cezalı LVQ ve LVQ-X', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-ceza', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Cezalı bir LVQ''da her vektörün uzaklığına, kazandığı her sefer için $0.02$ ekleniyor. Uzaklıklar $d_1 = 0.40$, $d_2 = 0.46$; $R_1$ daha önce 4 kez, $R_2$ hiç kazanmamış.

Boşluk 1: R1''in cezalı uzaklığı, Boşluk 2: kazananın numarası', '{"blanks":2}', '{"blanks":[["0.48"],["2±0"]]}', '$0.40 + 4 \cdot 0.02 = 0.48$
---
$R_2$ cezasızdır: $0.46 < 0.48$, kazanan **2**. Sürekli kazanan vektörün önü kesilip ötekilere şans verilir (DeSieno, 1988).', 2, 'Sunum 8 · LVQ2, cezalı LVQ ve LVQ-X', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvqx', 'ysa', 'ys-u8', 8, 'num', 'derived', 'Bir LVQ ağında üç referans vektörü var: $R_1 = (0.2, 0.3)$ A sınıfı, $R_2 = (0.7, 0.8)$ B sınıfı, $R_3 = (0.6, 0.2)$ B sınıfı. $\alpha = 0.1$. Girdi $X = (0.5, 0.3)$, doğru sınıfı **A**. LVQ-X kuralını uygula.

Boşluk 1: yerel kazananın numarası, Boşluk 2: yerel kazananın yeni değeri [r1 r2]', '{"blanks":2}', '{"blanks":[["1±0"],["[0.23 0.3]±0.001"]]}', 'Mutlak kazanan: en yakın vektör, $R_3$ ($d = 0.141$). Sınıfı yanlış olduğu için uzaklaştırılır.
---
**Yerel kazanan**: doğru sınıf (A) içindeki en yakın vektör. A''da yalnızca $R_1$ var.
---
$R_1$ girdiye yaklaştırılır: $0.2 + 0.1(0.5 - 0.2) = 0.23$, $0.3 + 0.1(0.3 - 0.3) = 0.3$.', 3, 'Sunum 8 · LVQ2, cezalı LVQ ve LVQ-X', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u8-lvqx-kazanan', 'ysa', 'ys-u8', 8, 'tf', 'derived', 'LVQ-X''te mutlak ve yerel kazanan aynı elemansa yalnızca bir vektör değişir ve girdiye yaklaştırılır.', '{}', '{"value":true}', 'Doğru. İkisi aynıysa en yakın vektör zaten doğru sınıftadır; standart LVQ''daki gibi yaklaştırılır.', 2, 'Sunum 8 · LVQ2, cezalı LVQ ve LVQ-X', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-f20-3', 'ysa', 'ys-u9', 9, 'yaz', 'original', 'ART ağı hakkında bilgi veriniz ve çalışma mantığını anlatınız. Bu ağın özellikleri nelerdir? (20 p)', '{}', '{}', '**Tanım:** ART (Adaptif Rezonans Teorisi), Grossberg''in 1976''da beynin işleyişini açıklama çalışmalarından doğan, **danışmansız** öğrenen bir ağdır.

**Yapı:** F1 girdinin özelliklerini, F2 kategorileri (sınıfları) gösterir. İki katman arasında aşağıdan yukarı ve yukarıdan aşağı ağırlıklar (uzun dönemli hafıza) vardır. Oryantasyon modülü yeni sınıf açılmasını sağlar.

**Çalışma mantığı:**

1. Girdi F1''e verilir, aşağıdan yukarı ağırlıklarla F2 çıktıları hesaplanır.
2. En yüksek çıktılı F2 elemanı kazanır.
3. Kazananın hafızadaki vektörü girdiyle karşılaştırılır; benzerlik, benzerlik katsayısıyla (ρ) sınanır.
4. Yeterince benzerse girdi o sınıfa girer ve ağırlıklar güncellenir.
5. Benzemezse sıradaki kazanan denenir; hiçbiri uymazsa yeni sınıf oluşturulur.

**Özellikler:** normalizasyon, ayrıştırabilme, ayrıntıların kısa dönemli hafızada saklanması; gerçek zamanlı ve çevrimiçi öğrenme, hızlı ve kararlı çalışma, yeni duruma uyum.', 2, '2020 Final, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-grossberg', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART ağları kimin, ne amaçla yaptığı çalışmalardan doğdu?', '{"choices":["Kohonen, duyusal haritaları modellemek","Hopfield, eniyileme problemlerini çözmek","Rosenblatt, şekilleri sınıflandırmak","Grossberg, beynin işlevlerini açıklamak"]}', '{"index":3}', '**Grossberg**, 1976. ART, Uyarlamalı (Adaptif) Rezonans Teorisi''nin kısaltmasıdır.', 1, 'Sunum 9 · ART''ın özellikleri ve bellek türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-kdh', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART''ta bilginin geçici tutulduğu, zamanla silinip yerine yenisinin geldiği bellek hangisidir?', '{"choices":["Uzun dönemli hafıza","Kısa dönemli hafıza","Oryantasyon modülü","Kategori alanı"]}', '{"index":1}', '**Kısa dönemli hafıza (KDH)** geçicidir. Sürekli tekrarlanan bilgi, kolay unutulmayan uzun dönemli hafızaya (UDH) geçebilir.', 1, 'Sunum 9 · ART''ın özellikleri ve bellek türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-uc-ozellik', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'Aşağıdakilerden hangisi ART ağlarının üç temel özelliğinden biri **değildir**?', '{"choices":["Hatanın geriye yayılması","Normalizasyon","Ayrıştırabilme","Ayrıntıların kısa dönemli hafızada saklanması"]}', '{"index":0}', 'ART danışmansızdır, beklenen çıktı ve geriye yayılan hata yoktur. Üç özellik ötekilerdir.', 2, 'Sunum 9 · ART''ın özellikleri ve bellek türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-normalizasyon', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'Karanlık bir odaya girince gözün bir süre sonra ortama alışması, ART''ın hangi özelliğine benzetilir?', '{"choices":["Ayrıştırabilme","Uzun dönemli hafıza","Normalizasyon","Dereceli bozulma"]}', '{"index":2}', 'Çevredeki değişime uyum sağlamak **normalizasyondur**: çok düşük ve çok yüksek girdilerin etkisi azaltılır. Benzer iki durumu ayırt etmek ise ayrıştırabilmedir.', 2, 'Sunum 9 · ART''ın özellikleri ve bellek türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-f1f2', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART ağında F1 ve F2 katmanları sırasıyla neyi gösterir?', '{"choices":["Kategoriler, özellikler","Girdinin özellikleri, kategoriler","Ağırlıklar, hatalar","Girdiler, beklenen çıktılar"]}', '{"index":1}', '**F1** özellik gösterim alanı, **F2** kategori gösterim alanıdır. Aralarındaki iki yönlü ağırlıklar uzun dönemli hafızadır.', 1, 'Sunum 9 · ART''ın yapısı ve çalışma mantığı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-oryantasyon', 'ysa', 'ys-u9', 9, 'fill', 'derived', 'ART''ta girdi var olan sınıfların hiçbirine yeterince benzemiyorsa yeni sınıf açılmasını ____ modülü sağlar.', '{"blanks":1}', '{"blanks":[["oryantasyon","yönlendirme"]]}', '**Oryantasyon** modülü, benzerlik testi başarısız olduğunda devreye girer.', 1, 'Sunum 9 · ART''ın yapısı ve çalışma mantığı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-sira', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART''ta bir girdi için işlemlerin doğru sırası hangisidir?', '{"choices":["Benzerlik testi, kazananın bulunması, F2 çıktıları, güncelleme","F2 çıktıları, benzerlik testi, kazananın bulunması, güncelleme","F2 çıktıları, kazananın bulunması, benzerlik testi, güncelleme","Kazananın bulunması, güncelleme, F2 çıktıları, benzerlik testi"]}', '{"index":2}', 'Kazanmak tek başına yetmez: kazananın hafızadaki vektörü girdiye benzemiyorsa güncelleme yapılmaz, sıradaki eleman denenir.', 2, 'Sunum 9 · ART''ın yapısı ve çalışma mantığı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-en-cok-sinif', 'ysa', 'ys-u9', 9, 'mcq', 'derived', '20 örnekle eğitilen bir ART ağında en çok kaç sınıf oluşabilir?', '{"choices":["2","10","20","40"]}', '{"index":2}', 'Hiçbir örnek ötekine yeterince benzemezse her örnek kendi sınıfını açar: en çok **örnek sayısı kadar**, 20.', 2, 'Sunum 9 · ART''ın yapısı ve çalışma mantığı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-baslangic', 'ysa', 'ys-u9', 9, 'num', 'derived', '9 girişli bir ART1 ağında başlangıç ağırlıkları nedir? (Aşağıdan yukarı: $b = \frac{1}{n+1}$, $n$ giriş sayısı.)

Boşluk 1: yukarıdan aşağı t, Boşluk 2: aşağıdan yukarı b', '{"blanks":2}', '{"blanks":[["1"],["0.1"]]}', 'Yukarıdan aşağı ağırlıkların hepsi 1''le başlar: ilk girdi her zaman kabul edilir.
---
$b = \frac{1}{9 + 1} = 0.1$', 1, 'Sunum 9 · ART1 algoritması ve benzerlik testi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-kabul', 'ysa', 'ys-u9', 9, 'num', 'derived', 'ART1 kuralı: $y_j = \sum b_{ji}x_i$; benzerlik oranı $\frac{\sum t_{ji}x_i}{\sum x_i} > \rho$ ise sınıf kabul edilir. Güncelleme: $t_{yeni} = t \cdot x$ (eleman eleman), $b_{yeni} = \frac{t_{yeni}}{0.5 + \sum t_{yeni}}$.

Tek sınıflı ağda $t = (1, 1, 1, 0, 0)$. Girdi $x = (1, 1, 0, 0, 1)$, $\rho = 0.6$. (En az üç ondalık.)

Boşluk 1: benzerlik oranı, Boşluk 2: yeni t [t1 t2 t3 t4 t5], Boşluk 3: yeni b''nin sıfır olmayan elemanları', '{"blanks":3}', '{"blanks":[["0.667±0.002"],["[1 1 0 0 0]±0"],["0.4"]]}', 'Pay: iki vektörde de 1 olan yer sayısı. Payda: girdideki 1 sayısı.
---
Ortak 1''ler ilk iki konumda: $\frac{2}{3} \approx 0.667 > 0.6$, sınıf **kabul edilir**.
---
$t_{yeni} = t \cdot x = (1, 1, 0, 0, 0)$. Hafıza yalnızca küçülebilir, yeni 1 eklenmez.
---
$b = \frac{1}{0.5 + 2} = 0.4$', 2, 'Sunum 9 · ART1 algoritması ve benzerlik testi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-ret', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART1''de kazanan sınıfın $t = (1, 1, 1, 0, 0)$, girdi $x = (1, 1, 0, 0, 1)$. $\rho = 0.7$ ise ne olur? (Başka sınıf yok.)', '{"choices":["Yeni bir sınıf açılır","Girdi bu sınıfa alınır","Kazananın ağırlıkları sıfırlanır","Girdi yok sayılır"]}', '{"index":0}', 'Oran $\frac{2}{3} \approx 0.667$, $0.7$''yi geçmez. Denenecek başka sınıf olmadığı için **yeni sınıf** açılır ve $t$''si girdinin kendisi olur.', 2, 'Sunum 9 · ART1 algoritması ve benzerlik testi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-ro', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'Benzerlik katsayısı ρ büyütülürse sınıf sayısı genellikle nasıl değişir?', '{"choices":["Azalır","Bire iner","Değişmez","Artar"]}', '{"index":3}', 'Kabul koşulu sıkılaşır; daha az girdi var olan sınıfa girer ve **daha çok, daha ince** sınıf oluşur.', 2, 'Sunum 9 · ART1 algoritması ve benzerlik testi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-kazanan', 'ysa', 'ys-u9', 9, 'num', 'derived', 'ART1 kuralı: $y_j = \sum b_{ji}x_i$; benzerlik oranı $\frac{\sum t_{ji}x_i}{\sum x_i} > \rho$ ise sınıf kabul edilir. Güncelleme: $t_{yeni} = t \cdot x$ (eleman eleman), $b_{yeni} = \frac{t_{yeni}}{0.5 + \sum t_{yeni}}$.

Ağda iki sınıf var: $t_1 = (1, 1, 0, 0)$, $b_1 = (0.4, 0.4, 0, 0)$ ve $t_2 = (0, 0, 1, 1)$, $b_2 = (0, 0, 0.4, 0.4)$. $\rho = 0.6$, girdi $x = (1, 1, 1, 0)$.

Boşluk 1: [y1 y2], Boşluk 2: kazananın benzerlik oranı (en az üç ondalık), Boşluk 3: girdinin sınıfı', '{"blanks":3}', '{"blanks":[["[0.8 0.4]±0.002"],["0.667±0.002"],["1±0"]]}', '$y_1 = 0.4 + 0.4 = 0.8$, $y_2 = 0.4$. Kazanan 1. sınıf.
---
Oran: $\frac{1 + 1 + 0 + 0}{3} \approx 0.667 > 0.6$, test geçilir.
---
Girdi **1. sınıfa** girer. $t_1 \cdot x = (1, 1, 0, 0)$ değişmediği için ağırlıklar aynı kalır.', 3, 'Sunum 9 · ART1 çözümlü örnek', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-sinif-sayisi', 'ysa', 'ys-u9', 9, 'num', 'derived', 'ART1 kuralı: $y_j = \sum b_{ji}x_i$; benzerlik oranı $\frac{\sum t_{ji}x_i}{\sum x_i} > \rho$ ise sınıf kabul edilir. Güncelleme: $t_{yeni} = t \cdot x$ (eleman eleman), $b_{yeni} = \frac{t_{yeni}}{0.5 + \sum t_{yeni}}$.

Boş bir ART1 ağına sırayla $(1,1,0,0)$, $(0,0,1,1)$, $(1,1,1,0)$, $(1,0,0,0)$ veriliyor. Kazanan testi geçemezse sıradaki denenir. İki farklı ρ için kaç sınıf oluşur?

Boşluk 1: ρ = 0.7, Boşluk 2: ρ = 0.3', '{"blanks":2}', '{"blanks":[["3±0"],["2±0"]]}', 'İlk girdi 1. sınıfı kurar: $t_1 = (1,1,0,0)$. İkincinin onunla ortak 1''i yoktur, oran 0: 2. sınıf, $t_2 = (0,0,1,1)$. Bu iki ρ için de böyledir.
---
Üçüncü girdi, $\rho = 0.7$: 1. sınıfla oran $2/3$, 2. sınıfla $1/3$; ikisi de kalır, **3. sınıf** açılır.
---
Üçüncü girdi, $\rho = 0.3$: 1. sınıfla $2/3 > 0.3$, kabul edilir.
---
Dördüncü girdi iki durumda da 1. sınıfı kazanır, oran $1/1$: kabul. Toplam **3** ve **2** sınıf.', 3, 'Sunum 9 · ART1 çözümlü örnek', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-art1-art2', 'ysa', 'ys-u9', 9, 'mcq', 'derived', 'ART1 ile ART2 arasındaki temel fark nedir?', '{"choices":["ART1 danışmanlı, ART2 danışmansızdır","ART1 ikili, ART2 sürekli girdi de kabul eder","ART1 tek katmanlı, ART2 üç katmanlıdır","ART1 çevrimiçi, ART2 çevrimdışı öğrenir"]}', '{"index":1}', '**ART1** ilk geliştirilen ağdır ve yalnızca 0/1 girdi alır. **ART2** sürekli değerleri de kabul eder. ART3, Fuzzy ART ve ARTMAP başka türleridir.', 1, 'Sunum 9 · ART türleri ve diğer ağlardan farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u9-cevrimici', 'ysa', 'ys-u9', 9, 'tf', 'derived', 'ART ağı kullanılırken yeni bir durumla karşılaşırsa, baştan eğitilmeden yeni bir sınıf açarak öğrenmeyi sürdürebilir.', '{}', '{"value":true}', 'Doğru. ART **çevrimiçi** öğrenir; ağların çoğu ise yeni veri gelince çevrimdışı yeniden eğitilir.', 1, 'Sunum 9 · ART türleri ve diğer ağlardan farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-f20-2', 'ysa', 'ys-u10', 10, 'yaz', 'original', 'Kısmi geri dönüşümlü ağlara örnek veriniz ve nasıl çalışır anlatınız (20 p)', '{}', '{}', '**Örnek: Elman ağı.** Temelde ileri beslemeli bir ağdır; geri besleme yalnızca **içerik (context) elemanları** üzerinden yapılır.

**Yapı:** dört tür eleman vardır: girdi, ara katman, içerik ve çıktı elemanları. Ara katmandan içerik elemanlarına giden bağların ağırlığı sabittir, 1''dir.

**Çalışma:**

1. $t$ anında girdi elemanları dış girdiyi, içerik elemanları ara katmanın $t-1$ anındaki çıktısını verir.
2. Ara katman ikisinin ağırlıklı toplamını aktivasyondan geçirir.
3. Çıktı elemanları ağın çıktısını üretir.
4. Ara katmanın yeni çıktısı içerik elemanlarına kopyalanır, bir sonraki adımda kullanılır.

**Eğitim:** genelleştirilmiş delta kuralı kullanılır. Geri besleme ağırlıkları sabit olduğu için hesaba katılmaz; ileri yönlü ağırlıkların hepsi (içerikten ara katmana gidenler dahil) eğitilir.

**Tam geri dönüşümlüden farkı:** onda ileri ve geri bütün bağlar eğitilebilir.', 2, '2020 Final, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-4', 'ysa', 'ys-u10', 10, 'mcq', 'original', 'Ysa sınıflandırmasında aşağıdakilerden hangisi sürekli-değerli giriş sınıfında değildir?', '{"choices":["Perceptron","Multi layer Perceptron","Kohonen''in haritaları","Hopfield ağı","Gaussian sınıflandırıcı"]}', '{"index":3}', 'Hopfield ağı girişte **ikili** (0/1) ya da çift kutuplu (−1/+1) değer alır. Sürekli Hopfield ağında sürekli olan, sigmoid kullanan çıktıdır; klasik sınıflandırmada ağ ikili girişli sayılır.', 2, 'Soru derlemesi 1, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d1-13', 'ysa', 'ys-u10', 10, 'tf', 'original', 'Hopfield ağı çok katmanlı bir yapıya sahiptir.', '{}', '{"value":false}', 'Yanlış. Hopfield **tek katmanlı** ve geri beslemelidir; her eleman hem girdi hem çıktı elemanıdır.', 1, 'Soru derlemesi 1, soru 13', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-d2-13', 'ysa', 'ys-u10', 10, 'mcq', 'original', 'Geri beslemeye sahip tek katmanlı bir ağdır.

Kesikli ve sürekli olmak üzere ikiye ayrılır.

Yukarıdaki veriler hangi ağa aittir.', '{"choices":["Sigmoid","Liner","Basamak","Tanh(x)","Hopfield"]}', '{"index":4}', '**Hopfield** ağı. Öteki şıklar ağ değil, aktivasyon fonksiyonudur.', 1, 'Soru derlemesi 2, soru 13', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-kismi', 'ysa', 'ys-u10', 10, 'mcq', 'derived', 'Kısmi geri dönüşümlü ağlarda geri besleme nasıl yapılır?', '{"choices":["Her elemandan her elemana eğitilebilir bağlarla","Yalnızca içerik elemanları üzerinden, eğitilmeyen bağlarla","Yalnızca çıktıdan girdiye, eğitilebilir bağlarla","Hata sinyali girdi katmanına yazılarak"]}', '{"index":1}', 'Ağ temelde ileri beslemelidir; geri dönüş **içerik elemanlarından** geçer ve bu bağların ağırlığı sabittir.', 1, 'Sunum 10 · Tam ve kısmi geri dönüşümlü ağlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-tam', 'ysa', 'ys-u10', 10, 'tf', 'derived', 'Tam geri dönüşümlü ağlarda ileri ve geri bağlantıların hepsi eğitilebilir.', '{}', '{"value":true}', 'Doğru. Kısmi geri dönüşümlüden farkı budur; onda geri besleme bağları eğitilmez.', 1, 'Sunum 10 · Tam ve kısmi geri dönüşümlü ağlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-geri-yayilim-fark', 'ysa', 'ys-u10', 10, 'mcq', 'derived', '"ÇKA''da hata geriye yayıldığı için ÇKA geri dönüşümlü bir ağdır." Bu yargı neden yanlıştır?', '{"choices":["ÇKA''da hata hesaplanmadığı için","ÇKA''nın ara katmanı olmadığı için","Geri dönüşümlü ağlarda hiçbir bağ eğitilemediği için","ÇKA''da çıktılar girdi olarak geri dönmediği için"]}', '{"index":3}', 'Geri dönüşüm, elemanın **çıktısının** ağa yeniden girdi olmasıdır. Geri yayılım ise yalnızca eğitimde ağırlıkları düzeltmek için yapılan bir hesaptır; ÇKA çalışırken bilgi hep ileri akar.', 3, 'Sunum 10 · Tam ve kısmi geri dönüşümlü ağlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-elman-tur', 'ysa', 'ys-u10', 10, 'mcq', 'derived', 'Aşağıdakilerden hangisi Elman ağının dört tür işlem elemanından biri **değildir**?', '{"choices":["İçerik elemanı","Kategori elemanı","Girdi elemanı","Ara katman elemanı"]}', '{"index":1}', 'Dört tür: girdi, ara katman, **içerik** ve çıktı. Kategori elemanları ART''ın F2 katmanındadır.', 1, 'Sunum 10 · Elman ağının yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-icerik-gorev', 'ysa', 'ys-u10', 10, 'mcq', 'derived', 'İçerik elemanlarının görevi nedir?', '{"choices":["Ara katmanın önceki çıktısını yeniden girdi yapmak","Beklenen çıktıyı saklamak","Çıktı katmanının hatasını hesaplayıp geriye dağıtmak","Yeni sınıf açılmasına karar vermek"]}', '{"index":0}', 'İçerik elemanları ağa kısa bir **bellek** kazandırır: çıktı, yalnızca o anki girdiye değil önceki duruma da bağlı olur.', 1, 'Sunum 10 · Elman ağının yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-elman-sayi', 'ysa', 'ys-u10', 10, 'num', 'derived', '3 girdi, 5 ara, 2 çıktı elemanı olan bias''sız bir Elman ağında her ara elemana bir içerik elemanı düşüyor. İleri yönde katmanlar tam bağlı.

Boşluk 1: içerik elemanı sayısı, Boşluk 2: eğitilen ağırlık sayısı, Boşluk 3: sabit ağırlık sayısı', '{"blanks":3}', '{"blanks":[["5±0"],["50±0"],["5±0"]]}', 'Her ara elemanın bir içerik elemanı vardır: **5**.
---
Eğitilenler: girdi → ara $3 \cdot 5 = 15$, içerik → ara $5 \cdot 5 = 25$, ara → çıktı $5 \cdot 2 = 10$. Toplam **50**.
---
Sabit olanlar: ara → içerik, elemandan elemana **5** bağ, ağırlıkları 1.', 2, 'Sunum 10 · Elman ağının yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-elman-iki-adim', 'ysa', 'ys-u10', 10, 'num', 'derived', 'Bir ara ve bir içerik elemanı olan Elman ağında girdi → ara ağırlığı $0.6$, içerik → ara ağırlığı $0.5$, ara eleman sigmoid, bias yok, içerik başlangıçta 0. Ağa iki adım üst üste $x = 1$ veriliyor. (En az üç ondalık.)

Boşluk 1: 1. adımda ara çıktı, Boşluk 2: 2. adımda ara çıktı', '{"blanks":2}', '{"blanks":[["0.646±0.002"],["0.716±0.002"]]}', '$NET(t) = 0.6\,x(t) + 0.5\,a(t-1)$
---
İlk adım: içerik 0. $NET = 0.6$, $a \approx 0.6457$.
---
Bu değer 1 ağırlığıyla içerik elemanına kopyalanır.
---
İkinci adım: $NET = 0.6 + 0.5 \cdot 0.6457 \approx 0.9228$, $a \approx 0.7156$. Girdi aynı olduğu halde çıktı değişti: ağ geçmişi hatırlıyor.', 3, 'Sunum 10 · Elman ağının çalışması ve eğitimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-elman-egitim', 'ysa', 'ys-u10', 10, 'mcq', 'derived', 'Elman ağı neden ÇKA ile aynı öğrenme kuralıyla eğitilebilir?', '{"choices":["Ara katmanı bulunmadığı için","Beklenen çıktıya gerek duymadığı için","Geri besleme ağırlıkları sabit olduğu için","Bütün ağırlıkları 1 olduğu için"]}', '{"index":2}', 'Sabit ağırlıklar güncellenmez; kalan ağ ileri beslemelidir ve **genelleştirilmiş delta kuralı** olduğu gibi uygulanır.', 2, 'Sunum 10 · Elman ağının çalışması ve eğitimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-elman-sabit', 'ysa', 'ys-u10', 10, 'fill', 'derived', 'Elman ağında ara katman elemanlarını içerik elemanlarına bağlayan ağırlıkların sabit değeri ____''dir.', '{"blanks":1}', '{"blanks":[["1","bir"]]}', 'Ağırlık **1** olduğu için ara çıktı içerik elemanına olduğu gibi kopyalanır.', 1, 'Sunum 10 · Elman ağının çalışması ve eğitimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-hop-aktivasyon', 'ysa', 'ys-u10', 10, 'mcq', 'derived', 'Kesikli ve sürekli Hopfield ağlarının aktivasyon fonksiyonları sırasıyla hangileridir?', '{"choices":["Sigmoid ve işaret","Doğrusal ve sigmoid","İşaret ve sigmoid","Tanh ve adım"]}', '{"index":2}', 'Kesikli ağ **işaret** fonksiyonuyla +1 / −1, sürekli ağ **sigmoidle** 0 ile 1 arasında değer üretir. Çalışma biçimleri aynıdır.', 1, 'Sunum 10 · Hopfield ağının yapısı ve türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-hop-simetrik', 'ysa', 'ys-u10', 10, 'tf', 'derived', 'Hopfield ağında i''den j''ye giden ağırlık, j''den i''ye gidene eşittir.', '{}', '{"value":true}', 'Doğru. Bağlantılar çift yönlü ve **simetriktir**: $a_{ij} = a_{ji}$. Eleman kendine bağlı değildir: $a_{ii} = 0$.', 1, 'Sunum 10 · Hopfield ağının yapısı ve türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-hop-agirlik', 'ysa', 'ys-u10', 10, 'num', 'derived', 'Kesikli bir Hopfield ağına tek örüntü $P = (1, 1, -1)$ yükleniyor. $a_{ij} = \sum_p P_{i,p}P_{j,p}$ ($i \ne j$), $a_{ii} = 0$.

Boşluk 1: a12, Boşluk 2: a13, Boşluk 3: a22', '{"blanks":3}', '{"blanks":[["1±0"],["-1±0"],["0±0"]]}', '$a_{12} = 1 \cdot 1 = 1$: iki hücre aynı değerde, bağ pozitif.
---
$a_{13} = 1 \cdot (-1) = -1$: zıt değerde, bağ negatif.
---
$a_{22} = 0$: hücrenin kendine bağı yoktur.', 2, 'Sunum 10 · Hopfield ağırlıkları ve çıktı hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-hop-iki', 'ysa', 'ys-u10', 10, 'num', 'derived', 'Hopfield ağına iki örüntü yükleniyor: $(1, 1, -1, -1)$ ve $(1, -1, 1, -1)$. $a_{ij} = \sum_p P_{i,p}P_{j,p}$ ($i \ne j$).

Boşluk 1: a12, Boşluk 2: a14, Boşluk 3: a23', '{"blanks":3}', '{"blanks":[["0±0"],["-2±0"],["-2±0"]]}', 'Her örüntünün katkısı ayrı hesaplanıp toplanır.
---
$a_{12} = 1 \cdot 1 + 1 \cdot (-1) = 0$
---
$a_{14} = 1 \cdot (-1) + 1 \cdot (-1) = -2$
---
$a_{23} = 1 \cdot (-1) + (-1) \cdot 1 = -2$', 3, 'Sunum 10 · Hopfield ağırlıkları ve çıktı hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ys-u10-hop-duzeltme', 'ysa', 'ys-u10', 10, 'num', 'derived', '$(1, -1, 1, -1)$ örüntüsü yüklü bir Hopfield ağına ikinci elemanı bozuk $(1, 1, 1, -1)$ veriliyor. 2. hücrenin ağırlıkları $a_{21} = -1$, $a_{23} = -1$, $a_{24} = 1$, eşik 0; aktivasyon işaret fonksiyonu.

Boşluk 1: 2. hücrenin net girdisi, Boşluk 2: 2. hücrenin yeni çıktısı', '{"blanks":2}', '{"blanks":[["-3±0"],["-1±0"]]}', '$g_i(t) = \sum_{j \ne i} a_{ij} \text{ç}_j(t-1) - \theta_i$
---
$g_2 = -1 \cdot 1 + (-1) \cdot 1 + 1 \cdot (-1) - 0 = -3$
---
Negatif olduğu için çıktı −1. Ağ bozuk elemanı düzeltip yüklenen örüntüye döndü.', 3, 'Sunum 10 · Hopfield ağırlıkları ve çıktı hesabı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-tanim', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-v20-1';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-9';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-16';
UPDATE questions SET kavram = 'u1-tanim', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-23';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-30';
UPDATE questions SET kavram = 'u1-tarih', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-41';
UPDATE questions SET kavram = 'u1-yz', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-uzman-eleman';
UPDATE questions SET kavram = 'u1-yz', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-uzman-fark';
UPDATE questions SET kavram = 'u1-yz', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-mo-hedef';
UPDATE questions SET kavram = 'u1-tarih', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-mcculloch';
UPDATE questions SET kavram = 'u1-tarih', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-duraklama';
UPDATE questions SET kavram = 'u1-tarih', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-delta-kim';
UPDATE questions SET kavram = 'u1-tarih', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-sira';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-dereceli';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-tamamlama';
UPDATE questions SET kavram = 'u1-ozellik', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-program';
UPDATE questions SET kavram = 'u1-dezavantaj', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-aciklanamaz';
UPDATE questions SET kavram = 'u1-dezavantaj', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-topoloji';
UPDATE questions SET kavram = 'u1-dezavantaj', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u1-sayisal';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-v20-2';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'ys-f20-1';
UPDATE questions SET kavram = 'u2-biyolojik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-2';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-7';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-20';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-1';
UPDATE questions SET kavram = 'u2-biyolojik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-20';
UPDATE questions SET kavram = 'u2-biyolojik', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-27';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-31';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-34';
UPDATE questions SET kavram = 'u2-biyolojik', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-sinir-sistemi';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-dentrit';
UPDATE questions SET kavram = 'u2-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-eksi-agirlik';
UPDATE questions SET kavram = 'u2-toplama', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u2-net';
UPDATE questions SET kavram = 'u2-toplama', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u2-diger-toplama';
UPDATE questions SET kavram = 'u2-toplama', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u2-kumulatif';
UPDATE questions SET kavram = 'u2-toplama', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-toplama-yaygin';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u2-sigmoid';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u2-tanh';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u2-adim-esik';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u2-aralik';
UPDATE questions SET kavram = 'u2-aktivasyon', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-sigmoid-sifir';
UPDATE questions SET kavram = 'u2-secim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-turev-neden';
UPDATE questions SET kavram = 'u2-secim', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u2-turev';
UPDATE questions SET kavram = 'u2-secim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u2-cka-aktivasyon';
UPDATE questions SET kavram = 'u3-ogrenme', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-v20-3';
UPDATE questions SET kavram = 'u3-baglanti', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-5';
UPDATE questions SET kavram = 'u3-baglanti', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-6';
UPDATE questions SET kavram = 'u3-ogrenme', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-8';
UPDATE questions SET kavram = 'u3-egitim', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-18';
UPDATE questions SET kavram = 'u3-kural', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-28';
UPDATE questions SET kavram = 'u3-ogrenme', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-10';
UPDATE questions SET kavram = 'u3-kural', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-11';
UPDATE questions SET kavram = 'u3-baglanti', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-12';
UPDATE questions SET kavram = 'u3-bilgi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-18';
UPDATE questions SET kavram = 'u3-bilgi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-19';
UPDATE questions SET kavram = 'u3-katman', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-37';
UPDATE questions SET kavram = 'u3-kural', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-43';
UPDATE questions SET kavram = 'u3-katman', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-giris-islem';
UPDATE questions SET kavram = 'u3-katman', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u3-baglanti-sayisi';
UPDATE questions SET kavram = 'u3-ogrenme', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-destekleyici';
UPDATE questions SET kavram = 'u3-ogrenme', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-danismanli-veri';
UPDATE questions SET kavram = 'u3-zaman', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-statik';
UPDATE questions SET kavram = 'u3-egitim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-test-agirlik';
UPDATE questions SET kavram = 'u3-egitim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-asama-sira';
UPDATE questions SET kavram = 'u3-egitim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-topoloji-asama';
UPDATE questions SET kavram = 'u3-egitim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-genelleme';
UPDATE questions SET kavram = 'u3-bilgi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-bilgi-nerede';
UPDATE questions SET kavram = 'u3-bilgi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-karakterize';
UPDATE questions SET kavram = 'u3-kural', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u3-hebb';
UPDATE questions SET kavram = 'u4-epok', yedek = 0, etiketler = 'cikmis,hesap,final' WHERE id = 'ys-v20-4';
UPDATE questions SET kavram = 'u4-tek', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-1';
UPDATE questions SET kavram = 'u4-sinir', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-11';
UPDATE questions SET kavram = 'u4-tek', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-bias-giris';
UPDATE questions SET kavram = 'u4-tek', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-rosenblatt';
UPDATE questions SET kavram = 'u4-tek', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-katmanlar';
UPDATE questions SET kavram = 'u4-kural', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-yon';
UPDATE questions SET kavram = 'u4-kural', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u4-adim';
UPDATE questions SET kavram = 'u4-kural', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-sifir-girdi';
UPDATE questions SET kavram = 'u4-kural', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-dogru-cikti';
UPDATE questions SET kavram = 'u4-epok', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u4-esik-sabit';
UPDATE questions SET kavram = 'u4-epok', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u4-and';
UPDATE questions SET kavram = 'u4-epok', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u4-and-iki-hata';
UPDATE questions SET kavram = 'u4-epok', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-dur';
UPDATE questions SET kavram = 'u4-sinir', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u4-kesim';
UPDATE questions SET kavram = 'u4-sinir', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-hangi-kapi';
UPDATE questions SET kavram = 'u4-sinir', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u4-ayrilabilir';
UPDATE questions SET kavram = 'u5-epok', yedek = 0, etiketler = 'cikmis,hesap,final' WHERE id = 'ys-v20-5';
UPDATE questions SET kavram = 'u5-adaline', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-acilim';
UPDATE questions SET kavram = 'u5-adaline', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-lms';
UPDATE questions SET kavram = 'u5-adaline', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-fark';
UPDATE questions SET kavram = 'u5-delta', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-formul';
UPDATE questions SET kavram = 'u5-delta', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-hata-degerleri';
UPDATE questions SET kavram = 'u5-delta', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u5-adim';
UPDATE questions SET kavram = 'u5-delta', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u5-dogrusal';
UPDATE questions SET kavram = 'u5-epok', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u5-epok';
UPDATE questions SET kavram = 'u5-epok', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-isaret';
UPDATE questions SET kavram = 'u5-epok', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-sira';
UPDATE questions SET kavram = 'u5-madaline', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-madaline';
UPDATE questions SET kavram = 'u5-madaline', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u5-madaline-birlestir';
UPDATE questions SET kavram = 'u5-madaline', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u5-madaline-xor';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-22';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-3';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-4';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-5';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-14';
UPDATE questions SET kavram = 'u6-ara', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-29';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-33';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-iki-asama';
UPDATE questions SET kavram = 'u6-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-neden-cka';
UPDATE questions SET kavram = 'u6-ileri', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-ileri';
UPDATE questions SET kavram = 'u6-ileri', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-girdi-elemani';
UPDATE questions SET kavram = 'u6-ileri', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-doyma';
UPDATE questions SET kavram = 'u6-hata', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-th';
UPDATE questions SET kavram = 'u6-hata', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-kare-neden';
UPDATE questions SET kavram = 'u6-cikti', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-delta-cikti';
UPDATE questions SET kavram = 'u6-cikti', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-momentum';
UPDATE questions SET kavram = 'u6-cikti', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-delta-isaret';
UPDATE questions SET kavram = 'u6-ara', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-delta-ara';
UPDATE questions SET kavram = 'u6-ara', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u6-ara-beklenen';
UPDATE questions SET kavram = 'u6-ara', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u6-zincir';
UPDATE questions SET kavram = 'u6-ornek', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u6-ornek-net';
UPDATE questions SET kavram = 'u6-ornek', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u6-ornek-delta';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'cikmis,hesap,final' WHERE id = 'ys-f20-4';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'cikmis,hesap,final' WHERE id = 'ys-f20-5';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-b-ileri';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-b-th';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-b-cikti-agirlik';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-b-ara-agirlik';
UPDATE questions SET kavram = 'u7-final', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-eski-agirlik';
UPDATE questions SET kavram = 'u7-xor', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-xor-bias';
UPDATE questions SET kavram = 'u7-xor', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-xor-ileri';
UPDATE questions SET kavram = 'u7-xor', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-xor-momentum';
UPDATE questions SET kavram = 'u7-performans', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-p';
UPDATE questions SET kavram = 'u7-performans', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-ezber';
UPDATE questions SET kavram = 'u7-veri', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u7-olcek';
UPDATE questions SET kavram = 'u7-veri', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u7-ornek-secimi';
UPDATE questions SET kavram = 'u7-veri', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u7-cikti-sayisal';
UPDATE questions SET kavram = 'u7-parametre', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-lambda-buyuk';
UPDATE questions SET kavram = 'u7-parametre', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-momentum-kucuk';
UPDATE questions SET kavram = 'u7-parametre', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u7-baslangic';
UPDATE questions SET kavram = 'u7-sunum', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u7-guncelleme-sayisi';
UPDATE questions SET kavram = 'u7-sunum', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-durdurma';
UPDATE questions SET kavram = 'u7-boyut', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u7-budama';
UPDATE questions SET kavram = 'u7-boyut', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u7-ara-katman';
UPDATE questions SET kavram = 'u8-som', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-12';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'ys-d1-29';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'ys-d1-30';
UPDATE questions SET kavram = 'u8-kazanan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-7';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-28';
UPDATE questions SET kavram = 'u8-som', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-katman';
UPDATE questions SET kavram = 'u8-som', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-wta';
UPDATE questions SET kavram = 'u8-kazanan', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-uzaklik';
UPDATE questions SET kavram = 'u8-kazanan', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-ic-carpim';
UPDATE questions SET kavram = 'u8-kazanan', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-iki-yontem';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-guncelle';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u8-komsu';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u8-azalma';
UPDATE questions SET kavram = 'u8-guncelle', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-yakin-uzak';
UPDATE questions SET kavram = 'u8-lvq', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u8-lvq-sabit';
UPDATE questions SET kavram = 'u8-lvq', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-lvq-bilgi';
UPDATE questions SET kavram = 'u8-lvq', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-referans';
UPDATE questions SET kavram = 'u8-lvq-kural', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-lvq-yanlis';
UPDATE questions SET kavram = 'u8-lvq-kural', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-lvq-dogru';
UPDATE questions SET kavram = 'u8-lvq-kural', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-lvq-eksik';
UPDATE questions SET kavram = 'u8-turev', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u8-lvq2';
UPDATE questions SET kavram = 'u8-turev', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u8-ceza';
UPDATE questions SET kavram = 'u8-turev', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u8-lvqx';
UPDATE questions SET kavram = 'u8-turev', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u8-lvqx-kazanan';
UPDATE questions SET kavram = 'u9-yapi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'ys-f20-3';
UPDATE questions SET kavram = 'u9-tanim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u9-grossberg';
UPDATE questions SET kavram = 'u9-tanim', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-kdh';
UPDATE questions SET kavram = 'u9-tanim', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-uc-ozellik';
UPDATE questions SET kavram = 'u9-tanim', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u9-normalizasyon';
UPDATE questions SET kavram = 'u9-yapi', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-f1f2';
UPDATE questions SET kavram = 'u9-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u9-oryantasyon';
UPDATE questions SET kavram = 'u9-yapi', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-sira';
UPDATE questions SET kavram = 'u9-yapi', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u9-en-cok-sinif';
UPDATE questions SET kavram = 'u9-algoritma', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u9-baslangic';
UPDATE questions SET kavram = 'u9-algoritma', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u9-kabul';
UPDATE questions SET kavram = 'u9-algoritma', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-ret';
UPDATE questions SET kavram = 'u9-algoritma', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-ro';
UPDATE questions SET kavram = 'u9-ornek', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u9-kazanan';
UPDATE questions SET kavram = 'u9-ornek', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u9-sinif-sayisi';
UPDATE questions SET kavram = 'u9-tur', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u9-art1-art2';
UPDATE questions SET kavram = 'u9-tur', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u9-cevrimici';
UPDATE questions SET kavram = 'u10-elman', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'ys-f20-2';
UPDATE questions SET kavram = 'u10-hopfield', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-4';
UPDATE questions SET kavram = 'u10-hopfield', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d1-13';
UPDATE questions SET kavram = 'u10-hopfield', yedek = 0, etiketler = 'cikmis' WHERE id = 'ys-d2-13';
UPDATE questions SET kavram = 'u10-geri', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-kismi';
UPDATE questions SET kavram = 'u10-geri', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-tam';
UPDATE questions SET kavram = 'u10-geri', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-geri-yayilim-fark';
UPDATE questions SET kavram = 'u10-elman', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-elman-tur';
UPDATE questions SET kavram = 'u10-elman', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-icerik-gorev';
UPDATE questions SET kavram = 'u10-elman', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u10-elman-sayi';
UPDATE questions SET kavram = 'u10-elman-hesap', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u10-elman-iki-adim';
UPDATE questions SET kavram = 'u10-elman-hesap', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-elman-egitim';
UPDATE questions SET kavram = 'u10-elman-hesap', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u10-elman-sabit';
UPDATE questions SET kavram = 'u10-hopfield', yedek = 0, etiketler = 'sunum,final' WHERE id = 'ys-u10-hop-aktivasyon';
UPDATE questions SET kavram = 'u10-hopfield', yedek = 0, etiketler = 'sunum' WHERE id = 'ys-u10-hop-simetrik';
UPDATE questions SET kavram = 'u10-hopfield-hesap', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u10-hop-agirlik';
UPDATE questions SET kavram = 'u10-hopfield-hesap', yedek = 0, etiketler = 'sunum,hesap' WHERE id = 'ys-u10-hop-iki';
UPDATE questions SET kavram = 'u10-hopfield-hesap', yedek = 0, etiketler = 'sunum,hesap,final' WHERE id = 'ys-u10-hop-duzeltme';
