-- Bu dosya scripts/sorular-sql.ts ile icerik/kalite/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('kg-h8', 'kalite', 'Kalite Araçları ve PUKÖ', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('kg-h9', 'kalite', 'Kaliteye Yön Verenler', 9, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('kg-h10', 'kalite', 'Toplam Kalite Yönetimi', 10, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('kg-h11', 'kalite', 'TKY''nin Sonuçları ve İyileştirme', 11, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('kg-h12', 'kalite', 'Kalite Güvence Sistemleri ve ISO 9000', 12, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-01', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'İlişkili faktörler, birbirlerini hem doğrudan hem dolaylı olarak etkilemektedir. Öncelikle hangi araçla neden-sonuç bağlantıları incelenmelidir?', '{"choices":["Histogram","Matriks veri analiz diyagramı","İlişki diyagramı","Proses karar program tablosu","Ok diyagramı"]}', '{"index":2}', '**İlişki diyagramı**, birbirini etkileyen çok sayıda faktör arasındaki doğrudan ve dolaylı neden-sonuç bağlantılarını oklarla gösterir. Histogram verinin dağılımını, ok diyagramı işlerin sırasını, proses karar program tablosu olası aksaklıkları gösterir.', 2, 'Final çalışma soruları, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-02', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Beyin fırtınasında fikirlerin üretilmesi ile değerlendirilmesi neden ayrı aşamalarda yürütülür?', '{"choices":["En uygun fikri yalnızca toplantı yöneticisinin seçmesi için","Yaratıcılığı engellemeden farklı fikirleri ortaya çıkarmak için","Veri toplamaya gerek bırakmamak için","Fikirleri ortaya konduğu anda elemek için","Tüm fikirlerin aynı görüş etrafında toplanmasını sağlamak için"]}', '{"index":1}', 'Fikirler söylendiği anda eleştirilirse insanlar çekinir ve alışılmadık fikirler ortaya çıkmaz. Bu yüzden önce **eleştirisiz fikir üretilir**, değerlendirme ve eleme sonraya bırakılır.', 2, 'Final çalışma soruları, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-03', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Bir kart üretim hattında hata oranı için hedef belirlenmiş, yeni lehimleme ayarı denenmiş ve sonuçlar ölçülmüştür. Hedefe ulaşılıp ulaşılmadığının değerlendirilmesi PUKÖ’nün hangi aşamasıdır?', '{"choices":["Uygula","Beyin fırtınası","Kontrol et","Önlem al","Planla"]}', '{"index":2}', 'Ölçülen sonucu hedefle karşılaştırmak **Kontrol et** aşamasıdır. Hedef koymak Planla, yeni ayarı denemek Uygula, başarılı ayarı standart yapmak ya da sapmayı gidermek Önlem al aşamasına girer.', 2, 'Final çalışma soruları, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-04', 'kalite', 'kg-h8', 8, 'mcq', 'original', '“Testte reddedilen kart sayısını azaltma” hedefinin alt faaliyetlere ayrılması için en uygun araç hangisidir?', '{"choices":["Nasıl-nasıl ağaç diyagramı","Kontrol çizelgesi","Matriks veri analiz diyagramı","Saçılma diyagramı","Neden-neden ağaç diyagramı"]}', '{"index":0}', 'Ortada bir **hedef** var ve ona ulaştıracak işler aranıyor: bu, **nasıl-nasıl** ağacıdır. Sorunun nedenleri aransaydı neden-neden ağacı kullanılırdı.', 2, 'Final çalışma soruları, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-05', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Üç hata türünün beş üretim istasyonuyla ilişkisini düşük, orta ve yüksek derecelerle göstermek için hangi araç seçilir?', '{"choices":["İlişki diyagramı","Matriks diyagramı","Kontrol çizelgesi","Histogram","Ok diyagramı"]}', '{"index":1}', '**Matriks diyagramı** iki grubu (burada hata türleri ve istasyonlar) satır ve sütuna yazar, kesişimlere ilişkinin derecesini koyar. İlişki diyagramı ise dereceyi değil, neden-sonuç yönünü gösterir.', 2, 'Final çalışma soruları, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-06', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Matriks diyagramındaki nitel ilişki dereceleri, çok sayıdaki ölçümün sayısal olarak incelenmesi için yetersiz kalmıştır. Hangi araç tercih edilmelidir?', '{"choices":["Proses karar program tablosu","Ağaç diyagramı","Ok diyagramı","Matriks veri analiz diyagramı","Beyin fırtınası"]}', '{"index":3}', '**Matriks veri analiz diyagramı**, yeni kalite araçları içinde **sayısal analiz** yapan araçtır. Matriks diyagramındaki düşük, orta, yüksek gibi nitel dereceler yetmediğinde buna geçilir.', 2, 'Final çalışma soruları, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-07', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Prototip testinin gecikmesine yol açabilecek fikstür arızaları önceden belirlenmiş ve alternatifler oluşturulmuştur. Bu amaçla hangi araç kullanılır?', '{"choices":["Proses karar program tablosu","Ok diyagramı","Pareto diyagramı","Matriks veri analiz diyagramı","Histogram"]}', '{"index":0}', '**Proses karar program tablosu**, plan uygulanırken çıkabilecek aksaklıkları ve her biri için alternatif önlemi önceden yazar. Ok diyagramı yalnızca işlerin sırasını ve süresini gösterir.', 2, 'Final çalışma soruları, soru 7', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-08', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Bir prototipin montajı tamamlanmadan testine başlanamamakta ve bazı işlemler eş zamanlı yürütülebilmektedir. İşlerin zaman ve bağımlılık ilişkileri hangi araçla gösterilir?', '{"choices":["Neden-neden ağaç diyagramı","Beyin fırtınası","Kontrol (çetele) tablosu","Matriks veri analizi","Ok diyagramı"]}', '{"index":4}', '**Ok diyagramı**, hangi işin hangisinden önce bitmesi gerektiğini, hangilerinin aynı anda yürüyebileceğini ve süreleri bir ok ağıyla gösterir.', 2, 'Final çalışma soruları, soru 8', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-09', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'PUKÖ kapsamında yapılan denemede hedefe ulaşılmıştır. Elde edilen olumlu sonucun kalıcı hale getirilmesi için ne yapılmalıdır?', '{"choices":["Sadece yeni bir hedef belirlemek, uygulamayı değiştirmemek","Hata nedenlerini araştırmadan süreçte tüm değişiklikleri geri almak","Planı iptal ederek eski uygulamaya geri dönmek","Başarılı uygulamayı standartlaştırmak ve iyileştirmeyi sürdürmek","Ölçümleri yeniden başlatmadan iyileştirmeyi tamamlanmış saymak"]}', '{"index":3}', 'Bu, **Önlem al** aşamasıdır: işe yarayan uygulama **standartlaştırılır** ki sonuç kalıcı olsun, sonra yeni bir iyileştirme için döngü yeniden başlar. PUKÖ bir kez yapılıp bitirilmez.', 2, 'Final çalışma soruları, soru 9', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-10', 'kalite', 'kg-h8', 8, 'mcq', 'original', 'Aşağıdaki araç gruplarından hangisi yalnızca 8. haftada incelenen yeni kalite araçlarından oluşur?', '{"choices":["Pareto diyagramı, histogram, ok diyagramı","Kontrol çizelgesi, matriks diyagramı, histogram","Çetele tablosu, gruplandırma, beyin fırtınası","Sebep-sonuç diyagramı, saçılma diyagramı, ağaç diyagramı","İlişki diyagramı, ağaç diyagramı, ok diyagramı"]}', '{"index":4}', 'Yeni araçlar ilişki, ağaç, matriks, matriks veri analiz ve ok diyagramları ile proses karar program tablosudur. Öteki şıkların her birinde Pareto, histogram, kontrol çizelgesi, çetele tablosu, sebep-sonuç ya da saçılma diyagramı gibi **klasik** bir araç vardır.', 2, 'Final çalışma soruları, soru 10', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-11', 'kalite', 'kg-h8', 8, 'yaz', 'original', 'Bir elektronik ürünün test sırasında zaman zaman kapanmasının nedeni bilinmemektedir. Beyin fırtınası ve ilişki diyagramının nasıl ve hangi sırayla kullanılabileceğini açıklayınız.', '{}', '{}', 'Önce beyin fırtınası uygulanır; ekip üyeleri eleştiri ve tartışma yapmadan, eşit fırsatla kapanmaya yol açabilecek olası fikirleri (lehim hatası, güç dalgalanması, aşırı ısınma, operatör eğitimi, bakım eksikliği vb.) kısa ve açık biçimde üretir ve kaydeder. Ardından üretilen fikirler gruplandırılır ve ilişki diyagramına aktarılır. İlişki diyagramı ile karmaşık biçimde iç içe geçmiş bu faktörler arasındaki doğrudan ve dolaylı sebep-sonuç bağlantıları ortaya konur; böylece sorunun temel nedenleri belirlenir.', 3, 'Final çalışma soruları, soru 11', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-12', 'kalite', 'kg-h8', 8, 'yaz', 'original', 'Neden-neden ve nasıl-nasıl ağaç diyagramlarını amaçları bakımından karşılaştırınız. Aynı üretim problemi için her birine bir örnek veriniz.', '{}', '{}', 'Neden-neden ağaç diyagramı bir problemin temel nedenlerini alt düzeylere ayırarak araştırır. Nasıl-nasıl ağaç diyagramı ise belirlenen bir hedefe ulaşmak için yapılacak işleri/faaliyetleri alt düzeylere dallandırır.

**Örnek (Son test reddinin yüksek olması):** Neden-neden ağacında "lehim hataları → havya sıcaklığı dengesizliği → bakım eksikliği" gibi kök nedenler araştırılır. Nasıl-nasıl ağacında ise "son test reddini azaltmak için → lehimleme parametrelerini optimize et → düzenli bakım takvimi oluştur → operatör eğitimi ver" gibi eylemler planlanır.', 3, 'Final çalışma soruları, soru 12', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-13', 'kalite', 'kg-h8', 8, 'yaz', 'original', 'Bir güç kaynağı üretim sürecinde test reddini azaltmak üzere PUKÖ’nün dört aşamasını, her aşamada yapılacak işi belirterek açıklayınız.', '{}', '{}', '- **Planla:** Test reddi sorunu tanımlanır, hedef oran, görevler, uygulanacak yöntem ve ölçme araçları belirlenir.
- **Uygula:** Belirlenen plan (ör. yeni lehimleme veya montaj ayarı) uygulanır, test ölçümleri yapılır ve veriler toplanır.
- **Kontrol et:** Elde edilen test reddi sonuçları belirlenen hedefle karşılaştırılır; sapmalar ortaya konur.
- **Önlem al:** Sapmaların nedenleri giderilir; hedefe ulaştıran başarılı uygulamalar standartlaştırılır ve yeni iyileştirmeler planlanır.', 3, 'Final çalışma soruları, soru 13', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-14', 'kalite', 'kg-h8', 8, 'yaz', 'original', 'Matriks diyagramıyla matriks veri analiz diyagramı arasındaki farkı açıklayınız. Hangi durumda sayısal analiz aracına geçmek gerekir?', '{}', '{}', 'Matriks diyagramı, iki veya daha fazla değişken grubu arasındaki ilişkinin varlığını ve derecesini sembollerle veya puanlarla (nitel ağırlıklı olarak) gösterir. Matriks veri analiz diyagramı ise yeni kalite araçları içinde nümerik analiz yöntemi kullanan araçtır; sayısal değerlendirme yapılmasını sağlar. Matriks diyagramındaki nitel bilginin tek başına yeterli olmadığı ve çok sayıdaki sayısal ölçümün (ör. kartların birden fazla test ölçümüne göre karşılaştırılması) analiz edilmesi gerektiği durumlarda matriks veri analiz diyagramına geçilir.', 3, 'Final çalışma soruları, soru 14', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-15', 'kalite', 'kg-h8', 8, 'yaz', 'original', 'Bir üretim planında işlerin sırasının belirlenmesi ile planın uygulanması sırasında oluşabilecek aksaklıkların öngörülmesi için hangi iki araç kullanılmalıdır? Neden?', '{}', '{}', 'İşlerin sırasının, bağımlılıklarının ve zaman ilişkilerinin belirlenmesi için ok diyagramı kullanılır; çünkü birbirine bağlı işlerin çizelgelenmesini ve planlanmasını ok ağıyla gösterir. Planın uygulanması sırasında ortaya çıkabilecek aksaklıkların önceden belirlenmesi ve bunlara karşı alternatif önlemler geliştirilmesi için ise proses karar program tablosu (PDPC) kullanılır.', 3, 'Final çalışma soruları, soru 15', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-16', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Taylor’ın bilimsel yönetim anlayışında aşağıdakilerden hangisi temel bir uygulamadır?', '{"choices":["İşi standart ve tekrarlanabilir alt parçalara ayırmak","Gönüllü kalite çemberleri kurmak","Üretimi tam zamanında talebe göre yürütmek","Kalite maliyetlerini bütün bölümlere yaymak","Müşteri beklentilerine göre sürekli iyileştirme döngüsü kurmak"]}', '{"index":0}', 'Taylor işi **küçük, standart ve tekrarlanabilir parçalara** ayırdı; iş ve zaman etüdü buna dayanır. Kalite çemberleri Ishikawa, tam zamanında üretim Ohno, kalite maliyetleri Feigenbaum ile anılır.', 2, 'Final çalışma soruları, soru 16', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-17', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Henry Ford’un montaj bandı uygulamasının kalite açısından önemli bir sonucu aşağıdakilerden hangisidir?', '{"choices":["Üretim işlevinin tamamen ortadan kalkması","Kalite çemberlerinin geliştirilmesi","Yöneticilerin kalite sorumluluğunu bırakması","Kalite maliyetinin yönetim sistemine dahil edilmesi","Ölçme ve tolerans kavramlarının önem kazanması"]}', '{"index":4}', 'Montaj bandında her parçanın her ürüne uyması gerekir. Bunun için parçaların ölçüsü ve izin verilen sapması belirlenmelidir; **ölçme ve tolerans** bu yüzden önem kazandı.', 2, 'Final çalışma soruları, soru 17', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-18', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Bir işletme, hataların yalnızca operatörlerin dikkatsizliğinden kaynaklandığını düşünmektedir. Deming’in görüşüne göre ilk olarak hangisi sorgulanmalıdır?', '{"choices":["Ürünün satış fiyatının belirlenme yöntemi","Montaj bandının kaç yıl önce kurulduğu","Kalite bölümünün çalışan sayısının tek başına yeterliliği","Çalışanlara uygulanan kota miktarı","Organizasyon ve süreç koşullarının hatalara etkisi"]}', '{"index":4}', 'Deming''e göre hataların büyük bölümü çalışandan değil **sistemden** doğar: talimat, eğitim, ekipman, malzeme, süreç koşulları. Bu yüzden önce sistem sorgulanır.', 2, 'Final çalışma soruları, soru 18', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-19', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Kalite kontrolü yönetim tekniği ve yönetim felsefesi olarak ele alan, yöneticilerin doğrudan katılımını vurgulayan kişi kimdir?', '{"choices":["Ford","Ishikawa","Taylor","Juran","Ohno"]}', '{"index":3}', '**Juran** kalite kontrolü bir yönetim tekniği ve felsefesi olarak ele aldı, yöneticilerin işe doğrudan katılmasını istedi. Ishikawa''nın vurgusu ise çalışanların kullanabileceği basit yöntemlerdir.', 2, 'Final çalışma soruları, soru 19', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-20', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Kalite sisteminin üretim bölümüyle sınırlanmaması ve kalite maliyetlerinin değerlendirilmesi hangi öncünün yaklaşımıyla doğrudan ilişkilidir?', '{"choices":["Ishikawa","Ford","Feigenbaum","Taylor","Ohno"]}', '{"index":2}', '**Feigenbaum**, toplam kalite kontrol yaklaşımıyla kalitenin bütün bölümlerin işi olduğunu söyledi ve kalite maliyetlerini yönetimin gündemine taşıdı.', 2, 'Final çalışma soruları, soru 20', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-21', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Bir montaj hattında hata oluştuğu anda giderilmesi, gereksiz stokun azaltılması ve tedarikçilerle çalışma anlayışı kimin katkısıyla ilişkilidir?', '{"choices":["Frederick W. Taylor","Taiichi Ohno","Armand V. Feigenbaum","Henry Ford","Joseph M. Juran"]}', '{"index":1}', '**Taiichi Ohno**''nun yalın üretim anlayışı: hatayı çıktığı yerde gidermek, tam zamanında üretimle gereksiz stoku azaltmak ve tedarikçilerle birlikte çalışmak. Ford montaj bandıyla, Feigenbaum toplam kalite kontrolle anılır.', 2, 'Final çalışma soruları, soru 21', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-22', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Atölye çalışanlarının kullanabileceği basit kalite yöntemlerinin yaygınlaşması ve balık kılçığı diyagramı hangi öncüyle ilişkilidir?', '{"choices":["W. Edwards Deming","Joseph M. Juran","Kaoru Ishikawa","F. W. Taylor","Henry Ford"]}', '{"index":2}', '**Kaoru Ishikawa**, sebep-sonuç (balık kılçığı) diyagramını geliştirdi ve atölye çalışanlarının da kullanabileceği yedi basit kalite yöntemini yaygınlaştırdı.', 2, 'Final çalışma soruları, soru 22', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-23', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Parça başına ücret uygulamasının kaliteye zarar vermesi hangi gerekçeyle açıklanabilir?', '{"choices":["Hata nedenlerinin tüm bölümlerce ortak araştırılması","Operatörlerin sorun çözme yetkisinin artırılması","Süreçlerde sürekli iyileştirmenin benimsenmesi","Üretim miktarının uygunluktan daha fazla ödüllendirilmesi","Müşteri memnuniyetinin düzenli ölçülmesi"]}', '{"index":3}', 'Parça başı ücrette kazanç **adede** bağlıdır. Çalışan hızlanır, kontrolü atlayabilir; şartlara uygun üretmek ödüllendirilmediği için geri plana düşer.', 2, 'Final çalışma soruları, soru 23', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-24', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Aşağıdaki kişi ve katkı eşleştirmelerinden hangisi doğrudur?', '{"choices":["Taylor – gönüllü kalite çemberleri","Feigenbaum – toplam kalite kontrol","Juran – montaj bandı","Ford – balık kılçığı diyagramı","Ohno – bilimsel iş ve zaman etüdü"]}', '{"index":1}', '**Toplam kalite kontrol** Feigenbaum''un yaklaşımıdır. Ötekilerin doğrusu: kalite çemberleri ve balık kılçığı Ishikawa, montaj bandı Ford, bilimsel iş ve zaman etüdü Taylor.', 2, 'Final çalışma soruları, soru 24', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-25', 'kalite', 'kg-h9', 9, 'mcq', 'original', 'Ishikawa’nın yedi yönteminin ortak özelliği aşağıdakilerden hangisidir?', '{"choices":["Problemlerin tanımlanması, nedenlerin araştırılması ve süreçlerin incelenmesinde kullanılabilmeleri","Kalite yönetim sisteminin belgelendirilmesi için tek başlarına yeterli olmaları","Yalnızca yeni ürün tasarımında uygulanabilmeleri","Sadece üst yönetimin kullanabileceği yöntemler olmaları","Yalnızca finansal kalite maliyetlerini hesaplamaları"]}', '{"index":0}', 'Yedi yöntem **sorunu tanımlamak, nedenini aramak ve süreci incelemek** için kullanılır. Basit oldukları için yalnız yöneticiler değil, atölye çalışanları da uygulayabilir.', 2, 'Final çalışma soruları, soru 25', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-26', 'kalite', 'kg-h9', 9, 'yaz', 'original', 'Taylor ve Ford’un üretim anlayışına yaptıkları katkıları karşılaştırınız.', '{}', '{}', 'Frederick W. Taylor, bilimsel yönetim yaklaşımıyla işi basit, tekrarlanabilir ve standart parçalara ayırmış, iş ve zaman etüdünü geliştirmiş ve üretim ile kalite işlevlerini birbirinden ayırmıştır. Henry Ford ise montaj bandı sistemini kurarak Taylor''ın yöntemlerini yaygınlaştırmış; parçaların birbiriyle uyumlu üretilmesi gereksinimiyle ölçme ve tolerans kavramlarının gelişmesini sağlamıştır.', 3, 'Final çalışma soruları, soru 26', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-27', 'kalite', 'kg-h9', 9, 'yaz', 'original', 'Deming’in sistem kaynaklı hata görüşünü, aynı hatanın üç farklı operatörde de görüldüğü bir üretim örneği üzerinden açıklayınız.', '{}', '{}', 'Deming, hataların büyük bölümünün çalışan dikkatsizliğinden değil, organizasyon ve sistem koşullarından kaynaklanabileceğini vurgular. Eğer aynı hata (ör. aynı lehim kusuru veya yanlış montaj) üç farklı operatörde de görülüyorsa, sorun bireysel değil sistemseldir. Bu durumda operatörleri suçlamak yerine iş talimatları, ekipman bakımı, eğitim yeterliliği ve süreç koşulları incelenmelidir.', 3, 'Final çalışma soruları, soru 27', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-28', 'kalite', 'kg-h9', 9, 'yaz', 'original', 'Juran ve Feigenbaum’un kaliteyi yönetim düzeyine taşıma biçimlerini karşılaştırınız.', '{}', '{}', 'Joseph M. Juran, kalite kontrolü bir yönetim tekniği ve felsefesi olarak ele almış ve yöneticilerin kalite çalışmalarına doğrudan katılımını vurgulamıştır. Armand V. Feigenbaum ise toplam kalite kontrol yaklaşımıyla kalite sisteminin yalnızca üretimle sınırlı kalmayıp bütün bölümlerin katılımını gerektirdiğini belirtmiş ve kalite maliyetlerinin önemini öne çıkarmıştır.', 3, 'Final çalışma soruları, soru 28', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-29', 'kalite', 'kg-h9', 9, 'yaz', 'original', 'Ohno’nun yaklaşımındaki hatayı anında giderme ve tam zamanında üretim ilkelerinin bir montaj hattındaki etkisini açıklayınız.', '{}', '{}', 'Taiichi Ohno''nun (Eiji Toyoda ile) geliştirdiği yalın üretim anlayışında, montaj hattında bir hata oluştuğu anda giderilmesi hatanın sonraki istasyonlara taşınmasını önleyerek ilk defada doğru üretimi sağlar. Tam zamanında üretim (JIT) ise gereksiz stok birikimini ortadan kaldırır, kaynak kullanımını verimli hale getirir ve takım çalışması ile tedarikçi geliştirmeyi destekler.', 3, 'Final çalışma soruları, soru 29', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-30', 'kalite', 'kg-h9', 9, 'yaz', 'original', 'Taylor sisteminde aşırı uzmanlaşmanın ve parça başı ödüllendirmenin hangi iki kalite sorununa yol açabileceğini örnekle açıklayınız.', '{}', '{}', '1. **Miktarın kaliteye öncelenmesi:** Parça başı ücret, çalışanların daha çok parça üretmek için hızlanmasına ve kaliteyi ihmal etmesine yol açabilir (ör. bir montajcının daha fazla kart tamamlamak için kontrolü atlaması).
2. **Koordinasyon ve iletişim sorunları:** Yöneticilerin aşırı uzmanlaşması ve üretim-kalite işlevlerinin ayrılması bölümler arası çatışmaya neden olabilir (ör. üretim ve kalite ekiplerinin birbirini sorumlu tutup ortak çözüm üretememesi).', 3, 'Final çalışma soruları, soru 30', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-31', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'TKY’yi yalnızca son ürün muayenesinden ayıran temel özellik hangisidir?', '{"choices":["Üretim sürecini kalite biriminden bağımsızlaştırması","Bütün süreçlerde tüm çalışanların katılımıyla hatayı önlemeyi ve iyileştirmeyi hedeflemesi","Ürünün uygunluğunu yalnızca son test sonucuna göre değerlendirmesi","Kaliteyi yalnızca maliyet azaltımı olarak ele alması","Çalışanların kalite sorumluluğunu yönetim birimine devretmesi"]}', '{"index":1}', 'Son ürün muayenesi hatalı ürünü **ayıklar**; TKY ise bütün süreçlerde, herkesin katılımıyla hatayı baştan **önlemeyi** ve sürekli iyileştirmeyi hedefler.', 2, 'Final çalışma soruları, soru 31', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-32', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'TKY’de müşteri tatmini için birlikte gözetilmesi gereken üç unsur hangisidir?', '{"choices":["Üretim miktarı, stok büyüklüğü, personel sayısı","Belge sayısı, denetim sıklığı, satış miktarı","Üretim kotası, iş bölümü, belge maliyeti","Yeni teknoloji, bina büyüklüğü, reklam bütçesi","İstenen kalite, uygun maliyet, kısa teslim süresi"]}', '{"index":4}', 'Müşteri ürünü **istediği kalitede, uygun fiyata ve zamanında** ister. Bu üçünden biri eksikse memnuniyet sağlanmaz.', 2, 'Final çalışma soruları, soru 32', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-33', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Bir üretim firması müşteri geri bildirimlerini düzenli biçimde değerlendirip süreç hedeflerini bunlara göre güncellemektedir. Hangi ilke ön plandadır?', '{"choices":["Yalnızca son muayene","Parça başı ücret","Müşteri odaklılık","Tarihsel standardizasyon","İşlevsel uzmanlaşma"]}', '{"index":2}', 'Hedefler müşteriden gelen bilgiye göre belirleniyor: bu **müşteri odaklılıktır**. Son muayene ve parça başı ücret TKY ilkesi değildir.', 2, 'Final çalışma soruları, soru 33', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-34', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'TKY’ye geçişin hazırlık aşamasında öncelikli olarak hangisi gerçekleştirilir?', '{"choices":["Belirlenen hedeflerin performans ölçülmeden başarı sayılması","Sistem olgunlaşmadan kıyaslama sonuçlarının standarda dönüştürülmesi","Sadece son test istasyonunun kapasitesinin artırılması","Tüm iyileştirmelerin alt ekiplerce yönetimden bağımsız yapılması","Üst yönetim bağlılığının sağlanması ve hedeflerin belirlenmesi"]}', '{"index":4}', 'Hazırlıkta önce **üst yönetimin bağlılığı** sağlanır ve hedefler belirlenir; kaynak ayrılmadan ve yön çizilmeden öteki adımlar yürümez.', 2, 'Final çalışma soruları, soru 34', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-35', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Süreçler için ölçüt geliştirme, çalışan eğitimleri ve öz değerlendirmeler TKY’ye geçişte hangi faaliyet alanına örnektir?', '{"choices":["Hazırlık","Belgelendirme","Süreklilik","Altyapı","Son muayene"]}', '{"index":3}', 'Süreç ölçütleri, eğitim ve öz değerlendirme, sistemin üzerine kurulacağı temeli hazırlar: **altyapı**. Hazırlık bundan önce gelir (yönetim bağlılığı, hedefler); süreklilik ise kurulan sistemi yaşatır.', 2, 'Final çalışma soruları, soru 35', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-36', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Çalışan öneri sisteminin kalıcı olarak çalışması ve tedarikçi geliştirmenin düzenli yürütülmesi hangi faaliyet alanına örnektir?', '{"choices":["Hazırlık","İlk durum analizi","Tek seferlik denetim","Süreklilik","Son ürün ayıklama"]}', '{"index":3}', 'Kalıcı çalışan öneri sistemi ve düzenli tedarikçi geliştirme, kurulan sistemi yaşatan işlerdir: **süreklilik**. Sorudaki "kalıcı" ve "düzenli" sözcükleri ipucudur.', 2, 'Final çalışma soruları, soru 36', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-37', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Bir işletmede üretim bölümü hedeflerini gerçekleştirirken satın alma ve teknik servisle sürekli sorun yaşamaktadır. TKY açısından hangi düzenleme uygundur?', '{"choices":["Her bölümün yalnızca kendi çıktı miktarına göre değerlendirilmesi","Yatay iletişim ve ortak süreç hedeflerinin geliştirilmesi","Üretim dışındaki bölümlerin kalite programından çıkarılması","Bölümler arası iletişimin yalnızca üst yönetim iznine bağlanması","Kalite kararlarının bütünüyle muayene ekibine verilmesi"]}', '{"index":1}', 'Sorun bölümlerin arasında çıkıyor. TKY bölümü değil **süreci** esas alır; çözüm, bölümler arası doğrudan (yatay) iletişim ve ortak hedeftir.', 2, 'Final çalışma soruları, soru 37', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-38', 'kalite', 'kg-h10', 10, 'mcq', 'original', '“İlk defada doğru yapmak” yaklaşımı hangi uygulamayla en iyi karşılanır?', '{"choices":["Hatanın oluşmasını önleyecek süreç şartlarını baştan oluşturmak","Üretim hızını artırmak için ara kontrolleri kaldırmak","Hatalı ürünleri müşteriye ulaştıktan sonra değiştirmek","Sadece son muayene sonucuna göre operatöre prim vermek","Yeniden işleme kapasitesini üretim hedefi olarak büyütmek"]}', '{"index":0}', '"İlk defada doğru" demek, hatayı sonradan düzeltmek değil **oluşmasını önlemek** demektir. Değiştirme, yeniden işleme ve son muayene hata çıktıktan sonra devreye girer.', 2, 'Final çalışma soruları, soru 38', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-39', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Aşağıdakilerden hangisi TKY ilkelerinden biri değildir?', '{"choices":["Kalite sorumluluğunu yalnızca kalite kontrol birimine bırakmak","Üst yönetimin liderliği","Çalışanların tam katılımı","Sürekli iyileştirme","Süreçler üzerinde yoğunlaşmak"]}', '{"index":0}', 'Soru ilke **olmayanı** istiyor. TKY''de kalite yalnızca kalite kontrol biriminin değil, **herkesin** sorumluluğudur. Öteki dördü TKY''nin temel ilkeleridir.', 2, 'Final çalışma soruları, soru 39', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-40', 'kalite', 'kg-h10', 10, 'mcq', 'original', 'Üretim, satın alma ve tasarım ekiplerinin birlikte kalite hedefi oluşturması TKY’nin hangi iki özelliğini doğrudan yansıtır?', '{"choices":["Bireysel kota ve dikey uzmanlaşma","Son muayene ve parça başı ücret","Tam katılım ve süreç odaklılık","Tarihsel belgelendirme modeli ve ayıklama","Ürün sınıflandırma ve stok büyütme"]}', '{"index":2}', 'Farklı ekiplerin birlikte hedef koyması **tam katılımı**, hedefin bölüme değil baştan sona işleyişe bakması **süreç odaklılığı** gösterir.', 2, 'Final çalışma soruları, soru 40', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-41', 'kalite', 'kg-h10', 10, 'yaz', 'original', 'TKY’yi tanımlayınız; müşteri odaklılık, sürekli iyileştirme ve tam katılımın birbirini nasıl desteklediğini açıklayınız.', '{}', '{}', 'TKY; tüm çalışanların katılımıyla müşteri ve çalışan memnuniyetini hedefleyen, süreçlerin sürekli iyileştirilmesine ve hataların önlenmesine dayalı yönetim anlayışıdır. Müşteri odaklılık iyileştirilecek hedefleri belirler; tam katılım tüm çalışanların bilgi ve önerileriyle sürece katkı vermesini sağlar; sürekli iyileştirme ise bu katkıların süreçlere yansıtılarak müşteri beklentilerinin daha iyi karşılanmasını sürdürür.', 3, 'Final çalışma soruları, soru 41', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-42', 'kalite', 'kg-h10', 10, 'yaz', 'original', 'Bir cihaz üreticisinde müşteri şikâyetleri azalmış fakat yeniden işleme maliyeti artmıştır. TKY açısından yalnızca şikâyet sayısına bakmak neden yetersizdir?', '{}', '{}', 'TKY yalnızca sonuçların (şikâyet sayısının) kontrolüne değil, süreçlerin iyileştirilmesine, savurganlığın önlenmesine ve maliyetlerin düşürülmesine odaklanır. Yeniden işleme maliyetinin artması, hataların müşteriye ulaşmadan önce içeride ayıklandığını ancak süreç içinde önlenemediğini gösterir; bu durum ilk defada doğru yapma ve kaynakları verimli kullanma ilkelerine aykırıdır.', 3, 'Final çalışma soruları, soru 42', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-43', 'kalite', 'kg-h10', 10, 'yaz', 'original', 'TKY’ye geçişte üst yönetim sorumluluğu ile çalışan katılımının rollerini bir örnekle açıklayınız.', '{}', '{}', 'Üst yönetim bağlılık gösterir, kalite kurulu ve ekipleri oluşturur, vizyon, misyon ve hedefleri belirler ve kaynak sağlar. Çalışanlar ise öneri sunma, ekip çalışması ve kalite çemberleri yoluyla süreçlerin iyileştirilmesine aktif katılır.

**Örnek:** Bir elektronik kart hattında son test reddi sorununda üst yönetim tasarım-tedarik-üretim ortak iyileştirme hedefi koyup kaynak ayırırken, çalışanlar lehim ve montaj aşamasındaki aksaklıkları tespit edip çözüm önerir.', 3, 'Final çalışma soruları, soru 43', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-44', 'kalite', 'kg-h10', 10, 'yaz', 'original', 'Bir IoT cihazının güvenilirliğini artırmak isteyen işletme için hazırlık, altyapı, yaygınlaştırma ve süreklilik alanlarına birer uygun faaliyet öneriniz.', '{}', '{}', '- **Hazırlık:** Üst yönetim bağlılığının sağlanması, kalite kurulunun oluşturulması ve güvenilirlik hedef/geçiş planının hazırlanması.
- **Altyapı:** Süreçlerin iyileştirilmesi, çalışanlara güvenilirlik eğitimi verilmesi ve performans ölçme araçlarının kurulması.
- **Yaygınlaştırma:** Tüm birimlerin katılımının güçlendirilmesi, müşteri memnuniyetinin ölçülmesi ve ekip çalışmasıyla süreç geliştirme.
- **Süreklilik:** Öneri sistemi, 5S, tedarikçi geliştirme, kıyaslama ve sürekli iyileştirmenin sürdürülmesi.', 3, 'Final çalışma soruları, soru 44', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-45', 'kalite', 'kg-h10', 10, 'yaz', 'original', 'Kaynakları verimli kullanmak, müşteri memnuniyeti ve ilk defada doğru üretmek arasındaki ilişkiyi bir elektrik-elektronik örneğiyle açıklayınız.', '{}', '{}', 'Bir elektronik kartın tasarım, tedarik ve lehimleme süreçleri baştan doğru kurgulandığında (ilk defada doğru üretmek), hurda, yeniden işleme ve zaman kaybı azalır (kaynakların verimli kullanılması). Böylece daha kaliteli ürün daha uygun maliyetle ve daha kısa sürede teslim edilerek müşteri memnuniyeti artırılır.', 3, 'Final çalışma soruları, soru 45', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-46', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Aşağıdakilerden hangisi TKY’nin örgütsel düzeyde doğrudan beklenen sonuçlarından biridir?', '{"choices":["Yeniden işleme maliyetlerinin azalması","Yönetim sorumluluğunun ortadan kalkması","Muayenelerin bütünüyle kaldırılması","Üretim bölümlerinin birbirinden bağımsızlaşması","Çalışanların iyileştirme faaliyetlerinden çıkarılması"]}', '{"index":0}', 'Hatalar kaynağında önlenince yeniden işleme azalır ve **maliyet düşer**; bu, işletmenin içinde doğrudan görülen bir sonuçtur. TKY yönetimin sorumluluğunu ya da muayeneyi ortadan kaldırmaz.', 2, 'Final çalışma soruları, soru 46', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-47', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Bir işletme iyileştirme araçları eğitimi vermiş fakat yöneticiler sürece kaynak ayırmamıştır. Başarıyı en doğrudan sınırlayan faktör hangisidir?', '{"choices":["Üst yönetim desteğinin yetersizliği","Başarılı uygulamaların standartlaştırılması","Müşteri beklentilerinin belirlenmesi","Çalışanlara problem çözme eğitimi verilmesi","Kalite çemberlerinin gönüllülük esası"]}', '{"index":0}', 'Eğitim verilmiş ama kaynak yok: kaynağı ayıracak olan **üst yönetimdir**. Öteki şıklar engel değil, başarıyı destekleyen uygulamalardır.', 2, 'Final çalışma soruları, soru 47', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-48', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Deming’in ilkelerine uygun tedarikçi seçimi aşağıdakilerden hangisidir?', '{"choices":["Satın alma ekibini kalite çalışmalarından çıkarmak","Tedarikçi değişimini sadece kota hedeflerine göre yapmak","Girdi kalitesini üretimden bağımsız ele almak","Fiyatla birlikte kaliteyi ve uzun vadeli süreç güvenilirliğini değerlendirmek","En düşük fiyatı seçip kaliteyi sadece son muayeneye bırakmak"]}', '{"index":3}', 'Deming yalnızca en düşük fiyata bakarak satın almaya karşıdır. Ucuz ama kusurlu girdi üretimde daha pahalıya gelir; bu yüzden fiyat **kalite ve uzun vadeli güvenilirlikle birlikte** değerlendirilir.', 2, 'Final çalışma soruları, soru 48', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-49', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Kalite çemberlerini diğer toplantılardan ayıran temel özellik nedir?', '{"choices":["Yalnızca üst yönetimin kalite politikası hazırlaması","Üretim sonuçlarının sadece son kontrolde ayıklanması","Tedarikçilerin belgelendirme denetimini gerçekleştirmesi","Müşteri şikâyetlerinin sadece satış birimince değerlendirilmesi","Çalışanların gönüllü katılımıyla işlerine ilişkin sorunlara çözüm geliştirmeleri"]}', '{"index":4}', 'Kalite çemberi, çalışanların **gönüllü** olarak toplanıp **kendi işlerindeki** sorunlara çözüm aradığı küçük gruptur.', 2, 'Final çalışma soruları, soru 49', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-50', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Kalite çemberinin yaygın biçimde kurulmasından önce sınırlı ölçekte denenmesi hangi uygulama aşamasına karşılık gelir?', '{"choices":["Son muayene","Pilot plan","Standartlaştırma","Olgunluk","Büyüme"]}', '{"index":1}', 'Yaygınlaştırmadan önce küçük ölçekte denemek **pilot** uygulamadır. Aksayan yanlar burada görülür, düzeltildikten sonra büyüme ve olgunluk aşamalarına geçilir.', 2, 'Final çalışma soruları, soru 50', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-51', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Bir ekip, mevcut test süresini her ay küçük düzenlemelerle kısaltmaktadır. Bu yaklaşım en çok hangi kavramı örnekler?', '{"choices":["İnovasyonda büyük teknolojik hamle","Son muayene","Bilimsel iş bölümü","Kaizen","Tarihsel belgelendirme"]}', '{"index":3}', '**Kaizen**, küçük adımlarla sürekli iyileştirmedir: her ay küçük düzenlemeler tam buna uyar. İnovasyon ise tek seferde büyük bir teknoloji değişimidir.', 2, 'Final çalışma soruları, soru 51', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-52', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Kaizen ve inovasyonun genel karşılaştırmasına göre aşağıdakilerden hangisi Kaizen’e daha yakındır?', '{"choices":["Mevcut sürecin tamamen farklı bir teknolojiyle değiştirilmesi","Bir defalık köklü ürün tasarımı","Mevcut teknolojiyle küçük ve katılımcı iyileştirmeler","Yalnızca bireysel yaratıcılıkla yürütülen teknoloji atılımı","Yeni teknolojiye dayalı büyük ölçekli değişim"]}', '{"index":2}', 'Kaizen **mevcut teknolojiyle, küçük adımlarla ve herkesin katılımıyla** ilerler. Yeni teknoloji, köklü değişim ve bireysel atılım inovasyonun özellikleridir.', 2, 'Final çalışma soruları, soru 52', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-53', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Aşağıdakilerden hangisi Kaizen’in uygulanabilmesinin temel koşullarındandır?', '{"choices":["Bir kez başarı sağlandıktan sonra iyileştirmenin bitirilmesi","Sadece bireysel önerilerin dikkate alınması","Problem çözme yöntemlerinin yalnızca yöneticilere öğretilmesi","Tüm değişikliklerin yeni makine alımıyla yapılması","Mevcut durumun daha iyi hale getirilebileceğinin kabul edilmesi"]}', '{"index":4}', 'Kaizen''in çıkış noktası, **her durumun daha iyi olabileceğini kabul etmektir**. Bunu kabul etmeyen işletme iyileştirilecek bir şey de görmez.', 2, 'Final çalışma soruları, soru 53', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-54', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Juran’ın yaklaşımında bir iyileştirme projesiyle elde edilen başarıyı kalıcı kılmak için ne yapılmalıdır?', '{"choices":["Sonuç alınır alınmaz ölçümleri sonlandırmak","Çözümü yalnızca proje ekibinin bilgisi olarak saklamak","Değişikliği kurumsallaştırmak ve değerlendirme noktaları oluşturmak","Sorun alanını belirlemeden yeni projeye geçmek","Yeni hedef belirlemeden tüm uygulamaları eski haline döndürmek"]}', '{"index":2}', 'Kazanım, değişiklik işletmenin **olağan işleyişine yerleştirilirse** ve belirli aralıklarla ölçülürse korunur. Ölçüm bırakılırsa süreç eski haline dönebilir.', 2, 'Final çalışma soruları, soru 54', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-55', 'kalite', 'kg-h11', 11, 'mcq', 'original', 'Sınırsız iyileşme yaklaşımının ayırt edici hedefi nedir?', '{"choices":["İyileştirmeyi yalnızca müşteri şikâyeti alındığında başlatmak","Mevcut ve olası sınırlamaları belirleyip kaldırarak tüm süreçlerde iyileştirmeyi sürdürmek","Bütün iyileştirme çalışmalarını yeni teknoloji alımına bağlamak","Süreçleri değiştirmeden sadece daha çok ürün üretmek","Tek bir departmandaki standartlaşmayı son hedef kabul etmek"]}', '{"index":1}', 'Sınırsız iyileşmede bir sınıra ulaşmak bitiş sayılmaz: **mevcut ve olası sınırlamalar** bulunup kaldırılır, iyileştirme bütün süreçlerde sürer.', 2, 'Final çalışma soruları, soru 55', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-56', 'kalite', 'kg-h11', 11, 'yaz', 'original', 'TKY’nin örgütsel ve toplumsal sonuçlarına ikişer örnek veriniz.', '{}', '{}', '- **Örgütsel sonuçlar:** Verimlilik ve kâr artışı, maliyetlerin azalması, müşteri memnuniyeti, çalışma hayatının kalitesi, moral, rekabet gücü ve pazar payı artışı (ikisi örnek olarak yeterlidir).
- **Toplumsal sonuçlar:** Toplumda kalite kültürünün gelişmesi ve çevresel kalite anlayışının güçlenmesi.', 3, 'Final çalışma soruları, soru 56', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-57', 'kalite', 'kg-h11', 11, 'yaz', 'original', 'Kalite çemberi oluşturulmuş bir işletmede çalışanlar öneri vermekten çekinmektedir. Deming’in ilkelerinden yararlanarak iki çözüm geliştiriniz.', '{}', '{}', '1. **Korkuyu ortadan kaldırmak:** Çalışanların hata bildirdiklerinde veya öneri verdiklerinde eleştirilmeyecekleri, güvene dayalı bir iletişim ortamı sağlanmalıdır.
2. **Eğitim, liderlik ve kişisel gelişimi desteklemek:** Çalışanlara problem çözme yöntemleri öğretilmeli ve yöneticiler destekleyici liderlik sergilemelidir.

(Ayrıca bölümler arası engellerin kaldırılması da katılımı artırır.)', 3, 'Final çalışma soruları, soru 57', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-58', 'kalite', 'kg-h11', 11, 'yaz', 'original', 'Kaizen ile inovasyonu değişimin büyüklüğü, insan/teknoloji odağı ve iletişim bakımından karşılaştırınız; ikisine de birer EEM örneği veriniz.', '{}', '{}', 'Kaizen küçük adımlarla ve ayrıntılarla iyileştirme yapar, insan merkezlidir, takım çalışmasına ve karşılıklı iletişime dayanır (ör. mevcut kart test süresini her ay küçük fikstür/yazılım ayarlarıyla kısaltmak). İnovasyon büyük hamlelerle köklü değişim yapar, teknoloji merkezlidir, bireysel girişim ağırlıklıdır ve tek yönlü/kapalı bilgi yaklaşımına daha yakındır (ör. mevcut test sistemini tamamen yeni bir otomatik optik muayene teknolojisiyle değiştirmek).', 3, 'Final çalışma soruları, soru 58', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-59', 'kalite', 'kg-h11', 11, 'yaz', 'original', 'Juran’ın iyileştirme sürecinde çözüm uygulanmadan önce ve uygulandıktan sonra yapılacak faaliyetlerden ikişer tanesini açıklayınız.', '{}', '{}', '- **Uygulamadan önce:** İlgilileri iyileşme ihtiyacına ve değişikliğin yapılabilirliğine ikna etmek; önemli projeleri ve sorun alanlarını belirleyip nedenleri analiz ederek çözüm önermek.
- **Uygulandıktan sonra:** Değişime direnci azaltıp başarılı değişiklikleri kurumsallaştırmak; yeni düzeyi korumak için değerlendirme noktaları oluşturmak.', 3, 'Final çalışma soruları, soru 59', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-60', 'kalite', 'kg-h11', 11, 'yaz', 'original', 'Bir üretim hattında her vardiya aynı kalite sorununu farklı biçimde çözmektedir. Kalite çemberleri, PUKÖ ve Kaizen kullanılarak ortak ve sürdürülebilir çözüm nasıl oluşturulabilir?', '{}', '{}', 'Vardiyalardan çalışanlar kalite çemberinde gönüllü olarak bir araya gelip sorunu ve farklı uygulamaları tartışır. PUKÖ döngüsü ile ortak hedef ve ölçütler belirlenir, küçük bir iyileştirme adımı (Kaizen) uygulanıp sonuçları ölçülür. Hedefe ulaşan en iyi yöntem standartlaştırılır ve tüm vardiyalarda aynı biçimde uygulanarak iyileştirme sürekli kılınır.', 3, 'Final çalışma soruları, soru 60', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-61', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Kalite güvencesinin temel amacı aşağıdakilerden hangisidir?', '{"choices":["Kalite gereklerinin karşılanacağına planlı ve sistematik faaliyetlerle güven sağlamak","Müşteri beklentisini ürün tesliminden sonra ilk kez belirlemek","Üretim miktarını tek performans ölçütü kabul etmek","Sadece kusurlu ürünleri son kontrolde ayırmak","Kalite yönetimini yalnızca belgelendirme kuruluşuna bırakmak"]}', '{"index":0}', 'Kalite güvencesi, gereklerin karşılanacağına dair **güven** vermek için yapılan **planlı ve sistematik** faaliyetlerdir. Kusurluyu son kontrolde ayırmak ise muayenedir.', 2, 'Final çalışma soruları, soru 61', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-62', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Bir tedarikçinin kalite sisteminin alıcı gereklerini karşılayacağına ilişkin güven verilmesi hangi kavrama karşılık gelir?', '{"choices":["Örgütsel etkinlik","Sadece son ürün muayenesi","Kuruluş dışı kalite güvencesi","Kuruluş içi kalite güvencesi","Parça başı kalite kontrol"]}', '{"index":2}', 'Güven, kuruluşun dışındaki tarafa, yani **alıcıya** veriliyor: kuruluş **dışı** kalite güvencesi. Güven kuruluşun kendi yönetimine verilseydi kuruluş içi olurdu.', 2, 'Final çalışma soruları, soru 62', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-63', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Bir kartın görsel incelemeyle şartlara uyup uymadığının belirlenmesi ve hatalının ayrılması öncelikle hangi faaliyet kapsamındadır?', '{"choices":["Tedarikçi geliştirme","Kalite sistemi belgelendirmesi","Toplam kalite yönetimi","Muayene","Kaizen"]}', '{"index":3}', 'Ürünün şartlara uyup uymadığına bakıp hatalıyı **ayırmak** muayenedir. Süreç ölçülüp düzeltilseydi kalite kontrol olurdu.', 2, 'Final çalışma soruları, soru 63', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-64', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Lehim hatalarının düzenli ölçülmesi, sınırlar dışına çıkılması halinde süreç ayarlarının düzeltilmesi öncelikle hangi kavramı örnekler?', '{"choices":["Belgelendirme","Sadece muayene","Müşteri odaklı kurumsal yönetimin tamamı","Kalite politikası oluşturma","Kalite kontrol"]}', '{"index":4}', 'Burada yalnızca hatalı ayrılmıyor; sonuç ölçülüyor ve **sürece müdahale ediliyor**: kalite kontrol. Muayene hatalıyı ayırmakla kalır.', 2, 'Final çalışma soruları, soru 64', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-65', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'ISO 9001 belgesi neyi ifade eder?', '{"choices":["Her ürünün aynı teknik tasarıma sahip olması gerektiğini","Belgelendirilen kuruluşun her ürününün kusursuz olduğunu","Ürünlerin gelecekte hiçbir arıza vermeyeceğini","Kuruluşun iyileştirme faaliyetlerine artık ihtiyaç duymadığını","Kalite yönetim sisteminin belirlenen şartlara uygunluğunu"]}', '{"index":4}', 'ISO 9001 **ürünü değil, kalite yönetim sistemini** belgeler. Belge, ürünlerin kusursuz olduğunu ya da hiç arızalanmayacağını söylemez.', 2, 'Final çalışma soruları, soru 65', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-66', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Kalite yönetimi alanındaki temel kavram ve terimleri tanımlayan standart hangisidir?', '{"choices":["ISO 9000","ISO 9004","ISO 19011","Tarihsel ISO 9003 modeli","ISO 9001"]}', '{"index":0}', '**ISO 9000** kavram ve terimleri tanımlar. ISO 9001 şartları, ISO 9004 sürdürülebilir başarı rehberini, ISO 19011 tetkik kılavuzunu içerir.', 2, 'Final çalışma soruları, soru 66', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-67', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Yönetim sistemi tetkiklerine ilişkin kılavuzu ifade eden standart hangisidir?', '{"choices":["Tarihsel ISO 9002 modeli","ISO 9000","ISO 19011","ISO 9001","ISO 9004"]}', '{"index":2}', 'Tetkik, yani denetim kılavuzu **ISO 19011**''dir. ISO 9001 denetimde aranan şartları yazar; denetimin nasıl yapılacağını ISO 19011 anlatır.', 2, 'Final çalışma soruları, soru 67', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-68', 'kalite', 'kg-h12', 12, 'mcq', 'original', '1994’ten 2000 sürümüne geçişte hangi yaklaşım daha fazla öne çıkmıştır?', '{"choices":["Sadece son muayene ve deney ile kaliteyi belirleme","Süreç yaklaşımı, müşteri memnuniyeti ve sürekli iyileştirme","Kalite kayıtlarının tamamen kaldırılması","Tek ölçüt olarak üretim miktarını kabul etme","Tüm kuruluşları eski üç belgelendirme modeline ayırma"]}', '{"index":1}', '1994 sürümünde üç ayrı belgelendirme modeli (ISO 9001, 9002, 9003) vardı. 2000 sürümü bunları tek ISO 9001''de topladı ve **süreç yaklaşımını, müşteri memnuniyetini ve sürekli iyileştirmeyi** öne çıkardı.', 2, 'Final çalışma soruları, soru 68', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-69', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Kalite yönetim sistemi belgelendirme sürecinde doğru sıra hangisidir?', '{"choices":["Sistem kurulmadan belgelendirme – kalite kontrolü kaldırma – denetim","Sistemin kurulması ve uygulanması – denetim – uygunluk halinde belgelendirme – periyodik denetimler","Belgelendirme – sistem kurma – denetim – kayıtların kaldırılması","Periyodik denetim – belge alma – sistemin ilk kez kurulması – ilk denetim","Denetim – belge alma – sistem kurma – müşteri gereklerini belirleme"]}', '{"index":1}', 'Önce sistem **kurulur ve uygulanır**, sonra **denetlenir**, uygunsa **belge** verilir. Belge alındıktan sonra da **periyodik denetimler** sürer.', 2, 'Final çalışma soruları, soru 69', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-70', 'kalite', 'kg-h12', 12, 'mcq', 'original', 'Kalite yönetim sistemi uygulanırken ortaya çıkabilecek güçlüklerden biri hangisidir?', '{"choices":["Müşteri memnuniyetinin yükselmesi","Süreçlerin daha anlaşılır hale gelmesi","Hurda ve yeniden işlemenin azalması","Gereksiz dokümantasyon ve bürokrasinin iş yükünü artırması","Kalite bilincinin artması"]}', '{"index":3}', 'Soru **güçlüğü** istiyor: gereğinden fazla belge ve kırtasiye iş yükünü artırır. Öteki şıklar sistemin yararlarıdır.', 2, 'Final çalışma soruları, soru 70', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-71', 'kalite', 'kg-h12', 12, 'yaz', 'original', 'Muayene, kalite kontrol, kalite güvencesi ve TKY kavramlarını bir elektrikli araç şarj cihazının üretim sürecinden örneklerle ayırınız.', '{}', '{}', '- **Muayene:** Şarj cihazının görsel kontrolü ve son testinin yapılarak hatalı cihazların ayrılması.
- **Kalite kontrol:** Montaj ve lehim hatalarının ölçülüp izlenmesi, gerektiğinde süreç ayarlarının düzeltilmesi.
- **Kalite güvencesi:** Şarj cihazı üretiminde tanımlanmış prosedürler, kayıtlar, tetkik ve hata önleme faaliyetleriyle güven sağlanması.
- **TKY:** Tasarım, satın alma, üretim ve servis birimlerinin tümünün müşteri odaklı ve sürekli iyileştirme anlayışıyla birlikte yönetilmesi.', 3, 'Final çalışma soruları, soru 71', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-72', 'kalite', 'kg-h12', 12, 'yaz', 'original', 'Kuruluş içi ve dışı kalite güvencesini, güven sağlanan taraf bakımından karşılaştırınız.', '{}', '{}', 'Kuruluş içi kalite güvencesi, kuruluşun kendi yönetimine kalite gereklerinin karşılanacağına ilişkin güven verir. Kuruluş dışı kalite güvencesi ise tedarikçinin kalite sisteminin alıcının (müşterinin) gereklerini karşılayacağına ilişkin dış tarafa güven verir.', 3, 'Final çalışma soruları, soru 72', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-73', 'kalite', 'kg-h12', 12, 'yaz', 'original', 'ISO 9000, ISO 9001, ISO 9004 ve ISO 19011’in işlevlerini kısaca açıklayınız.', '{}', '{}', '- **ISO 9000:** Temel kavramları ve terimleri tanımlar.
- **ISO 9001:** Kalite yönetim sisteminin şartlarını belirler (belgelendirme standardıdır).
- **ISO 9004:** Sürdürülebilir başarı ve performans iyileştirmeye yönelik rehberlik sağlar.
- **ISO 19011:** Yönetim sistemi tetkiklerine ilişkin kılavuzu ifade eder.', 3, 'Final çalışma soruları, soru 73', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-74', 'kalite', 'kg-h12', 12, 'yaz', 'original', 'Bir işletme ISO 9001 belgesine sahip olmasına rağmen hatalı ürün üretmektedir. Bu durum belgenin kapsamı açısından nasıl açıklanır?', '{}', '{}', 'ISO 9001 belgesi ürünün kendisini değil, kalite yönetim sisteminin belirlenen şartlara uygunluğunu belgeler. Dolayısıyla belge, her ürünün kusursuz olduğunu veya gelecekte hiç hata oluşmayacağını garanti etmez; ancak periyodik denetimlerde uygunsuzluklar giderilmezse belge askıya alınabilir veya geri çekilebilir.', 3, 'Final çalışma soruları, soru 74', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('kg-75', 'kalite', 'kg-h12', 12, 'yaz', 'original', 'Kalite güvence sisteminin bir işletmede sağlayabileceği üç yararı ve oluşturabileceği iki güçlüğü yazınız; gereksiz bürokrasiyi önlemek için nasıl bir yaklaşım izlenmelidir?', '{}', '{}', '- **Üç yarar:** Müşteri memnuniyeti ve bağlılığı, maliyetlerin ve hurda/yeniden işleme miktarının azalması, verimlilik ve kalite bilincinin artması.
- **İki güçlük:** Gereksiz bürokrasi ve kırtasiye/iş yükü artışı; iletişim maliyetleri ve asıl işin aksaması.
- **Çözüm yaklaşımı:** Süreçler sadeleştirilip anlaşılır şekilde standartlaştırılmalı; prosedür ve talimatlar yalnızca asıl işi destekleyecek ve hata önlemeye hizmet edecek ölçüde tutulmalıdır.', 3, 'Final çalışma soruları, soru 75', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u8-iliski', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-01';
UPDATE questions SET kavram = 'u8-beyin', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-02';
UPDATE questions SET kavram = 'u8-puko', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-03';
UPDATE questions SET kavram = 'u8-iliski', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-04';
UPDATE questions SET kavram = 'u8-matriks', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-05';
UPDATE questions SET kavram = 'u8-matriks', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-06';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-07';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-08';
UPDATE questions SET kavram = 'u8-puko', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-09';
UPDATE questions SET kavram = 'u8-araclar', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-10';
UPDATE questions SET kavram = 'u8-iliski', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-11';
UPDATE questions SET kavram = 'u8-iliski', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-12';
UPDATE questions SET kavram = 'u8-puko', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-13';
UPDATE questions SET kavram = 'u8-matriks', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-14';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-15';
UPDATE questions SET kavram = 'u9-taylor-ford', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-16';
UPDATE questions SET kavram = 'u9-taylor-ford', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-17';
UPDATE questions SET kavram = 'u9-deming', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-18';
UPDATE questions SET kavram = 'u9-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-19';
UPDATE questions SET kavram = 'u9-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-20';
UPDATE questions SET kavram = 'u9-ohno', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-21';
UPDATE questions SET kavram = 'u9-ishikawa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-22';
UPDATE questions SET kavram = 'u9-taylor-ford', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-23';
UPDATE questions SET kavram = 'u9-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-24';
UPDATE questions SET kavram = 'u9-ishikawa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-25';
UPDATE questions SET kavram = 'u9-taylor-ford', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-26';
UPDATE questions SET kavram = 'u9-deming', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-27';
UPDATE questions SET kavram = 'u9-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-28';
UPDATE questions SET kavram = 'u9-ohno', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-29';
UPDATE questions SET kavram = 'u9-taylor-ford', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-30';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-31';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-32';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-33';
UPDATE questions SET kavram = 'u10-gecis', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-34';
UPDATE questions SET kavram = 'u10-gecis', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-35';
UPDATE questions SET kavram = 'u10-gecis', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-36';
UPDATE questions SET kavram = 'u10-ilkdefa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-37';
UPDATE questions SET kavram = 'u10-ilkdefa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-38';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-39';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-40';
UPDATE questions SET kavram = 'u10-ilkeler', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-41';
UPDATE questions SET kavram = 'u10-ilkdefa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-42';
UPDATE questions SET kavram = 'u10-gecis', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-43';
UPDATE questions SET kavram = 'u10-gecis', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-44';
UPDATE questions SET kavram = 'u10-ilkdefa', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-45';
UPDATE questions SET kavram = 'u11-sonuc', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-46';
UPDATE questions SET kavram = 'u11-sonuc', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-47';
UPDATE questions SET kavram = 'u11-deming', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-48';
UPDATE questions SET kavram = 'u11-cember', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-49';
UPDATE questions SET kavram = 'u11-cember', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-50';
UPDATE questions SET kavram = 'u11-kaizen', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-51';
UPDATE questions SET kavram = 'u11-kaizen', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-52';
UPDATE questions SET kavram = 'u11-kaizen', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-53';
UPDATE questions SET kavram = 'u11-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-54';
UPDATE questions SET kavram = 'u11-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-55';
UPDATE questions SET kavram = 'u11-sonuc', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-56';
UPDATE questions SET kavram = 'u11-deming', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-57';
UPDATE questions SET kavram = 'u11-kaizen', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-58';
UPDATE questions SET kavram = 'u11-juran', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-59';
UPDATE questions SET kavram = 'u11-cember', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-60';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-61';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-62';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-63';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-64';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-65';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-66';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-67';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-68';
UPDATE questions SET kavram = 'u12-belge', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-69';
UPDATE questions SET kavram = 'u12-belge', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-70';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-71';
UPDATE questions SET kavram = 'u12-guvence', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-72';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-73';
UPDATE questions SET kavram = 'u12-iso', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-74';
UPDATE questions SET kavram = 'u12-belge', yedek = 0, etiketler = 'calisma' WHERE id = 'kg-75';
