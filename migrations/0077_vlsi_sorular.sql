-- Bu dosya scripts/sorular-sql.ts ile icerik/vlsi/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u1', 'vlsi', 'VLSI Temelleri, Gösterimler ve Tasarım Akışı', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u2', 'vlsi', 'Verilog Temelleri ve Yapısal Tasarım', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u3', 'vlsi', 'Kombinasyonel Tasarım', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u4', 'vlsi', 'Ardışıl Tasarım: Sayıcılar, Yazmaçlar, Bellek', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u5', 'vlsi', 'Testbench, Benzetim ve Araçlar', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u6', 'vlsi', 'Sonlu Durum Makineleri (FSM)', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u7', 'vlsi', 'Bellek ve FIFO', 7, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('vl-u8', 'vlsi', 'ASIC, Yerleşim Planı ve Test', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-moore', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Moore yasası neyin yaklaşık iki yılda bir ikiye katlandığını söyler?', '{"choices":["İşlemcinin saat frekansının","Yongaya sığan transistör sayısının","Silisyum pulun çapının","Besleme geriliminin"]}', '{"index":1}', 'Yasa bir gözlemdir ve transistör **sayısı** içindir. Saat hızı 2000''lerin ortasından beri güç sınırı yüzünden yavaş artıyor.', 1, '1. ünite, VLSI ve Moore yasası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-moore-hesap', 'vlsi', 'vl-u1', 1, 'num', 'derived', 'Bir yonga ailesinde transistör sayısı iki yılda bir ikiye katlanıyor. Bugün 3 milyon transistör varsa 8 yıl sonra kaç milyon transistör olur?

____ milyon', '{"blanks":1}', '{"blanks":[["48"]]}', '8 yılda 8 / 2 = 4 katlanma olur: 3 × 2⁴ = 3 × 16 = **48 milyon**.', 2, '1. ünite, VLSI ve Moore yasası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-dennard', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'İşlemcilerde saat hızını yükseltmek yerine çok çekirdeğe geçilmesinin temel nedeni hangisidir?', '{"choices":["Transistör sayısının artık hiç artmaması","Tek çekirdekli yongaların üretilememesi","Gerilim düşürülemeyince güç yoğunluğunun artması","Verilog''un yüksek frekansı desteklememesi"]}', '{"index":2}', 'Dennard ölçeklemesinde transistör küçülürken gerilim de düşer, güç yoğunluğu değişmezdi. Gerilim daha fazla düşürülemeyince frekansı artırmak yongayı aşırı ısıtmaya başladı.', 2, '1. ünite, VLSI ve Moore yasası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-ppa', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', '32 bitlik paralel toplayıcı yerine, tek bit toplayıcıyla 32 saatte toplayan seri devre kullanılıyor. PPA açısından ne olur?', '{"choices":["Alan büyür, sonuç erken çıkar","Alan küçülür, sonuç geç çıkar","Alan küçülür, sonuç erken çıkar","Alan da gecikme de değişmez"]}', '{"index":1}', 'Aynı donanım 32 kez kullanıldığı için alan ve anlık güç azalır; karşılığında sonuç 32 saat sonra hazır olur. Güç, başarım ve alan birlikte en iyi yapılamaz.', 2, '1. ünite, VLSI ve Moore yasası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-pmos', 'vlsi', 'vl-u1', 1, 'tf', 'derived', 'PMOS transistör, geçidine 0 verildiğinde iletir ve çıkışı beslemeye çeker.', '{}', '{"value":true}', 'NMOS bunun tersidir: geçidi 1 iken iletir ve çıkışı toprağa çeker.', 1, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-ve-transistor', 'vlsi', 'vl-u1', 1, 'num', 'derived', 'Statik CMOS''ta 2 girişli bir VE kapısı en az kaç transistörle kurulur?

____ transistör', '{"blanks":1}', '{"blanks":[["6"]]}', 'CMOS doğal olarak tersleyen kapı üretir. VE DEĞİL 4 transistör, ardındaki DEĞİL 2 transistör: toplam **6**.', 2, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-nor-yapi', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', '2 girişli statik CMOS VEYA DEĞİL (NOR) kapısının transistörleri nasıl bağlıdır?', '{"choices":["NMOS''lar paralel, PMOS''lar seri","NMOS''lar seri, PMOS''lar paralel","Hem NMOS''lar hem PMOS''lar seri","Hem NMOS''lar hem PMOS''lar paralel"]}', '{"index":0}', 'Girişlerden **biri** 1 olunca çıkış 0''a inmelidir, bu yüzden NMOS''lar paraleldir. Yukarı çekme ağı bunun eşleniğidir: PMOS''lar seri.', 2, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-aoi', 'vlsi', 'vl-u1', 1, 'num', 'derived', 'Y = DEĞİL(A·B + C·D) işlevi tek katlı bir statik CMOS kapısıyla (AOI22) kurulursa kaç transistör gerekir?

____ transistör', '{"blanks":1}', '{"blanks":[["8"]]}', 'Birleşik kapıda her giriş bir NMOS ve bir PMOS ister: 4 giriş × 2 = **8**. Aşağıda A-B seri, C-D seri ve bu iki kol paraleldir; yukarıda tam tersi.', 3, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-guc', 'vlsi', 'vl-u1', 1, 'num', 'derived', 'Bir CMOS devrede besleme gerilimi yarıya indirilip saat frekansı iki katına çıkarılıyor. Yeni dinamik güç eskisinin kaç katıdır?

____', '{"blanks":1}', '{"blanks":[["0.5"]]}', 'P = α · C · V² · f. Gerilim karesiyle girer: (1/2)² × 2 = 1/4 × 2 = **0,5**. Frekans iki katına çıktığı halde güç yarıya iner.', 2, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-iletim', 'vlsi', 'vl-u1', 1, 'tf', 'derived', 'İletim kapısında NMOS ile PMOS paralel bağlanır, çünkü biri 0''ı, öbürü 1''i kayıpsız geçirir.', '{}', '{"value":true}', 'NMOS 0''ı güçlü, PMOS 1''i güçlü geçirir. İkisi birlikte açılınca her iki değer de tam gerilimle ulaşır.', 2, '1. ünite, CMOS kapılar ve güç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-litografi', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Üretimde maskedeki desenin ışıkla pul yüzeyindeki fotoreziste aktarılmasına ne denir?', '{"choices":["Oksitleme","Katkılama","Paketleme","Fotolitografi"]}', '{"index":3}', 'Işığa duyarlı rezist maskeden geçen ışıkla pozlanır, banyo edilir ve desen yüzeyde kalır. Aynı döngü her katman için tekrarlanır.', 1, '1. ünite, MOS üretim adımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-maske', 'vlsi', 'vl-u1', 1, 'tf', 'derived', 'Bir yongadaki transistör sayısı iki katına çıkarsa gereken maske sayısı da iki katına çıkar.', '{}', '{"value":false}', 'Maske sayısı **katman** sayısına bağlıdır. Bir maske, o katmandaki bütün şekilleri bir kerede desenler.', 1, '1. ünite, MOS üretim adımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-kesisim', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Maske çiziminde polisilikon şeridi difüzyon şeridini kestiği yerde ne oluşur?', '{"choices":["Bağlantı deliği","MOS transistör","Kısa devre","Metal tel"]}', '{"index":1}', 'Polisilikon geçit, kestiği difüzyonun iki yanı kaynak ve savak olur. Bağlantı için ayrıca bağlantı deliği çizilmesi gerekir.', 2, '1. ünite, MOS üretim adımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-hizali', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Kendinden hizalı geçit yönteminde kaynak ve savağın geçidin tam kenarında başlamasını ne sağlar?', '{"choices":["Kanalın iki ayrı maskeyle çizilmesi","Oksidin katkılamadan sonra büyütülmesi","Katkılama yapılırken kanalı geçidin örtmesi","Metal katmanın en önce kaplanması"]}', '{"index":2}', 'Önce geçit oluşturulur, sonra katkılanır. Geçit altındaki kanalı kapattığı için ayrı bir hizalama gerekmez.', 3, '1. ünite, MOS üretim adımları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-sentez-yon', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Y diyagramında mantık sentezi hangi gösterimden hangisine geçiştir?', '{"choices":["Davranışsaldan yapısala","Yapısaldan fiziksele","Fizikselden yapısala","Fizikselden davranışsala"]}', '{"index":0}', 'RTL kod davranıştır, sentezin çıktısı olan bağlantı listesi yapıdır. Yapıdan fiziksele geçişi yerleştirme ve yönlendirme yapar.', 2, '1. ünite, Tasarım gösterimleri ve Y diyagramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-netlist-gosterim', 'vlsi', 'vl-u1', 1, 'tf', 'derived', 'Kapıların bağlantı listesi (netlist), devrenin fiziksel gösterimidir.', '{}', '{"value":false}', 'Bağlantı listesi hangi kapının hangisine bağlı olduğunu söyler, yongada nerede durduğunu söylemez: **yapısal** gösterimdir.', 1, '1. ünite, Tasarım gösterimleri ve Y diyagramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-fiziksel-degil', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Hangisi davranışsal gösterime örnektir?', '{"choices":["Metal katmanın çokgenleri","Standart hücrelerin yerleşimi","Kapıların bağlantı listesi","Bir Boole denklemi"]}', '{"index":3}', 'Boole denklemi ne hesaplandığını söyler, hangi kapıların nasıl bağlandığını söylemez. Çokgenler ve yerleşim fiziksel, bağlantı listesi yapısaldır.', 2, '1. ünite, Tasarım gösterimleri ve Y diyagramı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-duzenlilik', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Az sayıda farklı parça tasarlayıp aynı parçayı defalarca kullanmak hangi ilkedir?', '{"choices":["Yerellik","Düzenlilik","Modülerlik","Gözlenebilirlik"]}', '{"index":1}', '**Düzenlilik** tasarım ve sınama emeğini azaltır. Modülerlik arayüzün açık olması, yerellik ayrıntının ve bağlantıların parça içinde kalmasıdır.', 2, '1. ünite, Hiyerarşik tasarım ilkeleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-kopya', 'vlsi', 'vl-u1', 1, 'tf', 'derived', 'Bir modül iki kez örneklenirse yongada tek kopyası bulunur ve iki örnek onu sırayla kullanır.', '{}', '{"value":false}', 'Her örnek silisyumda ayrı bir donanımdır ve hepsi aynı anda çalışır. Yazılımdaki işlev çağrısından farkı budur.', 2, '1. ünite, Hiyerarşik tasarım ilkeleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-asagidan', 'vlsi', 'vl-u1', 1, 'fill', 'derived', 'Hazır ve sınanmış küçük blokları birleştirerek büyüğünü kurmaya ____ yukarı tasarım denir.', '{"blanks":1}', '{"blanks":[["aşağıdan"]]}', 'Tersi yukarıdan aşağı tasarımdır: önce sistem bölünür, en son küçük bloklar yazılır. Gerçek projede ikisi birlikte kullanılır.', 1, '1. ünite, Hiyerarşik tasarım ilkeleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-akis-sira', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'ASIC akışında doğru sıra hangisidir?', '{"choices":["Sentez, RTL, benzetim, yönlendirme","RTL, yönlendirme, sentez, benzetim","RTL, benzetim, sentez, yönlendirme","Benzetim, yönlendirme, RTL, sentez"]}', '{"index":2}', 'Önce kod yazılır, işlevi benzetimle sınanır, sentezle kapılara çevrilir, sonra yerleştirilip yönlendirilir. En sonda çizim fabrikaya gönderilir.', 2, '1. ünite, ASIC tasarım akışı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-arka-uc', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Hangisi arka uç (back end) işidir?', '{"choices":["Saat ağacının kurulması","RTL kodun yazılması","Testbench''in yazılması","Mimarinin belirlenmesi"]}', '{"index":0}', 'Ön uç sentezle biter ve devrenin ne yaptığıyla ilgilenir. Yerleşim planı, saat ağacı ve yönlendirme gibi fiziksel işler arka uçtur.', 2, '1. ünite, ASIC tasarım akışı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-tapeout', 'vlsi', 'vl-u1', 1, 'fill', 'derived', 'Bitmiş çizimin GDSII dosyası olarak fabrikaya gönderilmesine İngilizce ____ denir.', '{"blanks":1}', '{"blanks":[["tape-out","tapeout","tape out"]]}', '**Tape-out** sonrası hatanın düzeltilmesi yeni maske demektir; bütün denetimler bundan önce bitirilir.', 1, '1. ünite, ASIC tasarım akışı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-esleme', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Sentezin hangi adımında sadeleştirilmiş Boole ifadeleri kitaplıktaki gerçek hücrelerle karşılanır?', '{"choices":["Çeviri","Eniyileme","Kural denetimi","Teknoloji eşleme"]}', '{"index":3}', 'Sıra: RTL genel kapılara çevrilir, ifadeler sadeleştirilir, sonra **teknoloji eşleme** ile standart hücreler seçilir.', 3, '1. ünite, ASIC tasarım akışı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-1-benzetim-turu', 'vlsi', 'vl-u1', 1, 'mcq', 'derived', 'Tellerin direnç ve sığasından gelen gecikmeleri de hesaba katan benzetim hangisidir?', '{"choices":["RTL benzetimi","Kapı düzeyi benzetim","Yerleşim sonrası benzetim","Davranışsal benzetim"]}', '{"index":2}', 'Tel uzunlukları ancak yönlendirmeden sonra bellidir. RTL benzetiminde gecikme yoktur, kapı düzeyinde yalnız hücre gecikmeleri vardır.', 2, '1. ünite, ASIC tasarım akışı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-endmodule', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Verilog''da bir modülün tanımı hangi satırla biter?', '{"choices":["`end module;`","`endmodule`","`end;`","`end architecture;`"]}', '{"index":1}', '`endmodule` tek sözcüktür ve noktalı virgül almaz. Sınav kâğıtlarında basılan `end module` derlenmez.', 1, '2. ünite, Modül, port ve soyutlama düzeyi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-harf', 'vlsi', 'vl-u2', 2, 'tf', 'derived', 'Verilog''da `Sayac` ile `sayac` iki ayrı addır.', '{}', '{"value":true}', 'Verilog büyük küçük harfe duyarlıdır; VHDL değildir. VHDL''den geçenlerin en sık derleme hatalarından biri budur.', 1, '2. ünite, Modül, port ve soyutlama düzeyi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-port-bit', 'vlsi', 'vl-u2', 2, 'num', 'derived', 'Bu modülün dışarıyla toplam kaç bitlik bağlantısı vardır?

```
module m (input clk, input [7:0] a, b, output [8:0] s);
```

____ bit', '{"blanks":1}', '{"blanks":[["26"]]}', '`[7:0]` hem a hem b için geçerlidir: 1 + 8 + 8 + 9 = **26**.', 1, '2. ünite, Modül, port ve soyutlama düzeyi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-reg-kural', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Bir sinyalin `reg` bildirilmesi ne zaman zorunludur?', '{"choices":["Saatle değişiyorsa","Birden çok bit genişliğindeyse","always ya da initial içinde atanıyorsa","Modülün çıkışına bağlıysa"]}', '{"index":2}', 'Ölçüt atamanın **yeridir**, flip-flop olup olmaması değil. `always @(*)` içinde atanan reg kombinasyonel mantığa dönüşür.', 1, '2. ünite, wire, reg ve dört değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-output-reg', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Bu kod neden derlenmez?

```
module tut (input clk, d, output q);
    always @(posedge clk) q <= d;
endmodule
```

', '{"choices":["Port listesinde iki giriş birlikte yazılamaz","Tek satırlık always için begin gerekir","posedge yalnız asenkron resette kullanılır","q, always içinde atanıyor ama reg değil"]}', '{"index":3}', 'Çıkış portu yazılmazsa wire sayılır. Doğrusu `output reg q`.', 2, '2. ünite, wire, reg ve dört değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-baslangic', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Hiç değer almamış bir reg ile hiçbir yere bağlanmamış bir wire, benzetimde sırasıyla hangi değeri gösterir?', '{"choices":["0 ve z","x ve z","z ve x","x ve 0"]}', '{"index":1}', 'reg bilinmeyen (**x**) başlar. wire değer tutmaz; süreni yoksa yüksek empedans (**z**) görünür.', 2, '2. ünite, wire, reg ve dört değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-x-ve', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'a = 1''b0 ve b = 1''bx iken `a & b` ile `a | b` sırasıyla kaçtır?', '{"choices":["x ve x","0 ve 1","x ve 0","0 ve x"]}', '{"index":3}', '0 ile VE her zaman 0''dır, x''in ne olduğu önemsizdir. 0 ile VEYA sonucu b''ye bağlıdır, b bilinmediği için **x**.', 3, '2. ünite, wire, reg ve dört değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-gizli-tel', 'vlsi', 'vl-u2', 2, 'tf', 'derived', 'Bir kapının bağlantısına bildirilmemiş bir ad yazılırsa Verilog bunu her zaman hata sayar.', '{}', '{"value":false}', 'Varsayılan davranış o adı 1 bitlik gizli bir wire saymaktır. Yazım hatası sessizce kopuk bir tele dönüşür.', 2, '2. ünite, wire, reg ve dört değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s2a', 'vlsi', 'vl-u2', 2, 'num', 'original', 'Aşağıdaki Sayıların 10''lu sistemdeki değerini yazınız.

`12''b00_00_10_00` = ____

`8''hba` = ____

`9''o31_` = ____

`15''d15` = ____', '{"blanks":4}', '{"blanks":[["8"],["186"],["25"],["15"]]}', 'Alt çizgiler atılır. 1000 ikilik = **8**. ba onaltılık = 11·16 + 10 = **186**. 31 sekizlik = 3·8 + 1 = **25**. d zaten onluktur ve 15, 15 bite sığar: **15**.', 1, 'Final, 10.01.2023, soru 2a (8 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s3a', 'vlsi', 'vl-u2', 2, 'num', 'original', 'Aşağıdaki Sayıların 10''lu sistemdeki değerlerini yazınız.

`12''b00_00_10_01` = ____

`8''hba` = ____

`9''o31_` = ____

`15''d15` = ____

`3''b11_` = ____

`2''d15` = ____', '{"blanks":6}', '{"blanks":[["9"],["186"],["25"],["15"],["3"],["3"]]}', '1001 = **9**; ba = **186**; 31 sekizlik = **25**; **15**; 11 ikilik, sola sıfırla 011 = **3**.

Tuzak sonuncusudur: 15 = 1111 iki bite sığmaz, üst bitler atılır ve 11 = **3** kalır.', 2, 'Vize, Kasım 2024, soru 3a (10 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-tasma', 'vlsi', 'vl-u2', 2, 'num', 'derived', '`4''d20` sabitinin onluk değeri kaçtır?

____', '{"blanks":1}', '{"blanks":[["4"]]}', '20 = 10100, beş bit. Dört bite sığmaz, en üst bit atılır: 0100 = **4**. Kısa yol: 20 mod 16.', 2, '2. ünite, Sayı sabitleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-altcizgi', 'vlsi', 'vl-u2', 2, 'tf', 'derived', '`16''hAB_CD` ile `16''hABCD` aynı değerdir.', '{}', '{"value":true}', 'Alt çizgi yalnızca okumayı kolaylaştırır.', 1, '2. ünite, Sayı sabitleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-isaretli-sabit', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Kasım 2024 vizesinde basılan `8''s50` yazımı derlenmez. Neden?', '{"choices":["8 bite 50 sayısı sığmadığı için","s harfinden sonra taban harfi gelmediği için","İşaretli sayılar Verilog''da olmadığı için","Tırnak işaretinden önce boşluk gerektiği için"]}', '{"index":1}', '`s` işaretli demektir, taban değildir. Ardından taban harfi gelmelidir: `8''sd50`. Sorudaki yazım `8''d50` yerine yapılmış bir dizgi hatasıdır.', 3, '2. ünite, Sayı sabitleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-ve-farki', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'a = 4''b1100 ve b = 4''b0011 iken `a & b` ve `a && b` sırasıyla nedir?', '{"choices":["0000 ve 0","1111 ve 1","0000 ve 1","1111 ve 0"]}', '{"index":2}', '`&` bit bit çalışır, ortak 1 yoktur: 0000. `&&` her tarafı bütün olarak değerlendirir; ikisi de sıfırdan farklı olduğu için 1.', 2, '2. ünite, Operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-cogaltma', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'x = 2''b01 iken `{x, {3{1''b1}}, x[0]}` kaçtır?', '{"choices":["6''b011111","6''b010111","6''b111011","5''b01111"]}', '{"index":0}', 'Soldan sağa: x = 01, üç tane 1 = 111, x[0] = 1. Yan yana 01 111 1 = **011111**, altı bit.', 2, '2. ünite, Operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-indirgeme', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', '8 bitlik `d` içindeki birlerin sayısı tek ise 1 veren en kısa ifade hangisidir?', '{"choices":["`&d`","`|d`","`!d`","`^d`"]}', '{"index":3}', 'İndirgeme XOR''u bütün bitleri birbiriyle XOR''lar: eşlik biti. `&d` hepsi 1 mi, `|d` en az biri 1 mi diye bakar.', 2, '2. ünite, Operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-isaret-genislet', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'İkinin tümleyeniyle yazılmış 4 bitlik `a` sayısını 8 bite çıkaran ifade hangisidir?', '{"choices":["`{4''b0000, a}`","`{{4{a[3]}}, a}`","`{a, 4''b0000}`","`{4{a[3]}, a}`"]}', '{"index":1}', 'İşaret biti a[3] dört kez başa eklenir. Başa sıfır eklemek eksi sayıları bozar; son seçenekte ise çoğaltmanın dış süslü parantezi eksiktir ve derlenmez.', 3, '2. ünite, Operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-uclu-esit', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'q = 1''bx iken `q == 1''b1` ve `q === 1''b1` sırasıyla ne verir?', '{"choices":["x ve 0","0 ve 0","0 ve x","x ve 1"]}', '{"index":0}', '`==` bilinmeyen değerle karşılaştırınca **x** döner. `===` dört değeri birebir karşılaştırır; x, 1 ile aynı değildir: **0**.', 3, '2. ünite, Operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-ilk-port', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', '`nand g1 (p, q, r);` satırında kapının çıkışı hangisidir?', '{"choices":["g1","r","p","q"]}', '{"index":2}', 'Hazır kapılarda ilk port her zaman çıkıştır. g1 örneğin adıdır.', 1, '2. ünite, Kapı düzeyinde yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-kapi-oku', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'Bu kapılar hangi işlevi kurar?

```
not  n1 (sn, s);
and  a1 (t1, a, sn);
and  a2 (t2, b, s);
or   o1 (y, t1, t2);
```

', '{"choices":["Yarım toplayıcı","2:1 çoklayıcı","2''den 4''e kod çözücü","Eşlik üreteci"]}', '{"index":1}', 'y = a·s'' + b·s. s = 0 iken a, s = 1 iken b geçer: kapı düzeyinde **2:1 çoklayıcı** (1 DEĞİL, 2 VE, 1 VEYA).', 2, '2. ünite, Kapı düzeyinde yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-lojik', 'vlsi', 'vl-u2', 2, 'yaz', 'derived', 'Giriş olarak A ve B sinyallerini alan, çıkış olarak Y = (A AND B) OR (NOT A) işlemini gerçekleştiren bir modül yaz.', '{}', '{}', '

```
module mantik (input A, B, output Y);
    assign Y = (A & B) | ~A;
endmodule
```


Doğruluk tablosu: A = 0 iken Y = 1; A = 1 iken Y = B. Demek ki ifade `~A | B` ile aynıdır ve tek VEYA kapısıyla kurulabilir.

Kapı düzeyinde istenirse:

```
module mantik_kapi (input A, B, output Y);
    wire ve, na;
    and g1 (ve, A, B);
    not g2 (na, A);
    or  g3 (Y, ve, na);
endmodule
```

', 1, 'Vize çalışma notları · Kapı düzeyinde yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s1', 'vlsi', 'vl-u2', 2, 'yaz', 'original', 'Aşağıda verilog dilinde yazılmış S1 modülüne ait devre şemasını çiziniz.

```
module vlsi (input d, input clk, input rstn, output q);
end module

module S1(input d, input clk, input rstn, output q, output supply);
  wire [3:0] q_net;
  vlsi u0(.d(d),        .clk(clk), .rstn(rstn), .q(q_net[0]));
  vlsi u1(.d(q_net[0]), .clk(clk), .rstn(rstn), .q(supply));
  vlsi u2(.d(q_net[1]), .clk(clk), .rstn(rstn), .q(supply));
  vlsi u3(.d(q_net[2]), .clk(clk), .rstn(rstn), .q(q));
  vlsi u4(.d(q_net[3]), .clk(clk), .rstn(rstn), .q(q_net[1]));
end module
```

', '{}', '{}', '[[G-S2-1]]

Yöntem: her örnek bir kutu, her tel adı için "kim sürüyor, kim okuyor?".

- d → u0 → q_net[0] → u1 → supply
- q_net[3] → u4 → q_net[1] → u2 → supply
- q_net[2] → u3 → q
- clk ve rstn beş kutuya da gider.

Şemada ayrıca belirtmen gereken iki sorun var:

- **q_net[2] ve q_net[3]''ü süren yok.** Bu teller boştadır (z); q ve q_net[1] bu yüzden reset bitince anlamlı bir değer almaz.
- **supply''ı iki çıkış birden sürüyor** (u1 ve u2). Farklı değer verirlerse benzetimde x olur, gerçek yongada kısa devre akımı akar.

Not: `end module` kâğıtta böyle basılmıştır, doğrusu `endmodule`''dür. vlsi modülünün içi boş verildiği için şemaya yalnız adı ve portları çizilir.', 3, 'Vize, Kasım 2024, soru 1 (25 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s4', 'vlsi', 'vl-u2', 2, 'yaz', 'original', 'Aşağıda verilog dilinde yazılmış aşağıdaki modüle ait devre şemasını çiziniz.

```
module soru4 (clock, clear, result);
  input clear;  input clock;  inout [3:0] result;
  wire [3:0] last;  wire [3:0] present;
  Modul2 u1 (.data(result), .q(last), .clock(clock), .aset(clear));
  Modul2 u2 (.data(last), .q(present), .clock(clock), .aset(clear));
  Modul1 u3 (.dataa(present), .datab(last), .result(result));
endmodule
```

', '{}', '{}', '[[G-S2-2]]

- **last**: u1''in q çıkışı sürer; u2''nin data girişi ve u3''ün datab girişi okur.
- **present**: u2''nin q çıkışı sürer; u3''ün dataa girişi okur.
- **result**: u3 sürer; hem dışarı çıkar hem u1''in data girişine **geri döner**.
- clock ve clear, u1 ile u2''ye gider; u3''e gitmez, yani u3 kombinasyoneldir.

Kodda Modul1 ve Modul2''nin içi verilmiyor. Port adlarından Modul2''nin 4 bitlik yazmaç (aset: asenkron kurma), Modul1''in toplayıcı olduğu anlaşılır. Öyleyse devre her saatte son iki değerin toplamını (mod 16) üretir. aset yazmaçlara 0001 yüklüyorsa çıkış Fibonacci dizisi gibi ilerler (2, 3, 5, 8, 13); bütün bitleri 1 yapıyorsa 14, 14, 13, 11, 8 diye gider. result kodda `inout` tanımlıdır; şemada iki yönlü port olarak çizilir.

Bütün veri hatları 4 bittir; şemada tellerin üstüne eğik çizgi ve 4 yazılır.', 3, 'Final, 10.01.2023, soru 4 (20 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-nokta', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', '`topla u5 (.a(x), .s(y));` satırında `x` nedir?', '{"choices":["topla modülünün bir portu","Örneğin adı","topla modülünün iç teli","Örneği kuran modülün bir teli"]}', '{"index":3}', 'Noktadan sonraki ad alt modülün **portu**, parantez içi üst modülün **telidir**.', 1, '2. ünite, Yapısal kod ve şema çizme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-iki-suren', 'vlsi', 'vl-u2', 2, 'mcq', 'derived', 'İki flip-flop''un çıkışı aynı wire''a bağlı; biri 0, öbürü 1 sürüyor. Benzetimde tel hangi değeri gösterir?', '{"choices":["0","1","x","z"]}', '{"index":2}', 'İki güçlü süren çakışır, sonuç bilinmez: **x**. Biri z sürseydi öbürünün değeri geçerli olurdu.', 2, '2. ünite, Yapısal kod ve şema çizme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-alt-cikis', 'vlsi', 'vl-u2', 2, 'tf', 'derived', 'Bir alt modülün çıkış portu, üst modülde `reg` bildirilmiş bir sinyale bağlanabilir.', '{}', '{"value":false}', 'Alt modülün çıkışı teli sürekli sürer, bu yüzden **wire** gerekir. Alt modülün **girişine** ise reg bağlanabilir; testbench''ler bunu yapar.', 2, '2. ünite, Yapısal kod ve şema çizme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-2-zincir', 'vlsi', 'vl-u2', 2, 'num', 'derived', '`yaz1` tek bitlik bir D flip-flop''tur. a girişindeki bir değişiklik y''ye kaç saat kenarı sonra ulaşır?

```
wire p, r;
yaz1 u2 (.clk(clk), .d(r), .q(y));
yaz1 u0 (.clk(clk), .d(a), .q(p));
yaz1 u1 (.clk(clk), .d(p), .q(r));
```

____ kenar', '{"blanks":1}', '{"blanks":[["3"]]}', 'Satırların sırası önemsizdir, telleri izle: a → u0 → p → u1 → r → u2 → y. Üç flip-flop, **3** kenar.', 2, '2. ünite, Yapısal kod ve şema çizme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-mux-ifade', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', 'sel = 0 iken a''yı, sel = 1 iken b''yi seçen satır hangisidir?', '{"choices":["`assign y = sel ? a : b;`","`assign y = sel ? b : a;`","`assign y = a ? sel : b;`","`assign y = sel : b ? a;`"]}', '{"index":1}', 'Koşul doğruysa soru işaretinden hemen sonraki değer seçilir: sel = 1 → b.', 1, '3. ünite, assign ve çoklayıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-secme-biti', 'vlsi', 'vl-u3', 3, 'num', 'derived', '16:1 çoklayıcının kaç seçme biti vardır?

____ bit', '{"blanks":1}', '{"blanks":[["4"]]}', '2⁴ = 16, yani **4** seçme biti.', 1, '3. ünite, assign ve çoklayıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-mux-islev', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', '4:1 çoklayıcının seçme girişleri {A, B}, veri girişleri sırayla d0 = 0, d1 = 1, d2 = 1, d3 = 0. Çıkış hangi işlevdir?', '{"choices":["VE","VEYA","XOR","XNOR"]}', '{"index":2}', 'Çoklayıcı doğruluk tablosu gibi okunur: AB = 01 ve 10 iken 1, 00 ve 11 iken 0. Bu **XOR**''dur.', 3, '3. ünite, assign ve çoklayıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-assign-sira', 'vlsi', 'vl-u3', 3, 'tf', 'derived', 'Bir modüldeki iki `assign` satırının yeri değiştirilirse devre değişmez.', '{}', '{"value":true}', 'Her `assign` sürekli var olan bir devredir, sırayla çalıştırılan bir komut değildir.', 2, '3. ünite, assign ve çoklayıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-yildiz', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', '`always @(*)` içindeki yıldız ne işe yarar?', '{"choices":["Bloğu her saat kenarında çalıştırır","Bloğu yalnız bir kez çalıştırır","Blokta okunan her sinyali listeye ekler","Bloktaki regleri flip-flop yapar"]}', '{"index":2}', 'Okunan sinyallerden biri değişince blok yeniden çalışır. Listeyi elle yazıp birini unutma tehlikesi kalkar.', 1, '3. ünite, always @(*), if ve case', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-case-10', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', 'sel iki bitlidir ve 2''b10 değerini alır. y ne olur?

```
case (sel)
    00:      y = a;
    01:      y = b;
    10:      y = c;
    11:      y = d;
    default: y = 1''b0;
endcase
```

', '{"choices":["0 olur","a olur","c olur","b olur"]}', '{"index":0}', 'Tabansız `10` onluk ondur; sel = 2 hiçbir dalla eşleşmez ve `default` çalışır. Doğrusu `2''b10`.', 2, '3. ünite, always @(*), if ve case', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-oncelik', 'vlsi', 'vl-u3', 3, 'num', 'derived', 'istek = 4''b0110 iken no kaçtır?

```
if      (istek[3]) no = 3;
else if (istek[2]) no = 2;
else if (istek[1]) no = 1;
else               no = 0;
```

____', '{"blanks":1}', '{"blanks":[["2"]]}', 'İlk doğru koşul kazanır. istek[3] = 0, istek[2] = 1: no = **2**. istek[1] de 1''dir ama sırası gelmez.', 2, '3. ünite, always @(*), if ve case', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-mux4', 'vlsi', 'vl-u3', 3, 'yaz', 'derived', '4 bitlik dört girişi (d0, d1, d2, d3) ve 2 bitlik seçme girişi olan 4:1 çoklayıcıyı `case` ile yaz.', '{}', '{}', '

```
module mux4_4bit (
    input      [3:0] d0, d1, d2, d3,
    input      [1:0] sel,
    output reg [3:0] y
);
    always @(*)
        case (sel)
            2''b00:   y = d0;
            2''b01:   y = d1;
            2''b10:   y = d2;
            2''b11:   y = d3;
            default: y = 4''b0000;
        endcase
endmodule
```


Denetle: y `reg` mi, atama `=` mi, seçenekler `2''b` ile mi yazıldı, `endcase` var mı?', 2, 'Vize çalışma notları · always @(*), if ve case', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-latch-tanim', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', 'Kombinasyonel bir always bloğunda bir çıkışa bazı yollarda değer verilmezse sentezde ne oluşur?', '{"choices":["Bir flip-flop","Bir latch","Bir çoklayıcı daha","Derleme hatası"]}', '{"index":1}', 'reg eski değerini korumak zorundadır; saat olmadığı için bunu yapan eleman seviye tetiklemeli **latch**''tir. Araç yalnızca uyarı verir.', 1, '3. ünite, İstenmeyen latch', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-latch-default', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', 'Bu blokta hangi çıkış için latch oluşur?

```
always @(*)
    case (s)
        2''b00:   begin p = 1; r = 0; end
        2''b01:   begin p = 0; r = 1; end
        default: p = 0;
    endcase
```

', '{"choices":["Yalnız p","Hem p hem r","Hiçbiri, default var","Yalnız r"]}', '{"index":3}', 'p her dalda değer alıyor. r, `default` dalında atanmıyor: **r** için latch oluşur. `default` yazmak tek başına yetmez.', 3, '3. ünite, İstenmeyen latch', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-else-saatli', 'vlsi', 'vl-u3', 3, 'tf', 'derived', '`always @(posedge clk) if (en) q <= d;` satırında else yazılmadığı için latch oluşur.', '{}', '{"value":false}', 'Blok saatlidir; değeri tutan eleman flip-flop''tur. Eksik else burada yazma izni anlamına gelir ve doğrudur.', 2, '3. ünite, İstenmeyen latch', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-latch-duzelt', 'vlsi', 'vl-u3', 3, 'yaz', 'derived', 'Bu bloktaki latch''i, case dallarına dokunmadan gider.

```
always @(*)
    case (kod)
        2''d1: y = a;
        2''d2: y = b;
    endcase
```

', '{}', '{}', 'case''den önce varsayılan değer ver:

```
always @(*) begin
    y = 1''b0;
    case (kod)
        2''d1: y = a;
        2''d2: y = b;
    endcase
end
```


İki satır olduğu için `begin` ve `end` gerekir. kod 0 ya da 3 iken y artık eski değeri değil 0''ı alır. Hangi varsayılanın doğru olduğu tasarıma bağlıdır.', 2, '3. ünite, İstenmeyen latch', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s1a', 'vlsi', 'vl-u3', 3, 'yaz', 'original', '4-bit''lik iki sayıyı (A ve B) toplayan ve elde oluşursa C çıkışını 1 yapan bir toplayıcı devreyi (topla4) verilog dilinde yazınız.', '{}', '{}', '

```
module topla4 (
    input  [3:0] A, B,
    input        cin,        // b şıkkında gerekecek
    output [3:0] S,
    output       C
);
    assign {C, S} = A + B + cin;
endmodule
```


Sol taraf 5 bit olduğu için toplama 5 bitte yapılır ve elde C''ye düşer. `assign S = A + B;` yazılsaydı elde kaybolurdu.

Soru a şıkkında elde girişi istemiyor. Yine de baştan eklemek b şıkkını kolaylaştırır; yalnız a yazılacaksa `cin` çıkarılıp `assign {C, S} = A + B;` yeterlidir.

Sınama: A = 9, B = 8 → toplam 17 = 1 0001, yani C = 1, S = 0001.', 2, 'Final, 10.01.2023, soru 1a', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s1b', 'vlsi', 'vl-u3', 3, 'yaz', 'original', 'topla4 modülünü kullanarak 8-bit tam toplayıcı devreyi (topla8) verilog dilinde yazınız.', '{}', '{}', 'topla4 (elde girişli):

```
module topla4 (input [3:0] A, B, input cin, output [3:0] S, output C);
    assign {C, S} = A + B + cin;
endmodule
```


topla8, iki topla4 örneğidir; düşük parçanın eldesi yüksek parçaya girer:

```
module topla8 (input [7:0] A, B, input cin, output [7:0] S, output C);
    wire ara;
    topla4 u0 (.A(A[3:0]), .B(B[3:0]), .cin(cin), .S(S[3:0]), .C(ara));
    topla4 u1 (.A(A[7:4]), .B(B[7:4]), .cin(ara), .S(S[7:4]), .C(C));
endmodule
```



"Tam toplayıcı" dendiği için elde girişi vardır. Üç yerde puan kaybedilir: `ara` telini bildirmemek, bit dilimlerini ters yazmak ve `+` kullanıp topla4''ü hiç örneklememek.

Sınama: A = 8''hFF, B = 8''h01, cin = 0 → S = 00, C = 1. Elde iki parçadan da geçer.', 3, 'Final, 10.01.2023, soru 1b (a ile birlikte 25 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-elde-bit', 'vlsi', 'vl-u3', 3, 'num', 'derived', '8 bitlik iki işaretsiz sayının toplamını hiç kaybetmeden tutmak için kaç bit gerekir?

____ bit', '{"blanks":1}', '{"blanks":[["9"]]}', '255 + 255 = 510 < 512 = 2⁹. n bitlik toplam n + 1 bit ister.', 1, '3. ünite, Toplayıcılar ve elde', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-dalgali', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', 'Elde dalgalı toplayıcının bit sayısı iki katına çıkarılırsa en uzun gecikmesi yaklaşık nasıl değişir?', '{"choices":["Değişmez","Yarıya iner","Karesi kadar artar","İki katına çıkar"]}', '{"index":3}', 'Elde bütün bitlerden sırayla geçer; gecikme bit sayısıyla doğru orantılıdır. Elde öngörülü toplayıcı bunu alan harcayarak kısaltır.', 2, '3. ünite, Toplayıcılar ve elde', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-isaretli-tasma', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', '4 bitlik işaretli sayılarla 0111 + 0001 toplanıyor. Elde biti ve taşma için ne söylenir?', '{"choices":["Elde 1, taşma var","Elde 0, taşma var","Elde 1, taşma yok","Elde 0, taşma yok"]}', '{"index":1}', '7 + 1 = 8, ama 1000 işaretli okunursa −8''dir. İki artı sayının toplamı eksi çıktı: **taşma var**, elde ise 0. İşaretli toplamada elde taşmayı göstermez.', 3, '3. ünite, Toplayıcılar ve elde', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-topla-cikar', 'vlsi', 'vl-u3', 3, 'yaz', 'derived', '4 bitlik a ve b alıp `mod` = 0 iken a + b, `mod` = 1 iken a − b üreten tek modül yaz. Sonuç 5 bit olsun.', '{}', '{}', '

```
module topla_cikar (input [3:0] a, b, input mod, output [4:0] s);
    assign s = mod ? a - b : a + b;
endmodule
```


a = 3, b = 5, mod = 1 için s = 11110. Alt dört bit 1110 = −2''nin ikinin tümleyeni, en üst bit borçtur.

Donanımı tek toplayıcıya indirmek için b''nin tümleyenini alıp 1 ekle:

```
module topla_cikar_tek (input [3:0] a, b, input mod, output [3:0] s, output c);
    assign {c, s} = a + (b ^ {4{mod}}) + mod;
endmodule
```


XOR, mod = 1 iken b''yi tersler; elde girişinden gelen 1 ikinin tümleyenini tamamlar. Burada c çıkarmada **borç yok** anlamına gelir (tersidir).', 2, 'Vize çalışma notları · Toplayıcılar ve elde', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-kars2', 'vlsi', 'vl-u3', 3, 'yaz', 'derived', '2 bitlik bir karşılaştırıcı devresi tasarla. Devre iki adet 2 bitlik giriş (A ve B) alsın; A büyükse, küçükse ya da eşitse uygun çıkışı versin.', '{}', '{}', '

```
module kars2 (input [1:0] A, B, output buyuk, kucuk, esit);
    assign buyuk = (A > B);
    assign kucuk = (A < B);
    assign esit  = (A == B);
endmodule
```


Çalışma notundaki çözüm aynı işi `always @(*)` içinde `if`, `else if`, `else` ile yapar; her dalda üç çıkışa da değer verdiği için latch oluşmaz. `assign` yazımında bu tehlike hiç yoktur.

Kapı düzeyinde istenirse eşitlik bit bit XNOR''dur: `esit = (A[1] ~^ B[1]) & (A[0] ~^ B[0])`. Büyüklükte önce üst bite bakılır: `buyuk = (A[1] & ~B[1]) | ((A[1] ~^ B[1]) & A[0] & ~B[0])`.', 1, 'Vize çalışma notları · Karşılaştırıcı ve kod çözücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-isaretsiz', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', '`input [7:0] a, b` bildiriminde a = 8''hF0 ve b = 8''h10 iken `a > b` kaçtır?', '{"choices":["1, çünkü 240 > 16","0, çünkü −16 < 16","x, çünkü işaret belirsiz","0, çünkü ilk bit işarettir"]}', '{"index":0}', '`signed` yazılmadıkça sayılar işaretsizdir. İki taraf da `signed` olsaydı F0 = −16 olur ve sonuç 0 çıkardı.', 2, '3. ünite, Karşılaştırıcı ve kod çözücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-3-kodcozucu', 'vlsi', 'vl-u3', 3, 'mcq', 'derived', '`assign y = 8''b1 << n;` satırında n = 6 iken y kaçtır?', '{"choices":["8''b0000_0110","8''b0010_0000","8''b1000_0000","8''b0100_0000"]}', '{"index":3}', '1, altı basamak sola kayar ve 6 numaralı bite oturur. Bitler 0''dan sayılır. Bu satır 3''ten 8''e kod çözücüdür.', 2, '3. ünite, Karşılaştırıcı ve kod çözücü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kenar', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', '`always @(posedge clk) q <= d;` ile kurulan elemanda q ne zaman değişebilir?', '{"choices":["clk 1 olduğu sürece","Yalnız clk''nin yükselen kenarında","d her değiştiğinde","clk''nin iki kenarında da"]}', '{"index":1}', 'Kenar tetiklemeli D flip-flop kenarda örnekler, sonraki kenara kadar tutar. clk 1 iken d''yi izleyen eleman latch''tir.', 1, '4. ünite, D flip-flop', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-saat-kapisi', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Yazmacın yalnız `en` = 1 iken yüklenmesi isteniyor. Güvenli yazım hangisidir?', '{"choices":["`always @(posedge (clk & en)) q <= d;`","`always @(en) q <= d;`","`always @(posedge clk) if (en) q <= d;`","`assign q = en ? d : q;`"]}', '{"index":2}', 'Saati kapıdan geçirmek kısa darbeler üretebilir. İzin girişi ise saate dokunmaz, flip-flop''un önüne bir çoklayıcı koyar.', 2, '4. ünite, D flip-flop', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-qn', 'vlsi', 'vl-u4', 4, 'yaz', 'derived', 'Bir D flip-flop devresi tasarla. Giriş olarak clock, D ve reset alsın; çıkış olarak Q ve Q'' versin.', '{}', '{}', '

```
module dff_qn (input clk, reset, D, output reg Q, output Qn);
    always @(posedge clk or posedge reset)
        if (reset) Q <= 1''b0;
        else       Q <= D;
    assign Qn = ~Q;
endmodule
```


Çalışma notundaki çözüm Qn için ikinci bir flip-flop kullanıyordu; doğrudur ama gereksizdir. Orada `Q < 0;` yazılmış: `=` unutulunca bu bir atama değil karşılaştırma olur ve derlenmez. Doğrusu `Q <= 0;`.

Soru resetin türünü söylemiyor. Bu çözüm asenkrondur; senkron istenirse listeden `or posedge reset` çıkarılır.', 2, 'Vize çalışma notları · D flip-flop', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-atama-devre', 'vlsi', 'vl-u4', 4, 'num', 'derived', 'Bu blok sentezlenince seri_in ile z arasında kaç kademe flip-flop olur?

```
always @(posedge clk) begin
    x <= seri_in;
    y <= x;
    z <= y;
end
```

____ kademe', '{"blanks":1}', '{"blanks":[["3"]]}', '`<=` ile her satır eski değerleri okur: seri_in → x → y → z, **3** flip-flop. `=` yazılsaydı üçü de aynı kenarda seri_in''i alırdı: tek kademe.', 2, '4. ünite, = ve <= farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-degis-tokus', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'a = 3, b = 7. Bir saat kenarında `a = b; b = a;` çalışırsa sonuç nedir?', '{"choices":["a = 7, b = 3","a = 3, b = 7","a = 7, b = 7","a = 3, b = 3"]}', '{"index":2}', 'Blok atamada a hemen 7 olur, ikinci satır yeni a''yı okur: b = 7. `a <= b; b <= a;` değerleri gerçekten değiştirirdi.', 2, '4. ünite, = ve <= farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-son-atama', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Kenardan önce q = 5. Kenarda k = 1 ise q ne olur?

```
always @(posedge clk) begin
    q <= q + 1;
    if (k) q <= q + 10;
end
```

', '{"choices":["15","16","6","x"]}', '{"index":0}', 'İki satır da eski q = 5''i okur, son atama kazanır: 5 + 10 = **15**. Artışlar toplanmaz.', 3, '4. ünite, = ve <= farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-iki-always', 'vlsi', 'vl-u4', 4, 'tf', 'derived', 'Bir reg''e iki ayrı always bloğundan atama yapmak sentezde sorun çıkarmaz.', '{}', '{"value":false}', 'Bu, aynı yazmacı iki devrenin sürmesi demektir. Benzetimde sonuç blokların sırasına kalır, sentez aracı çoklu süren hatası verir.', 2, '4. ünite, = ve <= farkı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-senkron', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Asenkron reseti senkron resetten ayıran tek satır farkı nerededir?', '{"choices":["Atama işlecinde","Duyarlılık listesinde","reg bildiriminde","endmodule satırında"]}', '{"index":1}', '`always @(posedge clk or posedge rst)` asenkrondur: blok, reset gelince saati beklemeden çalışır.', 1, '4. ünite, Senkron ve asenkron reset', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-negedge', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', '`always @(posedge clk or negedge rst_n)` bloğunun ilk satırı ne olmalıdır?', '{"choices":["`if (rst_n) q <= 0;`","`if (posedge rst_n) q <= 0;`","`if (clk) q <= 0;`","`if (!rst_n) q <= 0;`"]}', '{"index":3}', 'Reset etkin düşüktür: 0''a inince blok çalışır, o anda rst_n = 0''dır. Kenar ile koşul birlikte ters çevrilir.', 2, '4. ünite, Senkron ve asenkron reset', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kisa-darbe', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Saat kenarları 5, 15, 25 ns''de. rst yalnız 17 ile 20 ns arasında 1 oluyor. Hangisi doğrudur?', '{"choices":["Senkron resetli yazmaç 17''de sıfırlanır","Senkron resetli yazmaç 25''te sıfırlanır","Asenkron resetli yazmaç 17''de sıfırlanır","Asenkron resetli yazmaç 25''te sıfırlanır"]}', '{"index":2}', 'Asenkron reset gelir gelmez etkilidir. Senkron olan 25''e bakar; o anda rst yeniden 0''dır ve darbe **kaçar**.', 2, '4. ünite, Senkron ve asenkron reset', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s4a', 'vlsi', 'vl-u4', 4, 'yaz', 'original', 'verilog dili ile 16bit bir sayıcı tasarlayınız. clk, rst, load ve inp girişleri ile out çıkışı olacaktır. load=1 olduğunda inp girişinden başlayarak çıkışını bir arttırmalıdır.', '{}', '{}', '

```
module sayici16 (
    input             clk, rst, load,
    input      [15:0] inp,
    output reg [15:0] out
);
    always @(posedge clk or posedge rst)
        if (rst)       out <= 16''d0;
        else if (load) out <= inp;
        else           out <= out + 16''d1;
endmodule
```


Öncelik sırası: reset, yükleme, sayma. "inp''ten başlayarak" cümlesi şöyle okunur: load = 1 iken inp yüklenir, load 0''a dönünce oradan saymaya devam edilir.

Sınama: rst sonrası 0; load = 1, inp = 500 → out = 500; load = 0 → 501, 502. `else` unutulup iki ayrı `if` yazılırsa son atama kazanır ve yükleme hiç gerçekleşmez.', 2, 'Vize, Kasım 2024, soru 4a', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s4b', 'vlsi', 'vl-u4', 4, 'yaz', 'original', 'Bir karşılaştırıcı tasarlayınız. clk, rst, inp1 ve inp2 girişleri ile buyuk, kucuk ve esit çıkış pinleri olacaktır. 16''şar bitlik inputları karşılaştırarak ilgili çıkışları düzenleyen modülü tasarlayınız.', '{}', '{}', '

```
module kars16 (
    input             clk, rst,
    input      [15:0] inp1, inp2,
    output reg        buyuk, kucuk, esit
);
    always @(posedge clk or posedge rst)
        if (rst) begin
            buyuk <= 1''b0;
            kucuk <= 1''b0;
            esit  <= 1''b0;
        end else begin
            buyuk <= (inp1 > inp2);
            kucuk <= (inp1 < inp2);
            esit  <= (inp1 == inp2);
        end
endmodule
```


clk ve rst istendiği için çıkışlar yazmaçlıdır: sonuç, girişlerden **bir saat sonra** görünür. c şıkkında bu gecikme hesaba katılmalıdır.

Reset altında üçü de 0''dır; reset kalktıktan sonra her an tam biri 1 olur.', 2, 'Vize, Kasım 2024, soru 4b', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s4c', 'vlsi', 'vl-u4', 4, 'yaz', 'original', 'bu iki modülü kullanarak 8''s50 ile 8''d100 arasında sayan, clk, rst girişi ile q çıkışı olan bir sayıcı tasarlayınız.

(İki modül: a şıkkındaki yüklenebilir 16 bit sayıcı ve b şıkkındaki yazmaçlı karşılaştırıcı.)', '{}', '{}', '

```
module say50_100 (input clk, rst, output [7:0] q);
    wire [15:0] say;
    wire        buyuk, kucuk, esit;
    wire        load = ~(buyuk | kucuk);

    sayici16 u0 (.clk(clk), .rst(rst), .load(load), .inp(16''d50), .out(say));
    kars16   u1 (.clk(clk), .rst(rst), .inp1(say), .inp2(16''d99),
                 .buyuk(buyuk), .kucuk(kucuk), .esit(esit));
    assign q = say[7:0];
endmodule
```


Çıkış: resette 0, sonra 50, 51, …, 99, 100, 50, 51, …

**Neden 99?** Karşılaştırıcı bir saat geç bildirir. `esit`, sayıcı 100 iken 1 olur; bir sonraki kenarda 50 yüklenir. 100 ile karşılaştırılsaydı sayıcı 101''i de gösterirdi.

**Neden ~(buyuk | kucuk)?** Reset altında üç çıkış da 0''dır, bu ifade 1 olur ve reset kalkınca ilk kenarda 50 yüklenir. `load = esit` yazılsaydı ilk tur 0''dan başlardı.

Çalışma notundaki yaygın çözüm 100 ile karşılaştırıp `load = esit | buyuk` yazar. Benzetimde sonuç: 0''dan saymaya başlar, 101''e kadar çıkar, 50''yi iki saat gösterir. Sınavda modüllerin bağlanışı puan getirir, ama bu üç kusuru biliyorsan 99''lu çözümü yaz.

Sorudaki `8''s50` bir dizgi hatasıdır, `8''d50` olmalıdır.', 3, 'Vize, Kasım 2024, soru 4c (4''ün tamamı 30 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-mod', 'vlsi', 'vl-u4', 4, 'num', 'derived', '0''dan 59''a sayan sayıcı (mod-60) için en az kaç flip-flop gerekir?

____ flip-flop', '{"blanks":1}', '{"blanks":[["6"]]}', '2⁵ = 32 < 60 ≤ 64 = 2⁶: **6** flip-flop.', 1, '4. ünite, Sayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-sayac-x', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Bu sayıcının benzetimde çıkışı ne olur?

```
module say (input clk, output reg [3:0] c);
    always @(posedge clk) c <= c + 1;
endmodule
```

', '{"choices":["0''dan 15''e sayar","Hep 0 kalır","Hep z kalır","Hep x kalır"]}', '{"index":3}', 'c''nin başlangıç değeri x''tir ve x + 1 = x. Reset ya da ilk değer şarttır.', 2, '4. ünite, Sayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-dalgali-saat', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Asenkron (dalgalı) sayıcıda ikinci flip-flop''un saat girişine ne bağlıdır?', '{"choices":["Ana saat","Birinci flip-flop''un çıkışı","Asenkron reset","Sayma izni"]}', '{"index":1}', 'Her kademe bir öncekinin çıkışıyla tetiklenir, bu yüzden bitler sırayla değişir. Bütün bitleri aynı saate bağlı sayıcı, resetinin türü ne olursa olsun **senkron** sayıcıdır.', 2, '4. ünite, Sayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-asenkron', 'vlsi', 'vl-u4', 4, 'yaz', 'derived', '4 bitlik asenkron yukarı sayacı tasarla. Sayaç her pozitif kenar tetiklemesinde bir artacak ve 0''a döndüğünde yeniden başlayacak. (Benzetimde de saysın.)', '{}', '{}', 'Çalışma notundaki çözüm `always @(posedge clk) count <= count + 1;` yazıyor. Bu **senkron** bir sayıcıdır ve reseti olmadığı için benzetimde x''te kalır. Yalnız bunu düzeltmek istersen:

```
module sayac4 (input clk, rst, output reg [3:0] count);
    always @(posedge clk or posedge rst)
        if (rst) count <= 4''d0;
        else     count <= count + 4''d1;
endmodule
```


Buradaki "asenkron" yalnızca **reset** içindir. 15''ten sonra 0''a dönüş kendiliğinden olur.

Gerçekten asenkron (dalgalı) sayıcı isteniyorsa her bit bir öncekinin düşen kenarıyla değişir:

```
module dalgali4 (input clk, rst, output reg [3:0] q);
    always @(posedge clk  or posedge rst) if (rst) q[0] <= 0; else q[0] <= ~q[0];
    always @(negedge q[0] or posedge rst) if (rst) q[1] <= 0; else q[1] <= ~q[1];
    always @(negedge q[1] or posedge rst) if (rst) q[2] <= 0; else q[2] <= ~q[2];
    always @(negedge q[2] or posedge rst) if (rst) q[3] <= 0; else q[3] <= ~q[3];
endmodule
```


Sınavda soru bu cümleyle gelirse ikincisini yaz.', 2, 'Vize çalışma notları · Sayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-say59', 'vlsi', 'vl-u4', 4, 'yaz', 'derived', '0''dan 59''a sayıp yeniden 0''a dönen, senkron resetli bir sayıcıyı Verilog ile yaz. (Çalışma notlarında VHDL''i çözülmüştü.)', '{}', '{}', '

```
module say59 (input clk, reset, output reg [5:0] count);
    always @(posedge clk)
        if (reset)              count <= 6''d0;
        else if (count == 6''d59) count <= 6''d0;
        else                    count <= count + 6''d1;
endmodule
```


59, 6 bite sığar (en çok 63). `count == 60` yazılsaydı sayıcı 60''ı da gösterirdi.

Notlardaki VHDL testbench''inde beklemeler üst üste ekleniyordu: 10, sonra 20 daha, sonra 30 daha… Beklenen değerler ise 10, 20, 30 yazılmıştı; doğru sayıcı bile o testten kalır.', 2, 'Vize çalışma notları · Sayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kac-saat', 'vlsi', 'vl-u4', 4, 'num', 'derived', 'Yazmaçlı (bir saat gecikmeli) karşılaştırıcı ile 10''dan 40''a sayıp 10''a dönen bir sayıcı kurulacak. Yüklemeyi başlatmak için sayıcı hangi değerle karşılaştırılmalıdır?

____', '{"blanks":1}', '{"blanks":[["39"]]}', 'Bilgi bir saat geç gelir: 39 görülünce eşitlik çıkışı sayıcı 40 iken 1 olur ve sonraki kenarda 10 yüklenir.', 3, '4. ünite, 50-100 sayıcısı ve gecikmeli karşılaştırma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-periyot-aralik', 'vlsi', 'vl-u4', 4, 'num', 'derived', '50''den 100''e (ikisi de dahil) sayıp başa dönen sayıcının bir turu kaç saat sürer?

____ saat', '{"blanks":1}', '{"blanks":[["51"]]}', '100 − 50 + 1 = **51** farklı değer. Uçları saymayı unutup 50 demek yaygın hatadır.', 2, '4. ünite, 50-100 sayıcısı ve gecikmeli karşılaştırma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-komb-kars', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Karşılaştırıcı yazmaçsız (`assign esit = (say == 100);`) olsaydı 50-100 sayıcısında kaç ile karşılaştırılırdı?', '{"choices":["98","99","100","101"]}', '{"index":2}', 'Kombinasyonel karşılaştırmada gecikme yoktur: sayıcı 100 iken esit hemen 1 olur ve sıradaki kenarda 50 yüklenir.', 2, '4. ünite, 50-100 sayıcısı ve gecikmeli karşılaştırma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-onceki-deger', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'q = 8''b1001_0110 ve seri_in = 1 iken `q <= {q[6:0], seri_in};` çalışıyor. Yeni q nedir?', '{"choices":["8''b1100_1011","8''b0010_1101","8''b0010_1100","8''b1001_0111"]}', '{"index":1}', 'En soldaki 1 atılır, kalan 001_0110 sola kayar, sağdan 1 girer: **0010_1101**.', 2, '4. ünite, Kaydırmalı yazmaç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-saga-kaydir', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', 'Sağa kaydıran ve yeni biti en üst bite alan satır hangisidir?', '{"choices":["`q <= {q[6:0], g};`","`q <= {g, q[6:0]};`","`q <= {q[7:1], g};`","`q <= {g, q[7:1]};`"]}', '{"index":3}', 'Sağa kaymada q[0] atılır, q[7:1] bir basamak iner, boşalan üst bite g girer. İkinci seçenek q[7]''yi atar ve hiç kaydırmaz.', 2, '4. ünite, Kaydırmalı yazmaç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kaydir-sonuc', 'vlsi', 'vl-u4', 4, 'num', 'derived', '8 bitlik seri girişli, seri çıkışlı yazmaç 200 MHz ile çalışıyor. Giren bir bit seri çıkışta kaç ns sonra görünür?

____ ns', '{"blanks":1}', '{"blanks":[["40"]]}', '8 kenar × 5 ns = **40 ns**.', 2, '4. ünite, Kaydırmalı yazmaç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kaydir-carp', 'vlsi', 'vl-u4', 4, 'num', 'derived', 'İşaretsiz 8 bitlik q = 13. `q << 2` kaçtır?

____', '{"blanks":1}', '{"blanks":[["52"]]}', 'Sola her kaydırma 2 ile çarpar: 13 × 4 = **52**. Üstten bit taşmadığı sürece geçerlidir.', 1, '4. ünite, Kaydırmalı yazmaç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-kaydir8', 'vlsi', 'vl-u4', 4, 'yaz', 'derived', 'Verilog''da 8 bitlik kaydırma yazmacı (shift register) tasarla, gecikme zamanını analiz et.', '{}', '{}', '

```
module kaydirma8 (input clk, reset, seri_in, output reg [7:0] data_out);
    always @(posedge clk or posedge reset)
        if (reset) data_out <= 8''b0;
        else       data_out <= {data_out[6:0], seri_in};
endmodule
```


Çalışma notunda giriş `[7:0] data_in` bildirilip yalnız `data_in[7]` kullanılmıştı; seri giriş tek bittir.

**Gecikme analizi:**

- Çevrim olarak: giren bit en üst bite 8 kenar sonra ulaşır; yazmaç 8 kenarda dolar.
- Süre olarak: 8 × T. 100 MHz''de 80 ns.
- En kısa periyot: flip-flop''lar arasında mantık yoktur, T ≥ t_cq + t_kurulum. Örneğin 0,3 + 0,2 = 0,5 ns.
- Asıl risk tutma süresidir: t_cq ≥ t_tutma + saat kayması sağlanmalıdır.', 2, 'Vize çalışma notları · Kaydırmalı yazmaç', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s2b', 'vlsi', 'vl-u4', 4, 'yaz', 'original', '20bit genişliğinde ve 2k derinliğinde dizi adlı bir değişkeni verilog dilinde tanımlayarak bu dizinin ilk elemanına 1 değerini atayan kod parçasını yazınız.', '{}', '{}', '

```
reg [19:0] dizi [0:2047];

initial begin
    dizi[0] = 20''d1;
end
```


Genişlik addan önce (20 bit: 19''dan 0''a), derinlik addan sonra (2K = 2048 satır: 0''dan 2047''ye). İlk eleman 0 numaralıdır.

Atama modül gövdesinde tek başına duramaz, bir `initial` ya da `always` içinde olmalıdır.', 2, 'Final, 10.01.2023, soru 2b (12 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s3b', 'vlsi', 'vl-u4', 4, 'yaz', 'original', '16bit genişliğinde ve 1k derinliğinde dizi adlı bir değişkeni verilog dilinde tanımlayarak bu dizinin son elemanına 1 değerini atayan kod parçasını yazınız.', '{}', '{}', '

```
reg [15:0] dizi [0:1023];

initial begin
    dizi[1023] = 16''d1;
end
```


1K = 1024 satır, son satır **1023**. `dizi[1024]` yazılırsa dizinin dışına çıkılır; benzetim yazmayı yok sayar ve uyarı bile çoğu zaman gözden kaçar.', 2, 'Vize, Kasım 2024, soru 3b (15 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-adres-bit', 'vlsi', 'vl-u4', 4, 'num', 'derived', '`reg [11:0] m [0:4095];` belleğinin adresi kaç bittir, toplam kaç kilobit (1 Kb = 1024 bit) veri tutar?

____ bit adres, ____ Kb', '{"blanks":2}', '{"blanks":[["12"],["48"]]}', '4096 = 2¹²: **12** adres biti. 12 × 4096 bit = 12 × 4 Kb = **48 Kb**. Adres ile veri genişliğinin ikisinin de 12 olması rastlantıdır.', 1, '4. ünite, Bellek dizileri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-4-kapasite', 'vlsi', 'vl-u4', 4, 'mcq', 'derived', '8 bit genişliğinde 512 satırlık bellek hangi satırla bildirilir?', '{"choices":["`reg [511:0] m [0:7];`","`reg [8:0] m [0:512];`","`reg [7:0] m [0:511];`","`reg m [7:0][0:511];`"]}', '{"index":2}', 'Genişlik addan önce (7:0), satırlar addan sonra (0:511). İlk seçenek 8 satırlık, 512 bit genişliğinde bir bellektir.', 2, '4. ünite, Bellek dizileri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-port-yok', 'vlsi', 'vl-u5', 5, 'tf', 'derived', 'Testbench modülünün port listesi boştur.', '{}', '{"value":true}', 'Testbench en üsttedir, dışarıyla bağlantısı yoktur: `module sayici_tb;`.', 1, '5. ünite, Testbench''in yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-reg-wire', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Testbench''te sınanan modülün girişlerine ve çıkışlarına bağlanan sinyaller nasıl bildirilir?', '{"choices":["Girişler wire, çıkışlar reg","Girişler reg, çıkışlar wire","İkisi de reg","İkisi de wire"]}', '{"index":1}', 'Girişlere `initial` içinde değer verirsin: **reg**. Çıkışı modül sürer: **wire**.', 1, '5. ünite, Testbench''in yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-abc-tb', 'vlsi', 'vl-u5', 5, 'yaz', 'derived', 'Bu modül için testbench yaz. Toplama, eksi çıkan bir çıkarma ve 4 biti aşan bir toplama dene, sonuçları yazdır.

```
module abc (input [3:0] a, b, output [3:0] sum, diff);
    assign sum  = a + b;
    assign diff = a - b;
endmodule
```

', '{}', '{}', '

```
module abc_tb;
    reg  [3:0] a, b;
    wire [3:0] sum, diff;
    abc uut (.a(a), .b(b), .sum(sum), .diff(diff));

    initial begin
        $monitor("t=%0t a=%0d b=%0d sum=%0d diff=%0d", $time, a, b, sum, diff);
            a = 4''d6;  b = 4''d2;
        #10 a = 4''d2;  b = 4''d5;
        #10 a = 4''d12; b = 4''d7;
        #10 $finish;
    end
endmodule
```


Beklenen: 6, 2 → sum 8, diff 4. Sonra 2, 5 → sum 7, diff **13** (−3''ün dört bitlik hâli). Sonra 12, 7 → sum **3** (19 dört bite sığmaz), diff 5.

Kontrol: port yok, girişler reg, çıkışlar wire, her vektörden sonra gecikme var, sonunda `$finish` var.', 2, 'Vize çalışma notları · Testbench''in yapısı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c24-s2', 'vlsi', 'vl-u5', 5, 'yaz', 'original', 'Aşağıdaki verilog kodlarına göre f1_tb modülündeki A, B ve C sinyallerinin birim zamana göre değişimini çiziniz.

```
module f1(A,B,C);
  input A, input B,
output C;
  wire t1, t2, C;
  and A1(t1, A, B);
  and O1(t2, A, B);
  or O2(Y, t1, t2);
end module;
```



```
module f1_tb(A,B,C)
reg A, B;
wire C;
f1 UUT(A,B,C);
initial
  begin
    #0 A=0; B= 1;
    #2 A=1; B= 0;
    #3 A=0; B=0;
    #4 A=1; B=1;
    #5 $finish;
  end
end module
```

', '{}', '{}', 'Gecikmeleri topla:

| Satır | Zaman | A | B | C |
| --- | --- | --- | --- | --- |
| #0 | 0 | 0 | 1 | 0 |
| #2 | 2 | 1 | 0 | 0 |
| #3 | 5 | 0 | 0 | 0 |
| #4 | 9 | 1 | 1 | 1 |
| #5 | 14 | 1 | 1 | bitti |

A: 0-2 arası 0, 2-5 arası 1, 5-9 arası 0, 9-14 arası 1. B: 0-2 arası 1, 2-9 arası 0, 9-14 arası 1.

İki kapı da VE olduğu için t1 = t2 = A·B ve C = A·B + A·B = **A·B**. C yalnız 9-14 arasında 1''dir.

Kâğıttaki kod olduğu gibi derlenmez (`end module`, eksik noktalı virgüller, karışık port listesi). Asıl önemlisi son kapıdır: çıkışı Y yazılmış, C''ye bağlı değildir. Bu hâliyle C''yi süren olmaz ve benzetimde hep **z** görünür. Çözüm, niyetin `or O2(C, t1, t2)` olduğunu varsayar; kâğıda bu varsayımı tek cümleyle yaz.', 3, 'Vize, Kasım 2024, soru 2 (20 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-ce-f1', 'vlsi', 'vl-u5', 5, 'yaz', 'original', 'f1_tb''nin yazdıracağı satırları ve A, B, C''nin zamanla değişimini bul. (Defterde yalnız kod var, soru cümlesi yok; yazım hataları düzeltildi.)

```
module f1 (A, B, C);
  input A, B;
  output C;
  wire t1, t2;
  and A1 (t1, A, B);
  or  O1 (t2, A, B);
  or  O2 (C, t1, t2);
endmodule

module f1_tb;
  reg A, B;
  wire C;
  f1 UUT (A, B, C);
  initial begin
    $monitor("%0d A=%b B=%b C=%b", $time, A, B, C);
    #0  A = 0; B = 1;
    #5  A = 1; B = 0;
    #10 A = 0; B = 0;
    #15 A = 1; B = 1;
    #5  $finish;
  end
endmodule
```

', '{}', '{}', 'Zamanlar 0, 5, 15, 30; bitiş 35.


```
0 A=0 B=1 C=1
5 A=1 B=0 C=1
15 A=0 B=0 C=0
30 A=1 B=1 C=1
```


C = A·B + (A + B) = **A + B**: A·B = 1 olan her durumda A + B zaten 1''dir. C yalnız 15-30 arasında 0''dır.

2024 vizesindeki soruyla tek fark ikinci kapıdır: orada `and`, burada `or`. Sonuç tamamen değişir, kapı türünü dikkatle oku.', 2, 'Eski vize (öğrenci notundan, tarihi bilinmiyor)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-toplam', 'vlsi', 'vl-u5', 5, 'num', 'derived', 'k hangi anda 1 olur ve benzetim hangi anda biter?

```
initial begin
    k = 0;
    #4 m = 1;
    #6 k = 1;
    #10 $finish;
end
```

t = ____ ve t = ____', '{"blanks":2}', '{"blanks":[["10"],["20"]]}', 'Gecikmeler toplanır: 4, 4 + 6 = **10**, 10 + 10 = **20**.', 1, '5. ünite, Gecikmeler ve dalga formu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-timescale', 'vlsi', 'vl-u5', 5, 'num', 'derived', 'Dosyanın timescale yönergesi 10ns/1ns ise `#2.5` kaç ns bekler?

____ ns', '{"blanks":1}', '{"blanks":[["25"]]}', 'Birim 10 ns: 2,5 × 10 = **25 ns**. Çözünürlük 1 ns olduğu için yuvarlama gerekmez.', 2, '5. ünite, Gecikmeler ve dalga formu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-iki-initial', 'vlsi', 'vl-u5', 5, 'num', 'derived', 's hangi anda 1 olur?

```
initial begin
    #10 r = 1;
    #10 r = 0;
end
initial begin
    #5 s = 0;
    #7 s = 1;
end
```

t = ____', '{"blanks":1}', '{"blanks":[["12"]]}', 'İki `initial` bloğu 0''da birlikte başlar, ikincisi birinciyi beklemez: 5 + 7 = **12**.', 2, '5. ünite, Gecikmeler ve dalga formu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-dalga-xor', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'y = p XOR q. y hangi aralıklarda 1''dir?

```
initial begin
       p = 1; q = 0;
    #4 q = 1;
    #4 p = 0;
    #4 q = 0;
    #4 $finish;
end
```

', '{"choices":["4-8 ve 12-16","Yalnız 0-4","0-4 ve 8-12","0-8"]}', '{"index":2}', '0-4: 1,0 → 1. 4-8: 1,1 → 0. 8-12: 0,1 → 1. 12-16: 0,0 → 0. Değişmeyen sinyal eski değerini korur.', 2, '5. ünite, Gecikmeler ve dalga formu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-monitor', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Bir kez çağrılıp listesindeki sinyallerden biri değiştikçe kendiliğinden yazan görev hangisidir?', '{"choices":["`$display`","`$write`","`$dumpvars`","`$monitor`"]}', '{"index":3}', '`$display` ve `$write` yalnız çağrıldıkları anda yazar. `$dumpvars` ekrana değil dalga dosyasına kaydeder.', 1, '5. ünite, Sistem görevleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-finish', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', '`$stop` ile `$finish` arasındaki fark nedir?', '{"choices":["$stop duraklatır, $finish bitirir","$stop bitirir, $finish duraklatır","$stop saati, $finish reseti durdurur","Fark yoktur, aynı görevdir"]}', '{"index":0}', '`$stop` sonrası etkileşimli kipte sürdürülebilir. Komut satırında kendiliğinden kapanan bir test için `$finish` kullanılır.', 1, '5. ünite, Sistem görevleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-strobe', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Kenardan önce q = 0, d = 1. Kenarda ekrana ne yazılır?

```
always @(posedge clk) begin
    q <= d;
    $display("D:%b", q);
    $strobe("S:%b", q);
end
```

', '{"choices":["D:1 ve S:1","D:0 ve S:1","D:0 ve S:0","D:1 ve S:0"]}', '{"index":1}', '`$display` hemen çalışır, q daha güncellenmemiştir: 0. `$strobe` zaman adımının sonunu bekler: 1.', 3, '5. ünite, Sistem görevleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-periyot', 'vlsi', 'vl-u5', 5, 'num', 'derived', 'Zaman birimi 1 ns iken `always #4 clk = ~clk;` satırının ürettiği saatin frekansı kaç MHz''dir?

____ MHz', '{"blanks":1}', '{"blanks":[["125"]]}', '4 ns yarım periyottur; T = 8 ns, f = 1 / 8 ns = **125 MHz**.', 1, '5. ünite, Saat üretimi ve kendini sınayan testbench', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-saat-yok', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Bu testbench''te sınanan sayıcı neden hiç saymaz?

```
initial begin
    clk = 0; rst = 1;
    #10 rst = 0;
    #100 $finish;
end
```

', '{"choices":["Reset çok kısa sürdüğü için","$finish erken geldiği için","clk''yi değiştiren satır olmadığı için","clk reg bildirildiği için"]}', '{"index":2}', 'clk hep 0''dır, yükselen kenar oluşmaz. `always #5 clk = ~clk;` eklenmelidir. Çalışma notundaki şifre makinesi testinde de aynı eksik vardı.', 2, '5. ünite, Saat üretimi ve kendini sınayan testbench', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-clk-x', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', '`reg clk;` ve `always #5 clk = ~clk;` yazıldı ama clk''ye ilk değer verilmedi. Saat nasıl görünür?', '{"choices":["Hep x kalır","0''dan başlar","1''den başlar","Hep z kalır"]}', '{"index":0}', 'x''in değili yine x''tir. `reg clk = 0;` ya da `initial clk = 0;` gerekir.', 2, '5. ünite, Saat üretimi ve kendini sınayan testbench', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-hata-kacar', 'vlsi', 'vl-u5', 5, 'tf', 'derived', 'Çıkış x iken `if (cikis != beklenen) hata = hata + 1;` satırı hatayı sayar.', '{}', '{"value":false}', '`x != 1` sonucu x''tir ve `if` bunu yanlış sayar; hata **kaçar**. `!==` kullanılmalıdır.', 3, '5. ünite, Saat üretimi ve kendini sınayan testbench', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-ce-arac', 'vlsi', 'vl-u5', 5, 'yaz', 'original', 'Verilog programlama dili ile hazırlanan programların derlenmesi ve test edilmesi için gerekli yazılım araçlarını örnek vererek açıklayınız.', '{}', '{}', 'Üç sınıf, her birine bir iki örnek:

1. **Derleyici ve benzetici:** tasarımı testbench ile birlikte derler ve zaman içinde çalıştırır. Icarus Verilog, ModelSim / QuestaSim, Verilator, VCS.
2. **Dalga görüntüleyici:** benzetimin kaydettiği VCD dosyasındaki sinyalleri çizer. GTKWave.
3. **Sentez ve yerleştirme aracı:** RTL kodu hedefin kapılarına çevirir. FPGA için Vivado, Quartus Prime; ASIC için Design Compiler, Yosys.

Akışı da yaz, puan getirir: kod ve testbench yazılır → `iverilog -o sim tasarim.v tb.v` ile derlenir → `vvp sim` ile çalıştırılır → `gtkwave dalga.vcd` ile incelenir → doğruysa sentezlenir.

Eski notlarda geçen VCS, Verilog-XL, Synplify, Leonardo Spectrum ve Apollo da bu sınıflara girer; bir bölümü artık satılmıyor, güncel örnek vermek daha iyidir.', 1, 'Eski vize (öğrenci notundan, tarihi bilinmiyor)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-gtkwave', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'GTKWave ne yapar?', '{"choices":["Verilog kodunu derler","Kaydedilmiş dalga formunu gösterir","RTL kodu sentezler","Hücreleri yerleştirir"]}', '{"index":1}', 'Benzetim yapmaz; `$dumpfile` ve `$dumpvars` ile kaydedilen dosyayı açar.', 1, '5. ünite, Derleme, benzetim ve sentez araçları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-vvp', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Icarus Verilog''da `iverilog -o sim a.v a_tb.v` komutundan sonra benzetimi çalıştıran komut hangisidir?', '{"choices":["`gtkwave sim`","`iverilog sim`","`vvp sim`","`yosys sim`"]}', '{"index":2}', '`iverilog` yalnız derler; çıkan dosyayı `vvp` çalıştırır.', 2, '5. ünite, Derleme, benzetim ve sentez araçları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-sentezlenmez', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Hangisi sentezlenmez?', '{"choices":["`assign y = a & b;`","`always @(posedge clk) q <= d;`","`case (s) ... endcase`","`#5 y = a;`"]}', '{"index":3}', 'Gecikme yalnız benzetimde anlamlıdır; kapının gecikmesini üretim belirler, kod değil.', 1, '5. ünite, Sentezlenebilir kod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-for', 'vlsi', 'vl-u5', 5, 'mcq', 'derived', 'Sentezlenen bir `always @(*)` bloğunda 8 kez dönen for döngüsü donanımda ne olur?', '{"choices":["8 saat süren tek devre","Aynı anda çalışan 8 kopya devre","8 bitlik bir sayıcı","Sentez hatası"]}', '{"index":1}', 'Döngü derleme sırasında açılır, **donanım kopyalanır**. Zamana yaymak için saatli sayıcı gerekir.', 2, '5. ünite, Sentezlenebilir kod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-5-initial', 'vlsi', 'vl-u5', 5, 'tf', 'derived', '`initial` bloğu ASIC''te donanıma dönüşmez, birçok FPGA aracında ise yazmacın ilk değeri olarak kullanılır.', '{}', '{"value":true}', 'ASIC''te flip-flop''un açılış değeri belirsizdir, bu yüzden **reset** gerekir.', 2, '5. ünite, Sentezlenebilir kod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-durum-nedir', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Bir durum makinesinde iki farklı geçmiş ne zaman tek durumda birleştirilebilir?', '{"choices":["Aynı uzunlukta olduklarında","İkisi de 1 ile bittiğinde","Bundan sonraki davranış hep aynıysa","İkisi de resetten başladıysa"]}', '{"index":2}', 'Durum, sonraki kararlar için gereken özettir. Bundan sonraki her giriş için aynı çıkış üretilecekse iki geçmişi ayırmaya gerek yoktur.', 1, '6. ünite, FSM''nin parçaları, durum tablosu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-uce-bolunme', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'Seri gelen bitlerde o ana kadarki 1''lerin sayısı 3''e tam bölünüyorsa çıkışı 1 yapan Moore makinesi en az kaç durumludur?

____ durum', '{"blanks":1}', '{"blanks":[["3"]]}', 'Gereken bilgi sayının kendisi değil **3''e bölümünden kalandır**: 0, 1, 2. Üç durum; 1 gelince sıradakine geçilir, 0 gelince kalınır. Çıkış yalnız kalan 0 durumunda 1''dir.', 3, '6. ünite, FSM''nin parçaları, durum tablosu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-gecis-sayisi', 'vlsi', 'vl-u6', 6, 'num', 'derived', '4 durumlu ve 2 giriş bitli bir makinenin durum tablosunda kaç (durum, giriş) kombinasyonu tanımlanmalıdır?

____', '{"blanks":1}', '{"blanks":[["16"]]}', 'Her durumda 2² = 4 giriş değeri: 4 × 4 = **16**. Diyagramda aynı yere giden koşullar tek okta birleştirilebilir.', 2, '6. ünite, FSM''nin parçaları, durum tablosu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-parca', 'vlsi', 'vl-u6', 6, 'fill', 'derived', 'Durum makinesinin saatle çalışan tek parçası durum ____; sonraki durum mantığı kombinasyoneldir.', '{"blanks":1}', '{"blanks":[["yazmacı","yazmacıdır","register","kaydedicisi"]]}', 'Üç parça: sonraki durum mantığı, **durum yazmacı** ve çıkış mantığı.', 1, '6. ünite, FSM''nin parçaları, durum tablosu', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-moore-cikis', 'vlsi', 'vl-u6', 6, 'tf', 'derived', 'Moore makinesinde giriş, iki saat kenarı arasında değişirse çıkış değişmez.', '{}', '{"value":true}', 'Çıkış yalnız duruma bağlıdır, durum ise yalnız kenarda değişir. Mealy makinesinde çıkış hemen değişebilirdi.', 1, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ifade-mealy', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'x giriştir. Hangi çıkış ifadesi makineyi Mealy yapar?', '{"choices":["`assign y = (durum == S3);`","`assign y = (durum == S2) && x;`","`assign y = (durum != S0);`","`assign y = durum[1];`"]}', '{"index":1}', 'Çıkış ifadesinde **giriş** geçiyor. Diğerleri yalnız duruma bakar: Moore.', 2, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-mealy-durum', 'vlsi', 'vl-u6', 6, 'num', 'derived', '1011 dizisini yakalayan makinede Moore ve Mealy çözümleri en az kaç durum ister?

Moore: ____, Mealy: ____', '{"blanks":2}', '{"blanks":[["5"],["4"]]}', 'n bitlik dizide Moore n + 1 = **5** durum (sonuncusu "bulundu"), Mealy n = **4** durum ister; bulunma bilgisi son geçişe yazılır.', 2, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-mealy-gosterim', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Durum diyagramında bir okun üstünde `0/1` yazıyorsa ne anlaşılır?', '{"choices":["Giriş 0 ya da 1 olabilir","S0''dan S1''e geçilir","Çıkış 0, giriş 1","Giriş 0, çıkış 1"]}', '{"index":3}', 'Mealy gösterimi **giriş/çıkış** biçimindedir. Moore''da çıkış dairenin içine yazılır.', 1, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-moore-gec', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', '101 dizisinin son biti 7. saat kenarında örnekleniyor. Moore yakalayıcının çıkışı hangi aralıkta 1''dir?', '{"choices":["7. ile 8. kenar arasında","6. ile 7. kenar arasında","Yalnız 7. kenar anında","8. ile 9. kenar arasında"]}', '{"index":0}', 'Kenarda durum S3 olur ve bir sonraki kenara kadar kalır: çıkış **tam bir saat** 1''dir. 6 ile 7 arasında, giriş gelirken 1 olabilen Mealy''dir.', 2, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ff-6', 'vlsi', 'vl-u6', 6, 'num', 'derived', '6 durumlu makine ikili kodlamada ve bir sıcak kodlamada kaçar flip-flop ister?

İkili: ____, bir sıcak: ____', '{"blanks":2}', '{"blanks":[["3"],["6"]]}', '2² = 4 < 6 ≤ 8 = 2³: ikilide **3**. Bir sıcakta her duruma bir bit: **6**.', 1, '6. ünite, Durum kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-onehot', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Hangisi 4 durumlu bir makinenin bir sıcak kodlamasıdır?', '{"choices":["00, 01, 10, 11","00, 01, 11, 10","0001, 0010, 0100, 1000","0001, 0011, 0111, 1111"]}', '{"index":2}', 'Her kodda tam bir tane 1 vardır. İlki ikili, ikincisi Gray kodlamadır.', 1, '6. ünite, Durum kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-localparam', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Durum kodlarını `parameter` yerine `localparam` ile tanımlamanın yararı nedir?', '{"choices":["Daha az flip-flop kullanılır","Modül dışından değiştirilemez","Durum bir sıcak kodlanır","Reset gerekmez"]}', '{"index":1}', '`parameter` örnek kurulurken değiştirilebilir. İki durumun kodu yanlışlıkla aynı yapılırsa makine bozulur.', 2, '6. ünite, Durum kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-dar-reg', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', '`localparam S0 = 0, S1 = 1, S2 = 2;` yazılmış ama `reg durum;` bildirilmiş. `durum <= S2;` çalışınca ne olur?', '{"choices":["Derleme hatası verir","durum S1 olur","durum x olur","durum S0 olur"]}', '{"index":3}', '2 = 10; tek bitlik reg''e yalnız son bit sığar: 0, yani **S0**. Araç en çok uyarı verir. Doğrusu `reg [1:0] durum;`.', 3, '6. ünite, Durum kodlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-varsayilan', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Sonraki durum bloğunun başındaki `sonraki = durum;` satırı ne sağlar?', '{"choices":["Yazılmayan koşulda yerinde kalmayı ve latch oluşmamasını","Çıkışın bir saat geciktirilmesini ve yazmaçlanmasını","Resetin asenkron çalışmasını ve kısa sürmesini","Durum kodunun bir sıcak olmasını ve hızlanmasını"]}', '{"index":0}', 'Her yol için bir değer verilmiş olur. Sonraki satırlar yalnız **değişen** durumları yazar.', 2, '6. ünite, Bir, iki ve üç always''li yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-tek-always-gecikme', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Tek always ile yazılan bu makinede y, durum S1 olduktan ne kadar sonra 1 olur?

```
always @(posedge clk)
    if (rst) begin durum <= S0; y <= 0; end
    else case (durum)
        S0: begin y <= 0; if (x) durum <= S1; end
        S1: begin y <= 1; if (!x) durum <= S0; end
    endcase
```

', '{"choices":["Aynı anda","Yarım saat sonra","Bir saat sonra","İki saat sonra"]}', '{"index":2}', '`y <= 1`, durum **zaten S1 iken** gelen kenarda çalışır. Aynı anda isteniyorsa atama geçişe yazılır: `S0: if (x) begin durum <= S1; y <= 1; end`.', 3, '6. ünite, Bir, iki ve üç always''li yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-hata-bul', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Bu makinede üç hata var. Bul ve düzelt.

```
reg durum, sonraki;
localparam S0 = 0, S1 = 1, S2 = 2;
always @(posedge clk)
    if (rst) sonraki <= S0;
    else     durum <= sonraki;
always @(*)
    case (durum)
        S0: if (x) sonraki = S1;
        S1: sonraki = x ? S2 : S0;
        S2: sonraki = S0;
    endcase
```

', '{}', '{}', '1. **Genişlik:** üç durum için 2 bit gerekir.
2. **Reset yanlış sinyale:** saatli blok `durum`''u sıfırlamalıdır. Bu hâliyle `sonraki` iki bloktan sürülür, `durum` ise resetlenmez.
3. **Latch:** S0''da x = 0 iken `sonraki`''ye değer verilmiyor, `default` da yok.


```
reg [1:0] durum, sonraki;
localparam S0 = 2''d0, S1 = 2''d1, S2 = 2''d2;
always @(posedge clk)
    if (rst) durum <= S0;
    else     durum <= sonraki;
always @(*) begin
    sonraki = S0;
    case (durum)
        S0: sonraki = x ? S1 : S0;
        S1: sonraki = x ? S2 : S0;
        S2: sonraki = S0;
    endcase
end
```

', 3, '6. ünite, Bir, iki ve üç always''li yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-c23-s3', 'vlsi', 'vl-u6', 6, 'yaz', 'original', 'Aşağıda verilen FSM diyagramına ait verilog kodunu yazınız.

[[G-S6-1]]', '{}', '{}', 'Önce diyagramı tabloya çevir. Çıkış dairelerin içinde yazdığı için makine **Moore**''dur, Start State reset durumudur.

| Durum | in = 0 | in = 1 | out |
| --- | --- | --- | --- |
| S0 | S0 | S1 | 0 |
| S1 | S0 | S2 | 0 |
| S2 | S0 | S1 | 1 |



```
module fsm (input clk, rst, in, output out);
    localparam S0 = 2''b00, S1 = 2''b01, S2 = 2''b10;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0:      sonraki = in ? S1 : S0;
            S1:      sonraki = in ? S2 : S0;
            S2:      sonraki = in ? S1 : S0;
            default: sonraki = S0;
        endcase

    assign out = (durum == S2);
endmodule
```



Sınama: in = 0 1 1 1 1 0 1 için kenarlardan sonra out = 0 0 1 0 1 0 0.

Makine **örtüşmeyen** 11 yakalayıcıdır: art arda dört 1 gelince iki kez 1 verir, üçüncü 1 yeni bir çiftin ilkidir. S2''den in = 1 oku S1''e değil S2''ye gitseydi örtüşen olurdu. Diyagramda saat ve reset görünmez; port listesine eklemeyi unutma.', 3, 'Final, 10.01.2023, soru 3 (30 puan)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-cikan-ok', 'vlsi', 'vl-u6', 6, 'tf', 'derived', 'Diyagramı koda çevirirken bir durumun case dalına o durumdan **çıkan** oklar yazılır.', '{}', '{"value":true}', 'Gelen oklar, çıktıkları durumların dalında yer alır. Her dalın koşulları bütün giriş değerlerini kapsamalıdır.', 1, '6. ünite, Diyagramdan koda', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-koddan-iz', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Makine P''den başlıyor. x sırayla 1, 1, 0, 1 geliyor. Son durum nedir?

```
case (durum)
    P: sonraki = x ? Q : P;
    Q: sonraki = x ? R : P;
    R: sonraki = x ? R : Q;
endcase
```

', '{"choices":["P","R","Q","Tanımsız"]}', '{"index":1}', 'P –1→ Q –1→ R –0→ Q –1→ **R**. Her adımda yalnız o anki durumun dalını oku.', 2, '6. ünite, Diyagramdan koda', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ortusen-fark', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'x = 1 1 1 1 1 (beş tane 1) geliyor. Örtüşen ve örtüşmeyen 11 yakalayıcıların çıkışı toplam kaçar saat 1 olur?

Örtüşen: ____, örtüşmeyen: ____', '{"blanks":2}', '{"blanks":[["4"],["2"]]}', 'Örtüşen: 2, 3, 4 ve 5. bitlerde son iki bit 11''dir, **4**. Örtüşmeyen: 2. ve 4. bitlerde, **2**; beşinci 1 eşini bekler.', 3, '6. ünite, Diyagramdan koda', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ab-fsm', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Girişleri A, B; çıkışları X, Y olan üç durumlu Moore makinesini Verilog ile yaz: S0''da AB = 00 gelirse S1''e, S1''de AB = 10 gelirse S2''ye, S2''de AB = 01 gelirse S0''a geçilir; diğer durumlarda yerinde kalınır. S0''da XY = 00, S1''de 01, S2''de 10 olsun. Reset senkrondur.', '{}', '{}', '

```
module fsm_ab (input clk, reset, A, B, output reg X, Y);
    localparam S0 = 2''d0, S1 = 2''d1, S2 = 2''d2;
    reg [1:0] durum, sonraki;

    always @(posedge clk)
        if (reset) durum <= S0;
        else       durum <= sonraki;

    always @(*) begin
        sonraki = durum;
        case (durum)
            S0:      if ({A, B} == 2''b00) sonraki = S1;
            S1:      if ({A, B} == 2''b10) sonraki = S2;
            S2:      if ({A, B} == 2''b01) sonraki = S0;
            default: sonraki = S0;
        endcase
    end

    always @(*)
        case (durum)
            S1:      {X, Y} = 2''b01;
            S2:      {X, Y} = 2''b10;
            default: {X, Y} = 2''b00;
        endcase
endmodule
```


`sonraki = durum;` satırı "diğer durumlarda yerinde kal" cümlesinin karşılığıdır.

Soru, çalışma notlarındaki bir VHDL çözümünden uyarlandı. O kodda iki hata vardı: durum yazmacı reset dışında hiç güncellenmiyordu (`current_state <= next_state` unutulmuştu) ve S2''nin çıkışları yazılmamıştı. S1 ve S2 çıkış değerlerini burada biz belirledik.', 3, 'Vize çalışma notları · Diyagramdan koda', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-101-s1', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', '101 arayan makine S1''de (son bit 1). Bir 1 daha gelirse nereye gidilir?', '{"choices":["S0","S2","S1","S3"]}', '{"index":2}', 'Gelenlerin sonu yine 1''dir ve bu 1 yeni bir 101''in başı olabilir: **S1**''de kalınır. S0''a dönmek 1101 girişindeki 101''i kaçırır.', 2, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-gecis-1011', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', '1011 arayan makine, 101 gelmiş durumdayken (S3) 0 alıyor. Yeni durum hangisidir?', '{"choices":["S0","S1","S3","S2"]}', '{"index":3}', 'Gelenler 1010. Sonu 1011''in başıyla eşleşen en uzun parça **10**, iki bit: S2.', 3, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ortusen-say', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'x = 1 0 1 0 1 0 1 dizisinde örtüşen ve örtüşmeyen 101 yakalayıcılar kaçar kez bulur?

Örtüşen: ____, örtüşmeyen: ____', '{"blanks":2}', '{"blanks":[["3"],["2"]]}', 'Örtüşen 3, 5 ve 7. bitlerde bulur: **3**. Örtüşmeyen 3. bitte bulur ve sıfırdan başlar; 4. bit 0, sonra 5-6-7 = 101 ile ikinciyi bulur: **2**.', 2, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-ortusmeyen-kural', 'vlsi', 'vl-u6', 6, 'tf', 'derived', 'Örtüşmeyen bir Moore dizi yakalayıcıda "bulundu" durumundan çıkan geçişler, başlangıç durumundan çıkanlarla aynıdır.', '{}', '{"value":true}', 'Bulduktan sonra eski bitler unutulur: makine S0''daymış gibi davranır. 2023 finalindeki diyagramda da S2''nin okları S0''ınkilerle aynı yerlere gider.', 3, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-101-moore-yaz', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Seri x girişinde 101 dizisini **örtüşen** biçimde yakalayan Moore makinesini yaz. Asenkron reset olsun.', '{}', '{}', 'Durumlar: S0 (hiç), S1 (1), S2 (10), S3 (101, çıkış 1).


```
module yakala101 (input clk, rst, x, output y);
    localparam S0 = 2''d0, S1 = 2''d1, S2 = 2''d2, S3 = 2''d3;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0: sonraki = x ? S1 : S0;
            S1: sonraki = x ? S1 : S2;
            S2: sonraki = x ? S3 : S0;
            S3: sonraki = x ? S1 : S2;
        endcase

    assign y = (durum == S3);
endmodule
```


Dört durum iki biti tam doldurduğu için `default` gerekmez.

Sınama: x = 1 0 1 0 1 1 0 1 → y = 0 0 1 0 1 0 0 1.

Örtüşmeyen istenirse yalnız son satır değişir: `S3: sonraki = x ? S1 : S0;`.', 3, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-110-tablo', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', '110 dizisini yakalayan Moore makinesinin durum tablosunu çıkar.', '{}', '{}', '| Durum | Elde olan | x = 0 | x = 1 | y |
| --- | --- | --- | --- | --- |
| S0 | (boş) | S0 | S1 | 0 |
| S1 | 1 | S0 | S2 | 0 |
| S2 | 11 | S3 | S2 | 0 |
| S3 | 110 | S0 | S1 | 1 |

Dikkat edilecek satır S2: 11''den sonra 1 gelirse 111 olur, sonu yine 11''dir, S2''de kalınır.

110 dizisinin sonu kendi başıyla hiç eşleşmez (0 ile biter, 1 ile başlar). Bu yüzden örtüşen ve örtüşmeyen sürümler **aynıdır**.', 2, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-n-dugme', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Verilog ile basit bir FSM tasarla. Açma ve kapama düğmesi ile çalışsın, ilk durumda kapalı olsun.', '{}', '{}', '

```
module dugme (input clk, reset, on_button, off_button, output reg state);
    localparam OFF = 1''b0, ON = 1''b1;
    always @(posedge clk or posedge reset)
        if (reset) state <= OFF;
        else case (state)
            OFF: if (on_button)  state <= ON;
            ON:  if (off_button) state <= OFF;
        endcase
endmodule
```


Durumun kendisi çıkış olduğu için ayrı çıkış mantığı yoktur (Moore). `if`''lerin `else`''i yok, ama blok saatli olduğu için latch oluşmaz; durum yerinde kalır.', 1, 'Vize çalışma notları · Düğme ve şifre makineleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-sifre-yaz', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', '3 haneli bir şifre (101) ile çalışan FSM tasarla. input_pin doğru (101) girilirse unlocked çıkışı aktif olsun ve reset gelene kadar açık kalsın. Yanlış girilirse FSM sıfırlansın.', '{}', '{}', '

```
module sifre101 (input clk, reset, input_pin, output unlocked);
    localparam S0 = 2''d0, S1 = 2''d1, S2 = 2''d2, ACIK = 2''d3;
    reg [1:0] durum;
    always @(posedge clk or posedge reset)
        if (reset) durum <= S0;
        else case (durum)
            S0:   durum <= input_pin ? S1   : S0;
            S1:   durum <= input_pin ? S0   : S2;   // yanlış: başa dön
            S2:   durum <= input_pin ? ACIK : S0;
            ACIK: durum <= ACIK;                    // reset gelene kadar
        endcase
    assign unlocked = (durum == ACIK);
endmodule
```



Çalışma notundaki çözümden farkı: çıkış ayrı bir reg değil durumdan üretiliyor, açık durumdaki etkisiz `if (reset)` satırı yok.

S1''de 1 gelince S0''a dönmek "yanlış girilirse sıfırlansın" cümlesinin karşılığıdır. Sonucu: 1, 1, 0, 1 girişi kilidi açmaz. Bir **dizi yakalayıcı** istenseydi S1''de kalınırdı.

Testbench yazarken saati çeviren satırı (`always #5 clk = ~clk;`) unutma ve girişi düşen kenarda değiştir.', 3, 'Vize çalışma notları · Düğme ve şifre makineleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-sifre-1101', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Yanlış bitte hep S0''a dönen 101 kilidine 1, 1, 0, 1, 0, 1 giriliyor. Kilit kaçıncı bitte açılır?', '{"choices":["4. bitte","Hiç açılmaz","6. bitte","5. bitte"]}', '{"index":2}', 'S0 –1→ S1 –1→ S0 –0→ S0 –1→ S1 –0→ S2 –1→ açık: **6. bitte**. Dizi yakalayıcı aynı girişte 4. bitte bulurdu.', 3, '6. ünite, Düğme ve şifre makineleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-yutucu', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'Kilit makinesinde "açık" durumundan yalnızca reset ile çıkılması nasıl kodlanır?', '{"choices":["O dalda durum kendisine atanır","O dal case''den silinip default S0 yapılır","O dala bir reset koşulu yazılır","Çıkış tersine çevrilir"]}', '{"index":0}', 'Her giriş için aynı durumda kalınır. Dalın içine `if (reset)` yazmak işe yaramaz; reset zaten yukarıda yakalanır ve o satıra hiç gelinmez.', 2, '6. ünite, Düğme ve şifre makineleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-bekleme', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'Bir durumda tam 12 saat kalınacak. 0''dan başlayan sayıcı hangi değere gelince geçiş yapılır?

____', '{"blanks":1}', '{"blanks":[["11"]]}', '0''dan 11''e 12 değer vardır. N saat için **N − 1**.', 2, '6. ünite, Sayıcılı durum makinesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-trafik-tur', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'Saat 10 Hz. Kırmızı 6 s, yeşil 5 s, sarı 1 s sürecek. Tam tur kaç saat çevrimidir ve en uzun durum için sayıcı kaç bit olmalıdır?

____ çevrim, ____ bit', '{"blanks":2}', '{"blanks":[["120"],["6"]]}', '6 + 5 + 1 = 12 s, 12 × 10 = **120** çevrim. Kırmızı 60 çevrim: sayıcı 0''dan 59''a gider, 59 < 64 = 2⁶, **6** bit.', 2, '6. ünite, Sayıcılı durum makinesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-sayac-yarar', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', '"1000 saat bekle" işini durum makinesine eklemenin uygun yolu hangisidir?', '{"choices":["1000 bekleme durumu eklemek","Bekleme durumu ve bir sayıcı eklemek","Saat frekansını 1000''e bölmek","`#1000` gecikmesi yazmak"]}', '{"index":1}', 'Sayma işi 10 bitlik sayıcıya, denetim durum makinesine kalır. `#1000` sentezlenmez; saati bölmek bütün makineyi yavaşlatır.', 2, '6. ünite, Sayıcılı durum makinesi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-uart-bit', 'vlsi', 'vl-u6', 6, 'num', 'derived', 'Saat 50 MHz, hız 9600 baud. Bir bit yaklaşık kaç saat sürer? (En yakın tam sayı)

____ saat', '{"blanks":1}', '{"blanks":[["5208"]]}', '50.000.000 / 9600 = 5208,3 → **5208**.', 2, '6. ünite, UART alıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-uart-sira', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'UART hattında başlangıç bitinden sonra sırayla 1, 1, 0, 0, 0, 0, 1, 0 geliyor. Gönderilen bayt nedir?', '{"choices":["8''hC2","8''h43","8''h3D","8''h34"]}', '{"index":1}', 'Önce düşük bit gelir. Tersten yazınca 0100_0011 = **43** (ASCII C).', 2, '6. ünite, UART alıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-uart-orta', 'vlsi', 'vl-u6', 6, 'mcq', 'derived', 'UART alıcısı bitleri neden ortasında örnekler?', '{"choices":["Orada gerilim daha yüksek olduğu için","Dur biti ortada geldiği için","Kenarlara en uzak, en güvenli an olduğu için","Sayıcı ancak orada sıfırlandığı için"]}', '{"index":2}', 'İki tarafın saati biraz farklıdır, kayma her bitte birikir. Ortadan başlamak iki yöne de yarım bitlik pay bırakır.', 2, '6. ünite, UART alıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-uart-cerceve', 'vlsi', 'vl-u6', 6, 'num', 'derived', '115200 baud, 8 veri biti, 1 başlangıç ve 1 dur biti ile saniyede en çok kaç bayt gönderilir?

____ bayt', '{"blanks":1}', '{"blanks":[["11520"]]}', 'Her bayt hatta 10 bit tutar: 115.200 / 10 = **11.520**.', 2, '6. ünite, UART alıcı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-senkron-okuma', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', '`always @(posedge clk) dout <= bellek[adres];` yazımında veri ne zaman çıkar?', '{"choices":["Adres değişir değişmez","Adresin görüldüğü kenardan sonra","Yazma izni gelince","İki kenar sonra"]}', '{"index":1}', 'Okuma senkrondur: kenar adresi örnekler, veri o kenardan sonra `dout`''tadır. Adres verildiği anda çıkışta önceki okumanın sonucu durur.', 1, '7. ünite, Senkron RAM', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-ram-ayni', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'bellek[3] = 8. Aynı kenarda we = 1, waddr = 3, din = 5 ve raddr = 3. Kenardan sonra dout ve bellek[3] kaçtır?

```
always @(posedge clk) begin
    if (we) bellek[waddr] <= din;
    dout <= bellek[raddr];
end
```

', '{"choices":["dout = 5, bellek[3] = 5","dout = 5, bellek[3] = 8","dout = x, bellek[3] = 5","dout = 8, bellek[3] = 5"]}', '{"index":3}', '`<=` sağ tarafı kenar anındaki değerle okur: **eski** 8 çıkar, yeni 5 yazılır.', 3, '7. ünite, Senkron RAM', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-ram-reset', 'vlsi', 'vl-u7', 7, 'tf', 'derived', 'FIFO''yu resetlemek için bellek içeriğini silmek gerekmez, işaretçileri sıfırlamak yeter.', '{}', '{"value":true}', 'İşaretçiler eşitlenince FIFO boş sayılır; eski veriler okunamaz ve üzerlerine yazılır.', 2, '7. ünite, Senkron RAM', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-fifo-sira', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'Boş bir FIFO''ya 4, 9, 2 yazılıyor, iki kez okunuyor, 7 yazılıyor, bir kez daha okunuyor. Son okunan nedir?', '{"choices":["7","9","2","4"]}', '{"index":2}', 'Okuma sırası yazma sırasıdır: 4, 9, sonra **2**. 7 hâlâ içeridedir.', 1, '7. ünite, FIFO ve işaretçiler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-isaretci-son', 'vlsi', 'vl-u7', 7, 'num', 'derived', '8 gözlü FIFO resetten sonra 11 yazma ve 6 okuma yapıyor (hiçbiri reddedilmedi). 3 bitlik yazma ve okuma adresleri kaçtır, içeride kaç eleman vardır?

yazma: ____, okuma: ____, eleman: ____', '{"blanks":3}', '{"blanks":[["3"],["6"],["5"]]}', '11 mod 8 = **3**, 6 mod 8 = **6**, 11 − 6 = **5** eleman. Yazma adresi başa dönmüştür.', 2, '7. ünite, FIFO ve işaretçiler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-isaretci-anlam', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', '`wptr` sıradaki boş gözü gösteriyorsa yazma işleminde sıra nasıldır?', '{"choices":["Gösterdiği göze yazılır, sonra bir artar","Önce bir artar, sonra yazılır","Yalnız artar, veri kayar","Bir azalır, sonra yazılır"]}', '{"index":0}', '`bellek[wptr] <= din; wptr <= wptr + 1;`. Aynı kenarda olurlar ve bellek eski `wptr` ile adreslenir.', 2, '7. ünite, FIFO ve işaretçiler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-bos-dolu', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'İşaretçiler yalnız adres kadar bit içeriyorsa `wptr == rptr` ne anlama gelir?', '{"choices":["Kesinlikle boş","Kesinlikle dolu","Boş ya da dolu, ayırt edilemez","Yalnız bir eleman var"]}', '{"index":2}', 'Yazma işaretçisi tam tur atınca okumaya yetişir. Ayırmak için eleman sayacı ya da fazladan bir işaretçi biti gerekir.', 2, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-sayac-bit', 'vlsi', 'vl-u7', 7, 'num', 'derived', '32 gözlü FIFO''da adres ve eleman sayacı en az kaçar bit olmalıdır?

Adres: ____, sayaç: ____', '{"blanks":2}', '{"blanks":[["5"],["6"]]}', 'Adres 0-31: **5** bit. Sayaç 0-32, yani 33 değer: **6** bit. 5 bitlik sayaç 32''yi 0 görür ve dolu FIFO boş sanılır.', 2, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-fazla-bit', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', '8 gözlü FIFO 4 bitlik işaretçi kullanıyor. wptr = 1010, rptr = 0010. FIFO ne durumdadır?', '{"choices":["Boş","Dolu","2 eleman var","Hatalı durum"]}', '{"index":1}', 'Alt üç bit aynı (010), üst bit farklı: **dolu**. Fark da bunu söyler: 10 − 2 = 8.', 3, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-fark', 'vlsi', 'vl-u7', 7, 'num', 'derived', '8 gözlü FIFO''da 4 bitlik işaretçiler wptr = 4''b0001, rptr = 4''b1110. Kaç eleman var?

____', '{"blanks":1}', '{"blanks":[["3"]]}', 'Fark 4 bitte alınır: 1 − 14 = −13, 16 eklenince **3**. İkili çıkarma bunu kendiliğinden yapar.', 3, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-fifo-yaz', 'vlsi', 'vl-u7', 7, 'yaz', 'derived', '8 bit genişliğinde 16 gözlü senkron FIFO yaz. clk, rst, wr_en, rd_en, din girişleri; dout, full, empty çıkışları olsun. Dolu ve boş için **eleman sayacı** kullan.', '{}', '{}', '

```
module fifo16 (
    input            clk, rst, wr_en, rd_en,
    input      [7:0] din,
    output reg [7:0] dout,
    output           full, empty
);
    reg [7:0] bellek [0:15];
    reg [3:0] wptr, rptr;
    reg [4:0] adet;                       // 0''dan 16''ya

    assign full  = (adet == 5''d16);
    assign empty = (adet == 5''d0);
    wire yaz = wr_en && !full;            // kabul edilen işlemler
    wire oku = rd_en && !empty;

    always @(posedge clk)
        if (rst) begin
            wptr <= 0; rptr <= 0; adet <= 0;
        end else begin
            if (yaz) begin
                bellek[wptr] <= din;
                wptr <= wptr + 1''b1;
            end
            if (oku) begin
                dout <= bellek[rptr];
                rptr <= rptr + 1''b1;
            end
            case ({yaz, oku})
                2''b10:   adet <= adet + 1''b1;
                2''b01:   adet <= adet - 1''b1;
                default: adet <= adet;
            endcase
        end
endmodule
```



Puan getiren üç yer:

- Sayaç 5 bittir; 4 bit 16''yı tutamaz.
- Yazma ve okuma `full` ve `empty` ile korunur.
- Aynı anda yazma ve okumada sayaç **değişmez**. İki ayrı `if` içinde artırıp azaltmak hatalıdır, son atama kazanır.', 3, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-ayni-anda', 'vlsi', 'vl-u7', 7, 'num', 'derived', 'Ne dolu ne boş olan bir FIFO''da 5 eleman var. Aynı kenarda hem yazma hem okuma kabul edilirse eleman sayısı kaç olur?

____', '{"blanks":1}', '{"blanks":[["5"]]}', 'Bir girer, bir çıkar: değişmez. İki işaretçi de birer artar.', 1, '7. ünite, Aynı anda yazma ve okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-hatali-izle', 'vlsi', 'vl-u7', 7, 'num', 'derived', 'adet = 4 iken iki kenar boyunca hem yaz hem oku 1, sonra bir kenar yalnız yaz 1 oluyor. Sayaç kaç gösterir, içeride gerçekte kaç eleman vardır?

```
if (yaz) adet <= adet + 1;
if (oku) adet <= adet - 1;
```

Sayaç: ____, gerçek: ____', '{"blanks":2}', '{"blanks":[["3"],["5"]]}', 'İkisi birden gelince son satır kazanır: 4 → 3 → 2. Sonra yazma: **3**. Gerçekte iki kenarda sayı 4 kalmış, sonra **5** olmuştur. Sayaç 0''a inince 2 eleman içeride mahsur kalır.', 3, '7. ünite, Aynı anda yazma ve okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-dolu-ikisi', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', '`yaz = wr_en && !full`, `oku = rd_en && !empty` kullanan FIFO **doluyken** iki istek birden geliyor. Ne olur?', '{"choices":["İkisi de yapılır, sayı değişmez","Yalnız yazma yapılır","Hiçbiri yapılmaz","Yalnız okuma yapılır, sayı bir azalır"]}', '{"index":3}', 'full = 1 olduğu için yazma reddedilir. Yazan taraf isteğini bir sonraki saatte yinelemelidir, yoksa veri kaybolur.', 3, '7. ünite, Aynı anda yazma ve okuma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-derinlik', 'vlsi', 'vl-u7', 7, 'num', 'derived', 'Yazan taraf 80 MHz''de her saatte bir sözcük, okuyan taraf 50 MHz''de her saatte bir sözcük işliyor. 160 sözcüklük aralıksız öbek için en az kaç göz gerekir? 2''nin kuvveti olarak kaç seçilir?

en az: ____, seçilen: ____', '{"blanks":2}', '{"blanks":[["60"],["64"]]}', 'Öbek 160 / 80 MHz = 2 µs sürer. Bu sürede 2 µs × 50 MHz = 100 sözcük okunur. 160 − 100 = **60**, seçilen **64**.', 3, '7. ünite, Okuma gecikmesi ve derinlik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-tasma', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'Yazma sürekli saatte 1, okuma sürekli saatte 0,8 sözcük. Taşmayı önlemek için hangisi doğrudur?', '{"choices":["8 göz yeter","Hiçbir derinlik yetmez","64 göz yeter","1024 göz yeter"]}', '{"index":1}', 'Fark sonsuza kadar birikir. FIFO geçici dalgalanmayı emer; ortalama hızlar eşitlenmeli ya da yazan bekletilmelidir.', 2, '7. ünite, Okuma gecikmesi ve derinlik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-erken-oku', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'Yazmaçlı çıkışlı FIFO''da okuyan modül, isteğin verildiği saatte `dout`''u saklıyor. Ne saklar?', '{"choices":["Bir önceki okumanın verisini","Doğru veriyi","Bir sonraki elemanı","Her zaman 0"]}', '{"index":0}', 'Veri, isteğin görüldüğü kenardan sonra çıkar. Eski dönem projesindeki hata buydu; çare `gecerli <= rd_en && !empty;` işaretini beklemektir.', 3, '7. ünite, Okuma gecikmesi ve derinlik', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-iki-ff', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'Başka saat alanından gelen tek bitlik sinyal neden iki flip-flop''tan geçirilir?', '{"choices":["Sinyali iki saat hızlandırmak için","Sinyalin tersini almak için","Yarı kararlı değer otursun diye","Asenkron reseti kaldırmak için"]}', '{"index":2}', 'Birinci flip-flop titreyebilir; ikincinin kenarına kadar geçen bir saat, olasılığı çok küçültür. Sıfırlamaz.', 2, '7. ünite, Saat alanları ve asenkron FIFO', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-gray', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', 'Asenkron FIFO''da işaretçiler öteki saat alanına neden Gray kodla geçirilir?', '{"choices":["Daha az bit tuttuğu için","Toplaması daha hızlı olduğu için","Boş bayrağı gerekmediği için","Ardışık kodlar tek bit farklı olduğu için"]}', '{"index":3}', 'Geçiş anında örneklenirse ya eski ya yeni değer okunur. İkili kodda 0111 → 1000 geçişinde dört bit birden değişir ve saçma bir değer okunabilir.', 2, '7. ünite, Saat alanları ve asenkron FIFO', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-gray-hesap', 'vlsi', 'vl-u7', 7, 'mcq', 'derived', '`gray = ikili ^ (ikili >> 1)` ile 4''b0110 hangi Gray koda dönüşür?', '{"choices":["4''b0101","4''b0111","4''b1010","4''b0011"]}', '{"index":0}', '0110 XOR 0011 = **0101**.', 2, '7. ünite, Saat alanları ve asenkron FIFO', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-sekiz-esleyici', 'vlsi', 'vl-u7', 7, 'tf', 'derived', '8 bitlik bir sayıyı başka saat alanına geçirmek için her bite ayrı iki flip-flop koymak yeterlidir.', '{}', '{"value":false}', 'Bitler farklı saatlerde oturabilir, karşı taraf hiç var olmamış bir sayı okur. Çok bitli veri için asenkron FIFO ya da el sıkışma kullanılır.', 3, '7. ünite, Saat alanları ve asenkron FIFO', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-standart-hucre', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Standart hücrelerin ortak özelliği hangisidir?', '{"choices":["Hepsi aynı genişliktedir","Hepsi aynı yüksekliktedir","Hepsi aynı işlevi yapar","Hepsi aynı gecikmeye sahiptir"]}', '{"index":1}', 'Aynı yükseklik, hücrelerin sıralara dizilmesini ve besleme hatlarının birleşmesini sağlar. Genişlik işleve göre değişir.', 1, '8. ünite, ASIC türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-basabas', 'vlsi', 'vl-u8', 8, 'num', 'derived', 'Kapı dizisi: NRE 60.000, birim 15. Standart hücre: NRE 300.000, birim 9. Kaç adette maliyetler eşitlenir?

____ adet', '{"blanks":1}', '{"blanks":[["40000"]]}', '(300.000 − 60.000) / (15 − 9) = 240.000 / 6 = **40.000**. Daha çok üretilecekse standart hücre ucuzdur.', 2, '8. ünite, ASIC türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-kapi-dizisi', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Kapı dizisinde müşteriye özel olarak üretilen katmanlar hangileridir?', '{"choices":["Yalnız difüzyon","Bütün katmanlar","Yalnız polisilikon","Yalnız metal"]}', '{"index":3}', 'Transistörler önceden üretilip bekletilir, bağlantı metal maskeleriyle yapılır. Süre kısalır, ama alan verimi standart hücreden düşüktür.', 2, '8. ünite, ASIC türleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-kullanim', 'vlsi', 'vl-u8', 8, 'num', 'derived', 'Çekirdek alanı 4 mm², hücrelerin toplam alanı 3 mm². Kullanım oranı yüzde kaçtır?

% ____', '{"blanks":1}', '{"blanks":[["75"]]}', '3 / 4 = **%75**. Kalan alan teller ve sonradan eklenecek tamponlar içindir.', 1, '8. ünite, Yerleşim planı (floorplanning)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-cekirdek', 'vlsi', 'vl-u8', 8, 'num', 'derived', 'Hücre alanı 3,6 mm², hedef kullanım %80, en-boy oranı 2 (yükseklik / genişlik). Çekirdeğin genişliği ve yüksekliği kaç mm''dir?

genişlik: ____ mm, yükseklik: ____ mm', '{"blanks":2}', '{"blanks":[["1.5"],["3"]]}', 'Çekirdek alanı 3,6 / 0,8 = 4,5 mm². 2g² = 4,5, g² = 2,25, g = **1,5**; yükseklik **3**.', 2, '8. ünite, Yerleşim planı (floorplanning)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-makro', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'RAM ve PLL gibi makrolar neden genellikle çekirdeğin kenarlarına konur?', '{"choices":["Ortada hücrelere ve tellere kesintisiz alan kalsın diye","Makroların besleme bağlantısı hiç olmadığı için","Makrolar en son katmanda üretildiği için","Tasarım kuralları ortayı yasakladığı için"]}', '{"index":0}', 'Ortadaki büyük blok telleri çevresinden dolaştırır; yollar uzar, sıkışıklık artar.', 2, '8. ünite, Yerleşim planı (floorplanning)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-ir', 'vlsi', 'vl-u8', 8, 'tf', 'derived', 'Güç şeritleri fazla ince olursa yonganın ortasındaki hücreler yavaşlayabilir.', '{}', '{"value":true}', 'Telin direncinde gerilim düşer (IR drop), hücre daha düşük beslemeyle çalışır ve gecikmesi artar.', 2, '8. ünite, Yerleşim planı (floorplanning)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-fmax', 'vlsi', 'vl-u8', 8, 'num', 'derived', 't_cq = 0,4 ns, en uzun mantık yolu 1,8 ns, kurulum süresi 0,3 ns. En yüksek saat frekansı kaç MHz''dir?

____ MHz', '{"blanks":1}', '{"blanks":[["400"]]}', 'T = 0,4 + 1,8 + 0,3 = 2,5 ns. f = 1 / 2,5 ns = **400 MHz**.', 2, '8. ünite, Yerleştirme, saat ağacı ve zamanlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-tutma', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Üretilmiş bir yongada tutma süresi ihlali var. Saat frekansını düşürmek işe yarar mı?', '{"choices":["Evet, periyot uzar ve ihlal kaybolur","Evet, ama yalnız düşük sıcaklıkta","Hayır, tutma koşulunda periyot yer almaz","Hayır, çünkü frekans artırılmalıdır"]}', '{"index":2}', 'Koşul t_cq + t_mantık ≥ t_tutma + kayma; içinde T yoktur. Tasarım aşamasında kısa yola gecikme eklenir. **Kurulum** ihlali ise saati yavaşlatınca düzelir.', 2, '8. ünite, Yerleştirme, saat ağacı ve zamanlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-pay', 'vlsi', 'vl-u8', 8, 'num', 'derived', 'Saat 250 MHz. Bir yolun saat-çıkış, mantık ve kurulum toplamı 4,6 ns. Pay (slack) kaç ns''dir?

____ ns', '{"blanks":1}', '{"blanks":[["-0.6"]]}', 'T = 4 ns. Pay = 4 − 4,6 = **−0,6 ns**: ihlal var. Mantık kısaltılır ya da boru hattıyla bölünür.', 2, '8. ünite, Yerleştirme, saat ağacı ve zamanlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-kisa-yol', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Kaydırmalı yazmaç neden özellikle tutma süresi açısından risklidir?', '{"choices":["Çok fazla güç harcadığı için","Arada mantık gecikmesi olmadığı için","Kurulum süresi negatif olduğu için","Saati asenkron olduğu için"]}', '{"index":1}', 't_mantık ≈ 0: koşul t_cq ≥ t_tutma + kayma olur. Saat kayması büyükse yeni veri, eski veri örneklenmeden ulaşır.', 3, '8. ünite, Yerleştirme, saat ağacı ve zamanlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-boru', 'vlsi', 'vl-u8', 8, 'tf', 'derived', 'Uzun bir mantık yolunun ortasına yazmaç koymak saat frekansını artırabilir, ama sonucu bir saat geciktirir.', '{}', '{"value":true}', 'Buna boru hattı denir. Her saatte yeni bir giriş alınabildiği için toplam iş hızı artar.', 1, '8. ünite, Yerleştirme, saat ağacı ve zamanlama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-lvs', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Çizimde bir tel unutulmuş, ama bütün aralık ve genişlikler kurala uygun. Bunu hangi denetim bulur?', '{"choices":["DRC","İşlevsel benzetim","Sentez","LVS"]}', '{"index":3}', '**LVS** çizimden devreyi çıkarıp bağlantı listesiyle karşılaştırır. DRC yalnız geometriye bakar.', 2, '8. ünite, Tasarım kuralları, DRC ve LVS', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-lambda', 'vlsi', 'vl-u8', 8, 'num', 'derived', 'En küçük geçit uzunluğu 2λ = 130 nm olan bir süreçte 4λ aralık kaç nm''dir?

____ nm', '{"blanks":1}', '{"blanks":[["260"]]}', 'λ = 65 nm, 4λ = **260 nm**.', 2, '8. ünite, Tasarım kuralları, DRC ve LVS', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-erc', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Hiçbir yere bağlanmamış bir transistör geçidini asıl arayan denetim hangisidir?', '{"choices":["ERC","DRC","STA","ATPG"]}', '{"index":0}', '**ERC** elektriksel bağlantı kurallarına bakar: boşta geçit, bağlanmamış kuyu, beslemeler arası kısa devre.', 2, '8. ünite, Tasarım kuralları, DRC ve LVS', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-cevreleme', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Bağlantı deliğinin çevresinde metal payı bırakılmasının nedeni nedir?', '{"choices":["Deliğin direncini artırmak","Katmanlar arasında sığa oluşturmak","Maskeler biraz kaysa da bağlantıyı korumak","Metali daha hızlı soğutmak"]}', '{"index":2}', 'Her katman ayrı maskeyle desenlenir ve hizalama kusursuz değildir. Pay, deliğin metalin dışına taşmasını önler.', 2, '8. ünite, Tasarım kuralları, DRC ve LVS', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-uyarma', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Bir hattaki takılı-1 hatasını uyarmak için o hatta hangi değer üretilmelidir?', '{"choices":["1","0","z","Fark etmez"]}', '{"index":1}', 'Takıldığı değerin **tersi**: sağlam yongada 0, arızalıda 1 olur ve fark doğar.', 1, '8. ünite, Üretim testi ve hata modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-etkisiz', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Hata etkisini 2 girişli bir VEYA DEĞİL kapısından geçirmek için öteki girişe ne verilir?', '{"choices":["1","x","Hatalı hattın tersi","0"]}', '{"index":3}', 'VEYA ve VEYA DEĞİL için etkisiz değer **0**''dır. 1 verilirse çıkış öteki girişten bağımsız olur.', 2, '8. ünite, Üretim testi ve hata modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-vektor-veya', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Y = (A & B) | C devresinde B girişindeki takılı-1 hatasını yakalayan vektör (A, B, C) hangisidir?', '{"choices":["1, 0, 0","0, 0, 0","1, 1, 0","1, 0, 1"]}', '{"index":0}', 'Uyarma: B = 0. VE kapısından geçiş: A = 1. VEYA kapısından geçiş: C = 0. Sağlam Y = 0, arızalı Y = 1.', 3, '8. ünite, Üretim testi ve hata modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-kapsam', 'vlsi', 'vl-u8', 8, 'num', 'derived', '40 hatlı devrede tek takılı kalma hataları modelleniyor. Test vektörleri 76 hatayı yakalıyor. Hata kapsamı yüzde kaçtır?

% ____', '{"blanks":1}', '{"blanks":[["95"]]}', 'Her hat için iki hata: 2 × 40 = 80. 76 / 80 = **%95**.', 2, '8. ünite, Üretim testi ve hata modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-test-dogrulama', 'vlsi', 'vl-u8', 8, 'tf', 'derived', 'Tasarım benzetimle doğrulandıysa üretilen yongaların tek tek sınanması gerekmez.', '{}', '{"value":false}', 'Doğrulama tasarımın, test ise **her yonganın** sağlamlığını gösterir. Toz, hizalama ve katkılama kusurları yongadan yongaya değişir.', 1, '8. ünite, Üretim testi ve hata modelleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-tarama-saat', 'vlsi', 'vl-u8', 8, 'num', 'derived', '100 flip-flop''luk tek tarama zinciriyle 10 vektör uygulanıyor. Yeni vektör yüklenirken önceki yanıt dışarı kaydırılıyor. Toplam kaç saat gerekir?

____ saat', '{"blanks":1}', '{"blanks":[["1110"]]}', 'Vektör başına 100 yükleme + 1 yakalama: 10 × 101 = 1010. Son yanıtın çıkması için 100 daha: **1110**.', 3, '8. ünite, Test edilebilir tasarım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-lfsr', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'BIST''te sözde rastgele test vektörlerini üreten blok hangisidir?', '{"choices":["PLL","FIFO","LFSR","DRC"]}', '{"index":2}', 'Geri beslemeli kaydırmalı yazmaç (LFSR) az donanımla uzun, tekrarlanabilir diziler üretir.', 2, '8. ünite, Test edilebilir tasarım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-denetlenebilir', 'vlsi', 'vl-u8', 8, 'fill', 'derived', 'İç bir hattı birincil girişlerden istenen değere getirebilme kolaylığına ____, değerini çıkışlardan görebilme kolaylığına gözlenebilirlik denir.', '{"blanks":1}', '{"blanks":[["denetlenebilirlik","kontrol edilebilirlik","controllability"]]}', 'Tarama zinciri ikisini birden artırır: flip-flop''lara hem yazılır hem okunur.', 2, '8. ünite, Test edilebilir tasarım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-yakalama', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Tarama testinde kombinasyonel mantığın sonucu flip-flop''lara hangi durumda yakalanır?', '{"choices":["SE = 1 iken kaydırma sırasında","SE = 0 iken verilen tek saatte","Reset etkinken","Saat dururken"]}', '{"index":1}', 'SE = 0''da flip-flop''lar normal D girişinden, yani mantığın çıkışından yüklenir. Sonra SE = 1 ile sonuç dışarı kaydırılır.', 2, '8. ünite, Test edilebilir tasarım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-apb', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'AMBA ailesinde UART ve zamanlayıcı gibi yavaş çevre birimleri için düşünülen basit veri yolu hangisidir?', '{"choices":["AHB","ASB","Avalon","APB"]}', '{"index":3}', '**APB** (peripheral bus) basit ve az güç harcar. AHB hızlı bloklar içindir, ASB onun eskisidir; Avalon ise AMBA''dan değil, Altera''dandır.', 1, '8. ünite, Yonga içi veri yolları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-8-hakem', 'vlsi', 'vl-u8', 8, 'mcq', 'derived', 'Aynı veri yolunu iki yönetici birden istediğinde kimin kullanacağına karar veren blok hangisidir?', '{"choices":["Hakem","Köprü","Kod çözücü","Saat ağacı"]}', '{"index":0}', '**Hakem** (arbiter) sabit öncelikle ya da sırayla izin verir. Köprü iki ayrı veri yolunu birbirine bağlar.', 1, '8. ünite, Yonga içi veri yolları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-temel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-moore';
UPDATE questions SET kavram = 'u1-temel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-moore-hesap';
UPDATE questions SET kavram = 'u1-temel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-dennard';
UPDATE questions SET kavram = 'u1-temel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-ppa';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-pmos';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-ve-transistor';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-nor-yapi';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-aoi';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-guc';
UPDATE questions SET kavram = 'u1-cmos', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-iletim';
UPDATE questions SET kavram = 'u1-uretim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-litografi';
UPDATE questions SET kavram = 'u1-uretim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-maske';
UPDATE questions SET kavram = 'u1-uretim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-kesisim';
UPDATE questions SET kavram = 'u1-uretim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-hizali';
UPDATE questions SET kavram = 'u1-gosterim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-sentez-yon';
UPDATE questions SET kavram = 'u1-gosterim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-netlist-gosterim';
UPDATE questions SET kavram = 'u1-gosterim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-fiziksel-degil';
UPDATE questions SET kavram = 'u1-hiyerarsi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-duzenlilik';
UPDATE questions SET kavram = 'u1-hiyerarsi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-kopya';
UPDATE questions SET kavram = 'u1-hiyerarsi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-asagidan';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-akis-sira';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-arka-uc';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-tapeout';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-esleme';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-1-benzetim-turu';
UPDATE questions SET kavram = 'u2-modul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-endmodule';
UPDATE questions SET kavram = 'u2-modul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-harf';
UPDATE questions SET kavram = 'u2-modul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-port-bit';
UPDATE questions SET kavram = 'u2-net', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-reg-kural';
UPDATE questions SET kavram = 'u2-net', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-output-reg';
UPDATE questions SET kavram = 'u2-net', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-baslangic';
UPDATE questions SET kavram = 'u2-net', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-x-ve';
UPDATE questions SET kavram = 'u2-net', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-gizli-tel';
UPDATE questions SET kavram = 'u2-sabit', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s2a';
UPDATE questions SET kavram = 'u2-sabit', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s3a';
UPDATE questions SET kavram = 'u2-sabit', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-tasma';
UPDATE questions SET kavram = 'u2-sabit', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-altcizgi';
UPDATE questions SET kavram = 'u2-sabit', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-isaretli-sabit';
UPDATE questions SET kavram = 'u2-islem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-ve-farki';
UPDATE questions SET kavram = 'u2-islem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-cogaltma';
UPDATE questions SET kavram = 'u2-islem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-indirgeme';
UPDATE questions SET kavram = 'u2-islem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-isaret-genislet';
UPDATE questions SET kavram = 'u2-islem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-uclu-esit';
UPDATE questions SET kavram = 'u2-kapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-ilk-port';
UPDATE questions SET kavram = 'u2-kapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-2-kapi-oku';
UPDATE questions SET kavram = 'u2-kapi', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-n-lojik';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s1';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s4';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-nokta';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-iki-suren';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-alt-cikis';
UPDATE questions SET kavram = 'u2-yapisal', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-2-zincir';
UPDATE questions SET kavram = 'u3-assign', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-mux-ifade';
UPDATE questions SET kavram = 'u3-assign', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-secme-biti';
UPDATE questions SET kavram = 'u3-assign', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-mux-islev';
UPDATE questions SET kavram = 'u3-assign', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-assign-sira';
UPDATE questions SET kavram = 'u3-always', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-yildiz';
UPDATE questions SET kavram = 'u3-always', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-case-10';
UPDATE questions SET kavram = 'u3-always', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-oncelik';
UPDATE questions SET kavram = 'u3-always', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-n-mux4';
UPDATE questions SET kavram = 'u3-latch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-latch-tanim';
UPDATE questions SET kavram = 'u3-latch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-latch-default';
UPDATE questions SET kavram = 'u3-latch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-else-saatli';
UPDATE questions SET kavram = 'u3-latch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-latch-duzelt';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s1a';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s1b';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-3-elde-bit';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-3-dalgali';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-3-isaretli-tasma';
UPDATE questions SET kavram = 'u3-toplayici', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-n-topla-cikar';
UPDATE questions SET kavram = 'u3-karsilastirici', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-n-kars2';
UPDATE questions SET kavram = 'u3-karsilastirici', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-isaretsiz';
UPDATE questions SET kavram = 'u3-karsilastirici', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-3-kodcozucu';
UPDATE questions SET kavram = 'u4-dff', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-kenar';
UPDATE questions SET kavram = 'u4-dff', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-saat-kapisi';
UPDATE questions SET kavram = 'u4-dff', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-4-qn';
UPDATE questions SET kavram = 'u4-atama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-atama-devre';
UPDATE questions SET kavram = 'u4-atama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-degis-tokus';
UPDATE questions SET kavram = 'u4-atama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-son-atama';
UPDATE questions SET kavram = 'u4-atama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-iki-always';
UPDATE questions SET kavram = 'u4-reset', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-senkron';
UPDATE questions SET kavram = 'u4-reset', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-negedge';
UPDATE questions SET kavram = 'u4-reset', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-kisa-darbe';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s4a';
UPDATE questions SET kavram = 'u4-aralik', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s4b';
UPDATE questions SET kavram = 'u4-aralik', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s4c';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-mod';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-sayac-x';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-dalgali-saat';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-n-asenkron';
UPDATE questions SET kavram = 'u4-sayici', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-n-say59';
UPDATE questions SET kavram = 'u4-aralik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-kac-saat';
UPDATE questions SET kavram = 'u4-aralik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-periyot-aralik';
UPDATE questions SET kavram = 'u4-aralik', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-komb-kars';
UPDATE questions SET kavram = 'u4-kaydirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-onceki-deger';
UPDATE questions SET kavram = 'u4-kaydirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-saga-kaydir';
UPDATE questions SET kavram = 'u4-kaydirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-kaydir-sonuc';
UPDATE questions SET kavram = 'u4-kaydirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-4-kaydir-carp';
UPDATE questions SET kavram = 'u4-kaydirma', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-n-kaydir8';
UPDATE questions SET kavram = 'u4-dizi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s2b';
UPDATE questions SET kavram = 'u4-dizi', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s3b';
UPDATE questions SET kavram = 'u4-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-adres-bit';
UPDATE questions SET kavram = 'u4-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-4-kapasite';
UPDATE questions SET kavram = 'u5-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-port-yok';
UPDATE questions SET kavram = 'u5-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-reg-wire';
UPDATE questions SET kavram = 'u5-yapi', yedek = 0, etiketler = 'calisma' WHERE id = 'vl-5-abc-tb';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c24-s2';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-ce-f1';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-5-toplam';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-5-timescale';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-5-iki-initial';
UPDATE questions SET kavram = 'u5-gecikme', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-5-dalga-xor';
UPDATE questions SET kavram = 'u5-gorev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-monitor';
UPDATE questions SET kavram = 'u5-gorev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-finish';
UPDATE questions SET kavram = 'u5-gorev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-strobe';
UPDATE questions SET kavram = 'u5-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-periyot';
UPDATE questions SET kavram = 'u5-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-saat-yok';
UPDATE questions SET kavram = 'u5-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-clk-x';
UPDATE questions SET kavram = 'u5-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-hata-kacar';
UPDATE questions SET kavram = 'u5-arac', yedek = 0, etiketler = 'cikmis' WHERE id = 'vl-ce-arac';
UPDATE questions SET kavram = 'u5-arac', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-gtkwave';
UPDATE questions SET kavram = 'u5-arac', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-vvp';
UPDATE questions SET kavram = 'u5-sentez', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-sentezlenmez';
UPDATE questions SET kavram = 'u5-sentez', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-for';
UPDATE questions SET kavram = 'u5-sentez', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-5-initial';
UPDATE questions SET kavram = 'u6-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-durum-nedir';
UPDATE questions SET kavram = 'u6-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-uce-bolunme';
UPDATE questions SET kavram = 'u6-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-gecis-sayisi';
UPDATE questions SET kavram = 'u6-tanim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-parca';
UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-moore-cikis';
UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-ifade-mealy';
UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-mealy-durum';
UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-mealy-gosterim';
UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-moore-gec';
UPDATE questions SET kavram = 'u6-kodlama', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-ff-6';
UPDATE questions SET kavram = 'u6-kodlama', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-onehot';
UPDATE questions SET kavram = 'u6-kodlama', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-localparam';
UPDATE questions SET kavram = 'u6-kodlama', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-dar-reg';
UPDATE questions SET kavram = 'u6-yazim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-varsayilan';
UPDATE questions SET kavram = 'u6-yazim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-tek-always-gecikme';
UPDATE questions SET kavram = 'u6-yazim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-hata-bul';
UPDATE questions SET kavram = 'u6-diyagram', yedek = 0, etiketler = 'cikmis,final' WHERE id = 'vl-c23-s3';
UPDATE questions SET kavram = 'u6-diyagram', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-cikan-ok';
UPDATE questions SET kavram = 'u6-diyagram', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-koddan-iz';
UPDATE questions SET kavram = 'u6-diyagram', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-ortusen-fark';
UPDATE questions SET kavram = 'u6-diyagram', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-6-ab-fsm';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-101-s1';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-gecis-1011';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-ortusen-say';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-ortusmeyen-kural';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-101-moore-yaz';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-110-tablo';
UPDATE questions SET kavram = 'u6-kilit', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-n-dugme';
UPDATE questions SET kavram = 'u6-kilit', yedek = 0, etiketler = 'calisma,final' WHERE id = 'vl-6-sifre-yaz';
UPDATE questions SET kavram = 'u6-kilit', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-sifre-1101';
UPDATE questions SET kavram = 'u6-kilit', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-yutucu';
UPDATE questions SET kavram = 'u6-zamanli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-bekleme';
UPDATE questions SET kavram = 'u6-zamanli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-trafik-tur';
UPDATE questions SET kavram = 'u6-zamanli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-sayac-yarar';
UPDATE questions SET kavram = 'u6-uart', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-uart-bit';
UPDATE questions SET kavram = 'u6-uart', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-uart-sira';
UPDATE questions SET kavram = 'u6-uart', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-uart-orta';
UPDATE questions SET kavram = 'u6-uart', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-6-uart-cerceve';
UPDATE questions SET kavram = 'u7-ram', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-senkron-okuma';
UPDATE questions SET kavram = 'u7-ram', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-ram-ayni';
UPDATE questions SET kavram = 'u7-ram', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-ram-reset';
UPDATE questions SET kavram = 'u7-fifo', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-fifo-sira';
UPDATE questions SET kavram = 'u7-fifo', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-isaretci-son';
UPDATE questions SET kavram = 'u7-fifo', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-isaretci-anlam';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-bos-dolu';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-sayac-bit';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-fazla-bit';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-fark';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-fifo-yaz';
UPDATE questions SET kavram = 'u7-es', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-ayni-anda';
UPDATE questions SET kavram = 'u7-es', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-hatali-izle';
UPDATE questions SET kavram = 'u7-es', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-dolu-ikisi';
UPDATE questions SET kavram = 'u7-gecikme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-derinlik';
UPDATE questions SET kavram = 'u7-gecikme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-tasma';
UPDATE questions SET kavram = 'u7-gecikme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-erken-oku';
UPDATE questions SET kavram = 'u7-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-iki-ff';
UPDATE questions SET kavram = 'u7-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-gray';
UPDATE questions SET kavram = 'u7-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-gray-hesap';
UPDATE questions SET kavram = 'u7-saat', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-7-sekiz-esleyici';
UPDATE questions SET kavram = 'u8-tur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-standart-hucre';
UPDATE questions SET kavram = 'u8-tur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-basabas';
UPDATE questions SET kavram = 'u8-tur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-kapi-dizisi';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-kullanim';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-cekirdek';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-makro';
UPDATE questions SET kavram = 'u8-plan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-ir';
UPDATE questions SET kavram = 'u8-zaman', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-fmax';
UPDATE questions SET kavram = 'u8-zaman', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-tutma';
UPDATE questions SET kavram = 'u8-zaman', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-pay';
UPDATE questions SET kavram = 'u8-zaman', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-kisa-yol';
UPDATE questions SET kavram = 'u8-zaman', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-boru';
UPDATE questions SET kavram = 'u8-kural', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-lvs';
UPDATE questions SET kavram = 'u8-kural', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-lambda';
UPDATE questions SET kavram = 'u8-kural', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-erc';
UPDATE questions SET kavram = 'u8-kural', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-cevreleme';
UPDATE questions SET kavram = 'u8-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-uyarma';
UPDATE questions SET kavram = 'u8-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-etkisiz';
UPDATE questions SET kavram = 'u8-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-vektor-veya';
UPDATE questions SET kavram = 'u8-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-kapsam';
UPDATE questions SET kavram = 'u8-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-test-dogrulama';
UPDATE questions SET kavram = 'u8-dft', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-tarama-saat';
UPDATE questions SET kavram = 'u8-dft', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-lfsr';
UPDATE questions SET kavram = 'u8-dft', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-denetlenebilir';
UPDATE questions SET kavram = 'u8-dft', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-yakalama';
UPDATE questions SET kavram = 'u8-veriyolu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-apb';
UPDATE questions SET kavram = 'u8-veriyolu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'vl-8-hakem';
