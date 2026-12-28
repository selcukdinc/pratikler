-- Bu dosya scripts/sorular-sql.ts ile icerik/kimya/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-madde-karisim', 'kimya', 'Madde, karışımlar, fiziksel ve kimyasal olaylar', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-ayirma', 'kimya', 'Karışımları ayırma yöntemleri', 1, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-olcme-birim', 'kimya', 'Ölçme, birimler ve sıcaklık ölçekleri', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-kimya-kanunlari', 'kimya', 'Kimya kanunları', 2, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-atom-modelleri', 'kimya', 'Atom modelleri', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-kuantum', 'kimya', 'Işık, De Broglie ve kuantum sayıları', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-elektron-dizilimi', 'kimya', 'Elektron dizilimi kuralları', 4, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-periyodik-tablo', 'kimya', 'Periyodik tabloda yer bulma', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-periyodik-ozellikler', 'kimya', 'Periyodik özellikler', 5, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-mol', 'kimya', 'Mol kavramı ve Avogadro sayısı', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-kimyasal-bag', 'kimya', 'Kimyasal bağ türleri', 7, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-molekul-geometrisi', 'kimya', 'Hibritleşme ve molekül geometrisi', 7, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-molekuller-arasi', 'kimya', 'Moleküller arası etkileşimler', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-katilar', 'kimya', 'Katılar ve kristal yapı', 8, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-metal-ametal', 'kimya', 'Metaller, ametaller ve yarı iletkenler', 9, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-korozyon', 'kimya', 'Korozyon ve korunma yöntemleri', 9, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-asit-baz', 'kimya', 'Asit-baz tanımları, sert ve yumuşak asitler', 11, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-derisim', 'kimya', 'Molarite ve seyreltme', 14, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-kompleks', 'kimya', 'Koordinasyon bileşikleri', 17, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-hidrokarbon', 'kimya', 'Hidrokarbonlar ve adlandırma', 18, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('km-organik-grup', 'kimya', 'Fonksiyonel gruplar ve aromatiklik', 18, 2)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-01', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'original', 'Atom kavramı ile Dalton atom modelinin

I. Atom parçalanamaz.
II. Bir elementin bütün atomları her yönüyle özdeştir.
III. Farklı elementlerin atomları da farklıdır.

görüşlerinden hangileri zaman içerisinde çürütülmüştür?', '{"choices":["Yalnız I","Yalnız II","I ve III","II ve III","Hepsi"],"sabit":true}', '{"index":0}', 'Atomun proton, nötron ve elektrondan oluştuğunun anlaşılmasıyla "atom parçalanamaz" görüşü çürütüldü. Sınavın anahtarı **Yalnız I**''dir.

> **Not:** İzotopların keşfi, aynı elementin atomlarının kütlece farklı olabileceğini gösterdi; yani II. görüş de çürütüldü. Doğru cevap "I ve II" olurdu, ama bu şık sınavda yoktu.', 2, '2024 vize, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-02', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'original', 'Rutherford, yaptığı deney sonucunda 1911 yılında yeni bir atom modeli geliştirdi. Bu atom modeline göre aşağıdakilerden hangisinin yanlışlığı ortaya konmuştur?', '{"choices":["Elektronlar çekirdek etrafında bulunur ve pozitif yüklere eşit sayıdadır.","Bir atomda pozitif yükün tümü, çekirdek denilen küçük bölgede toplanmıştır.","Atomda + ve − yükler, tıpkı üzümlü kek gibi eşit şekilde dağılmış olarak yer alır.","Elektronun e/m oranı bulunmuştur.","Nötronun varlığı ortaya konmuştur."]}', '{"index":2}', 'Altın levha deneyinde alfa taneciklerinin çoğu sapmadan geçti, çok azı geri döndü. Bu, pozitif yükün küçük bir çekirdekte toplandığını gösterdi ve Thomson''ın "üzümlü kek" modelini çürüttü.', 1, '2024 vize, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-03', 'kimya', 'km-periyodik-ozellikler', 5, 'mcq', 'original', 'Bağ elektronlarını çekebilme kabiliyetinin bir ölçüsüne ne denir?', '{"choices":["Elektron ilgisi","İyonlaşma enerjisi","Elektronegatiflik","Dipol moment","Dielektrik sabiti"]}', '{"index":2}', 'Elektronegatiflik, bir atomun **bağ** elektronlarını kendine çekme yeteneğidir. Elektron ilgisi ise yalıtılmış gaz atomunun elektron aldığında açığa çıkan enerjidir; bağla ilgili değildir.', 1, '2024 vize, 3. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-04', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'Aşağıdaki bileşiklerden hangisinde merkez atom sp³ hibritleşmesi yapmıştır?', '{"choices":["SH₆","PH₅","CH₄","BH₃","BeH₂"]}', '{"index":2}', 'CH₄''te karbon dört bağ yapar ve ortaklanmamış elektron çifti yoktur: sp³, düzgün dörtyüzlü. BeH₂ sp, BH₃ sp², PH₅ sp³d, SH₆ sp³d² hibritleşmesine örnektir.', 1, '2024 vize, 4. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-05', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'original', 'Kovalent bağ oluşumu için gereken şartlar aşağıdaki seçeneklerin hangisinde doğru olarak verilmiştir?', '{"choices":["Yakınlık, benzer fiziksel özellik, yarıçap uyumu","Valans elektron, orbital enerji düzeyi, simetri","Yakınlık, orbital enerji düzeyi, simetri","Simetri, benzer fiziksel özellik, yarıçap uyumu","Bir çift elektron bulunması, yarıçap uyumu, elektrostatik etkileşim"]}', '{"index":2}', 'Kovalent bağ için orbitallerin örtüşmesi gerekir: atomlar yeterince **yakın** olmalı, örtüşen orbitallerin **enerji düzeyleri** birbirine yakın olmalı ve orbitaller **simetri** bakımından uygun olmalıdır.

> **Not:** Bu üçlü, dersin anlatımına dayanır; ders kitaplarında aynı başlıkla geçmeyebilir.', 2, '2024 vize, 5. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-06', 'kimya', 'km-elektron-dizilimi', 4, 'mcq', 'original', 'Elektronların orbitallere önce teker teker, sonra çiftleşerek yerleşmesini ifade eden kural aşağıdakilerden hangisidir?', '{"choices":["Hund kuralı","Pauli ilkesi","Aufbau ilkesi","De Broglie bağıntısı","Heisenberg ilkesi"]}', '{"index":0}', 'Hund kuralına göre eş enerjili orbitallere elektronlar önce paralel spinle birer birer yerleşir, sonra çiftleşir. Aufbau dolma sırasını, Pauli ise bir orbitalde en çok iki zıt spinli elektron olabileceğini söyler.', 1, '2024 vize, 6. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-07', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'original', 'Bohr atom modelinin

I. Elektron dairesel yörüngelerde hareket eder.
II. Uyarılmış atom temel hâle geçerken foton yayar.
III. Her bir elektronun belirli bir ortalama potansiyel enerjisi vardır.

varsayımlarından hangileri daha sonra çürütülmüştür?', '{"choices":["Yalnız I","Yalnız III","I ve III","II ve III","Hepsi"],"sabit":true}', '{"index":0}', 'Kuantum mekaniği, elektronun belirli bir dairesel yörüngede değil, orbital denen olasılık bölgelerinde bulunduğunu gösterdi. Enerji düzeyleri ve geçişte foton yayılması ise geçerliliğini korur.', 1, '2024 vize, 7. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-08', 'kimya', 'km-kuantum', 4, 'mcq', 'original', '2p⁴ orbital elektronunun sırasıyla baş kuantum sayısı ve yan kuantum sayısı nelerdir?', '{"choices":["2 ve +1/2","2 ve p","2 ve 4","2 ve −1/2; +1/2","p ve 2"]}', '{"index":1}', 'Baş kuantum sayısı katmanı verir: n = 2. Yan (açısal) kuantum sayısı alt kabuğu verir: p alt kabuğu, yani ℓ = 1. Üstteki 4, alt kabuktaki elektron sayısıdır.', 1, '2024 vize, 8. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-09', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'Karbondioksit (CO₂) bileşiğiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?', '{"choices":["Bileşik apolardır.","Bileşiğin geometrisi açısaldır.","Bileşikte ikili bağ bulunmaktadır.","Bileşikte kovalent bağ vardır.","Bileşikte ortaklanmamış elektron çiftleri vardır."]}', '{"index":1}', 'O=C=O yapısında karbonun üzerinde ortaklanmamış çift yoktur; iki ikili bağ 180° açıyla dizilir ve molekül **doğrusaldır**. Bağ dipolleri birbirini götürdüğü için molekül apolardır. Oksijenlerin üzerinde ortaklanmamış çiftler vardır.', 1, '2024 vize, 9. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-10', 'kimya', 'km-kuantum', 4, 'mcq', 'original', 'Aşağıdakilerden hangisi De Broglie bağıntısını ifade eder?', '{"choices":["Elektron atomdan sonsuz uzaklıkta bulunabilir.","Bir atomda bulunan iki elektronun tüm kuantum sayıları aynı olamaz.","Elektronlar orbitallere enerji düzeyi düşük olandan başlayarak yerleşir.","Bir cismin hızı ve yeri aynı anda tam olarak belirlenemez.","Hızı ve kütlesi olan bir cismin dalga boyu vardır."],"sabit":true}', '{"index":4}', 'De Broglie''ye göre kütlesi m, hızı v olan her cisim $\lambda = h / (m v)$ dalga boyuna sahiptir. B şıkkı Pauli ilkesi, C şıkkı Aufbau ilkesi, D şıkkı Heisenberg belirsizlik ilkesidir.', 1, '2024 vize, 10. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-11', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'original', 'Aşağıdaki bileşiklerden hangisinde bağ türü diğerlerinden farklıdır? (S: 6A, P: 5A, C: 4A, B: 3A, Be: 2A grubu elementidir.)', '{"choices":["SCl₆","NH₃","CCl₄","BF₃","MgCl₂"]}', '{"index":2}', 'Sınavın anahtarı **CCl₄**''tür.

> **Not:** Bağ türüne bakılırsa farklı olan **MgCl₂**''dir: metal (Mg) ile ametal (Cl) arasında iyonik bağ vardır; diğer dört bileşikte ametaller arasında kovalent bağ bulunur. Anahtardaki CCl₄ seçimi sorunun amacıyla örtüşmüyor; sınavda itiraz edilebilecek bir sorudur.', 2, '2024 vize, 11. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-12', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdakilerin hangisinde dipol-dipol etkileşimi bulunur? (Li ve K 1A, Ca 2A grubu elementidir.)', '{"choices":["CaCl₂","KCl","NO","N₂","LiCl"]}', '{"index":2}', 'Dipol-dipol etkileşimi polar moleküller arasında olur. NO, farklı elektronegatiflikte iki ametalden oluşan polar bir moleküldür. CaCl₂, KCl ve LiCl iyonik katılardır; N₂ apolardır ve yalnız London kuvvetleri gösterir.', 1, '2024 vize, 12. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-13', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdaki kimyasal etkileşimlerden hangisi en kuvvetlidir?', '{"choices":["Polar kovalent bağ","Van der Waals kuvvetleri","Dipol-dipol etkileşimi","Hidrojen bağı","London kuvvetleri"]}', '{"index":0}', 'Kovalent bağ atomlar arası (güçlü) bir etkileşimdir. Hidrojen bağı, dipol-dipol ve London kuvvetleri moleküller arası (zayıf) etkileşimlerdir; aralarında en güçlüsü hidrojen bağıdır.', 1, '2024 vize, 13. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-14', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdakilerin hangisinde moleküller arası bağ en güçlüdür?', '{"choices":["N₂O","N₂","SO₂","CO₂","HF"]}', '{"index":4}', 'HF molekülleri arasında hidrojen bağı vardır; H atomu çok elektronegatif F atomuna bağlıdır. Diğerlerinde dipol-dipol ya da yalnız London kuvvetleri bulunur.', 1, '2024 vize, 14. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-15', 'kimya', 'km-kuantum', 4, 'mcq', 'original', 'Aşağıdakilerden hangisi De Broglie dalga bağıntısını ifade eder?', '{"choices":["$E = mc^2$","$M = n / V$","$\\lambda = h / (m \\cdot c)$","$PV = nRT$","$n = m / M_A$"]}', '{"index":2}', 'De Broglie dalga boyu, Planck sabitinin cismin momentumuna bölümüdür.

> **Not:** Bağıntının doğru yazımı $\lambda = h / (m v)$''dir; buradaki v cismin hızıdır. Şıkta ışık hızı c''ye benzeyen harf, hızı gösterir.', 1, '2024 vize, 15. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-16', 'kimya', 'km-kuantum', 4, 'mcq', 'original', 'Aşağıdakilerden hangisi bir kuantum sayısı değildir?', '{"choices":["Spin kuantum sayısı","Manyetik kuantum sayısı","Orbital kuantum sayısı","Açısal kuantum sayısı","Baş kuantum sayısı"]}', '{"index":2}', 'Dört kuantum sayısı baş (n), açısal ya da yan (ℓ), manyetik (mℓ) ve spin (ms) kuantum sayılarıdır. Sınavın anahtarı "Orbital kuantum sayısı"dır.

> **Not:** Bazı kitaplar açısal kuantum sayısına "orbital kuantum sayısı" da der. Sınavda bu ad listede ayrı bir sayı yokmuş gibi kullanılmıştır.', 2, '2024 vize, 16. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-17', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdaki bileşiklerden hangisinin hidrojen bağı yapması beklenmez?', '{"choices":["HF","H₂O","NH₃","CH₄","Hiçbiri"],"sabit":true}', '{"index":3}', 'Hidrojen bağı için H atomunun F, O ya da N''ye bağlı olması gerekir. CH₄''te H karbona bağlıdır ve C-H bağı yeterince polar değildir.', 1, '2024 vize, 17. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-18', 'kimya', 'km-kuantum', 4, 'mcq', 'original', 'Aşağıdakilerden hangisi De Broglie bağıntısını ifade eder?', '{"choices":["$E = mc^2$","$E = h c / \\lambda$","$mc^2 = h c / \\lambda$","$PV = nRT$","$\\lambda = h c^2$"]}', '{"index":0}', 'Sınavın anahtarı $E = mc^2$''dir.

> **Not:** $E = mc^2$ Einstein''ın kütle-enerji bağıntısıdır. De Broglie, bunu fotonun enerjisi $E = h c / \lambda$ ile eşitleyerek $mc^2 = h c / \lambda$ bağıntısına, oradan da $\lambda = h / (m c)$ sonucuna ulaşmıştır. Bu yüzden De Broglie bağıntısına en uygun şık $mc^2 = h c / \lambda$''dır.', 2, '2024 vize, 18. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-19', 'kimya', 'km-katilar', 8, 'mcq', 'original', 'Katıların yoğunluğu aşağıdaki formüllerden hangisiyle hesaplanabilir? ($M_A$: mol kütlesi, n: birim hücredeki tanecik sayısı, N: Avogadro sayısı, a: birim hücre kenar uzunluğu)', '{"choices":["$d = M_A \\cdot n / (N \\cdot a^3)$","$d = 4 n N / (3 \\pi r^3)$","$d = a^3 N / n$","$d = M_A \\cdot n / (\\pi r^3)$","$d = n / (N \\pi r^3)$"]}', '{"index":0}', 'Birim hücrenin kütlesi, içindeki n taneciğin kütlesidir: $n \cdot M_A / N$. Hacmi ise kübik hücrede $a^3$''tür. Yoğunluk kütlenin hacme oranıdır.', 2, '2024 vize, 19. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-20', 'kimya', 'km-metal-ametal', 9, 'mcq', 'original', 'Aşağıdaki kristal örgülerinden hangisi p tipi bir yarı iletkendir? (Sınavda örgüler şekille verilmişti; burada sözle anlatılıyor.)', '{"choices":["Ga atomlarından oluşan örgünün ortasında bir Si atomu","P atomlarından oluşan örgünün ortasında bir Si atomu","Si atomlarından oluşan örgünün ortasında bir P atomu","Ge atomlarından oluşan örgünün ortasında bir P atomu","Si atomlarından oluşan örgünün ortasında bir In atomu"]}', '{"index":4}', 'p tipi yarı iletken, 4A grubundaki bir yarı iletkene (Si, Ge) 3A grubundan bir atom (B, Al, Ga, In) katılarak elde edilir: eksik elektron bir **boşluk** oluşturur. Si örgüsüne 5A grubundan P katılırsa fazladan bir elektron gelir ve n tipi olur.', 1, '2024 vize, 20. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-v24-21', 'kimya', 'km-katilar', 8, 'mcq', 'original', 'Şekilde köşelerinde ve küpün tam ortasında birer tanecik bulunan kübik bir birim hücre verilmiştir. Bu birim hücre tipi ile ilgili

I. Birim hücresinde dört tanecik vardır.
II. Koordinasyon sayısı altıdır.
III. CsCl kristal yapısındadır.
IV. Birim hücresi hacim merkezli kübiktir.

ifadelerinden hangileri doğrudur?', '{"choices":["Yalnız IV","Yalnız III","III ve IV","I ve III","II ve III"]}', '{"index":1}', 'Sınavın anahtarı **Yalnız III**''tür: CsCl yapısında küpün köşelerinde bir tür, merkezinde öteki tür iyon bulunur.

> **Not:** Şekildeki gibi köşelerde ve merkezde tanecik olan hücre **hacim merkezli kübik** görünümündedir; bu durumda IV de doğru sayılabilir ve doğru şık "III ve IV" olur. Böyle bir hücrede tanecik sayısı $8 \cdot \tfrac{1}{8} + 1 = 2$, koordinasyon sayısı 8''dir; I ve II yanlıştır.', 3, '2024 vize, 21. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-02', 'kimya', 'km-olcme-birim', 2, 'mcq', 'original', 'Bir elementin erime sıcaklığı 350 °F olarak verilmiştir. Celsius ölçeğinde bu sıcaklık nedir?', '{"choices":["225 °C","121 °C","157 °C","177 °C","137 °C"]}', '{"index":3}', '$t_C = (t_F - 32) \cdot 5/9 = (350 - 32) \cdot 5/9 = 318 \cdot 5/9 \approx 176{,}7$ °C, yani yaklaşık 177 °C.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-04', 'kimya', 'km-madde-karisim', 1, 'mcq', 'original', 'Aşağıdakilerden hangisi kimyasal olaydır?', '{"choices":["Alüminyumun yanması","Benzinin buharlaşması","Suyun donması","Şekerin çözünmesi"]}', '{"index":0}', 'Yanmada alüminyum oksijenle tepkimeye girer ve yeni bir madde (Al₂O₃) oluşur. Buharlaşma, donma ve şekerin suda çözünmesi fiziksel olaylardır; maddenin kimliği değişmez.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 4. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-06', 'kimya', 'km-ayirma', 1, 'mcq', 'original', 'Homojen karışımların ayrılmasında aşağıdaki yöntemlerden hangisi kullanılır?', '{"choices":["Mıknatıs ile ayırma","Kaynama noktası farkından ayırma","Elektriklenme ile ayırma","Süzme ile ayırma","Çözünürlük farkı ile ayırma"]}', '{"index":1}', 'Homojen karışımlarda (çözeltilerde) bileşenler gözle ayırt edilemez; süzme ya da mıknatısla ayrılamazlar. Alkol-su gibi sıvı çözeltiler, kaynama noktası farkından yararlanılarak damıtmayla ayrılır.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 6. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-07', 'kimya', 'km-madde-karisim', 1, 'mcq', 'original', 'Aşağıdaki ifadelerden hangisi karışımların özelliklerindendir?', '{"choices":["Erime ve kaynama noktaları sabittir.","Oluşumlarında ve bileşenlerine ayrılmalarında enerji değişimi az olur.","Kimyasal yöntemlerle elementlerine ayrıştırılır.","En az iki elementten oluşmuştur.","Bir araya gelen elementler arasında belirli bir oran vardır."]}', '{"index":1}', 'Karışım oluşurken kimyasal bağ kurulmaz; bu yüzden enerji değişimi azdır ve bileşenler fiziksel yöntemlerle ayrılır. Sabit erime noktası, belirli oran ve kimyasal ayrıştırma bileşiklerin özellikleridir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 2, 'Vize derlemesi, 7. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-09', 'kimya', 'km-periyodik-tablo', 5, 'mcq', 'original', 'Atom numarası 35 olan X elementi periyodik tablonun hangi periyot ve grubunda yer alır?', '{"choices":["5. periyot, 7A grubu","4. periyot, 7A grubu","5. periyot, 4A grubu","4. periyot, 4A grubu","3. periyot, 5A grubu"]}', '{"index":1}', 'Elektron dizilimi $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^{10}\,4p^5$''tir. En büyük baş kuantum sayısı 4 olduğundan 4. periyottadır; değerlik katmanında $4s^2\,4p^5$ yani 7 elektron olduğundan 7A grubundadır (brom).

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 9. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-10', 'kimya', 'km-ayirma', 1, 'mcq', 'original', 'İyi bir kristallendirme işlemi için aşağıdakilerden hangisi doğrudur?', '{"choices":["Uygun çözücüde ve sıcakta çözmek","Sıcak süzme yapmak","Soğuk süzme yapmak","Elde edilen kristalleri uygun çözücüde yıkamak","Hepsi"],"sabit":true}', '{"index":4}', 'Kristallendirmede katı uygun çözücüde sıcakta çözülür, çözünmeyen safsızlıklar sıcak süzmeyle ayrılır, çözelti soğutulup oluşan kristaller soğuk süzmeyle alınır ve az miktarda soğuk çözücüyle yıkanır. Hepsi işlemin adımlarıdır.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 10. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-11', 'kimya', 'km-mol', 6, 'mcq', 'original', '18 g C içeren etil alkol (C₂H₅OH) kaç gramdır? (H = 1, C = 12, O = 16 g/mol)', '{"choices":["33,0","25,3","34,5","38,3","40,4"]}', '{"index":2}', '18 g C = 18 / 12 = 1,5 mol C. Her C₂H₅OH molekülünde 2 C olduğundan 0,75 mol alkol vardır. Mol kütlesi 2·12 + 6·1 + 16 = 46 g/mol; kütle 0,75 · 46 = 34,5 g.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 2, 'Vize derlemesi, 11. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-12', 'kimya', 'km-mol', 6, 'mcq', 'original', '18 g C içeren etil alkolde (C₂H₅OH) kaç tane alkol molekülü vardır? (H = 1, C = 12, O = 16 g/mol)', '{"choices":["4,52 × 10²³","4,15 × 10²²","3,33 × 10²³","5,62 × 10²¹"]}', '{"index":0}', '1,5 mol C, 0,75 mol C₂H₅OH demektir. Molekül sayısı 0,75 · 6,02 × 10²³ ≈ 4,52 × 10²³.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 2, 'Vize derlemesi, 12. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-13', 'kimya', 'km-mol', 6, 'mcq', 'original', '18 g C içeren etil alkolde (C₂H₅OH) toplam kaç tane atom vardır? (H = 1, C = 12, O = 16 g/mol)', '{"choices":["3,52 × 10²³","3,83 × 10²³","5,34 × 10²⁴","4,06 × 10²⁴"]}', '{"index":3}', 'Bir C₂H₅OH molekülünde 2 + 6 + 1 = 9 atom vardır. 0,75 mol alkolde 9 · 0,75 = 6,75 mol atom bulunur: 6,75 · 6,02 × 10²³ ≈ 4,06 × 10²⁴.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 3, 'Vize derlemesi, 13. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-15', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdakilerden hangisinde hidrojen bağı yoktur?', '{"choices":["H₂O","NH₃","HF","CH₄","Hiçbiri"],"sabit":true}', '{"index":3}', 'Hidrojen bağı için H atomunun F, O ya da N''ye bağlı olması gerekir. CH₄''te H karbona bağlıdır.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 15. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-16', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'Aşağıdaki hibritleşmelerden hangisi düzgün dörtyüzlü (tetrahedral) geometri verir?', '{"choices":["sp","sp²","sp³","dsp²","dsp³"]}', '{"index":2}', 'sp³ hibritleşmesinde dört eş orbital birbirinden en uzak duracak şekilde 109,5° açıyla yönelir: dörtyüzlü. sp doğrusal, sp² düzlem üçgen, dsp² kare düzlem, dsp³ üçgen çift piramit verir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 16. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-17', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'NH₃ molekülünün geometrisi aşağıdakilerden hangisidir?', '{"choices":["Düzlem üçgen","Kare düzlem","Üçgen piramit","Kare piramit","Kırık doğru"],"sabit":true}', '{"index":2}', 'Azotun üç bağ çifti ve bir ortaklanmamış çifti vardır (AX₃E). Elektron çiftleri dörtyüzlü dizilir, ama yalnız atomlara bakıldığında şekil üçgen piramittir; bağ açısı yaklaşık 107°''dir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 17. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-19', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdakilerden hangisi moleküller arası bir etkileşimdir?', '{"choices":["Metal bağı","Kovalent bağ","Hidrojen bağı","İyonik bağ","Hiçbiri"],"sabit":true}', '{"index":2}', 'Metal, kovalent ve iyonik bağ atomlar ya da iyonlar arasındaki güçlü bağlardır. Hidrojen bağı ise ayrı moleküller arasında kurulan zayıf bir etkileşimdir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 19. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-22', 'kimya', 'km-korozyon', 9, 'mcq', 'original', 'Aşağıdakilerden hangisi korozyon etkenlerindendir?', '{"choices":["Elektrokimyasal etkenler","Fiziksel etkenler","Çevresel etkenler","Endüstriyel etkenler","Hepsi"],"sabit":true}', '{"index":4}', 'Korozyon; elektrokimyasal tepkimeler, sıcaklık ve gerilme gibi fiziksel koşullar, nem ve tuz gibi çevresel etkenler ile endüstriyel kirleticilerin birlikte etkisiyle oluşur.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 22. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-23', 'kimya', 'km-korozyon', 9, 'mcq', 'original', 'Toprak içinde tren, tramvay, metro gibi raylı taşıtların ve yer altı borularının bulunduğu yerlerde çok şiddetli ve hızlı korozyona yol açan korozyon çeşidi aşağıdakilerden hangisidir?', '{"choices":["Gerilmeli (stress) korozyon","Pullanma (exfoliation) korozyonu","Çukurcuk (pitting) korozyonu","Kaçak akım korozyonu","Galvanik (elektrokimyasal) korozyon"]}', '{"index":3}', 'Raylı sistemlerin elektrik devresinden toprağa kaçan doğru akım, yer altındaki metal borulara girip çıktığı noktalarda boruyu anot yaparak hızla aşındırır. Buna kaçak akım korozyonu denir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 2, 'Vize derlemesi, 23. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-24', 'kimya', 'km-korozyon', 9, 'mcq', 'original', 'Aşağıdakilerden hangisi korozyondan korunma yöntemlerinden değildir?', '{"choices":["Uygun malzeme seçimi","Katodik koruma","Doğru tasarım","Kaplamalar","Eritme"]}', '{"index":4}', 'Malzeme seçimi, katodik koruma, nem tutmayan doğru tasarım ve boya ya da metal kaplamalar korozyonu önler. Eritme bir şekillendirme işlemidir, korunma yöntemi değildir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 1, 'Vize derlemesi, 24. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-vd-25', 'kimya', 'km-metal-ametal', 9, 'mcq', 'original', 'Aşağıdakilerden hangisi ametallerin kimyasal özelliklerindendir?', '{"choices":["Katı, sıvı ve gaz hâlinde bulunurlar.","Isı ve elektriği iletmezler.","Yoğunlukları düşüktür.","Molekülleri çok atomludur.","Tel ve levha hâline gelemezler."]}', '{"index":3}', 'Fiziksel hâl, iletkenlik, yoğunluk ve işlenebilirlik fiziksel özelliklerdir. Ametallerin kendi aralarında kovalent bağ kurarak çok atomlu moleküller (O₂, P₄, S₈ gibi) oluşturması ise bağ yapmalarıyla ilgili, kimyasal bir özelliktir.

> **Not:** Bu sorunun sınav anahtarı elimizde yok; cevap hesaplanarak ve konu bilgisiyle bulundu.', 2, 'Vize derlemesi, 25. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-01', 'kimya', 'km-organik-grup', 18, 'mcq', 'original', '[[G-S18-1]]

molekülü ile alakalı olarak hangisi doğrudur?', '{"choices":["Doymuş bir hidrokarbondur.","Bileşiğin adı metiletanoat.","Kokulu bir bileşiktir.","Amit sınıfında bir bileşiktir.","Kapalı formülü C₄O₂H₇"]}', '{"index":2}', 'Yapıda –COO– grubu var: bu bir **ester**. Küçük moleküllü esterler kokuludur; meyve aromalarının çoğu esterdir.

Diğer şıklar neden yanlış:
- Molekülde oksijen olduğu için hidrokarbon değildir.
- Asit tarafında C=O karbonuyla birlikte 3 karbon var: adı metil **propanoat**.
- Amitte C=O''ya oksijen değil azot bağlıdır.
- Kapalı formülü C₄H₈O₂''dir; H sayısı 8''dir.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 1. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-02', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'original', 'Yalnız karbon ve hidrojenden oluşan X, Y, Z bileşikleri ile ilgili bilgiler şöyledir:

- X: Beş karbonlu, halkalı dialkendir.
- Y: Yedi karbondan oluşan düz zincirli bir doymuş bileşiktir.
- Z: Beş karbonlu, düz zincirli ve bir tane üçlü bağı olan bir alkindir.

Buna göre X, Y, Z bileşiklerinin kapalı formülleri aşağıdakilerin hangisinde doğru olarak verilmiştir?', '{"choices":["X: C₅H₆, Y: C₇H₁₄, Z: C₅H₈","X: C₅H₆, Y: C₇H₁₄O, Z: C₅H₆","X: C₅H₆, Y: C₇H₁₂O, Z: C₅H₁₂","X: C₅H₆, Y: C₇H₁₆O, Z: C₅H₈","X: C₅H₈, Y: C₆H₁₄, Z: C₅H₁₀"]}', '{"index":3}', 'Beş karbonlu alkan C₅H₁₂''dir. Her halka ve her ikili bağ 2 H, her üçlü bağ 4 H eksiltir.

- X: bir halka + iki ikili bağ = 6 H eksik → **C₅H₆**
- Y: düz zincirli ve doymuş → alkan, CₙH₂ₙ₊₂ → **C₇H₁₆**
- Z: bir üçlü bağ = 4 H eksik → **C₅H₈**

X ve Z''yi birlikte doğru veren iki seçenek var; Y''nin H sayısı 16 olan seçilir.

> **Not:** Kâğıtta bu şıkta Y "C₇H₁₆O" basılmış. Soru "yalnız karbon ve hidrojen" dediği için fazladan O bir yazım hatası görünüyor; doğrusu C₇H₁₆''dır. Cevap anahtarı elimizde yok, bu yüzden bu soruya temkinli yaklaş.', 3, '2025 final, 2. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-03', 'kimya', 'km-kuantum', 4, 'mcq', 'original', 'Bir yörüngenin kaç orbitale sahip olduğunu belirten sayıya (s, p, d, f) ............ denir.', '{"choices":["Spin Kuantum Sayısı","Manyetik Kuantum Sayısı","Yan Kuantum Sayısı","Elektronegatif Kuantum Sayısı","Baş Kuantum Sayısı"]}', '{"index":2}', 's, p, d, f alt kabuklarını **yan (açısal) kuantum sayısı** ℓ belirler: ℓ = 0, 1, 2, 3. Alt kabuktaki orbital sayısı da ℓ''den bulunur: 2ℓ + 1.

Manyetik kuantum sayısı ise bu orbitallerden **hangisi** olduğunu (yönelimini) söyler. Parantezdeki "s, p, d, f" ipucu yan kuantum sayısını gösterir.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 3. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-04', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'original', 'Aşağıdaki moleküllerden hangisindeki bağ türü ve sayısı yanlış verilmiştir?', '{"choices":["CO: 1 sigma, 2 pi","N₂: 1 sigma, 2 pi","BH₃: 3 sigma","H₂O: 2 iyonik bağ","CH₄: 4 sigma"]}', '{"index":3}', 'H ve O ametaldir; H₂O''da iyonik bağ yoktur, **2 sigma (polar kovalent) bağ** vardır.

Tekli bağ 1 sigma, ikili bağ 1 sigma + 1 pi, üçlü bağ 1 sigma + 2 pi''dir. CO ve N₂''de üçlü bağ bulunur.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 4. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-05', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'original', '[[G-S18-2]]

Yukarıda verilen molekülün IUPAC sistemine göre adı aşağıdakilerden hangisidir?', '{"choices":["3,4,5-trimetilheptan-2,6-diol","3,4,5-trimetilheptan-1,5-diol","1,3,5-trimetilheptan-2,6-diol","4,6-dimetil-2,6-dimetiloktandiol","4,5-dimetiloktan-1,5-diol"]}', '{"index":0}', 'Uçtaki HO– bir karbon değildir. Ana zincir, OH taşıyan karbonlardan **yukarı bakan metillere** uzanır.

---

En uzun zinciri say: CH₃–CH(OH)–CH–CH–CH–CH(OH)–CH₃ → 7 karbon: **heptan**.

---

OH''lere en küçük numarayı ver: 2 ve 6 → **heptan-2,6-diol**.

---

Zincirde kalmayan üç metil 3, 4 ve 5. karbonlarda: **3,4,5-trimetilheptan-2,6-diol**.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 3, '2025 final, 5. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-06', 'kimya', 'km-asit-baz', 11, 'mcq', 'original', 'Aşağıdaki katyonlardan hangisi diğerlerine göre daha yumuşak asittir?', '{"choices":["Be²⁺","Mg²⁺","Ca²⁺","Sr²⁺","Ba²⁺"]}', '{"index":4}', 'Hepsi 2A grubunda ve yükleri +2. Grupta aşağı inildikçe iyon büyür, elektron bulutu daha kolay bozulur (kutuplanır), yani **yumuşaklık artar**. En büyükleri Ba²⁺''dır.

Ba²⁺ yine de genel sınıflamada sert asit sayılır; soru "diğerlerine göre" diyor.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 6. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-07', 'kimya', 'km-organik-grup', 18, 'mcq', 'original', 'Molekül formülü verilen:

I. C₃H₈O
II. C₃H₆O
III. C₃H₈O₂

bileşiklerinden hangilerinde karbonil grubu (C=O) olabilir?', '{"choices":["Yalnız II","Yalnız III","I ve II","I ve III","II ve III"],"sabit":true}', '{"index":0}', 'C=O bir ikili bağdır ve 2 H eksiltir. Üç karbonlu doymuş bir bileşikte 2·3 + 2 = 8 H bulunur; oksijen bu sayıyı değiştirmez.

- I ve III''te 8 H var: eksik yok, ikili bağ olamaz.
- II''de 6 H var: 2 H eksik, bir C=O olabilir (propanal, propanon).

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 7. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-08', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'Aşağıdaki bileşiklerden hangisinin geometrik şekli farklıdır?', '{"choices":["PBr₃","BH₃","AsF₃","PCl₃","NH₃"]}', '{"index":1}', 'P, As ve N 5A grubundadır: üç bağdan sonra bir ortaklanmamış çiftleri kalır ve şekil **üçgen piramit** olur. B 3A grubundadır, ortaklanmamış çifti kalmaz: BH₃ **düzlem üçgendir**.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 8. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-09', 'kimya', 'km-derisim', 14, 'mcq', 'original', '2,5 M''lık 4 L bir çözelti hazırlayabilmek için kaç gram NaOH kullanılmalıdır? (Na: 23 g/mol, O: 16 g/mol, H: 1 g/mol)', '{"choices":["400 g","40 g","20 g","2 g","0,2 g"]}', '{"index":0}', 'Mol sayısı: n = M · V = 2,5 · 4 = 10 mol.

NaOH''nin mol kütlesi: 23 + 16 + 1 = 40 g/mol.

Kütle: 10 · 40 = **400 g**.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 9. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-10', 'kimya', 'km-asit-baz', 11, 'mcq', 'original', '............ asit-baz tanımına göre "H alan maddeye baz, proton veren maddeye asit denir" boşluğuna aşağıdakilerden hangisi getirilmelidir?', '{"choices":["Arrhenius","Bronsted-Lowry","Lewis","Lux-Flood","Usanoviç"]}', '{"index":1}', '**Brønsted-Lowry**: asit proton (H⁺) verir, baz proton alır.

Arrhenius suda H⁺/OH⁻ oluşmasına, Lewis elektron çifti alışverişine, Lux-Flood oksit iyonu (O²⁻) alışverişine bakar. Usanoviç bunları kapsayan en geniş tanımdır.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 10. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-11', 'kimya', 'km-kompleks', 17, 'mcq', 'original', 'Potasyum Tetraklorodiaminkobaltat (III) bileşiğinin kapalı formülü hangisidir?', '{"choices":["K₄[Co(NH₃)₄Cl₂]","K₂[Co(NH₃)₂Cl₂]","K₃[Co(NH₃)₂Cl₄]","K[Co(NH₃)₂Cl₄]","P[Co(NH₃)₂Cl₄]"]}', '{"index":3}', 'Adı parçala: tetrakloro = 4 Cl⁻, diamin = 2 NH₃, kobaltat(III) = Co³⁺ ("-at" eki kompleksin anyon olduğunu söyler).

---

İç kürenin yükü: +3 + 2·0 + 4·(−1) = **−1**.

---

−1''i dengelemek için bir tane K⁺ gerekir: **K[Co(NH₃)₂Cl₄]**. Potasyumun simgesi K''dir; P fosfordur.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 11. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-12', 'kimya', 'km-kompleks', 17, 'mcq', 'original', 'Aşağıdakilerden hangisi bir kompleks (koordinasyon) bileşiktir?', '{"choices":["Amonyumdemir(II) sülfat","Monosodyumglutamat(III)","Potasyumdialuminyumsülfat","Tetraakuaçinko(II)sülfat","Kadmiyum(II)sülfatpentahidrat"]}', '{"index":3}', '"Tetraakua" sözü ligandı ve sayısını söyler: Zn²⁺''ye dört su **ligand olarak** bağlıdır, [Zn(H₂O)₄]SO₄.

Diğerlerinin adında ligand yoktur: amonyum demir(II) sülfat ve potasyum alüminyum sülfat **çift tuz**, monosodyum glutamat bir organik asit tuzu, kadmiyum sülfat pentahidrat ise **hidrat** olarak adlandırılmıştır.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 12. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-13', 'kimya', 'km-organik-grup', 18, 'mcq', 'original', 'Aşağıdakilerden hangisi aromatik bileşik olma şartları arasında yer almaz?', '{"choices":["Huckel kuralına uygun olmalıdır.","Konjuge yapıda olmalıdır.","Atomların hepsi aynı düzlemde olmalıdır.","Halkalı bir yapıda olmalıdır.","Aromatik bir kokusu olmalıdır."]}', '{"index":4}', 'Aromatiklik bir **yapı** özelliğidir, koku değil. Dört şart: halkalı, düzlemsel, kesintisiz konjuge ve 4n + 2 π elektronu (Hückel). Ad, ilk bulunan örneklerin kokulu olmasından kalmıştır.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 13. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-14', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'original', 'Aşağıdaki bileşiklerden kaç tanesi doymuş hidrokarbondur?

I. siklo-C₆H₁₂
II. C₁₃H₂₈
III. siklo-C₈H₁₄
IV. C₁₀H₂₀', '{"choices":["1","2","3","4","Hiçbiri"],"sabit":true}', '{"index":1}', 'Doymuş = yalnız tekli bağ. Açık zincirde CₙH₂ₙ₊₂, tek halkada CₙH₂ₙ.

- I: halkalı, 2·6 = 12 H → doymuş
- II: 2·13 + 2 = 28 H → doymuş
- III: halkalı ama 16 yerine 14 H → bir ikili bağ var
- IV: açık zincirde 22 yerine 20 H → bir ikili bağ var

Doymuş olan **2** tanedir. IV''ün başında "siklo" yazmadığı için açık zincirli kabul edilir.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 2, '2025 final, 14. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-15', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdakilerden hangisinde dipol-dipol etkileşimi bulunur?', '{"choices":["MgCl₂","LiBr","CO","CO₂","NaCl"]}', '{"index":2}', 'Dipol-dipol etkileşimi için **polar molekül** gerekir. CO iki farklı ametalden oluşur ve polardır. MgCl₂, LiBr ve NaCl iyonik katılardır; CO₂ doğrusal ve apolardır, yalnız London kuvveti gösterir.

2024 vizesinde aynı soru NO ile sorulmuştu.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 15. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-16', 'kimya', 'km-kompleks', 17, 'mcq', 'original', '[Ni(CN)₄]²⁻ molekülüyle ilgili aşağıdakilerden hangisi yanlıştır? (₂₈Ni)', '{"choices":["Bileşikteki merkez atom sp³ hibritleşmesi yapmıştır.","İsmi tetrasiyanonikelat(II)''dır.","Kare düzlem yapıdadır.","Diamanyetik bir kompleks bileşiktir.","Koordinasyon sayısı 4''dür."]}', '{"index":0}', 'Ni²⁺''nin dizilimi [Ar] 3d⁸''dir.

---

CN⁻ kuvvetli alan ligandıdır: sekiz d elektronu dört orbitalde çiftleşir, bir 3d orbitali boşalır.

---

Boş 3d, 4s ve iki 4p karışır: **dsp²** hibritleşmesi, kare düzlem. Eşleşmemiş elektron kalmadığı için diamanyetiktir.

sp³ olsaydı dörtyüzlü ve paramanyetik olurdu; [NiCl₄]²⁻ böyledir.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 3, '2025 final, 16. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-17', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'original', 'Aşağıdaki kimyasal etkileşimlerden hangisinde bulunan moleküller arası bağ en güçlüdür?', '{"choices":["N₂O","F₂","CO₂","CO","NH₃"]}', '{"index":4}', 'NH₃''te H doğrudan N''ye bağlıdır: moleküller arasında **hidrojen bağı** kurulur. N₂O ve CO''da zayıf dipol-dipol, F₂ ve CO₂''de yalnız London kuvveti vardır. F₂''de H olmadığı için F bulunması hidrojen bağına yetmez.

2024 vizesinde aynı soru HF ile sorulmuştu.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 17. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-18', 'kimya', 'km-kompleks', 17, 'mcq', 'original', 'K₂[ZnCl₆] bileşiğiyle ilgili aşağıdakilerden hangisi doğrudur? (₃₀Zn)', '{"choices":["8''li koordinasyona sahiptir.","Esas valansı vardır ama yardımcı valansı yoktur.","Organik bir bileşiktir.","Bileşikteki Ligand tek dişlidir.","Geometrik yapısı tetrahedraldir."]}', '{"index":3}', 'Ligand Cl⁻''dir ve metale tek atomdan bağlanır: **tek dişlidir**.

Altı ligand olduğu için koordinasyon sayısı (yardımcı valans) 6''dır ve geometri oktahedraldir. Yapıda karbon yoktur, organik değildir.

> **Not:** Formüle göre çinkonun yükü +4 çıkar (2·1 + x − 6 = 0); çinko ise bileşiklerinde +2''dir. Gerçekte bilinen bileşik dörtyüzlü K₂[ZnCl₄]''tür. Soru kâğıttaki formüle göre çözüldü; cevap anahtarı elimizde yok.', 3, '2025 final, 18. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-19', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'original', 'Aşağıdaki bileşiklerden hangisi, karşısında verilen kapalı formülü uymaz?

[[G-S18-3]]', '{"choices":["I","II","III","IV","V"],"sabit":true}', '{"index":4}', 'Alkanın H sayısından (2C + 2) başla; her halka ve her ikili bağ için 2 çıkar.

- I: 6 C, halka yok → 14 H ✓
- II: 6 C, 1 halka + 1 ikili → 14 − 4 = 10 H ✓
- III: 6 C, 1 halka → 12 H ✓
- IV: 10 C, 2 halka + 3 ikili → 22 − 10 = 12 H ✓
- V: 13 C, 2 halka + 3 ikili → 28 − 10 = **18 H**; yazılan C₁₃H₂₀ yanlış.

> **Not:** Sınavda çizimler şıkların içindeydi; burada tek şekilde toplandı. Cevap anahtarı elimizde yok, cevap hesaplanarak bulundu.', 3, '2025 final, 19. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-f25-20', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'original', 'Karbondioksit bileşiğiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?', '{"choices":["Bileşik apolardır.","Bileşik geometrisi açısaldır.","Bileşikte ikili bağ bulunmaktadır.","Bileşikte kovalent bağ vardır.","Bileşikte ortaklanmamış elektron çiftleri vardır."]}', '{"index":1}', 'O=C=O yapısında karbonun ortaklanmamış çifti yoktur; molekül **doğrusaldır** (180°). Zıt yöndeki iki bağ dipolü birbirini götürür, molekül apolardır. Ortaklanmamış çiftler oksijenlerin üzerindedir.

Bu soru 2024 vizesinde de aynı şıklarla çıktı.

> **Not:** Bu sınavın cevap anahtarı elimizde yok; cevap konu bilgisiyle ve hesaplanarak bulundu.', 1, '2025 final, 20. soru', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-homojen-ornek', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi homojen bir karışımdır?', '{"choices":["Tuzlu su","Kum ve su","Zeytinyağı ve su","Granit"]}', '{"index":0}', 'Tuzlu suyun her yerinde aynı bileşim vardır ve tuz gözle ayırt edilemez; bu yüzden homojen karışım, yani çözeltidir. Kum ve su, zeytinyağı ve su ile granitte bileşenler ayırt edilebilir; bunlar heterojendir.', 1, 'Ünite 1, Saf madde, element, bileşik ve karışım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-bilesik-ayrisma', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Bir saf madde ısıtılınca iki farklı gaza ayrışıyor. Bu madde için aşağıdakilerden hangisi kesinlikle doğrudur?', '{"choices":["Bir bileşiktir","Bir elementtir","Homojen bir karışımdır","Heterojen bir karışımdır"]}', '{"index":0}', 'Saf madde kimyasal bir değişimle daha basit maddelere ayrışabiliyorsa bileşiktir. Elementler kimyasal yöntemlerle daha basit maddelere ayrılamaz; karışımlar ise saf madde değildir.', 1, 'Ünite 1, Saf madde, element, bileşik ve karışım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-element-tf', 'kimya', 'km-madde-karisim', 1, 'tf', 'derived', 'Element, tek tür atomdan oluşan ve kimyasal yöntemlerle daha basit maddelere ayrılamayan saf maddedir.', '{}', '{"value":true}', 'Doğru. Demir, oksijen ve altın elementtir; bileşikler ise kimyasal yöntemlerle elementlerine ayrılabilir.', 1, 'Ünite 1, Saf madde, element, bileşik ve karışım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-cozelti-fill', 'kimya', 'km-madde-karisim', 1, 'fill', 'derived', 'Homojen karışımlara ____ da denir.', '{"blanks":1}', '{"blanks":[["çözelti","cozelti"]]}', 'Homojen karışımlar çözelti olarak da adlandırılır: tuzlu su, hava, şekerli çay ve pirinç alaşımı birer çözeltidir.', 1, 'Ünite 1, Saf madde, element, bileşik ve karışım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-feS-karisim', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Demir tozu ile kükürt tozu karıştırılıp ısıtılmadan bekletiliyor. Bu durum için hangisi doğrudur?', '{"choices":["Karışımdır; demir mıknatısla ayrılabilir","Bileşiktir; demir mıknatısla ayrılamaz","Bileşiktir; demir mıknatısla ayrılabilir","Elementtir; demir mıknatısla ayrılamaz"]}', '{"index":0}', 'Isıtılmadıkça tepkime olmaz; demir ve kükürt kendi özelliklerini koruyan bir karışım oluşturur ve demir mıknatısla geri alınır. Isıtılırsa FeS bileşiği oluşur ve demir artık mıknatısa yapışmaz.', 2, 'Ünite 1, Saf madde, element, bileşik ve karışım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-karisim-kaynama', 'kimya', 'km-madde-karisim', 1, 'tf', 'derived', 'Tuzlu su, saf su gibi sabit bir sıcaklıkta kaynar ve kaynama boyunca sıcaklığı değişmez.', '{}', '{"value":false}', 'Yanlış. Karışımların kaynama noktası sabit değildir. Tuzlu su 100 °C''tan yüksek bir sıcaklıkta kaynamaya başlar ve su buharlaştıkça tuz derişimi arttığı için kaynarken sıcaklığı yükselir.', 2, 'Ünite 1, Karışımların özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-karisim-oran', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi bileşiklerin değil, karışımların özelliğidir?', '{"choices":["Bileşenler herhangi bir oranda bir araya gelebilir","Bileşenler belirli bir kütle oranıyla birleşir","Yalnızca kimyasal yöntemlerle ayrıştırılır","Erime noktası belirli ve sabittir"]}', '{"index":0}', 'Karışımlarda bileşenlerin oranı istenildiği gibi değişebilir. Belirli kütle oranı, kimyasal yöntemle ayrışma ve sabit erime noktası bileşiklerin özellikleridir.', 1, 'Ünite 1, Karışımların özellikleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-fizik-cozunme', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi fiziksel bir değişimdir?', '{"choices":["Tuzun suda çözünmesi","Demirin paslanması","Sütün ekşimesi","Kâğıdın yanması"]}', '{"index":0}', 'Tuz suda çözündüğünde tuz olarak kalır; su buharlaştırılınca tuz geri alınır. Paslanma, ekşime ve yanmada yeni maddeler oluşur; bunlar kimyasal değişimdir.', 1, 'Ünite 1, Fiziksel ve kimyasal değişim', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-kimyasal-ipucu', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Bir deney tüpünde iki çözelti karıştırıldığında aşağıdaki gözlemlerden hangisi tek başına kimyasal tepkime olduğunu en iyi gösterir?', '{"choices":["Dipte katı bir çökelek oluşması","Karışımın hacminin iki çözeltinin toplamı olması","Karışımın saydam ve renksiz kalması","Tüpün sallanınca karışımın dalgalanması"]}', '{"index":0}', 'Çökelek oluşması, çözeltilerde bulunmayan yeni bir katı maddenin oluştuğunu gösterir. Renk değişimi, gaz çıkışı ve ısı ya da ışık yayılması da kimyasal değişimin ipuçlarıdır. Öteki gözlemler herhangi bir değişime işaret etmez.', 2, 'Ünite 1, Fiziksel ve kimyasal değişim', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-ozellik-yanicilik', 'kimya', 'km-madde-karisim', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir maddenin kimyasal özelliğidir?', '{"choices":["Yanıcılık","Yoğunluk","Kaynama noktası","Renk"]}', '{"index":0}', 'Yanıcılık, maddenin oksijenle tepkimeye girip başka maddelere dönüşme eğilimini anlatır; kimyasal özelliktir. Yoğunluk, kaynama noktası ve renk maddenin kimliği değişmeden ölçülür; fiziksel özelliktir.', 2, 'Ünite 1, Fiziksel ve kimyasal değişim', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-buharlasma-tf', 'kimya', 'km-madde-karisim', 1, 'tf', 'derived', 'Suyun kaynarken gaz çıkarması kimyasal bir değişimdir, çünkü gaz çıkışı tepkime belirtisidir.', '{}', '{"value":false}', 'Yanlış. Kaynayan suyun çıkardığı gaz su buharıdır; su molekülleri değişmemiştir. Gaz çıkışı kimyasal tepkimenin ipucu olabilir ama tek başına kesin kanıt değildir.', 1, 'Ünite 1, Fiziksel ve kimyasal değişim', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-ayirma-yag-su', 'kimya', 'km-ayirma', 1, 'mcq', 'derived', 'Zeytinyağı ve su karışımını ayırmak için en uygun yöntem hangisidir?', '{"choices":["Ayırma hunisi","Süzme","Mıknatısla ayırma","Kristallendirme"]}', '{"index":0}', 'Zeytinyağı ile su birbirinde çözünmez ve yoğunlukları farklıdır; ayırma hunisinde yağ üstte kalır, alttaki su musluktan akıtılır. Süzme katı tanecikleri, mıknatıs manyetik maddeleri ayırır.', 1, 'Ünite 1, Karışımları ayırma yöntemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-damitma-tuzlu', 'kimya', 'km-ayirma', 1, 'mcq', 'derived', 'Tuzlu sudan saf su elde etmek için hangi yöntem kullanılır?', '{"choices":["Basit damıtma","Süzme","Ayırma hunisi","Mıknatısla ayırma"]}', '{"index":0}', 'Damıtmada su buharlaşıp soğutucuda yoğunlaşır ve kapta saf su toplanır; tuz balonda kalır. Tuz çözündüğü için süzgeçten suyla birlikte geçer.', 1, 'Ünite 1, Karışımları ayırma yöntemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-ayrimsal-alkol', 'kimya', 'km-ayirma', 1, 'mcq', 'derived', 'Su (kaynama noktası 100 °C) ile etil alkolün (78 °C) homojen karışımını en iyi ayıran yöntem hangisidir?', '{"choices":["Ayrımsal damıtma","Süzme","Ayırma hunisi","Mıknatısla ayırma"]}', '{"index":0}', 'İki sıvı birbirinde çözündüğü için süzme ve ayırma hunisi işe yaramaz. Kaynama noktaları yakın olduğundan, basit damıtma yerine kolonlu ayrımsal damıtma kullanılır.', 2, 'Ünite 1, Karışımları ayırma yöntemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-suzme-fill', 'kimya', 'km-ayirma', 1, 'fill', 'derived', 'Kum ile suyun heterojen karışımı en kolay ____ yöntemiyle ayrılır.', '{"blanks":1}', '{"blanks":[["süzme","suzme"]]}', 'Kum suda çözünmez ve süzgeç kâğıdında kalır, su süzgeçten geçer.', 1, 'Ünite 1, Karışımları ayırma yöntemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-mikrnatis-tf', 'kimya', 'km-ayirma', 1, 'tf', 'derived', 'Mıknatısla ayırma, bileşenlerden yalnızca birinin mıknatısa çekildiği karışımlarda kullanılabilir.', '{}', '{"value":true}', 'Doğru. Yöntem manyetik özellik farkını kullanır: demir tozu ile kükürt ya da kum karışımında demir mıknatısa çekilir.', 1, 'Ünite 1, Karışımları ayırma yöntemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-kristal-sicak-suzme', 'kimya', 'km-ayirma', 1, 'mcq', 'derived', 'Kristallendirmede çözünmeyen safsızlıklar neden çözelti henüz sıcakken süzülür?', '{"choices":["Soğursa ürün süzgeç kâğıdında kristallenip kaybolur","Sıcakken safsızlıklar çözeltide çözünür","Soğuk çözelti süzgeç kâğıdını yırtar","Sıcak süzme ürünün erime noktasını düşürür"]}', '{"index":0}', 'Ürünün çözünürlüğü sıcaklıkla azalır. Çözelti süzülmeden soğursa ürün de safsızlıklarla birlikte süzgeçte kristallenir ve kaybolur.', 2, 'Ünite 1, Kristallendirme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-kristal-verim', 'kimya', 'km-ayirma', 1, 'num', 'derived', 'Bir tuzun 100 g sudaki çözünürlüğü 60 °C''ta 55 g, 10 °C''ta 21 g''dır. 60 °C''ta 200 g suyla hazırlanan doymuş çözelti 10 °C''a soğutulursa kaç gram tuz kristallenir?', '{"blanks":1}', '{"blanks":[["68"]]}', '60 °C''ta 200 g suda 2 × 55 = 110 g tuz çözünür. 10 °C''ta aynı suda 2 × 21 = 42 g çözünmüş kalabilir. Fark çöker: 110 − 42 = 68 g.', 2, 'Ünite 1, Kristallendirme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u1-kristal-yikama', 'kimya', 'km-ayirma', 1, 'tf', 'derived', 'Kristallendirmede süzülen kristaller, yüzeylerindeki ana çözeltiyi gidermek için bol miktarda sıcak çözücüyle yıkanır.', '{}', '{"value":false}', 'Yanlış. Kristaller az miktarda **soğuk** çözücüyle yıkanır. Sıcak çözücü kristallerin bir kısmını yeniden çözer ve verim düşer.', 1, 'Ünite 1, Kristallendirme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-birim-ml', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', '0,35 L kaç mL''dir?', '{"blanks":1}', '{"blanks":[["350"]]}', '1 L = 1000 mL olduğundan 0,35 L × 1000 mL/L = 350 mL.', 1, 'Ünite 2, SI birimleri ve birim dönüştürme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-birim-mg', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', '0,0045 kg kaç mg''dır?', '{"blanks":1}', '{"blanks":[["4500"]]}', '0,0045 kg × 1000 g/kg = 4,5 g; 4,5 g × 1000 mg/g = 4500 mg.', 2, 'Ünite 2, SI birimleri ve birim dönüştürme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-si-sicaklik', 'kimya', 'km-olcme-birim', 2, 'mcq', 'derived', 'SI birim sisteminde sıcaklığın temel birimi hangisidir?', '{"choices":["Kelvin","Celsius derecesi","Fahrenheit derecesi","Kalori"]}', '{"index":0}', 'SI''ın yedi temel biriminden biri kelvindir (K). Celsius günlük kullanımda yaygındır ama temel birim değildir; kalori bir enerji birimidir.', 1, 'Ünite 2, SI birimleri ve birim dönüştürme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-cm3-tf', 'kimya', 'km-olcme-birim', 2, 'tf', 'derived', '1 mL hacim 1 cm³ hacme eşittir.', '{}', '{"value":true}', 'Doğru. 1 L = 1 dm³ = 1000 cm³ ve 1 L = 1000 mL olduğundan 1 mL = 1 cm³''tür.', 1, 'Ünite 2, SI birimleri ve birim dönüştürme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-anlamli-say', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', '0,003040 sayısında kaç anlamlı rakam vardır?', '{"blanks":1}', '{"blanks":[["4"]]}', 'Baştaki sıfırlar (0,00) anlamlı değildir. 3 ve 4 anlamlıdır; aradaki 0 iki anlamlı rakam arasında olduğu için anlamlıdır; virgülden sonraki sondaki 0 da anlamlıdır. Toplam 4: 3, 0, 4, 0.', 2, 'Ünite 2, Anlamlı rakamlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-anlamli-carpma', 'kimya', 'km-olcme-birim', 2, 'mcq', 'derived', '3,0 cm × 2,567 cm çarpımı anlamlı rakam kurallarına göre nasıl yazılır?', '{"choices":["7,7 cm²","7,701 cm²","7,70 cm²","8 cm²"]}', '{"index":0}', 'Çarpmada sonuç en az anlamlı rakamı olan değer kadar anlamlı rakam taşır. 3,0 iki anlamlı rakamlıdır; 7,701 iki anlamlı rakama yuvarlanınca 7,7 cm² olur.', 2, 'Ünite 2, Anlamlı rakamlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-sicaklik-k', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', '37 °C kaç kelvindir?', '{"blanks":1}', '{"blanks":[["310.15±0.2"]]}', 'T(K) = t(°C) + 273,15 = 37 + 273,15 = 310,15 K.', 1, 'Ünite 2, Sıcaklık ölçekleri arasında dönüşüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-sicaklik-f', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', 'Bir fırının sıcaklığı 220 °C''tır. Bu sıcaklık kaç °F''tır?', '{"blanks":1}', '{"blanks":[["428"]]}', 't(°F) = 1,8 · t(°C) + 32 = 1,8 × 220 + 32 = 396 + 32 = 428 °F.', 2, 'Ünite 2, Sıcaklık ölçekleri arasında dönüşüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-sicaklik-f-c', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', 'Normal vücut sıcaklığı 98,6 °F''tır. Bu sıcaklık kaç °C''tır?', '{"blanks":1}', '{"blanks":[["37"]]}', 't(°C) = (98,6 − 32) / 1,8 = 66,6 / 1,8 = 37 °C.', 2, 'Ünite 2, Sıcaklık ölçekleri arasında dönüşüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-sicaklik-esit', 'kimya', 'km-olcme-birim', 2, 'mcq', 'derived', 'Celsius ve Fahrenheit ölçeklerinin aynı sayıyı gösterdiği sıcaklık hangisidir?', '{"choices":["−40","0","32","−273"]}', '{"index":0}', 't = 1,8t + 32 denklemi çözülünce −0,8t = 32, yani t = −40 bulunur: −40 °C = −40 °F.', 2, 'Ünite 2, Sıcaklık ölçekleri arasında dönüşüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-mutlak-sifir-fill', 'kimya', 'km-olcme-birim', 2, 'fill', 'derived', 'Kelvin ölçeğinin sıfır noktası olan −273,15 °C sıcaklığına ____ denir.', '{"blanks":1}', '{"blanks":[["mutlak sıfır","mutlak sifir"]]}', 'Mutlak sıfır, kuramsal olarak ulaşılabilecek en düşük sıcaklıktır; kelvin değerleri bu yüzden hiçbir zaman negatif olmaz.', 1, 'Ünite 2, Sıcaklık ölçekleri arasında dönüşüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-yogunluk-hesap', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', 'Kütlesi 54 g, hacmi 20 cm³ olan bir metal parçasının yoğunluğu kaç g/cm³''tür?', '{"blanks":1}', '{"blanks":[["2.7"]]}', 'd = m / V = 54 g / 20 cm³ = 2,7 g/cm³. Bu değer alüminyumun yoğunluğudur.', 1, 'Ünite 2, Yoğunluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-yogunluk-kutle', 'kimya', 'km-olcme-birim', 2, 'num', 'derived', 'Yoğunluğu 13,6 g/mL olan cıvadan 5,0 mL alınıyor. Alınan cıvanın kütlesi kaç gramdır?', '{"blanks":1}', '{"blanks":[["68"]]}', 'm = d · V = 13,6 g/mL × 5,0 mL = 68 g.', 2, 'Ünite 2, Yoğunluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-yogunluk-ust', 'kimya', 'km-olcme-birim', 2, 'mcq', 'derived', 'Birbirinde çözünmeyen su (1,00 g/mL) ve bir yağ (0,92 g/mL) aynı kaba konuyor. Ne gözlenir?', '{"choices":["Yağ üstte, su altta toplanır","Su üstte, yağ altta toplanır","İkisi homojen bir karışım oluşturur","Yağ kabın ortasında asılı kalır"]}', '{"index":0}', 'Birbirinde çözünmeyen sıvılardan yoğunluğu az olan üstte kalır. Yağın yoğunluğu sudan küçük olduğu için yağ üstte toplanır.', 1, 'Ünite 2, Yoğunluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-kanun-proust', 'kimya', 'km-kimya-kanunlari', 2, 'mcq', 'derived', '"Bir bileşiği oluşturan elementlerin kütleleri arasında her zaman sabit bir oran vardır." Bu ifade hangi kanundur?', '{"choices":["Sabit oranlar kanunu","Kütlenin korunumu kanunu","Katlı oranlar kanunu","Avogadro kanunu"]}', '{"index":0}', 'Proust''un sabit oranlar kanunudur: saf suda hidrojenin oksijene kütle oranı, su nereden alınırsa alınsın yaklaşık 1 : 8''dir.', 1, 'Ünite 2, Kütlenin korunumu, sabit ve katlı oranlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-kanun-korunum', 'kimya', 'km-kimya-kanunlari', 2, 'num', 'derived', 'Kapalı bir kapta 12 g karbon ile 32 g oksijen artansız tepkimeye girerek karbon dioksit oluşturuyor. Kaç gram karbon dioksit oluşur?', '{"blanks":1}', '{"blanks":[["44"]]}', 'Kütlenin korunumu kanununa göre ürünlerin kütlesi tepkimeye girenlerin kütlesine eşittir: 12 + 32 = 44 g.', 1, 'Ünite 2, Kütlenin korunumu, sabit ve katlı oranlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-kanun-katli', 'kimya', 'km-kimya-kanunlari', 2, 'num', 'derived', 'Karbon, oksijenle CO ve CO₂ bileşiklerini oluşturur. Aynı kütlede karbonla birleşen oksijen kütlelerinin oranı (CO''daki / CO₂''deki) kaçtır?', '{"blanks":1}', '{"blanks":[["0.5"]]}', '12 g karbon CO''da 16 g, CO₂''de 32 g oksijenle birleşir. Oran 16 / 32 = 1/2 = 0,5; katlı oranlar kanununa uygun küçük tam sayılı bir orandır.', 2, 'Ünite 2, Kütlenin korunumu, sabit ve katlı oranlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-kanun-su', 'kimya', 'km-kimya-kanunlari', 2, 'num', 'derived', 'Suda hidrojenin oksijene kütle oranı 1 : 8''dir. 4 g hidrojen yeterli oksijenle tamamen tepkimeye girerse kaç gram su oluşur?', '{"blanks":1}', '{"blanks":[["36"]]}', '4 g hidrojen 4 × 8 = 32 g oksijenle birleşir. Kütlenin korunumuna göre 4 + 32 = 36 g su oluşur.', 2, 'Ünite 2, Kütlenin korunumu, sabit ve katlı oranlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u2-katli-tf', 'kimya', 'km-kimya-kanunlari', 2, 'tf', 'derived', 'Katlı oranlar kanunu, H₂O ve CO₂ gibi farklı elementlerden oluşan iki bileşiği karşılaştırır.', '{}', '{"value":false}', 'Yanlış. Katlı oranlar kanunu aynı iki elementin oluşturduğu farklı bileşikleri (NO ve NO₂ ya da SO₂ ve SO₃ gibi) karşılaştırır ve elementlerden birinin kütlesini sabit tutar.', 2, 'Ünite 2, Kütlenin korunumu, sabit ve katlı oranlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-dalton-gecerli', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'derived', 'Dalton atom kuramının aşağıdaki görüşlerinden hangisi bugün de geçerlidir?', '{"choices":["Kimyasal tepkimede atomlar yok olmaz, yeniden düzenlenir","Atom bölünemeyen bir taneciktir","Bir elementin bütün atomlarının kütlesi aynıdır","Atom içi dolu, yüksüz bir küredir"]}', '{"index":0}', 'Tepkimelerde atomların korunması bugün de geçerlidir. Atomun bölünemezliği alt atomik taneciklerin, aynı elementin atomlarının özdeşliği ise izotopların keşfiyle çürütüldü.', 2, 'Ünite 3, Dalton atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-dalton-izotop', 'kimya', 'km-atom-modelleri', 3, 'tf', 'derived', 'İzotopların keşfi, Dalton''un "bir elementin bütün atomları özdeştir" görüşünü çürütmüştür.', '{}', '{"value":true}', 'Doğru. İzotoplar aynı elementin farklı kütleli atomlarıdır; örneğin hidrojenin ¹H, ²H ve ³H izotopları vardır.', 2, 'Ünite 3, Dalton atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-rutherford-bosluk', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'derived', 'Rutherford deneyinde alfa taneciklerinin çok büyük kısmının altın levhadan sapmadan geçmesi neyi gösterir?', '{"choices":["Atomun hacminin büyük kısmının boşluk olduğunu","Atomda pozitif yükün her yere dağıldığını","Elektronların çekirdekte bulunduğunu","Altın atomlarının yüksüz olduğunu"]}', '{"index":0}', 'Taneciklerin çoğu hiçbir şeye çarpmadan geçtiği için atomun büyük kısmı boşluktur. Az sayıdaki geri dönüş ise pozitif yükün ve kütlenin küçük bir çekirdekte toplandığını gösterir.', 1, 'Ünite 3, Thomson ve Rutherford atom modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-thomson-model', 'kimya', 'km-atom-modelleri', 3, 'fill', 'derived', 'Thomson''ın, elektronların pozitif yüklü bir küre içine gömüldüğü atom modeline ____ modeli denir.', '{"blanks":1}', '{"blanks":[["üzümlü kek","uzumlu kek"]]}', 'Thomson modelinde artı ve eksi yükler atomun her yerine düzgün dağılmıştır; bu yüzden üzümlü kek modeli denir. Rutherford deneyi bu modeli çürüttü.', 1, 'Ünite 3, Thomson ve Rutherford atom modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-rutherford-geri', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'derived', 'Rutherford deneyinde birkaç alfa taneciğinin geri dönmesi aşağıdakilerden hangisiyle açıklanır?', '{"choices":["Pozitif yükün küçük ve yoğun bir çekirdekte toplanmasıyla","Elektronların alfa taneciklerini çekmesiyle","Altın levhanın çok kalın olmasıyla","Atomların birbirine çok yakın dizilmesiyle"]}', '{"index":0}', 'Pozitif alfa tanecikleri ancak aynı yükte, çok küçük ve kütlesi büyük bir merkeze doğrudan yaklaştıklarında geri itilebilir. Bu merkez çekirdektir.', 2, 'Ünite 3, Thomson ve Rutherford atom modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-notron-chadwick', 'kimya', 'km-atom-modelleri', 3, 'tf', 'derived', 'Nötronu Rutherford, altın levha deneyiyle keşfetmiştir.', '{}', '{"value":false}', 'Yanlış. Nötronu 1932''de James Chadwick keşfetti. Rutherford''un deneyi çekirdeğin varlığını gösterdi.', 1, 'Ünite 3, Thomson ve Rutherford atom modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-tanecik-notron', 'kimya', 'km-atom-modelleri', 3, 'num', 'derived', '$^{37}_{17}\text{Cl}$ atomunun çekirdeğinde kaç nötron vardır?', '{"blanks":1}', '{"blanks":[["20"]]}', 'Nötron sayısı N = A − Z = 37 − 17 = 20.', 1, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-tanecik-iyon', 'kimya', 'km-atom-modelleri', 3, 'num', 'derived', 'Atom numarası 26 olan demirin Fe³⁺ iyonunda kaç elektron vardır?', '{"blanks":1}', '{"blanks":[["23"]]}', 'Nötr demirde 26 elektron vardır. 3+ yüklü katyon 3 elektron vermiştir: 26 − 3 = 23.', 2, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-anyon-elektron', 'kimya', 'km-atom-modelleri', 3, 'num', 'derived', 'Atom numarası 8 olan oksijenin O²⁻ iyonunda kaç elektron vardır?', '{"blanks":1}', '{"blanks":[["10"]]}', 'Anyon elektron almıştır: 8 + 2 = 10 elektron.', 2, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-izotop-ortak', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'derived', 'Bir elementin izotoplarında aşağıdakilerden hangisi aynıdır?', '{"choices":["Proton sayısı","Nötron sayısı","Kütle numarası","Atom kütlesi"]}', '{"index":0}', 'İzotopların proton sayısı (atom numarası) aynı, nötron sayısı farklıdır. Bu yüzden kütle numaraları ve kütleleri de farklıdır.', 1, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-izotop-ortalama', 'kimya', 'km-atom-modelleri', 3, 'num', 'derived', 'Klorun doğada iki izotopu vardır: ³⁵Cl (34,97 akb, %75,77) ve ³⁷Cl (36,97 akb, %24,23). Klorun ortalama atom kütlesi kaç akb''dir?', '{"blanks":1}', '{"blanks":[["35.45±0.02"]]}', 'Ortalama atom kütlesi bolluklarla ağırlıklı ortalamadır: 0,7577 × 34,97 + 0,2423 × 36,97 = 26,50 + 8,96 ≈ 35,45 akb.', 3, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-kutle-numarasi-fill', 'kimya', 'km-atom-modelleri', 3, 'fill', 'derived', 'Bir atomun çekirdeğindeki proton ve nötron sayılarının toplamına ____ denir.', '{"blanks":1}', '{"blanks":[["kütle numarası","kutle numarasi"]]}', 'Kütle numarası A = Z + N''dir. Atom numarası (Z) ise yalnızca proton sayısıdır.', 1, 'Ünite 3, Proton, nötron, elektron ve izotoplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-bohr-temel-hal', 'kimya', 'km-atom-modelleri', 3, 'mcq', 'derived', 'Bohr modeline göre uyarılmış bir hidrojen atomundaki elektron daha düşük enerjili bir yörüngeye indiğinde ne olur?', '{"choices":["İki düzeyin enerji farkı kadar foton yayar","Dışarıdan bir foton soğurup daha çok uyarılır","Enerjisini yitirip çekirdeğe düşer","Çekirdekten bir proton kopar ve atom iyonlaşır"]}', '{"index":0}', 'Elektron yüksek enerjili yörüngeden düşük enerjiliye inerken iki düzey arasındaki enerji farkını foton olarak yayar. Foton soğurması ise elektronu yukarı çıkarır.', 1, 'Ünite 3, Bohr atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-bohr-dalga-boyu', 'kimya', 'km-atom-modelleri', 3, 'num', 'derived', 'Hidrojen atomunda elektron n = 3''ten n = 2''ye iniyor. Yayılan ışığın dalga boyu kaç nm''dir? ($E_n = -2{,}18 \times 10^{-18}\ \text{J}/n^2$, $h = 6{,}626 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m/s)', '{"blanks":1}', '{"blanks":[["656±4"]]}', 'ΔE = 2,18 × 10⁻¹⁸ × (1/4 − 1/9) = 2,18 × 10⁻¹⁸ × 0,1389 ≈ 3,03 × 10⁻¹⁹ J. λ = hc/ΔE = (6,626 × 10⁻³⁴ × 3,00 × 10⁸) / 3,03 × 10⁻¹⁹ ≈ 6,56 × 10⁻⁷ m = 656 nm. Bu, hidrojenin kırmızı çizgisidir.', 3, 'Ünite 3, Bohr atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-bohr-sinir', 'kimya', 'km-atom-modelleri', 3, 'tf', 'derived', 'Bohr modeli, çok elektronlu atomların çizgi spektrumlarını da doğru açıklar.', '{}', '{"value":false}', 'Yanlış. Bohr modeli yalnızca H, He⁺ ve Li²⁺ gibi tek elektronlu taneciklerde doğru sonuç verir.', 2, 'Ünite 3, Bohr atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u3-temel-hal-fill', 'kimya', 'km-atom-modelleri', 3, 'fill', 'derived', 'Bir atomdaki elektronun en düşük enerjili durumuna ____ denir.', '{"blanks":1}', '{"blanks":[["temel hâl","temel hal"]]}', 'Hidrojende n = 1 durumu temel hâldir; daha yüksek enerjili durumlar uyarılmış hâllerdir.', 1, 'Ünite 3, Bohr atom modeli', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-foton-enerji-karsilastir', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Aşağıdaki ışınlardan hangisinin bir fotonunun enerjisi en büyüktür?', '{"choices":["Morötesi ışın (250 nm)","Mor ışık (410 nm)","Yeşil ışık (530 nm)","Kırmızı ışık (690 nm)"]}', '{"index":0}', 'E = hc/λ olduğundan dalga boyu en kısa olan ışının fotonu en enerjilidir: 250 nm''lik morötesi ışın.', 1, 'Ünite 4, Işığın dalga boyu, frekansı ve foton enerjisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-foton-frekans', 'kimya', 'km-kuantum', 4, 'num', 'derived', 'Dalga boyu 600 nm olan turuncu ışığın frekansı kaç Hz''dir? ($c = 3{,}00 \times 10^{8}$ m/s)', '{"blanks":1}', '{"blanks":[["5.00e14±0.03e14"]]}', 'ν = c/λ = 3,00 × 10⁸ m/s / 6,00 × 10⁻⁷ m = 5,00 × 10¹⁴ Hz.', 2, 'Ünite 4, Işığın dalga boyu, frekansı ve foton enerjisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-foton-enerji', 'kimya', 'km-kuantum', 4, 'num', 'derived', 'Dalga boyu 500 nm olan bir fotonun enerjisi kaç J''dür? ($h = 6{,}626 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m/s)', '{"blanks":1}', '{"blanks":[["3.98e-19±0.03e-19"]]}', 'E = hc/λ = (6,626 × 10⁻³⁴ × 3,00 × 10⁸) / 5,00 × 10⁻⁷ ≈ 3,98 × 10⁻¹⁹ J.', 2, 'Ünite 4, Işığın dalga boyu, frekansı ve foton enerjisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-planck-fill', 'kimya', 'km-kuantum', 4, 'fill', 'derived', 'E = h·ν bağıntısındaki h sabitine ____ sabiti denir.', '{"blanks":1}', '{"blanks":[["Planck"]]}', 'h = 6,626 × 10⁻³⁴ J·s, Planck sabitidir.', 1, 'Ünite 4, Işığın dalga boyu, frekansı ve foton enerjisi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-debroglie-kutle', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Aynı hızla hareket eden bir elektron ile bir protondan hangisinin De Broglie dalga boyu daha büyüktür?', '{"choices":["Elektronun, çünkü kütlesi daha küçüktür","Protonun, çünkü kütlesi daha büyüktür","İkisi eşittir, çünkü hızları aynıdır","Protonun, çünkü yükü pozitiftir"]}', '{"index":0}', 'λ = h/(mv) bağıntısında dalga boyu kütleyle ters orantılıdır. Hızlar eşitken kütlesi yaklaşık 1836 kat küçük olan elektronun dalga boyu daha büyüktür. Yük bağıntıda yer almaz.', 2, 'Ünite 4, De Broglie dalga boyu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-debroglie-elektron', 'kimya', 'km-kuantum', 4, 'num', 'derived', '1,0 × 10⁶ m/s hızla hareket eden bir elektronun (m = 9,11 × 10⁻³¹ kg) De Broglie dalga boyu kaç nm''dir? ($h = 6{,}626 \times 10^{-34}$ J·s)', '{"blanks":1}', '{"blanks":[["0.727±0.005"]]}', 'λ = h/(mv) = 6,626 × 10⁻³⁴ / (9,11 × 10⁻³¹ × 1,0 × 10⁶) = 6,626 × 10⁻³⁴ / 9,11 × 10⁻²⁵ ≈ 7,27 × 10⁻¹⁰ m = 0,727 nm.', 3, 'Ünite 4, De Broglie dalga boyu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-belirsizlik', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', '"Bir taneciğin konumu ve momentumu aynı anda kesin olarak belirlenemez." Bu ifade hangi ilkedir?', '{"choices":["Heisenberg belirsizlik ilkesi","Pauli dışarlama ilkesi","Aufbau ilkesi","Hund kuralı"]}', '{"index":0}', 'Heisenberg belirsizlik ilkesine göre Δx · Δp ≥ h/(4π)''dir. Bu yüzden elektronun yörüngesi değil, bir bölgede bulunma olasılığı hesaplanır.', 1, 'Ünite 4, De Broglie dalga boyu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-debroglie-top-tf', 'kimya', 'km-kuantum', 4, 'tf', 'derived', 'De Broglie bağıntısı yalnızca elektron gibi atom altı taneciklere uygulanır; bir futbol topunun dalga boyu yoktur.', '{}', '{"value":false}', 'Yanlış. Hızı ve kütlesi olan her cismin dalga boyu vardır. Futbol topunun kütlesi büyük olduğu için dalga boyu ölçülemeyecek kadar küçüktür, ama sıfır değildir.', 2, 'Ünite 4, De Broglie dalga boyu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-kuantum-l-degeri', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Baş kuantum sayısı n = 3 olan bir elektron için açısal kuantum sayısı ℓ hangi değeri alamaz?', '{"choices":["3","0","1","2"]}', '{"index":0}', 'ℓ, 0 ile n − 1 arasında değer alır. n = 3 için ℓ = 0, 1 ya da 2 olabilir (3s, 3p, 3d); ℓ = 3 olamaz.', 2, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-kuantum-orbital-sayisi', 'kimya', 'km-kuantum', 4, 'num', 'derived', 'n = 3 katmanına en fazla kaç elektron yerleşebilir?', '{"blanks":1}', '{"blanks":[["18"]]}', 'n. katmanda $n^2$ orbital vardır: 3² = 9 orbital. Her orbitale 2 elektron girdiğinden en fazla 2 × 9 = 18 elektron yerleşir.', 2, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-kuantum-d-orbital', 'kimya', 'km-kuantum', 4, 'num', 'derived', 'ℓ = 2 olan bir alt kabukta kaç orbital vardır?', '{"blanks":1}', '{"blanks":[["5"]]}', 'Orbital sayısı 2ℓ + 1 = 2 × 2 + 1 = 5''tir. ℓ = 2 d alt kabuğudur.', 1, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-spin-fill', 'kimya', 'km-kuantum', 4, 'fill', 'derived', 'Elektronun +½ ya da −½ değerini alan kuantum sayısına ____ kuantum sayısı denir.', '{"blanks":1}', '{"blanks":[["spin"]]}', 'Spin kuantum sayısı (ms) elektronun dönme yönünü belirtir; aynı orbitaldeki iki elektronun spinleri zıttır.', 1, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-kuantum-gecersiz', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Aşağıdaki (n, ℓ, mℓ) kümelerinden hangisi bir orbitali tanımlayamaz?', '{"choices":["(2, 1, −2)","(1, 0, 0)","(3, 2, −1)","(4, 3, 3)"]}', '{"index":0}', 'mℓ, −ℓ ile +ℓ arasında olmalıdır. ℓ = 1 iken mℓ = −2 olamaz. Diğer kümeler kurallara uyar.', 3, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-hund-n', 'kimya', 'km-elektron-dizilimi', 4, 'num', 'derived', 'Fosforun (Z = 15) temel hâl dizilimine göre kaç eşleşmemiş elektronu vardır?', '{"blanks":1}', '{"blanks":[["3"]]}', 'Fosfor: 1s² 2s² 2p⁶ 3s² 3p³. Hund kuralına göre üç 3p elektronu üç ayrı orbitale aynı spinle girer; 3 eşleşmemiş elektron vardır.', 2, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-fe-tek', 'kimya', 'km-elektron-dizilimi', 4, 'num', 'derived', 'Demirin (Z = 26, [Ar] 4s² 3d⁶) temel hâlde kaç eşleşmemiş elektronu vardır?', '{"blanks":1}', '{"blanks":[["4"]]}', '3d⁶''da altı elektron beş d orbitaline girer: önce beşi birer tane, altıncısı birinci orbitalde çiftleşir (↑↓ ↑ ↑ ↑ ↑). 4s tam doludur. Eşleşmemiş elektron sayısı 4''tür.', 2, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-pauli', 'kimya', 'km-elektron-dizilimi', 4, 'mcq', 'derived', '"Bir atomda iki elektronun dört kuantum sayısı da aynı olamaz." Bu ifade hangi ilkedir?', '{"choices":["Pauli dışarlama ilkesi","Hund kuralı","Aufbau ilkesi","Heisenberg belirsizlik ilkesi"]}', '{"index":0}', 'Pauli dışarlama ilkesidir. Bu yüzden bir orbitale en çok iki zıt spinli elektron girer.', 1, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-4s3d', 'kimya', 'km-elektron-dizilimi', 4, 'tf', 'derived', 'Aufbau ilkesine göre 3d alt kabuğu 4s alt kabuğundan önce dolar.', '{}', '{"value":false}', 'Yanlış. 4s''in enerjisi 3d''den düşüktür (n + ℓ: 4s için 4, 3d için 5), bu yüzden 4s önce dolar.', 2, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-cr', 'kimya', 'km-elektron-dizilimi', 4, 'mcq', 'derived', 'Kromun (Z = 24) temel hâl elektron dizilimi hangisidir?', '{"choices":["[Ar] 4s¹ 3d⁵","[Ar] 4s² 3d⁴","[Ar] 3d⁶","[Ar] 4s² 4p⁴"]}', '{"index":0}', 'Yarı dolu d alt kabuğu daha kararlı olduğu için 4s''ten bir elektron 3d''ye geçer: [Ar] 4s¹ 3d⁵. Beklenen [Ar] 4s² 3d⁴ dizilimi gerçekte gözlenmez.', 3, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-fe2', 'kimya', 'km-elektron-dizilimi', 4, 'mcq', 'derived', 'Fe²⁺ iyonunun (Z = 26) elektron dizilimi hangisidir?', '{"choices":["[Ar] 3d⁶","[Ar] 4s² 3d⁴","[Ar] 4s¹ 3d⁵","[Ar] 4s² 3d⁶"]}', '{"index":0}', 'Katyon oluşurken elektronlar önce en yüksek n değerli 4s''ten koparılır: [Ar] 4s² 3d⁶ → [Ar] 3d⁶.', 3, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-u4-dizilim-na-fill', 'kimya', 'km-elektron-dizilimi', 4, 'fill', 'derived', 'Sodyumun (Z = 11) kısaltılmış dizilimi [____] 3s¹ biçiminde yazılır.', '{"blanks":1}', '{"blanks":[["Ne"]]}', '1s² 2s² 2p⁶ kısmı neonun dizilimidir; sodyum [Ne] 3s¹ olarak yazılır.', 1, 'Ünite 4, Aufbau, Pauli ve Hund kuralları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-01a', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir hidrokarbondur?', '{"choices":["C₄H₁₀","C₄H₈O₂","C₂H₅OH","CH₃NH₂","CH₃Cl"]}', '{"index":0}', 'Hidrokarbon yalnız C ve H içerir. Diğerlerinde O, N ya da Cl vardır.', 1, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-01b', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', '[[G-S18-4]]

Şekildeki bileşiğin adı nedir?', '{"choices":["Etil etanoat","Metil propanoat","Etil metanoat","Bütanoik asit","Dietil eter"]}', '{"index":0}', '–COO– grubu bir **ester** demektir. Ad iki parçadan oluşur; parçaları **zincirdeki oksijen** ayırır.
---
**1. parça: zincirdeki O''nun öteki yanındaki grup.** Sağda, C=O''suz tarafta 2 karbon var: **etil**.
---
**2. parça: C=O''nun bulunduğu taraf.** C=O karbonunun kendisi de sayılır: 1 + 1 = 2 karbon → **etanoat**.
---
Sonuç **etil etanoat**. Taraflar karışırsa metil propanoat bulunur; ikisi de C₄H₈O₂ olduğu için formül seni uyarmaz, C=O''nun yerine bak.', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-01c', 'kimya', 'km-organik-grup', 18, 'tf', 'derived', 'Küçük moleküllü esterlerin çoğu hoş kokuludur ve meyve aromalarında kullanılır.', '{}', '{"value":true}', 'Doğru. Muz, ananas ve elma aromalarının başlıca bileşenleri esterlerdir.', 1, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-01d', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', '[[G-S18-5]]

Şekildeki bileşik hangi sınıftandır?', '{"choices":["Amit","Amin","Ester","Keton","Karboksilik asit"]}', '{"index":0}', 'C=O karbonuna **azot** bağlı: –CO–NH– grubu amittir. Aynı yerde oksijen olsaydı ester olurdu; C=O olmadan yalnız azot bulunsaydı amin olurdu.', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-01e', 'kimya', 'km-organik-grup', 18, 'num', 'derived', 'Metil propanoatın (CH₃CH₂COOCH₃) bir molekülünde kaç hidrojen atomu vardır?', '{"blanks":1}', '{"blanks":[["8"]]}', 'Yarı açık formülde her grubun H''si yazılıdır; grupları tek tek topla.
---
CH₃ (3) + CH₂ (2) + COO (0) + CH₃ (3) = **8 H**.
---
**Sağlama.** 4 karbon en çok 2 · 4 + 2 = 10 H taşır. Bir C=O 2 H eksiltir: 10 − 2 = 8 ✓. Kapalı formül C₄H₈O₂.', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-02a', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', 'Açık zincirli, bir tane ikili bağ içeren yedi karbonlu bir alkende kaç H atomu vardır?', '{"blanks":1}', '{"blanks":[["14"]]}', 'H sayısını, aynı karbon sayılı **alkandan** başlayarak bul.
---
**En çok kaç H olabilirdi?** 7 karbonlu alkanda her karbon 2 H, iki uç birer H daha taşır: 2 · 7 + 2 = **16 H** (C₇H₁₆).
---
**Eksilen.** Bir ikili bağ için iki komşu karbon birer H bırakır: 16 − 2 = **14 H** → C₇H₁₄. Açık zincirli, tek ikili bağlı alkenlerin genel formülü CₙH₂ₙ bu yüzden böyledir.', 1, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-02b', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Kapalı formülü C₅H₈ olan bir bileşik aşağıdakilerden hangisi **olamaz**?', '{"choices":["Tek halkalı bir alkan","Tek halkalı bir alken","Açık zincirli bir alkin","Açık zincirli bir dien"]}', '{"index":0}', 'Soru, formülün hangi yapılara **izin verdiğini** soruyor. Önce kaç H eksik, onu bul.
---
**Eksik H.** 5 karbonlu alkan C₅H₁₂''dir (2 · 5 + 2 = 12). C₅H₈''de 12 − 8 = **4 H eksik**.
---
**4 H''yi ne eksiltir?** Halka 2, ikili bağ 2, üçlü bağ 4 H eksiltir:

- Halka + ikili bağ (halkalı alken): 2 + 2 = 4 ✓
- Üçlü bağ (alkin): 4 ✓
- İki ikili bağ (dien): 2 + 2 = 4 ✓
- Yalnız halka (halkalı alkan): 2 ✗ → formülü C₅H₁₀ olurdu.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-02c', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Beş karbonlu doymuş ve açık zincirli hidrokarbonun kapalı formülü nedir?', '{"choices":["C₅H₁₂","C₅H₁₀","C₅H₈","C₅H₆","C₅H₁₄"]}', '{"index":0}', 'Alkan: CₙH₂ₙ₊₂ → 2 · 5 + 2 = 12 H.', 1, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-02d', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', 'Siklopentadienin (C₅H₆) doymamışlık derecesi (halka sayısı + pi bağı sayısı) kaçtır?', '{"blanks":1}', '{"blanks":[["3"]]}', 'Doymamışlık derecesi, molekülün alkana göre kaç **çift H** eksik olduğudur. Her halka 1, her pi bağı 1 sayılır.
---
**Alkanla karşılaştır.** 5 karbonlu alkanda 2 · 5 + 2 = **12 H** vardır. Siklopentadiende 6 H var: **6 H eksik**.
---
**İkiye böl.** Halka da ikili bağ da 2 H eksilttiği için 6 / 2 = **3**.
---
**Adla sağla.** **Siklo** → 1 halka, **dien** → 2 ikili bağ (2 pi). 1 + 2 = 3 ✓', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-02e', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '**Altı** karbonlu, halkalı bir dialkenin kapalı formülü nedir?', '{"choices":["C₆H₈","C₆H₆","C₆H₁₀","C₆H₁₂","C₆H₁₄"]}', '{"index":0}', 'Adı parçala: **halkalı** → 1 halka, **dialken** → 2 ikili bağ.
---
**En çok H.** 6 karbonlu alkan: 2 · 6 + 2 = **14 H**.
---
**Eksilenler.** Halka kapanırken iki uçtan birer H gider (−2). Her ikili bağda iki komşu karbon birer H bırakır (2 · 2 = −4).
---
14 − 2 − 4 = **8 H** → **C₆H₈**. Beş karbonlu olanda aynı hesap 12 − 6 = 6 verir: C₅H₆.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-03a', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Aynı orbitalde bulunan iki elektronun hangi kuantum sayısı farklıdır?', '{"choices":["Spin","Baş","Yan","Manyetik"]}', '{"index":0}', 'Aynı orbital demek n, ℓ ve mℓ aynı demektir. Pauli ilkesi gereği geriye kalan spin farklı olmalıdır: +½ ve −½.', 1, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-03b', 'kimya', 'km-kuantum', 4, 'num', 'derived', 'ℓ = 3 (f alt kabuğu) için manyetik kuantum sayısı mℓ kaç farklı değer alır?', '{"blanks":1}', '{"blanks":[["7"]]}', 'mℓ = −3, −2, −1, 0, +1, +2, +3: 2ℓ + 1 = 7 değer, yani 7 orbital.', 2, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-03c', 'kimya', 'km-kuantum', 4, 'num', 'derived', '4d alt kabuğundaki bir elektronun baş kuantum sayısı n = ____, yan kuantum sayısı ℓ = ____ olur.', '{"blanks":2}', '{"blanks":[["4"],["2"]]}', 'Baştaki rakam n''dir. Harf ℓ''yi verir: s = 0, p = 1, d = 2, f = 3.', 1, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-03d', 'kimya', 'km-periyodik-ozellikler', 5, 'mcq', 'derived', 'Elektronegatiflik bir kuantum sayısı değil, atomun bağdaki davranışını anlatan bir özelliktir. Elektronegatifliği en yüksek element hangisidir?', '{"choices":["F","O","Cl","N","Cs"]}', '{"index":0}', 'Flor, Pauling ölçeğinde yaklaşık 4,0 ile en elektronegatif elementtir. Periyotta sağa, grupta yukarı gidildikçe elektronegatiflik artar.', 1, 'Ünite 5, Elektronegatiflik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-03e', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Bir orbitalin büyüklüğünü ve bulunduğu katmanı belirleyen kuantum sayısı hangisidir?', '{"choices":["Baş","Yan","Manyetik","Spin"]}', '{"index":0}', 'n büyüdükçe orbital büyür ve çekirdekten uzaklaşır. Şekli yan, yönelimi manyetik kuantum sayısı belirler.', 1, 'Ünite 4, Kuantum sayıları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-04a', 'kimya', 'km-kimyasal-bag', 7, 'num', 'derived', 'Etin (H–C≡C–H) molekülünde ____ sigma ve ____ pi bağı vardır.', '{"blanks":2}', '{"blanks":[["3"],["2"]]}', 'Her çizgi grubunu ayrı ayrı çevir: tekli = 1 σ, üçlü = 1 σ + 2 π.
---
**C–H bağları:** iki tane tekli → 2 σ.
---
**C≡C bağı:** ilk bağ σ, öteki ikisi π → 1 σ + 2 π.
---
Toplam **3 σ, 2 π**.', 2, 'Ünite 7, Sigma ve pi bağları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-04b', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'derived', 'Aşağıdaki moleküllerden hangisinde pi bağı **yoktur**?', '{"choices":["Cl₂","N₂","O₂","CO₂","C₂H₄"]}', '{"index":0}', 'Cl–Cl tekli bağdır, yalnız sigma içerir. N₂ üçlü; O₂, CO₂ ve C₂H₄ ikili bağ taşır.', 1, 'Ünite 7, Sigma ve pi bağları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-04c', 'kimya', 'km-kimyasal-bag', 7, 'num', 'derived', 'Eten (H₂C=CH₂) molekülünde toplam kaç sigma bağı vardır?', '{"blanks":1}', '{"blanks":[["5"]]}', 'σ sayısı, birbirine bağlı **atom çifti** sayısıdır: ikili de olsa her çiftte tek σ bulunur.
---
**C–H:** dört çift → 4 σ.
---
**C=C:** bir çift → 1 σ (ikinci bağ π''dir).
---
4 + 1 = **5 σ**, ayrıca 1 π.', 2, 'Ünite 7, Sigma ve pi bağları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-04d', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'derived', 'H₂O molekülünün **içindeki** O–H bağının türü nedir?', '{"choices":["Polar kovalent bağ","Apolar kovalent bağ","İyonik bağ","Hidrojen bağı","Metalik bağ"]}', '{"index":0}', 'İki farklı ametal elektron ortaklaşır; O elektronları daha çok çeker: polar kovalent. Hidrojen bağı ise **ayrı** su molekülleri arasındadır.', 1, 'Ünite 7, İyonik ve kovalent bağ', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-04e', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'derived', 'Aşağıdakilerden hangisinde CH₄''teki gibi yalnızca dört sigma bağı vardır?', '{"choices":["CCl₄","NH₃","CO₂","C₂H₄","HCN"]}', '{"index":0}', 'CCl₄: dört C–Cl tekli bağı. NH₃''te 3 sigma, CO₂ ve HCN''de 2 sigma + 2 pi, C₂H₄''te 5 sigma + 1 pi vardır.', 2, 'Ünite 7, Sigma ve pi bağları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-05a', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-6]]

Şekildeki bileşiğin IUPAC adı nedir?', '{"choices":["3-metilhekzan-2-ol","4-metilhekzan-5-ol","2-metilhekzan-3-ol","3-metilpentan-2-ol","3-metilheptan-2-ol"]}', '{"index":0}', 'Adlandırmada sıra hep aynı: **zincir, numara, dallar**.
---
**Zincir.** Her köşe ve uç bir karbondur. Soldan sağa 6 karbon: hekzan. –OH olduğu için sonek -ol.
---
**Numara.** İki uçtan da say; –OH''ye küçük numarayı veren uç kazanır. Soldan 2, sağdan 5 → **soldan** say: hekzan-2-ol.
---
**Dal.** Aşağı inen çizginin ucu bir CH₃''tür ve aynı sayımda 3. karbondadır: **3-metilhekzan-2-ol**. Sağdan sayılsaydı 4-metilhekzan-5-ol çıkardı; –OH''nin numarası büyük olduğu için yanlıştır.', 2, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-05b', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '"Pentan-1,5-diol" adından hangisi anlaşılır?', '{"choices":["İki –OH grubu zincirin iki ucundadır.","İki –OH grubu aynı karbona bağlıdır.","Molekülde beş tane –OH grubu vardır.","Zincirde bir ile beşinci karbon halka kurar."]}', '{"index":0}', '"diol" iki –OH demektir; 1 ve 5 bunların yerleridir. Pentan beş karbonlu olduğundan 1 ve 5 zincirin uçlarıdır.', 2, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-05c', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '"1-metilheptan" adı neden hatalıdır?', '{"choices":["1. karbondaki metil zinciri uzatır, doğrusu oktandır.","Metil grubu heptana hiçbir karbondan bağlanamaz.","Numara addan sonra yazılır, doğrusu metilheptan-1''dir.","Heptan yedi değil altı karbonlu bir zincirdir."]}', '{"index":0}', 'Uçtaki karbona eklenen CH₃ artık dal değil, ana zincirin devamıdır: 8 karbonlu düz zincir, oktan. Bu yüzden adında "1-metil" geçen bir alkan şıkkı hemen elenir.', 3, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-05d', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Bir zincirin 2, 4 ve 6. karbonlarında birer metil dalı varsa ad nasıl başlar?', '{"choices":["2,4,6-trimetil","2-4-6-metil","3-metil-2,4,6","2-metil-4-metil-6-metil","2,4,6-tripropil"]}', '{"index":0}', 'Aynı dallar tek sözcükte toplanır: önce virgülle ayrılmış yer numaraları, sonra di-, tri-, tetra- ile sayıları.', 1, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-05e', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', '3,4,5-trimetilheptan-2,6-diol molekülünde toplam kaç karbon atomu vardır?', '{"blanks":1}', '{"blanks":[["10"]]}', 'Adın her parçası karbon sayısını söyler.
---
**Ana zincir:** heptan → 7 karbon.

**Dallar:** trimetil → üç tane CH₃ → 3 karbon.

**diol:** iki –OH; karbon eklemez.
---
7 + 3 = **10 karbon**. Molekülde halka ve ikili bağ yok: H = 2 · 10 + 2 = 22. Kapalı formül C₁₀H₂₂O₂.', 2, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-06a', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'Aşağıdaki katyonlardan hangisi en **sert** asittir?', '{"choices":["Al³⁺","Ag⁺","Hg²⁺","Cu⁺","Tl⁺"]}', '{"index":0}', 'Al³⁺ küçük ve yüksek yüklüdür, elektron bulutu zor bozulur: sert. Diğerleri büyük, düşük yüklü ya da d elektronları kolay kutuplanan yumuşak asitlerdir.', 2, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-06b', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', '"Sert sertle, yumuşak yumuşakla" ilkesine göre Mg²⁺ hangi iyonla en kararlı etkileşimi kurar?', '{"choices":["F⁻","I⁻","Br⁻","S²⁻","CN⁻"]}', '{"index":0}', 'Mg²⁺ sert asittir ve sert bazları seçer. F⁻ küçük ve zor kutuplanan sert bir bazdır; I⁻, S²⁻ ve CN⁻ yumuşak bazlardır, Br⁻ aradadır.', 2, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-06c', 'kimya', 'km-asit-baz', 11, 'tf', 'derived', 'Sert asitler küçük yarıçaplı, yüksek yüklü ve zor kutuplanan taneciklerdir.', '{}', '{"value":true}', 'Doğru. Yumuşak asitlerde tersi görülür: büyük yarıçap, düşük yük, kolay kutuplanma.', 1, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-06d', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', '2A grubunda Be²⁺''dan Ba²⁺''ya inerken yumuşaklığın artmasının nedeni hangisidir?', '{"choices":["İyon yarıçapı ve kutuplanabilirlik artar.","İyonların yükü +2''den +1''e düşer.","İyonların elektronegatifliği hızla artar.","Çekirdekteki proton sayısı giderek azalır."]}', '{"index":0}', 'Yük hep +2 kalır; değişen büyüklüktür. Büyük iyonun dış elektronları daha gevşek tutulur ve bulut daha kolay bozulur.', 2, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-06e', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'Aşağıdakilerden hangisi genel sınıflamada **yumuşak** asit sayılır?', '{"choices":["Ag⁺","H⁺","Li⁺","Mg²⁺","Al³⁺"]}', '{"index":0}', 'Ag⁺ büyük, düşük yüklü ve d¹⁰ dizilimlidir: tipik yumuşak asit. Bu yüzden I⁻ ve S²⁻ ile çok az çözünen bileşikler verir.', 2, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-07a', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', 'Aşağıdaki bileşiklerden hangisinin kapalı formülü C₃H₆O''dur?', '{"choices":["Propanon","Propan-1-ol","Metoksietan","Propanoik asit","Propan"]}', '{"index":0}', 'Propanon (aseton) CH₃COCH₃ = C₃H₆O. Propan-1-ol ve metoksietan C₃H₈O, propanoik asit C₃H₆O₂, propan C₃H₈''dir.', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-07b', 'kimya', 'km-organik-grup', 18, 'tf', 'derived', 'Propan-1,2-diolün kapalı formülü C₃H₈O₂''dir ve molekülde ikili bağ yoktur.', '{}', '{"value":true}', 'Doğru. İki O da –OH grubundadır. 3 karbon için en fazla 8 H bulunur ve hepsi vardır: molekül doymuştur.', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-07c', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', 'C₃H₈O formülüne uyan bileşikler hangi iki sınıftan olabilir?', '{"choices":["Alkol ya da eter","Aldehit ya da keton","Asit ya da ester","Amin ya da amit","Alken ya da alkin"]}', '{"index":0}', 'Önce formüle bakıp molekülde ikili bağ ya da halka olabilir mi, ona karar ver.
---
**Eksik H var mı?** 3 karbon en çok 2 · 3 + 2 = **8 H** taşır; oksijen bu sayıyı değiştirmez, çünkü iki bağlı O iki atomun arasına girer, H eksiltmez. C₃H₈O''da 8 H var: **eksik yok**.
---
**Sonuç.** Eksik H yoksa ikili bağ, yani C=O da olamaz. C=O taşıyan sınıflar elenir. Tek oksijen ya –OH içindedir (**alkol**, propanoller) ya da iki karbonun arasındadır (**eter**, metoksietan).', 2, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-07d', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', 'Doymamışlık derecesi C₃H₈O için ____, C₄H₈O₂ için ____ olur.', '{"blanks":2}', '{"blanks":[["0"],["1"]]}', 'Derece = (en çok H − eldeki H) / 2. En çok H = 2C + 2''dir ve **oksijen hesaba girmez**.
---
**C₃H₈O:** en çok 2 · 3 + 2 = 8 H, elde 8 H. (8 − 8) / 2 = **0** → halka da ikili bağ da yok.
---
**C₄H₈O₂:** en çok 2 · 4 + 2 = 10 H, elde 8 H. (10 − 8) / 2 = **1** → bir halka ya da bir ikili bağ, örneğin esterdeki C=O.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-07e', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', 'Aşağıdaki sınıflardan hangisinde karbonil grubu (C=O) **bulunmaz**?', '{"choices":["Eter","Keton","Aldehit","Ester","Amit"]}', '{"index":0}', 'Eterde oksijen iki karbona tekli bağla bağlıdır: R–O–R′. Diğer dördünde C=O vardır.', 1, 'Ünite 18, Fonksiyonel gruplar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-08a', 'kimya', 'km-molekul-geometrisi', 7, 'num', 'derived', 'PBr₃ molekülünde fosforun üzerinde kaç ortaklanmamış elektron çifti vardır?', '{"blanks":1}', '{"blanks":[["1"]]}', 'Ortaklanmamış çift = (değerlik elektronu − bağlara giden elektron) / 2.
---
**Değerlik elektronu.** Fosfor 5A grubundadır: 5.
---
**Bağlar.** Üç Br ile üç tekli bağ kurar, her bağa kendinden 1 elektron verir: 3.
---
(5 − 3) / 2 = **1 çift**. Şekli üçgen piramit yapan bu çifttir.', 1, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-08b', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'BH₃''te H–B–H bağ açısı kaç derecedir?', '{"choices":["120°","109,5°","107°","104,5°","180°"]}', '{"index":0}', 'Üç bağ çifti, ortaklanmamış çift yok: düzlemde eşit aralıkla dizilirler, 360° / 3 = 120°.', 1, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-08c', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'AsF₃''te merkez atomun hibritleşmesi nedir?', '{"choices":["sp³","sp²","sp","sp³d","sp³d²"]}', '{"index":0}', 'Hibritleşme, merkez atomun çevresindeki **elektron bölgesi** sayısından bulunur.
---
**Bağlar.** As, üç F''ye bağlı → 3 bölge.
---
**Ortaklanmamış çift.** As 5A grubunda: 5 elektronun 3''ü bağlarda, kalan 2 elektron 1 çift → 1 bölge.
---
3 + 1 = 4 bölge → dört hibrit orbital → **sp³**. Çifti unutup 3 sayarsan sp² bulursun.', 2, 'Ünite 7, Hibritleşme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-08d', 'kimya', 'km-molekul-geometrisi', 7, 'tf', 'derived', 'PCl₃ ve BCl₃ aynı formül tipinde (AX₃ yazımında) olduğu için ikisi de düzlem üçgendir.', '{}', '{"value":false}', 'Yanlış. B''nin ortaklanmamış çifti yoktur, BCl₃ düzlem üçgendir. P''nin bir ortaklanmamış çifti vardır, PCl₃ üçgen piramittir. Şekli formül değil, merkez atomun çevresindeki elektron bölgeleri belirler.', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-08e', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'CH₄, NH₃ ve H₂O''nun bağ açıları büyükten küçüğe nasıl sıralanır?', '{"choices":["CH₄ > NH₃ > H₂O","H₂O > NH₃ > CH₄","NH₃ > CH₄ > H₂O","CH₄ > H₂O > NH₃","NH₃ > H₂O > CH₄"]}', '{"index":0}', 'Üçü de sp³. Ortaklanmamış çift bağları sıkıştırır: CH₄''te 0 çift (109,5°), NH₃''te 1 (107°), H₂O''da 2 (104,5°).', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-09a', 'kimya', 'km-derisim', 14, 'num', 'derived', '0,5 M''lık 2 L NaOH çözeltisi hazırlamak için kaç gram NaOH gerekir? (NaOH: 40 g/mol)', '{"blanks":1}', '{"blanks":[["40"]]}', 'Derişim sana **mol** verir, soru **gram** ister. Aradaki köprü mol kütlesidir.
---
**Mol:** M = n / V olduğundan n = M · V = 0,5 mol/L · 2 L = **1 mol**.
---
**Kütle:** m = n · mol kütlesi = 1 mol · 40 g/mol = **40 g**.', 1, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-09b', 'kimya', 'km-derisim', 14, 'num', 'derived', '40 g NaOH suda çözülüp hacim 500 mL''ye tamamlanıyor. Çözelti kaç molardır? (NaOH: 40 g/mol)', '{"blanks":1}', '{"blanks":[["2"]]}', 'M = n / V. Önce molü, sonra **litre** cinsinden hacmi bul.
---
**Mol:** n = m / mol kütlesi = 40 g / 40 g/mol = **1 mol**.
---
**Hacim:** 500 mL / 1000 = **0,5 L**. Molarite litreyle tanımlıdır; mL ile bölersen sonuç 1000 kat küçük çıkar.
---
**Derişim:** M = 1 mol / 0,5 L = **2 mol/L**. 1 L''de 1 mol olsaydı 1 M olurdu; hacim yarıya inince derişim iki katına çıktı.', 2, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-09c', 'kimya', 'km-derisim', 14, 'num', 'derived', '20 g NaOH ile 0,25 M''lık en fazla kaç litre çözelti hazırlanabilir? (NaOH: 40 g/mol)', '{"blanks":1}', '{"blanks":[["2"]]}', 'Bilinmeyen bu kez hacim: M = n / V bağıntısından V = n / M.
---
**Mol:** 20 g / 40 g/mol = **0,5 mol**.
---
**Hacim:** V = 0,5 mol / 0,25 mol/L = **2 L**. Sağlama: 2 L · 0,25 mol/L = 0,5 mol ✓', 2, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-09d', 'kimya', 'km-derisim', 14, 'num', 'derived', '2 g NaOH ile hazırlanan 100 mL çözelti kaç molardır? (NaOH: 40 g/mol)', '{"blanks":1}', '{"blanks":[["0.5"]]}', 'Önce gramı mole, mL''yi litreye çevir.
---
**Mol:** 2 g / 40 g/mol = **0,05 mol**.
---
**Hacim:** 100 mL = **0,1 L**.
---
**Derişim:** 0,05 / 0,1 = **0,5 mol/L**.', 2, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-09e', 'kimya', 'km-derisim', 14, 'num', 'derived', '2 M''lık 50 mL NaOH çözeltisi suyla 200 mL''ye seyreltiliyor. Yeni derişim kaç M olur?', '{"blanks":1}', '{"blanks":[["0.5"]]}', 'Su eklemek çözünen NaOH miktarını değiştirmez; yalnız hacim büyür.
---
**Mol aynı kalır:** M₁ · V₁ = M₂ · V₂. İki yanda aynı birim kullanıldığı için mL''yi çevirmeye gerek yok.
---
2 · 50 = M₂ · 200 → M₂ = 100 / 200 = **0,5 M**. Hacim 4 katına çıktı, derişim 4''te 1''e indi ✓', 2, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-10a', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', '"Suda H⁺ veren madde asit, OH⁻ veren madde bazdır." Bu tanım kimindir?', '{"choices":["Arrhenius","Brønsted-Lowry","Lewis","Lux-Flood","Usanoviç"]}', '{"index":0}', 'Arrhenius tanımı yalnız **sulu** çözeltiler içindir. Bu yüzden yapısında OH bulunmayan NH₃''ün bazlığını açıklamakta zorlanır.', 1, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-10b', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesinde H₂O''nun görevi nedir?', '{"choices":["Brønsted asidi","Brønsted bazı","Yalnız çözücü","Lewis asidi","Oksit iyonu vericisi"]}', '{"index":0}', 'H₂O bir proton verip OH⁻''ye dönüşür: asit. NH₃ protonu alır: baz. Su, daha güçlü bir asidin yanında (ör. HCl) baz olarak davranır.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-10c', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir **Lewis asididir**?', '{"choices":["BF₃","NH₃","F⁻","OH⁻","CN⁻"]}', '{"index":0}', 'Lewis asidi elektron çifti **alır**. BF₃''te bor 6 elektronludur, boş orbitaline bir çift alabilir. Diğerleri elektron çifti verir, yani Lewis bazıdır.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-10d', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'Lux-Flood tanımında baz ne verir?', '{"choices":["Oksit iyonu","Proton","Hidroksit iyonu","Nötron","Klorür iyonu"]}', '{"index":0}', 'Lux-Flood tanımı susuz, erimiş oksit sistemleri içindir: baz O²⁻ verir, asit O²⁻ alır. CaO + SiO₂ → CaSiO₃''te CaO baz, SiO₂ asittir.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-10e', 'kimya', 'km-asit-baz', 11, 'tf', 'derived', 'Usanoviç tanımı diğerlerinden geniştir; elektron alışverişi yapan redoks tepkimelerini bile asit-baz tepkimesi sayar.', '{}', '{"value":true}', 'Doğru. Usanoviç''e göre katyon veren ya da anyon veya elektron alan madde asittir; tersi bazdır.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-11a', 'kimya', 'km-kompleks', 17, 'num', 'derived', 'K₄[Fe(CN)₆] bileşiğinde demirin yükseltgenme basamağı kaçtır?', '{"blanks":1}', '{"blanks":[["2","+2"]]}', 'Bileşik yüksüzdür: bütün yüklerin toplamı 0 olmalıdır.
---
**Bilinen yükler.** Dışta 4 tane K⁺ → +4. İçte 6 tane CN⁻ → −6. Demire x de.
---
**Denklem.** 4 + x − 6 = 0 → **x = +2**. Bu yüzden adı potasyum hekzasiyanoferrat(II)''dir.', 2, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-11b', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'K₂[PtCl₄] bileşiğinin adı nedir?', '{"choices":["Potasyum tetrakloroplatinat(II)","Potasyum tetrakloroplatin(II)","Dipotasyum kloroplatinat(IV)","Potasyum tetrakloroplatinat(IV)","Fosfor tetrakloroplatinat(II)"]}', '{"index":0}', 'Adı üç parçada kur: dıştaki katyon, ligandlar, metal ve yükü.
---
**Dış küre:** K⁺ → potasyum. İki tane olması söylenmez; yükten anlaşılır. (P değil K: P fosfordur.)
---
**Ligandlar:** dört Cl⁻ → tetrakloro.
---
**Metalin yükü:** 2·(+1) + x + 4·(−1) = 0 → x = +2.
---
**Metalin adı:** iç küre [PtCl₄]²⁻ eksi yüklü, yani anyon. Anyonda metal "-at" eki alır: platinat(II). Sonuç: **potasyum tetrakloroplatinat(II)**.', 2, 'Ünite 17, Kompleks bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-11c', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'K₃[Fe(CN)₆] bileşiğinin adı nedir?', '{"choices":["Potasyum hekzasiyanoferrat(III)","Potasyum hekzasiyanoferrat(II)","Potasyum hekzasiyanodemir(III)","Potasyum trisiyanoferrat(III)","Potasyum hekzasiyanoferrat(VI)"]}', '{"index":0}', 'Önce demirin yükünü, sonra adı bul.
---
**Yük:** 3·(+1) + x + 6·(−1) = 0 → x = **+3**.
---
**Ligandlar:** altı CN⁻ → hekzasiyano. **Metal:** iç küre [Fe(CN)₆]³⁻ anyon olduğu için demir değil **ferrat**.
---
Sonuç: potasyum hekzasiyanoferrat(III). Dışta üç yerine **dört** K olsaydı yük +2 çıkar, ad ferrat(II) olurdu.', 2, 'Ünite 17, Kompleks bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-11d', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Tetraamindiklorokobalt(III) klorür bileşiğinin formülü nedir?', '{"choices":["[Co(NH₃)₄Cl₂]Cl","[Co(NH₃)₄Cl₃]","[Co(NH₃)₄]Cl₃","K[Co(NH₃)₄Cl₂]","[Co(NH₃)₄Cl₂]Cl₂"]}', '{"index":0}', 'Addan formüle giderken önce köşeli parantezin içini kur.
---
**Adı oku.** Tetraamin → 4 NH₃, dikloro → 2 Cl⁻, kobalt(III) → Co³⁺. İç küre: Co(NH₃)₄Cl₂.
---
**İç kürenin yükü.** +3 + 4·0 + 2·(−1) = **+1** → [Co(NH₃)₄Cl₂]⁺. Adda "-at" eki olmaması da bunun katyon olduğunu söylüyor.
---
**Dış küre.** +1''i dengelemek için bir Cl⁻ yeter: **[Co(NH₃)₄Cl₂]Cl**. Addaki sondaki "klorür" bu dıştaki iyondur, içteki iki Cl ligand olarak "kloro" diye söylendi.', 3, 'Ünite 17, Kompleks bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-11e', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Kompleks adında metalin sonuna "-at" eki (kobaltat, ferrat) ne zaman gelir?', '{"choices":["Kompleks iyon eksi yüklüyse","Kompleks iyon artı yüklüyse","Ligand sayısı altıysa","Ligandlardan biri su ise","Metal +3 yüklüyse"]}', '{"index":0}', '"-at" eki **anyon** kompleksleri gösterir. Katyon ve nötr komplekslerde metal kendi adıyla söylenir: tetraaminbakır(II).', 1, 'Ünite 17, Kompleks bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-12a', 'kimya', 'km-kompleks', 17, 'tf', 'derived', 'Suda çözündüğünde çift tuz bütün iyonlarına ayrışır; kompleks bileşikte ise köşeli parantezin içi bir bütün olarak kalır.', '{}', '{"value":true}', 'Doğru. (NH₄)₂Fe(SO₄)₂ çözeltisinde serbest Fe²⁺ bulunur; K₄[Fe(CN)₆] çözeltisinde ise Fe²⁺ değil [Fe(CN)₆]⁴⁻ bulunur.', 2, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-12b', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Bir bileşiğin kompleks olduğunu adından en iyi hangi parça belli eder?', '{"choices":["Ligand ve sayısı, ör. \"tetraakua\"","Kristal suyu, ör. \"pentahidrat\"","Asit kökü, ör. \"sülfat\"","Metal yükü, ör. \"(II)\"","İki ayrı katyon, ör. \"amonyum demir\""]}', '{"index":0}', 'Yük ve asit kökü sıradan tuzlarda da yazılır. Ligand adı (akua, amin, kloro, siyano) ve önündeki sayı ise metalin çevresinde bir iç küre olduğunu söyler.', 1, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-12c', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Şap, KAl(SO₄)₂·12H₂O, ne tür bir bileşiktir?', '{"choices":["Çift tuz","Kompleks anyon","Organik tuz","Metal alaşımı","Bazik oksit"]}', '{"index":0}', 'İki farklı katyon (K⁺, Al³⁺) aynı anyonla birlikte kristallenmiştir ve suda hepsi ayrışır: çift tuz.', 2, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-12d', 'kimya', 'km-kompleks', 17, 'num', 'derived', '[Cu(en)₂]²⁺ iyonunda bakırın koordinasyon sayısı kaçtır? (en: etilendiamin, çift dişli ligand)', '{"blanks":1}', '{"blanks":[["4"]]}', 'Koordinasyon sayısı, metale bağlanan ligandların değil **atomların** sayısıdır.
---
**Diş sayısı.** Etilendiamin H₂N–CH₂–CH₂–NH₂ iki azotundan birden tutunur: her "en" 2 bağ kurar.
---
2 ligand · 2 diş = **4**. Yalnız ligand sayısına bakan 2 bulur; sorunun tuzağı budur.', 3, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-12e', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'CdSO₄·5H₂O yazımındaki "·5H₂O" neyi gösterir?', '{"choices":["Kristal suyunu","Çözelti hacmini","Dış küre anyonunu","Tepkimenin ürününü","Metalin yükünü"]}', '{"index":0}', 'Birim formül başına kristalde beş su molekülü vardır; adına hidrat denir. Yazım, suyun metale ligand olarak bağlandığını söylemez; söylenmek istense köşeli parantezin içine yazılırdı.', 1, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-13a', 'kimya', 'km-organik-grup', 18, 'num', 'derived', 'Naftalinde (C₁₀H₈, beş ikili bağ) kaç π elektronu vardır?', '{"blanks":1}', '{"blanks":[["10"]]}', 'π elektronu saymak, ikili bağ saymaktır.
---
Her ikili bağ 1 σ + 1 π içerir ve π bağında **2 elektron** vardır. 5 ikili bağ → 5 · 2 = **10 π elektronu**.
---
**Hückel sınaması.** 4n + 2 = 10 → 4n = 8 → n = 2. n tam sayı çıktığı için kurala uyar; naftalin aromatiktir.', 2, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-13b', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', 'Siklohekzan (C₆H₁₂) halkalı olduğu hâlde neden aromatik değildir?', '{"choices":["Konjuge π sistemi yoktur.","Halkası altı üyelidir.","Kokusu benzene benzemez.","Yapısında oksijen yoktur."]}', '{"index":0}', 'Bütün bağları tekli, bütün karbonları sp³''tür: π elektronu yoktur. Ayrıca halkası düzlemsel de değildir.', 1, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-13c', 'kimya', 'km-organik-grup', 18, 'tf', 'derived', 'Siklooktatetraen (C₈H₈) 8 π elektronludur ve düzlemsel değildir; bu yüzden aromatik sayılmaz.', '{}', '{"value":true}', 'Doğru. 4n + 2 = 8 eşitliğini sağlayan tam sayı n yoktur. Molekül "küvet" biçiminde bükülür ve konjugasyon kesilir.', 3, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-13d', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', 'Aşağıdakilerden hangisi aromatik **değildir**?', '{"choices":["1,3,5-hekzatrien","Benzen","Naftalin","Toluen","Piridin"]}', '{"index":0}', '1,3,5-hekzatrienin 6 π elektronu ve konjugasyonu vardır ama **halkalı değildir**. Şartların hepsi birden sağlanmalıdır.', 2, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-13e', 'kimya', 'km-organik-grup', 18, 'tf', 'derived', 'Hoş kokulu her bileşik kimyasal anlamda aromatiktir.', '{}', '{"value":false}', 'Yanlış. Etil etanoat gibi esterler kokuludur ama aromatik değildir; aromatik olup kokusu hoş olmayan bileşikler de vardır.', 1, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-14a', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Siklohekzanla aynı kapalı formüle sahip olan bileşik hangisidir?', '{"choices":["Hekz-1-en","Hekzan","Benzen","Hekz-1-in","Siklohekzen"]}', '{"index":0}', 'Önce adı oku, sonra H say.
---
**Adı parçala: siklo + hekz + an.**

- **siklo:** karbonlar halka kurmuş. Yazmasaydı açık zincir olurdu.
- **hekz:** 6 karbon.
- **-an:** karbonlar arasında yalnız tekli bağ var. **-en** olsaydı bir ikili, **-in** olsaydı bir üçlü bağ olurdu.
---
**Siklohekzanın H sayısı.** 6 karbonlu açık zincir en çok 2 · 6 + 2 = 14 H taşır. Halka kapanırken iki uçtaki karbonlar birbirine tutunmak için birer H bırakır: 14 − 2 = 12 → **C₆H₁₂**.
---
**Şıkları aynı şekilde oku.** İkili bağ 2, üçlü bağ 4 H eksiltir:

- Hekz-1-en: açık zincir, bir ikili bağ (1. karbondan başlıyor), 14 − 2 = 12 → **C₆H₁₂** ✓
- Hekzan: açık zincir, hepsi tekli, eksilme yok → C₆H₁₄
- Hekz-1-in: açık zincir, bir üçlü bağ, 14 − 4 → C₆H₁₀
- Siklohekzen: halka ve bir ikili bağ, 14 − 2 − 2 → C₆H₁₀
- Benzen: özel ad; halka ve üç ikili bağ, 14 − 2 − 6 → C₆H₆
---
Demek ki aynı formül hem doymuş hem doymamış bir bileşiğe ait olabilir. "Siklo" sözcüğü bu yüzden önemlidir.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-14b', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', '20 karbonlu, açık zincirli bir alkanda kaç H atomu vardır?', '{"blanks":1}', '{"blanks":[["42"]]}', '2 · 20 + 2 = 42: C₂₀H₄₂.', 1, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-14c', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'siklo-C₈H₁₄ bileşiğinde halkanın dışında hangi doymamışlık vardır?', '{"choices":["Bir ikili bağ","İki ikili bağ","Bir üçlü bağ","Üç ikili bağ","Hiç yoktur"]}', '{"index":0}', 'Halkanın kendisi 2 H eksiltir. Önce onu düş, kalan eksikliğe bak.
---
**8 karbonlu alkan:** 2 · 8 + 2 = 18 H. **Tek halka:** 18 − 2 = 16 H, yani doymuş halka C₈H₁₆ olurdu.
---
Elimizde 14 H var: 16 − 14 = **2 H daha eksik**. 2 H eksilten tek şey **bir ikili bağdır** (siklookten). Üçlü bağ 4 H eksiltirdi.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-14d', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Aşağıdakilerden hangisi bromlu suyun rengini katılma tepkimesiyle giderir?', '{"choices":["Dek-1-en","Dekan","Siklodekan","Siklohekzan","Oktan"]}', '{"index":0}', 'Br₂ ikili bağa katılır ve renk kaybolur. Adı **-en** ile biten tek şık dek-1-en: 10 karbon, bir ikili bağ. Ötekiler **-an** ile bitiyor, bağları hep tekli. Doymuş hidrokarbonlar bu katılmayı vermez.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-14e', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', 'Aşağıdakilerden hangisi doymuş bir hidrokarbondur?', '{"choices":["Siklobütan","Eten","Etin","Benzen","Siklohekzen"]}', '{"index":0}', 'Doymuş, yalnız tekli bağ demektir; bunu adın sonundaki **-an** söyler. Siklobütan C₄H₈: **siklo** halka, **büt** 4 karbon, **-an** hepsi tekli. Eten ve siklohekzende ikili (-en), etinde üçlü (-in) bağ vardır; benzen özel addır, üç ikili bağ taşır. Halkalı olmak doymamış olmak demek değildir.', 1, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-15a', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'Katı MgCl₂''yi bir arada tutan etkileşim hangisidir?', '{"choices":["İyonik bağ","Dipol-dipol","London kuvveti","Hidrojen bağı","Metalik bağ"]}', '{"index":0}', 'Kristal Mg²⁺ ve Cl⁻ iyonlarından oluşur. Ayrı moleküller olmadığı için moleküller arası etkileşimden söz edilmez.', 1, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-15b', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'LiBr suda çözündüğünde Li⁺ ile su molekülleri arasında hangi etkileşim oluşur?', '{"choices":["İyon-dipol","Dipol-dipol","Yalnız London","Metalik bağ","Hidrojen bağı"]}', '{"index":0}', 'Li⁺ bir iyon, su polar bir moleküldür: suyun kısmi eksi O ucu Li⁺''ya yönelir. İyonik katıların suda çözünmesini bu etkileşim sağlar.', 2, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-15c', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'Aşağıdakilerden hangisinin molekülleri arasında dipol-dipol etkileşimi vardır?', '{"choices":["HCl","CH₄","O₂","CO₂","CCl₄"]}', '{"index":0}', 'HCl polar bir moleküldür. CH₄, CO₂ ve CCl₄ simetrik oldukları için, O₂ aynı iki atomdan oluştuğu için apolardır.', 1, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-15d', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'CO₂ molekülleri arasındaki etkileşim hangisidir?', '{"choices":["London kuvveti","Dipol-dipol","Hidrojen bağı","İyon-dipol","İyonik bağ"]}', '{"index":0}', 'CO₂ apolardır; geriye her molekülde bulunan London (anlık dipol) kuvveti kalır. Kuru buzun −78 °C''de süblimleşmesi bu kuvvetin zayıflığını gösterir.', 1, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-15e', 'kimya', 'km-molekuller-arasi', 8, 'tf', 'derived', 'NaCl''nin erime noktasının HCl''ninkinden çok yüksek olmasının nedeni, NaCl''de iyonik bağların, HCl''de ise moleküller arası kuvvetlerin yenilmesidir.', '{}', '{"value":true}', 'Doğru. NaCl 801 °C''de, HCl −114 °C''de erir. HCl erirken H–Cl bağı kopmaz, yalnız moleküller birbirinden ayrılır.', 1, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-16a', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', '[NiCl₄]²⁻ iyonu paramanyetiktir. Nikelin hibritleşmesi ve kompleksin şekli nedir?', '{"choices":["sp³, dörtyüzlü","dsp², kare düzlem","sp², düzlem üçgen","d²sp³, oktahedral","sp, doğrusal"]}', '{"index":0}', 'Soruda verilen **paramanyetik** sözcüğü asıl ipucudur: eşleşmemiş elektron var.
---
**Ni²⁺ dizilimi.** Ni: [Ar] 4s² 3d⁸. Önce 4s elektronları gider → Ni²⁺: [Ar] 3d⁸, yani ↑↓ ↑↓ ↑↓ ↑ ↑.
---
**Ligand.** Cl⁻ zayıf alan ligandıdır, son iki elektronu çiftleşmeye zorlayamaz. Beş d orbitalinin hepsinde elektron kalır: **boş 3d yok**.
---
**Hibritleşme.** Dört ligand için dört boş orbital gerekir: 4s + üç 4p → **sp³**, dörtyüzlü. CN⁻ ise elektronları çiftleştirir, bir 3d boşalır ve dsp², kare düzlem olur.', 3, 'Ünite 17, Komplekslerde hibritleşme, şekil ve manyetiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-16b', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', '[Cu(NH₃)₄]²⁺ iyonunun adı nedir?', '{"choices":["Tetraaminbakır(II)","Tetraaminkuprat(II)","Tetraakuabakır(II)","Triaminbakır(II)","Tetraaminbakır(IV)"]}', '{"index":0}', 'NH₃ ligandı "amin", dört tane: tetraamin. Kompleks katyon olduğu için kuprat değil bakır denir. NH₃ yüksüz olduğundan Cu +2''dir.', 2, 'Ünite 17, Kompleks bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-16c', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Kare düzlem komplekslerde merkez atomun hibritleşmesi hangisidir?', '{"choices":["dsp²","sp³","sp²","d²sp³","sp"]}', '{"index":0}', 'Bir d, bir s ve iki p orbitali karışır: dört hibrit orbital aynı düzlemde, 90° arayla. sp³ de dört orbital verir ama dörtyüzlüdür.', 1, 'Ünite 17, Komplekslerde hibritleşme, şekil ve manyetiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-16d', 'kimya', 'km-kompleks', 17, 'num', 'derived', 'Dörtyüzlü [NiCl₄]²⁻ iyonunda kaç eşleşmemiş elektron vardır? (₂₈Ni)', '{"blanks":1}', '{"blanks":[["2"]]}', 'Önce iyonun d elektronlarını say, sonra orbitallere dağıt.
---
**Dizilim.** Ni (28): [Ar] 4s² 3d⁸. +2 yüklenirken 4s''teki iki elektron gider: **3d⁸**.
---
**Dağıt.** Beş orbitale önce birer tane (5 elektron), kalan 3 elektron çiftleşir: ↑↓ ↑↓ ↑↓ ↑ ↑.
---
Tek kalan **2** elektron → paramanyetik. Cl⁻ zayıf ligand olduğu için bu ikisi eşleşmez.', 3, 'Ünite 17, Komplekslerde hibritleşme, şekil ve manyetiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-16e', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Koordinasyon sayısı 4 olan bir kompleks hangi iki şekilden birini alabilir?', '{"choices":["Dörtyüzlü ya da kare düzlem","Doğrusal ya da oktahedral","Düzlem üçgen ya da oktahedral","Kare düzlem ya da doğrusal","Dörtyüzlü ya da oktahedral"]}', '{"index":0}', 'Hangisi olacağını metalin d elektron sayısı ve ligandın alan kuvveti belirler: [Ni(CN)₄]²⁻ kare düzlem, [NiCl₄]²⁻ dörtyüzlüdür.', 2, 'Ünite 17, Komplekslerde hibritleşme, şekil ve manyetiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-17a', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'N₂O doğrusal (N–N–O dizilişli) ama polar bir moleküldür. Molekülleri arasında London kuvvetine ek olarak ne bulunur?', '{"choices":["Dipol-dipol etkileşimi","Hidrojen bağı","İyonik bağ","Metalik bağ","İyon-dipol etkileşimi"]}', '{"index":0}', 'Doğrusal olmak apolar olmaya yetmez: iki uçtaki atom farklı (N ve O), dipoller birbirini götürmez. CO₂''de uçlar aynı olduğu için götürür.', 3, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-17b', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'Halojenlerden hangisinin kaynama noktası en yüksektir?', '{"choices":["I₂","Br₂","Cl₂","F₂"]}', '{"index":0}', 'Hepsi apolardır, aralarında yalnız London kuvveti vardır. Elektron sayısı arttıkça bulut daha kolay kutuplanır ve London kuvveti büyür: I₂ en yüksek, F₂ en düşük.', 2, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-17c', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'Aşağıdakilerden hangisi polar bir moleküldür?', '{"choices":["SO₂","CO₂","BF₃","CCl₄","N₂"]}', '{"index":0}', 'SO₂''de kükürdün ortaklanmamış çifti molekülü açısal yapar; bağ dipolleri birbirini götürmez. CO₂, BF₃ ve CCl₄''te bağlar polar ama şekil simetriktir.', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-17d', 'kimya', 'km-molekuller-arasi', 8, 'tf', 'derived', 'CO ve N₂''nin mol kütleleri aynı (28 g/mol) olduğu hâlde CO''nun kaynama noktası biraz daha yüksektir, çünkü CO polardır.', '{}', '{"value":true}', 'Doğru. London kuvvetleri yaklaşık eşittir; CO''daki küçük dipol fazladan bir çekim ekler (CO −191,5 °C, N₂ −195,8 °C).', 2, 'Ünite 8, Moleküller arası etkileşim türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-17e', 'kimya', 'km-molekuller-arasi', 8, 'mcq', 'derived', 'NH₃''ün kaynama noktasının PH₃''ünkinden yüksek olmasının nedeni nedir?', '{"choices":["NH₃ molekülleri hidrojen bağı kurar.","NH₃''ün mol kütlesi daha büyüktür.","NH₃''te N–H bağları iyoniktir.","PH₃ molekülünde hiç elektron çifti yoktur."]}', '{"index":0}', 'PH₃ daha ağırdır ama P yeterince elektronegatif değildir, hidrojen bağı kuramaz. NH₃''te H doğrudan N''ye bağlıdır.', 2, 'Ünite 8, Hidrojen bağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-18a', 'kimya', 'km-kompleks', 17, 'num', 'derived', '[CoCl(NH₃)₅]Cl₂ bileşiğinde kobaltın koordinasyon sayısı kaçtır?', '{"blanks":1}', '{"blanks":[["6"]]}', 'Metale bağlı olanlar köşeli parantezin **içindedir**.
---
**İçeriyi say.** 1 Cl⁻ + 5 NH₃; ikisi de tek dişli → 1 + 5 = **6**.
---
**Dıştakiler sayılmaz.** Sondaki Cl₂ iki ayrı Cl⁻ iyonudur; yalnız yükü dengeler, metale bağlı değildir.', 1, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-18b', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Werner kuramındaki "yardımcı valans" bugün hangi adla anılır?', '{"choices":["Koordinasyon sayısı","Yükseltgenme basamağı","Atom numarası","Elektron ilgisi","Dış küre yükü"]}', '{"index":0}', 'Werner''e göre metalin iki değerliği vardır: **esas valans** yükseltgenme basamağı, **yardımcı valans** koordinasyon sayısıdır. Her kompleks ikisini de taşır.', 2, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-18c', 'kimya', 'km-kompleks', 17, 'num', 'derived', '[Zn(NH₃)₄]Cl₂ bileşiğinde çinkonun yükseltgenme basamağı kaçtır?', '{"blanks":1}', '{"blanks":[["2","+2"]]}', 'Toplam yük sıfırdır; ligandın yüksüz olup olmadığına dikkat et.
---
**Yükler.** NH₃ nötr bir moleküldür → 4 · 0 = 0. Dışta 2 Cl⁻ → −2.
---
x + 0 − 2 = 0 → **x = +2**. Çinko bileşiklerinde hep +2''dir.', 2, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-18d', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Aşağıdaki ligandlardan hangisi çift dişlidir?', '{"choices":["Etilendiamin","Klorür","Amonyak","Su","Siyanür"]}', '{"index":0}', 'Etilendiamin (H₂N–CH₂–CH₂–NH₂) iki azotundan aynı anda bağlanır. Diğerleri metale tek atomla tutunur.', 1, 'Ünite 17, Ligand, koordinasyon sayısı ve yükseltgenme basamağı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-18e', 'kimya', 'km-kompleks', 17, 'mcq', 'derived', 'Altı ligandlı bir kompleksin beklenen geometrisi nedir?', '{"choices":["Oktahedral","Tetrahedral","Kare düzlem","Doğrusal","Düzlem üçgen"]}', '{"index":0}', 'Altı ligand birbirinden en uzak duracak biçimde bir sekizyüzlünün köşelerine yerleşir. Tetrahedral ve kare düzlem dört ligandlı komplekslerin şekilleridir.', 1, 'Ünite 17, Komplekslerde hibritleşme, şekil ve manyetiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-19a', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-7]]

Şekildeki bileşik aşağıdakilerden hangisiyle izomerdir?', '{"choices":["Hekzan","Pentan","Heptan","Siklohekzan","Hekz-1-en"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-20]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Zincirde 4, aşağı ve yukarı çıkan dallarda 2 karbon var. Toplam **6 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Burada dönülemiyor: **0 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Burada çift çizgi yok: **0 ikili bağ**.
---
**En çok kaç H olabilirdi?** 6 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 6 + 2 = **14 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **Halka yok → eksilme yok.**
- **İkili bağ yok → eksilme yok.**

14 − 0 − 0 = **14 H** → **C₆H₁₄**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 4 tane CH₃ + 2 tane CH = 12 + 2 = **14 H** ✓

**İzomer**, kapalı formülü aynı olan farklı bileşik demektir. Hekzan da C₆H₁₄''tür. Siklohekzan (bir halka) ve hekz-1-en (bir ikili bağ) 2 H eksik olduğu için C₆H₁₂''dir.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-19b', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-8]]

Şekildeki bileşiğin kapalı formülü nedir?', '{"choices":["C₆H₈","C₆H₁₀","C₆H₆","C₆H₁₂","C₆H₁₄"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-21]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Altıgenin 6 köşesi var, dışarı çıkan dal yok. Toplam **6 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Altıgen kapalı bir çevrimdir: **1 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Çift çizgi iki kenarda var, sol üstte ve sağda: **2 ikili bağ**.
---
**En çok kaç H olabilirdi?** 6 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 6 + 2 = **14 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **1 halka → −2 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **2 ikili bağ → −4 H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.

14 − 2 − 4 = **8 H** → **C₆H₈**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 4 tane CH + 2 tane CH₂ = 4 + 4 = **8 H** ✓', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-19c', 'kimya', 'km-hidrokarbon', 18, 'num', 'derived', '[[G-S18-9]]

Şekildeki bileşiğin bir molekülünde kaç H atomu vardır?', '{"blanks":1}', '{"blanks":[["14"]]}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-22]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Halkada 6 köşe, yukarı çıkan çizginin boş ucunda 1 karbon daha var. Toplam **7 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Altıgen kapalı bir çevrimdir: **1 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Burada çift çizgi yok: **0 ikili bağ**.
---
**En çok kaç H olabilirdi?** 7 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 7 + 2 = **16 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **1 halka → −2 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **İkili bağ yok → eksilme yok.**

16 − 2 − 0 = **14 H** → **C₇H₁₄**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 1 tane CH₃ + 1 tane CH + 5 tane CH₂ = 3 + 1 + 10 = **14 H** ✓', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-19d', 'kimya', 'km-organik-grup', 18, 'mcq', 'derived', '[[G-S18-10]]

Şekildeki bileşiğin kapalı formülü nedir?', '{"choices":["C₁₀H₈","C₁₀H₁₀","C₁₀H₁₂","C₁₂H₁₀","C₁₂H₁₂"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-23]]

- **Karbon:** her köşe ve her boş uç bir karbondur. İki altıgen 12 köşe eder ama ortak kenarın 2 köşesi iki halkaya da aittir, bir kez sayılır: 12 − 2. Toplam **10 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Yan yana iki kapalı çevrim var: **2 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Çift çizgileri tek tek say: **5 ikili bağ**.
---
**En çok kaç H olabilirdi?** 10 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 10 + 2 = **22 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **2 halka → −4 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **5 ikili bağ → −10 H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.

22 − 4 − 10 = **8 H** → **C₁₀H₈**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 8 tane CH, ortak kenardaki 2 karbonda H yok = 8 + 0 = **8 H** ✓

Bu bileşik naftalindir ve aromatiktir. İkili bağ sayısı 3 olsaydı 4 H daha fazla olur, formül C₁₀H₁₂ çıkardı.', 3, 'Ünite 18, Aromatiklik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-19e', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-11]]

Şekildeki bileşiğin kapalı formülü nedir?', '{"choices":["C₁₃H₁₂","C₁₃H₁₈","C₁₂H₁₀","C₁₃H₁₄","C₁₄H₁₄"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-24]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Her halkada 6, aradaki köprünün köşesinde 1 karbon var: 6 + 1 + 6. Toplam **13 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Köprünün iki yanında birer kapalı çevrim var: **2 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Her halkada üçer çift çizgi var: **6 ikili bağ**.
---
**En çok kaç H olabilirdi?** 13 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 13 + 2 = **28 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **2 halka → −4 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **6 ikili bağ → −12 H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.

28 − 4 − 12 = **12 H** → **C₁₃H₁₂**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 10 tane CH + 1 tane CH₂, köprünün bağlandığı 2 karbonda H yok = 10 + 2 = **12 H** ✓

Halkalardan biri doymuş olsaydı 3 ikili bağ eksilir, 6 H artar ve formül C₁₃H₁₈ olurdu.', 3, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-20a', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'CO₂''de C=O bağları polar olduğu hâlde molekül neden apolardır?', '{"choices":["Zıt yöndeki iki bağ dipolü birbirini götürür.","Karbon ile oksijen eşit elektronegatiftir.","Molekülde ortaklanmamış elektron çifti yoktur.","İkili bağlar hiçbir molekülde polar olmaz."]}', '{"index":0}', 'Doğrusal O=C=O''da iki dipol eşit büyüklükte ve zıt yönlüdür. Molekülün polarlığını bağlar tek başına değil, şekille birlikte belirler.', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-20b', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'Aşağıdaki moleküllerden hangisi açısaldır?', '{"choices":["H₂S","CO₂","BeCl₂","HCN","C₂H₂"]}', '{"index":0}', 'Kükürdün iki ortaklanmamış çifti bağları iter ve H₂S su gibi açısal olur. Diğerlerinde merkez atomun ortaklanmamış çifti yoktur, hepsi doğrusaldır.', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-20c', 'kimya', 'km-kimyasal-bag', 7, 'num', 'derived', 'CO₂ molekülünde ____ sigma ve ____ pi bağı vardır.', '{"blanks":2}', '{"blanks":[["2"],["2"]]}', 'Yapıyı yaz: O=C=O.
---
Her C=O ikili bağı **1 σ + 1 π** içerir.
---
İki tane C=O var: 2 · 1 = **2 σ**, 2 · 1 = **2 π**.', 2, 'Ünite 7, Sigma ve pi bağları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-20d', 'kimya', 'km-molekul-geometrisi', 7, 'mcq', 'derived', 'CO₂''de karbonun hibritleşmesi nedir?', '{"choices":["sp","sp²","sp³","dsp²","sp³d"]}', '{"index":0}', 'Elektron bölgesi say: ikili bağ da **tek** bölgedir.
---
O=C=O''da karbonun iki yanında birer ikili bağ var → 2 bölge.
---
**Ortaklanmamış çift.** Karbon 4A grubunda, dört elektronunun dördü de bağlarda → 0.
---
2 bölge → **sp**, 180°, doğrusal.', 2, 'Ünite 7, Hibritleşme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-t25-20e', 'kimya', 'km-molekul-geometrisi', 7, 'num', 'derived', 'CO₂ molekülünde toplam kaç ortaklanmamış elektron çifti vardır?', '{"blanks":1}', '{"blanks":[["4"]]}', 'Bütün değerlik elektronlarını say, bağlarda kullanılanları çıkar.
---
**Toplam.** C 4, her O 6: 4 + 2 · 6 = **16 elektron**.
---
**Bağlar.** İki ikili bağ = 4 bağ çifti = 8 elektron.
---
Kalan 16 − 8 = 8 elektron = **4 çift**. Hepsi oksijenlerde, ikişer tane; karbonda hiç yok.', 2, 'Ünite 7, Molekül geometrisi ve polarlık', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-debroglie-hiz', 'kimya', 'km-kuantum', 4, 'mcq', 'derived', 'Bir elektronun hızı iki katına çıkarılırsa De Broglie dalga boyu nasıl değişir?', '{"choices":["Yarıya iner","İki katına çıkar","Dörtte birine iner","Değişmez"]}', '{"index":0}', 'λ = h / (m · v) bağıntısında hız paydadadır ve kuvveti 1''dir.
---
h ve m aynı kalır. v yerine 2v yaz: λ'' = h / (m · 2v) = **λ / 2**.
---
"Dörtte bir", hızın karesiyle değişen kinetik enerjiyle karıştırınca bulunur; burada kare yoktur.', 2, 'Ünite 4, De Broglie dalga boyu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-peroksit', 'kimya', 'km-kimyasal-bag', 7, 'mcq', 'derived', 'Hidrojen peroksit (H–O–O–H) molekülünde iki oksijen **arasındaki** bağın türü nedir?', '{"choices":["Apolar kovalent bağ","Polar kovalent bağ","İyonik bağ","Hidrojen bağı","Metalik bağ"]}', '{"index":0}', 'Bağın türüne, molekülün adına değil **bağın iki ucundaki atomlara** bakarak karar ver.
---
İki uç da oksijen: ikisi de ametal → kovalent.
---
Elektronegatiflikleri aynı, elektronlar eşit paylaşılır → **apolar kovalent**. Aynı moleküldeki O–H bağları ise polardır: bir molekülde iki tür bağ birlikte bulunabilir.', 2, 'Ünite 7, İyonik ve kovalent bağ', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-hucre-kenar', 'kimya', 'km-katilar', 8, 'mcq', 'derived', 'Mol kütlesi ve birim hücresindeki tanecik sayısı aynı olan iki kübik katıdan ikincisinin birim hücre kenarı birincinin 2 katıdır. İkincinin yoğunluğu birincinin kaç katıdır?', '{"choices":["1/8","1/2","1/4","2","8"]}', '{"index":0}', 'Yoğunluk $d = \dfrac{M_A \cdot n}{N \cdot a^3}$. Değişen yalnız a''dır.
---
Paydada a değil $a^3$ var, çünkü küpün **hacmi** gerekir: $(2a)^3 = 8a^3$.
---
Kütle aynı, hacim 8 katı → yoğunluk **1/8**. Kenarı 2 kat görüp yoğunluğa yarısı demek bu sorunun tuzağıdır.', 2, 'Ünite 8, Birim hücre ve katı yoğunluğu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-su-baz', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'HCl + H₂O → H₃O⁺ + Cl⁻ tepkimesinde H₂O''nun görevi nedir?', '{"choices":["Brønsted bazı","Brønsted asidi","Yalnız çözücü","Lewis asidi","Oksit iyonu vericisi"]}', '{"index":0}', 'Suyun başına ne geldiğine bak: tepkimeden önce H₂O, sonra H₃O⁺.
---
Bir H ve bir artı yük kazanmış: proton (H⁺) **almış**. Proton alan maddeye Brønsted **bazı** denir. HCl protonu verdiği için asittir.
---
NH₃''ün yanında ise su proton verir ve asit olur. Suyun görevi sabit değildir, karşısındakine bağlıdır.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-lewis-baz', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', 'BF₃ + NH₃ → F₃B–NH₃ tepkimesinde NH₃''ün görevi nedir?', '{"choices":["Lewis bazı","Lewis asidi","Brønsted asidi","Brønsted bazı","Oksit iyonu alıcısı"]}', '{"index":0}', 'Ortada el değiştiren bir proton yok; NH₃''ün üç H''si de yerinde duruyor. Brønsted tanımı burada işe yaramaz.
---
Yeni kurulan B–N bağının iki elektronu nereden geldi? Azotun ortaklanmamış çiftinden.
---
Elektron çifti **veren** madde Lewis bazıdır: NH₃. Çifti alan BF₃ ise Lewis asididir.', 2, 'Ünite 11, Asit-baz tanımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-yumusak-cift', 'kimya', 'km-asit-baz', 11, 'mcq', 'derived', '"Sert sertle, yumuşak yumuşakla" ilkesine göre Ag⁺ hangi iyonla en kararlı etkileşimi kurar?', '{"choices":["I⁻","F⁻","OH⁻","SO₄²⁻","CO₃²⁻"]}', '{"index":0}', 'Önce katyonu sınıflandır: Ag⁺ büyük, düşük yüklü ve kolay kutuplanır → **yumuşak asit**.
---
Öyleyse yumuşak baz aranır. F⁻, OH⁻, SO₄²⁻ ve CO₃²⁻ metale F ya da O ile bağlanan **sert** bazlardır.
---
I⁻ büyük ve kolay kutuplanır: **yumuşak baz**. AgI''nin suda çok az çözünmesi bu uyumun sonucudur.', 2, 'Ünite 11, Sert ve yumuşak asitler, bazlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-h2so4-ml', 'kimya', 'km-derisim', 14, 'num', 'derived', '49 g H₂SO₄ suda çözülüp hacim 250 mL''ye tamamlanıyor. Çözelti kaç molardır? (H: 1, S: 32, O: 16 g/mol)', '{"blanks":1}', '{"blanks":[["2"]]}', 'Bu kez mol kütlesi verilmedi, önce onu bul.
---
**Mol kütlesi:** 2 · 1 + 32 + 4 · 16 = **98 g/mol**.
---
**Mol:** 49 / 98 = **0,5 mol**. **Hacim:** 250 mL = **0,25 L**.
---
**Derişim:** 0,5 / 0,25 = **2 mol/L**.', 2, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-iyon-derisimi', 'kimya', 'km-derisim', 14, 'num', 'derived', '0,1 mol MgCl₂ suda tamamen çözünüp hacim 500 mL''ye tamamlanıyor. Çözeltideki Cl⁻ iyonu derişimi kaç mol/L''dir?', '{"blanks":1}', '{"blanks":[["0.4"]]}', 'Soru tuzun değil, **iyonun** derişimini istiyor.
---
**Tuz:** V = 0,5 L → 0,1 / 0,5 = 0,2 mol/L MgCl₂.
---
**Ayrışma:** MgCl₂ → Mg²⁺ + 2 Cl⁻. Her birim MgCl₂ **iki** Cl⁻ verir.
---
2 · 0,2 = **0,4 mol/L** Cl⁻. 0,2''de kalmak bu sorunun tuzağıdır.', 3, 'Ünite 14, Molarite, çözelti hazırlama ve seyreltme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-metilsiklopenten', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-12]]

Şekildeki bileşiğin kapalı formülü nedir?', '{"choices":["C₆H₁₀","C₅H₈","C₆H₁₂","C₆H₈","C₅H₁₀"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-25]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Beşgende 5 köşe, yukarı çıkan çizginin boş ucunda 1 karbon daha var. Toplam **6 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Beşgen kapalı bir çevrimdir: **1 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Çift çizgi yalnız alt kenarda var: **1 ikili bağ**.
---
**En çok kaç H olabilirdi?** 6 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 6 + 2 = **14 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **1 halka → −2 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **1 ikili bağ → −2 H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.

14 − 2 − 2 = **10 H** → **C₆H₁₀**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 1 tane CH₃ + 3 tane CH + 2 tane CH₂ = 3 + 3 + 4 = **10 H** ✓

Tuzak daldaydı: yalnız halkanın köşelerini sayan C₅H₈ bulur. Dışarı çıkan her çizginin ucu da bir karbondur.', 2, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-siklohekzanon', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-13]]

Şekildeki bileşiğin kapalı formülü nedir?', '{"choices":["C₆H₁₀O","C₆H₁₂O","C₇H₁₀O","C₆H₈O","C₇H₁₂O"]}', '{"index":0}', 'H atomları iskelet çiziminde yazılmaz. Yol şu: şekilden **karbon, halka ve ikili bağ** sayısını oku, sonra H''yi hesapla.
---
**Şekli oku.**

[[G-S18-26]]

- **Karbon:** her köşe ve her boş uç bir karbondur. Altıgende 6 köşe var. Yukarı çıkan çizginin ucunda **O yazdığı için** orası karbon değildir. Toplam **6 C**.
- **Halka:** çizgiyi izleyip başladığın yere dönebiliyorsan orada halka vardır. Altıgen kapalı bir çevrimdir: **1 halka**.
- **İkili bağ:** tek çizgi tekli, yan yana iki çizgi ikili bağdır. Halkada çift çizgi yok ama C=O da bir ikili bağdır: **1 ikili bağ**.
---
**En çok kaç H olabilirdi?** 6 karbon düz zincirde ve yalnız tekli bağlarla dizilseydi her karbon 2 H, zincirin iki ucu da birer H daha taşırdı: 2 · 6 + 2 = **14 H**. Alkan formülü CₙH₂ₙ₊₂ buradan gelir.
---
**Eksilenleri çıkar.**

- **1 halka → −2 H.** Zincirin iki ucunu birbirine bağlayıp halka yapmak için uçlardan birer H atılır; her halka 2 H eksiltir.
- **1 ikili bağ → −2 H.** İkinci bağı kurmak için iki komşu atom birer H bırakır; her ikili bağ 2 H eksiltir.

14 − 2 − 2 = **10 H** → **C₆H₁₀O**
---
**Sağlama.** Her karbon 4 bağ yapar; çizimde görünmeyen bağların hepsi H''dir. Şekildeki etiketleri topla: 5 tane CH₂, oksijene bağlı karbonda H yok = 10 + 0 = **10 H** ✓

İki tuzak vardı: harfle yazılan ucu karbon saymak (C₇) ve C=O''yu ikili bağdan saymamak (H₁₂).', 3, 'Ünite 18, Hidrokarbonlar, kapalı formül ve doymuşluk', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-bukuk-zincir', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '[[G-S18-14]]

Şekildeki bileşiğin IUPAC adı nedir?', '{"choices":["3-metilhekzan","2-etilpentan","4-metilhekzan","2-metilhekzan","4-etilpentan"]}', '{"index":0}', 'Ana zincir en **uzun** zincirdir, en düz görünen değil. Kâğıtta köşe dönebilir.
---
**Zinciri ara.** Yatay sıra 5 karbon. Yukarı çıkan 2 karbonlu koldan başlayıp sağ uca gidersen: 2 + 4 = **6 karbon** → hekzan.
---
**Dal.** Bu zincirin dışında kalan tek karbon, en soldaki uçtur: bir **metil**.
---
**Numara.** Koldan sayınca metil 3. karbonda, öteki uçtan sayınca 4. karbondadır. Küçüğü seçilir: **3-metilhekzan**. "2-etilpentan" yatay sırayı ana zincir sanınca bulunur.', 3, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('km-bz-etilhekzan', 'kimya', 'km-hidrokarbon', 18, 'mcq', 'derived', '"2-etilhekzan" adı hatalıdır. Bileşiğin doğru adı nedir?', '{"choices":["3-metilheptan","2-metilheptan","3-etilhekzan","5-etilhekzan","Oktan"]}', '{"index":0}', 'Adın dediğini çiz: 6 karbonlu zincir, 2. karbonunda 2 karbonlu bir kol.
---
**Daha uzun zincir var mı?** Kolun ucundan başla: 2 karbon + zincirin 2-6. karbonları (5 karbon) = **7 karbon** → heptan.
---
Dışarıda eski 1. karbon kaldı: bir metil. Yeni sayımda kolun iki karbonu 1 ve 2, bağlandığı karbon **3** olur: **3-metilheptan**.
---
Kural: adında "1-metil" ya da "2-etil" geçen açık zincirli alkanda ana zincir kısa seçilmiştir.', 3, 'Ünite 18, Organik bileşiklerin adlandırılması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u3-dalton-modeli', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-01';
UPDATE questions SET kavram = 'u3-rutherford-modeli', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-02';
UPDATE questions SET kavram = 'u5-elektronegatiflik', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-03';
UPDATE questions SET kavram = 'u7-hibritlesme', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-04';
UPDATE questions SET kavram = 'u7-kovalent-bag-kosul', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-05';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-06';
UPDATE questions SET kavram = 'u3-bohr-modeli', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-07';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-08';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-09';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-10';
UPDATE questions SET kavram = 'u7-bag-turu', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-11';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-12';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-13';
UPDATE questions SET kavram = 'u8-hidrojen-bagi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-14';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-15';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-16';
UPDATE questions SET kavram = 'u8-hidrojen-bagi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-v24-17';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-18';
UPDATE questions SET kavram = 'u8-birim-hucre', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-19';
UPDATE questions SET kavram = 'u9-yari-iletken', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-20';
UPDATE questions SET kavram = 'u8-birim-hucre', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-v24-21';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-02';
UPDATE questions SET kavram = 'u1-fiziksel-kimyasal', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-04';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-06';
UPDATE questions SET kavram = 'u1-karisim-ozellik', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-07';
UPDATE questions SET kavram = 'u5-periyot-grup', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-09';
UPDATE questions SET kavram = 'u1-kristallendirme', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-10';
UPDATE questions SET kavram = 'u6-mol-kutle', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-11';
UPDATE questions SET kavram = 'u6-mol-kutle', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-12';
UPDATE questions SET kavram = 'u6-mol-kutle', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-13';
UPDATE questions SET kavram = 'u8-hidrojen-bagi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-vd-15';
UPDATE questions SET kavram = 'u7-hibritlesme', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-vd-16';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-vd-17';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-vd-19';
UPDATE questions SET kavram = 'u9-korozyon-turu', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-22';
UPDATE questions SET kavram = 'u9-korozyon-turu', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-23';
UPDATE questions SET kavram = 'u9-korozyon-koruma', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-24';
UPDATE questions SET kavram = 'u9-ametal-ozellik', yedek = 0, etiketler = 'cikmis' WHERE id = 'km-vd-25';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-01';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-02';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-03';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-04';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-05';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-06';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-07';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-08';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-09';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-10';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-11';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-12';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-13';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-14';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-15';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-16';
UPDATE questions SET kavram = 'u8-hidrojen-bagi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-17';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-18';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-19';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'km-f25-20';
UPDATE questions SET kavram = 'u1-madde-sinif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-homojen-ornek';
UPDATE questions SET kavram = 'u1-madde-sinif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-bilesik-ayrisma';
UPDATE questions SET kavram = 'u1-madde-sinif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-element-tf';
UPDATE questions SET kavram = 'u1-madde-sinif', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-cozelti-fill';
UPDATE questions SET kavram = 'u1-madde-sinif', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u1-feS-karisim';
UPDATE questions SET kavram = 'u1-karisim-ozellik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-karisim-kaynama';
UPDATE questions SET kavram = 'u1-karisim-ozellik', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u1-karisim-oran';
UPDATE questions SET kavram = 'u1-fiziksel-kimyasal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-fizik-cozunme';
UPDATE questions SET kavram = 'u1-fiziksel-kimyasal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-kimyasal-ipucu';
UPDATE questions SET kavram = 'u1-fiziksel-kimyasal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-ozellik-yanicilik';
UPDATE questions SET kavram = 'u1-fiziksel-kimyasal', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u1-buharlasma-tf';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-ayirma-yag-su';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-damitma-tuzlu';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-ayrimsal-alkol';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-suzme-fill';
UPDATE questions SET kavram = 'u1-ayirma-yontemi', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u1-mikrnatis-tf';
UPDATE questions SET kavram = 'u1-kristallendirme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-kristal-sicak-suzme';
UPDATE questions SET kavram = 'u1-kristallendirme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-kristal-verim';
UPDATE questions SET kavram = 'u1-kristallendirme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u1-kristal-yikama';
UPDATE questions SET kavram = 'u2-birim-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-birim-ml';
UPDATE questions SET kavram = 'u2-birim-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-birim-mg';
UPDATE questions SET kavram = 'u2-birim-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-si-sicaklik';
UPDATE questions SET kavram = 'u2-birim-donusum', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u2-cm3-tf';
UPDATE questions SET kavram = 'u2-anlamli-rakam', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-anlamli-say';
UPDATE questions SET kavram = 'u2-anlamli-rakam', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-anlamli-carpma';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-sicaklik-k';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-sicaklik-f';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-sicaklik-f-c';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u2-sicaklik-esit';
UPDATE questions SET kavram = 'u2-sicaklik-olcegi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-mutlak-sifir-fill';
UPDATE questions SET kavram = 'u2-yogunluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-yogunluk-hesap';
UPDATE questions SET kavram = 'u2-yogunluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-yogunluk-kutle';
UPDATE questions SET kavram = 'u2-yogunluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-yogunluk-ust';
UPDATE questions SET kavram = 'u2-kimya-kanunlari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-kanun-proust';
UPDATE questions SET kavram = 'u2-kimya-kanunlari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-kanun-korunum';
UPDATE questions SET kavram = 'u2-kimya-kanunlari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-kanun-katli';
UPDATE questions SET kavram = 'u2-kimya-kanunlari', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u2-kanun-su';
UPDATE questions SET kavram = 'u2-kimya-kanunlari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u2-katli-tf';
UPDATE questions SET kavram = 'u3-dalton-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-dalton-gecerli';
UPDATE questions SET kavram = 'u3-dalton-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-dalton-izotop';
UPDATE questions SET kavram = 'u3-rutherford-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-rutherford-bosluk';
UPDATE questions SET kavram = 'u3-rutherford-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-thomson-model';
UPDATE questions SET kavram = 'u3-rutherford-modeli', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u3-rutherford-geri';
UPDATE questions SET kavram = 'u3-rutherford-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-notron-chadwick';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-tanecik-notron';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-tanecik-iyon';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u3-anyon-elektron';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-izotop-ortak';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-izotop-ortalama';
UPDATE questions SET kavram = 'u3-atom-tanecikleri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-kutle-numarasi-fill';
UPDATE questions SET kavram = 'u3-bohr-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-bohr-temel-hal';
UPDATE questions SET kavram = 'u3-bohr-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-bohr-dalga-boyu';
UPDATE questions SET kavram = 'u3-bohr-modeli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u3-bohr-sinir';
UPDATE questions SET kavram = 'u3-bohr-modeli', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u3-temel-hal-fill';
UPDATE questions SET kavram = 'u4-foton-enerjisi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-foton-enerji-karsilastir';
UPDATE questions SET kavram = 'u4-foton-enerjisi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-foton-frekans';
UPDATE questions SET kavram = 'u4-foton-enerjisi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-foton-enerji';
UPDATE questions SET kavram = 'u4-foton-enerjisi', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u4-planck-fill';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-debroglie-kutle';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-debroglie-elektron';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-belirsizlik';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u4-debroglie-top-tf';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-u4-kuantum-l-degeri';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-u4-kuantum-orbital-sayisi';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-u4-kuantum-d-orbital';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-u4-spin-fill';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 1, etiketler = 'turetilmis,final' WHERE id = 'km-u4-kuantum-gecersiz';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-hund-n';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-fe-tek';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-pauli';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-4s3d';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-cr';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-fe2';
UPDATE questions SET kavram = 'u4-dizilim-kurallari', yedek = 1, etiketler = 'turetilmis' WHERE id = 'km-u4-dizilim-na-fill';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-01a';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-01b';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-01c';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-01d';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-01e';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-02a';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-02b';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-02c';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-02d';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-02e';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-03a';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-03b';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-03c';
UPDATE questions SET kavram = 'u5-elektronegatiflik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-t25-03d';
UPDATE questions SET kavram = 'u4-kuantum-sayilari', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-03e';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-04a';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-04b';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-04c';
UPDATE questions SET kavram = 'u7-bag-turu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-t25-04d';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-04e';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-05a';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-05b';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-05c';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-05d';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-05e';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-06a';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-06b';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-06c';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-06d';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-06e';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-07a';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-07b';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-07c';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-07d';
UPDATE questions SET kavram = 'u18-fonksiyonel', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-07e';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-08a';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-08b';
UPDATE questions SET kavram = 'u7-hibritlesme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-08c';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-08d';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-08e';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-09a';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-09b';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-09c';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-09d';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-09e';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-10a';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-10b';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-10c';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-10d';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-10e';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-11a';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-11b';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-11c';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-11d';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-11e';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-12a';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-12b';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-12c';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-12d';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-12e';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-13a';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-13b';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-13c';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-13d';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-13e';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-14a';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-14b';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-14c';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-14d';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-14e';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-15a';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-15b';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-15c';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-15d';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-15e';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-16a';
UPDATE questions SET kavram = 'u17-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-16b';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-16c';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-16d';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-16e';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-17a';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-17b';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-17c';
UPDATE questions SET kavram = 'u8-etkilesim-turu', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-17d';
UPDATE questions SET kavram = 'u8-hidrojen-bagi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-17e';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-18a';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-18b';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-18c';
UPDATE questions SET kavram = 'u17-yapi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-18d';
UPDATE questions SET kavram = 'u17-geometri', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-18e';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-19a';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-19b';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-19c';
UPDATE questions SET kavram = 'u18-aromatik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-19d';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-19e';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-20a';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-20b';
UPDATE questions SET kavram = 'u7-sigma-pi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-20c';
UPDATE questions SET kavram = 'u7-hibritlesme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-20d';
UPDATE questions SET kavram = 'u7-vsepr', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-t25-20e';
UPDATE questions SET kavram = 'u4-de-broglie', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-bz-debroglie-hiz';
UPDATE questions SET kavram = 'u7-bag-turu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-bz-peroksit';
UPDATE questions SET kavram = 'u8-birim-hucre', yedek = 0, etiketler = 'turetilmis' WHERE id = 'km-bz-hucre-kenar';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-su-baz';
UPDATE questions SET kavram = 'u11-asit-baz-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-lewis-baz';
UPDATE questions SET kavram = 'u11-sert-yumusak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-yumusak-cift';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-h2so4-ml';
UPDATE questions SET kavram = 'u14-molarite', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-iyon-derisimi';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-metilsiklopenten';
UPDATE questions SET kavram = 'u18-hidrokarbon', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-siklohekzanon';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-bukuk-zincir';
UPDATE questions SET kavram = 'u18-adlandirma', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'km-bz-etilhekzan';
