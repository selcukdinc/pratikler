-- Bu dosya scripts/sorular-sql.ts ile icerik/armoni/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ta-u1', 'armoni', 'Diyatonik Akorlar ve Roman Rakamları', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ta-u2', 'armoni', 'Melodik Çizgi', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ta-u3', 'armoni', 'Ses Aralıkları, Geçişme ve Örtüşme', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ta-u4', 'armoni', 'Yakın ve Açık Yapı', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ta-u5', 'armoni', 'Hareket Türleri ve Paralel 5''li/8''liler', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-buyuk-harf', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Roman rakamı büyük harfle (IV gibi) yazılmışsa akor hangi türdendir?', '{"choices":["Majör üçlü","Minör üçlü","Eksik üçlü","Artık üçlü"]}', '{"index":0}', 'Büyük harf majör, küçük harf minör üçlüdür. Eksik üçlü küçük harf ve ° ile (vii°), artık üçlü büyük harf ve + ile (III+) yazılır.', 1, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-majorde-vii', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Majör tonda yedinci basamağa kurulan üçlü nasıl yazılır?', '{"choices":["vii°","VII","vii","VII+"]}', '{"index":0}', 'Do majörde Si-Re-Fa: Si ile Re arası küçük 3''lü, Si ile Fa arası eksik 5''li. Küçük 3''lü ve eksik 5''liden oluşan akor eksik üçlüdür: vii°.', 1, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-majorde-minorler', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Majör tonda hangi üç basamağın üçlüsü minördür?', '{"choices":["ii, iii ve vi","ii, IV ve vi","iii, V ve vi","I, IV ve V"]}', '{"index":0}', 'Majörde I, IV ve V majör; ii, iii ve vi minör; vii° eksiktir.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-re-major-akor', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Re majörde aşağıdaki akorun roman rakamı nedir?

[[G-S1-01]]', '{"choices":["ii","IV","vi","iii"]}', '{"index":0}', 'Notalar Mi, Sol ve Si: üçlü yığını Mi-Sol-Si, kök Mi. Mi, Re majörün 2. basamağıdır; Mi-Sol küçük 3''lü olduğu için akor minör: ii. Basta kök olduğu için çevrim rakamı yok.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-bb-vi', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Si bemol majörde aşağıdaki akor hangisidir?

[[G-S1-06]]', '{"choices":["vi","iii","I6","ii"]}', '{"index":0}', 'Sol, Si bemol ve Re: kök Sol. Sol, Si bemol majörün 6. basamağı; Sol-Si bemol küçük 3''lü, akor minör: vi.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-minor-v', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Mi minörde aşağıdaki akorun roman rakamı nedir?

[[G-S1-02]]', '{"choices":["V","v","III","VII"]}', '{"index":0}', 'Si, Re diyez ve Fa diyez: kök Si, Mi minörün 5. basamağı. Re diyez, yükseltilmiş 7. basamaktır (yeden); Si-Re diyez büyük 3''lü olduğu için akor majör: V.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-yeden-neden', 'armoni', 'ta-u1', 1, 'tf', 'derived', 'Minör tonda V akorunun majör olması için dizinin 7. basamağı yarım ses yükseltilir.', '{}', '{"value":true}', 'Doğal minörde 7. basamak toniğin tam ses altındadır ve v minördür. Yükseltilince yarım ses altına gelir (yeden), V majör ve vii° eksik olur.', 1, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-minor-iii', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'La minörde Do-Mi-Sol akoru nasıl yazılır?', '{"choices":["III","iii","III+","VI"]}', '{"index":0}', 'Do, La minörün 3. basamağı. III doğal minörden gelir (Sol yükseltilmez); Do-Mi-Sol majör üçlü: III. Sol diyez kullanılsaydı artık üçlü III+ olurdu.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-re-minor-vii', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Re minörde aşağıdaki akor hangisidir?

[[G-S1-07]]', '{"choices":["vii°","VII","V","iii"]}', '{"index":0}', 'Do diyez, Mi ve Sol: kök Do diyez, yani yükseltilmiş 7. basamak (yeden). Do diyez-Mi küçük 3''lü, Do diyez-Sol eksik 5''li: vii°. Doğal Do''nun üstüne kurulsaydı VII olurdu.', 3, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-alti', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'I6 yazısındaki 6 neyi söyler?', '{"choices":["Basta akorun üçlüsü var","Basta akorun beşlisi var","Akorun yedilisi var","Akor 6. basamakta"]}', '{"index":0}', '6, birinci çevrimdir: basta üçlü vardır. 64 ikinci çevrim (basta beşli); basamak rakamın kendisiyle (I, vi) gösterilir.', 1, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-fa-iv6', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Fa majörde aşağıdaki akorun tam adı nedir?

[[G-S1-03]]', '{"choices":["IV6","IV","vi","IV64"]}', '{"index":0}', 'Notalar Si bemol, Re ve Fa: kök Si bemol, Fa majörün 4. basamağı, majör üçlü. Basta Re, yani üçlü var: birinci çevrim, IV6.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-v65', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Sol majörde aşağıdaki yedili akor hangisidir?

[[G-S1-04]]', '{"choices":["V65","V7","V43","vii°6"]}', '{"index":0}', 'Re, Fa diyez, La ve Do: kökü Re olan dominant yedili. Basta Fa diyez, yani üçlü var; yedili akorun birinci çevrimi 65 ile yazılır: V65.', 3, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-42', 'armoni', 'ta-u1', 1, 'tf', 'derived', 'Yedili akorda basta yedili varsa çevrim rakamı 42 (ya da 2) yazılır.', '{}', '{"value":true}', 'Yedili akorların rakamları: kök durumu 7, birinci çevrim 65, ikinci çevrim 43, üçüncü çevrim (basta yedili) 42.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-koral-3', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Sol minördeki bu koralde 3. akorun roman rakamı nedir?

[[G-S1-05]]', '{"choices":["V","v","III","vii°"]}', '{"index":0}', '3. akorda Re, Fa diyez ve La var: kök Re, 5. basamak. Fa diyez yeden olduğu için akor majör: V.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-koral-9', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Aynı koralde 9. akor hangisidir?

[[G-S1-05]]', '{"choices":["ii°6","iv","ii°","VI6"]}', '{"index":0}', '9. akorda Do, La, Do ve Mi bemol var: üçlü yığını La-Do-Mi bemol, kök La. La, Sol minörün 2. basamağı; La-Mi bemol eksik 5''li, akor eksik: ii°. Basta Do (üçlü) olduğu için ii°6.', 3, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-koral-8', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Aynı koralde 8. akorun basında Si bemol var. Akor hangisidir?

[[G-S1-05]]', '{"choices":["i6","III","i64","VI"]}', '{"index":0}', 'Notalar Si bemol, Sol, Re ve Sol: kök Sol, yani i. Basta üçlü (Si bemol) olduğu için birinci çevrim: i6.', 2, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u1-analiz-adim', 'armoni', 'ta-u1', 1, 'mcq', 'derived', 'Dört sesli bir akoru analiz ederken kökü bulmanın yolu hangisidir?', '{"choices":["Notaları üçlüler yığını olarak dizip en alttakini bulmak","Bastaki notayı her durumda akorun kökü saymak","Sopranodaki en yüksek notayı akorun kökü saymak","En çok tekrarlanan notayı akorun kökü saymak"]}', '{"index":0}', 'Akorun notaları üst üste üçlüler olacak biçimde dizilince en alttaki nota köktür. Bas yalnız kök durumunda köktür; çevrimde basta üçlü ya da beşli olur.', 1, 'Kostka & Payne, 4. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-cogunluk', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Basit, söylenebilir bir melodi çoğunlukla nasıl ilerler?', '{"choices":["Adımla (2''lilerle)","3''lü sıçramalarla","Oktav sıçramalarıyla","Aynı notayı tekrarlayarak"]}', '{"index":0}', 'Söylenebilir melodilerde hareketin çoğu adımdır; sıçramalar renk verir ama azdır.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-sicrama-sonrasi', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Melodide büyük bir sıçramadan (örneğin 6''lı) sonra genellikle ne gelir?', '{"choices":["Zıt yönde bir adım","Aynı yönde bir sıçrama daha","Aynı notanın tekrarı","Aynı yönde bir adım"]}', '{"index":0}', 'Büyük sıçrama bir boşluk açar; melodi bu boşluğu zıt yönde adımla doldurarak dengelenir.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-yedili', 'armoni', 'ta-u2', 2, 'tf', 'derived', 'Basit melodilerde 7''li sıçrama, adım kadar doğal sayılır.', '{}', '{"value":false}', '7''li sıçrama söylemesi zor bir aralıktır; basit melodilerde kaçınılır.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-re-minor-artik', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Re minördeki bu melodide hangi iki nota arasındaki aralık kullanılmamalıdır?

[[G-S2-01]]', '{"choices":["3 ile 4 arası","1 ile 2 arası","5 ile 6 arası","6 ile 7 arası"]}', '{"index":0}', '3. nota Si bemol, 4. nota Do diyez: aralarında artık 2''li var. Minörde 6. basamaktan yükseltilmiş 7. basamağa doğrudan gidilince çıkan bu aralık söylemesi zor olduğu için kullanılmaz. 1''den 2''ye (Re-La) inen 4''lüden sonra adımla çıkılıyor; o sıçrama sorunsuz.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-artik-iki', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'La minörde aşağıdaki melodik hareketlerden hangisi artık 2''lidir?', '{"choices":["Fa''dan Sol diyeze","Sol diyezden La''ya","Mi''den Fa''ya","Re''den Mi''ye"]}', '{"index":0}', 'Fa ile Sol diyez arasında üç yarım ses vardır ama yazımı 2''lidir: artık 2''li. Sol diyez-La ve Mi-Fa küçük 2''li, Re-Mi büyük 2''lidir.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-artik-dort', 'armoni', 'ta-u2', 2, 'tf', 'derived', 'Melodide artık 4''lü (triton) sıçraması da artık 2''li gibi kaçınılan bir harekettir.', '{}', '{"value":true}', 'Artık aralıklar, artık 2''li ve artık 4''lü başta olmak üzere, basit melodilerde kullanılmaz.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-iki-tepe', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Fa majördeki bu melodinin en belirgin kusuru hangisidir?

[[G-S2-02]]', '{"choices":["En yüksek nota iki kez geliyor","Toniğe varmadan bitiyor","Artık 2''li sıçrama içeriyor","Soprano aralığının dışına çıkıyor"]}', '{"index":0}', 'Re5, 3. ve 5. notada iki kez geliyor. İyi bir melodinin tek bir tepe noktası olur; tepe tekrarlanınca çizgi doruğa ulaşamamış gibi durur. Melodi Fa ile, yani tonikle bitiyor.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-son-nota', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Sol majördeki bu melodi sonu kapanış (I) olarak neden zayıftır?

[[G-S2-04]]', '{"choices":["Son nota tonik değil","Son iki nota adımla gidiyor","Melodi tepeye çıkmıyor","Son nota çok kısa"]}', '{"index":0}', 'Melodi Re''de, yani dominantın kökünde bitiyor. Kapanışta son nota tonik (Sol) olur ve ona genellikle 2→1 ya da 7→1 adımıyla gelinir.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-kapanis', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Melodinin son toniğine en doğal hangi hareketle gelinir?', '{"choices":["2→1 ya da 7→1 adımıyla","5→1 sıçramasıyla","3→1 sıçramasıyla","1→1 tekrarıyla"]}', '{"index":0}', 'Son toniğe üstten (2→1) ya da yedenden (7→1) adımla gelmek kapanışı güçlendirir.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-uymayan', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Do majördeki bu melodide kaçıncı nota altındaki akora uymuyor?

[[G-S2-03]]', '{"choices":["5.","2.","4.","6."]}', '{"index":0}', '5. notanın altında ii (Re-Fa-La) var ama melodi Do''da. Do bu akorun üyesi değil; Re, Fa ya da La yazılmalıydı. 2. nota Fa IV''ün, 6. nota Re V''in üyesidir.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-akor-notasi', 'armoni', 'ta-u2', 2, 'mcq', 'derived', 'Re majörde altında V olan bir vuruşta melodi hangi notayı alabilir?', '{"choices":["Do diyez","Re","Fa diyez","Si"]}', '{"index":0}', 'Re majörde V, La-Do diyez-Mi''dir. Seçeneklerden yalnız Do diyez bu akorun üyesi.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u2-bir-vurus', 'armoni', 'ta-u2', 2, 'tf', 'derived', 'Akor dizisine melodi yazarken her vuruştaki melodi notası o vuruşun akorunun bir üyesi olmalıdır.', '{}', '{"value":true}', 'Bu ünitenin alıştırmalarında her akora bir nota düşer ve o nota akordan seçilir; akor dışı (süsleyici) notalar sonraki bölümlerin konusudur.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-soprano', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Kostka & Payne''e göre sopranonun ses aralığı hangisidir?', '{"choices":["Do4 - Sol5","Sol3 - Re5","Do3 - Sol4","Mi2 - Do4"]}', '{"index":0}', 'Soprano Do4-Sol5, alto Sol3-Re5, tenor Do3-Sol4, bas Mi2-Do4. Do4 orta Do''dur.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-tenor', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Aşağıdaki notalardan hangisi tenorun ses aralığının dışındadır?', '{"choices":["La4","Do3","Mi4","Sol4"]}', '{"index":0}', 'Tenor Do3''ten Sol4''e kadar çıkar; La4 bu aralığın bir adım üstündedir.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-re-bas', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Re majördeki bu akorda hangi ses kendi aralığının dışında?

[[G-S3-03]]', '{"choices":["Bas","Tenor","Alto","Soprano"]}', '{"index":0}', 'Bas Re2''de; basın aralığı Mi2''den başlar. Tenor La3, alto Fa diyez4 ve soprano Re5 kendi aralıklarında.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-eb-sorunsuz', 'armoni', 'ta-u3', 3, 'tf', 'derived', 'Mi bemol majördeki bu akorda dört ses de kendi aralığında ve hiçbir ses geçişmiyor.

[[G-S3-01]]', '{}', '{"value":true}', 'Bas Mi bemol3, tenor Sol3, alto Mi bemol4, soprano Si bemol4: hepsi aralıkta ve alttan üste sıralı. Soprano ile alto arası 5''li, alto ile tenor arası 6''lı.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-gecisme-tanim', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Seslerin geçişmesi nedir?', '{"choices":["Alttaki bir sesin üstteki sesin üstüne çıkması","İki sesin aynı notada buluşması","Bir sesin oktav sıçraması","Bir sesin aralığının dışına çıkması"]}', '{"index":0}', 'Aynı akorda, örneğin altonun sopranonun ya da tenorun altonun üstüne çıkmasına geçişme denir. Dört sesli yazımda kaçınılır; seslerin sırası soprano, alto, tenor, bas olarak kalmalıdır.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-la-gecisme', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'La majördeki bu akorda hangi sorunlar var?

[[G-S3-02]]', '{"choices":["Alto aralık dışında ve sopranonun üstünde","Yalnız tenor kendi aralığının dışında","Bas ile tenor geçişiyor","Hiçbir sorun yok"]}', '{"index":0}', 'Alto Mi5''te: altonun aralığı Re5''te biter. Soprano Do diyez5''te olduğu için alto sopranonun üstüne de çıkmış: geçişme.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-do-gecisme', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Do majördeki bu akorda hangi iki ses geçişiyor?

[[G-S3-06]]', '{"choices":["Alto ile soprano","Tenor ile alto","Bas ile tenor","Soprano ile tenor"]}', '{"index":0}', 'Alto Sol4, soprano Mi4: alto sopranonun üstünde. Tenor Sol3 ile bas Do3 sıralı.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-ortusme-tanim', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Seslerin örtüşmesi hangi durumda olur?', '{"choices":["Bir ses, komşu sesin bir önceki notasını aşınca","İki ses aynı akorda yer değiştirince","Bir ses aynı notada kalınca","İki ses paralel 3''lü yapınca"]}', '{"index":0}', 'Örtüşme iki akor arasında olur: örneğin tenor, altonun bir önceki notasının üstüne çıkarsa ya da alto, tenorun bir önceki notasının altına inerse. Aynı akorda sıra bozulmasa bile sesler kulakta birbirine karışır.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-sol-ortusme', 'armoni', 'ta-u3', 3, 'mcq', 'derived', 'Sol majördeki bu geçişte hangi ses örtüşme yapıyor?

[[G-S3-05]]', '{"choices":["Tenor","Alto","Soprano","Bas"]}', '{"index":0}', 'Tenor Re3''ten Do4''e çıkıyor; altonun bir önceki notası Si3''tü. Tenor altonun eski notasını aştığı için örtüşme var. İkinci akorda sıra bozulmuyor (Do4 altonun Mi4''ünün altında), bu yüzden geçişme değil örtüşmedir.', 3, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u3-fa-sorunsuz', 'armoni', 'ta-u3', 3, 'tf', 'derived', 'Fa majördeki bu I-V geçişinde örtüşme vardır.

[[G-S3-04]]', '{}', '{"value":false}', 'Bas Fa3''ten Do3''e, tenor La3''ten Sol3''e, alto Fa4''ten Mi4''e iniyor, soprano Do5''te kalıyor. Hiçbir ses komşu sesin önceki notasını aşmıyor.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-yakin-tanim', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Kostka & Payne''e göre yakın yapı (close structure) nedir?', '{"choices":["Soprano ile tenor arasının bir oktavdan az olması","Soprano ile basın arasının bir oktavdan az olması","Alto ile tenor arasının bir oktavdan az olması","Tenor ile bas arasının bir oktavdan az olması"]}', '{"index":0}', 'Yapıyı soprano ile tenor arasındaki uzaklık belirler: bir oktavdan azsa yakın yapı, bir oktav ya da daha fazlaysa açık yapı. Bas hesaba katılmaz.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-oktav', 'armoni', 'ta-u4', 4, 'tf', 'derived', 'Soprano ile tenor arası tam bir oktavsa akor yakın yapıda sayılır.', '{}', '{"value":false}', 'Yakın yapı için aradaki uzaklık oktavdan az olmalıdır. Tam oktav ya da daha fazlası açık yapıdır.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-hangisi-acik', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Aşağıdaki beş dizilişten hangileri açık yapıdadır?

[[G-S4-01]]', '{"choices":["b ve e","a ve d","b ve c","yalnız e"],"sabit":true}', '{"index":0}', 'b''de soprano Do5, tenor Sol3 (11''li); e''de soprano Sol4, tenor Sol3 (tam oktav): ikisi de açık. a ile d''de soprano ile tenor arası oktavdan az: yakın. c''de soprano ile alto arası oktavı aştığı için yazım kurala aykırı.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-mi-acik', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Mi minörde soprano Do5 ve bas La2 verilmiş, iv akoru doldurulmuş. Akorun yapısı nedir?

[[G-S4-02]]', '{"choices":["Açık yapı","Yakın yapı","Altoyla tenor arası hatalı","Soprano ile alto arası hatalı"]}', '{"index":0}', 'Tenor La3, soprano Do5: aralarında 10''lu var, bir oktavdan fazla. Alto Mi4 ile tenor arası 5''li, soprano ile alto arası 6''lı: mesafeler kurala uygun.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-serbest-cift', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Hangi iki komşu ses arasındaki uzaklık bir oktavı aşabilir?', '{"choices":["Tenor ile bas","Soprano ile alto","Alto ile tenor","Soprano ile tenor"]}', '{"index":0}', 'Soprano-alto ve alto-tenor arası en çok bir oktav olur. Tenor ile bas arası serbesttir; genellikle bas en geniş aralığı bırakır.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-c-hatali', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Aynı beş dizilişin hangisinde komşu iki ses arası kurala aykırı biçimde geniş?

[[G-S4-01]]', '{"choices":["c","b","e","a"]}', '{"index":0}', 'c''de soprano Sol5, alto Mi4: aralarında 13''lü var. Soprano ile alto arası bir oktavı geçmemelidir.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-mesafe-neden', 'armoni', 'ta-u4', 4, 'tf', 'derived', 'Soprano ile alto arası bir oktavdan fazla açılırsa üst seslerin tınısı kopuk duyulur; bu yüzden kaçınılır.', '{}', '{"value":true}', 'Üst üç ses birbirine yakın durursa akor dolgun duyulur; aralarındaki geniş boşluk tınıyı deler.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-bb-eksik', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Si bemol majörde vi akorunun alto ve tenoru bu şekilde doldurulmuş. Ne yanlış?

[[G-S4-03]]', '{"choices":["Akorun üçlüsü yok","Alto aralığının dışında","Yeden katlanmış","Akorun kökü yok"]}', '{"index":0}', 'vi akoru Sol-Si bemol-Re''dir. Yazılan notalar Sol, Sol, Re, Re: Si bemol hiç yok. Üçlü akorun majör mü minör mü olduğunu belirlediği için atlanmaz.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-si-yeden', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Si minörde V akoru bu şekilde doldurulmuş. Asıl hata nedir?

[[G-S4-04]]', '{"choices":["Yeden iki kez yazılmış","Bas aralığının dışında","Soprano ile alto geçişiyor","Akorun üçlüsü yok"]}', '{"index":0}', 'V akoru Fa diyez-La diyez-Do diyez; La diyez yedendir ve alto ile tenorda iki kez yazılmış. Yeden çözülmek ister; katlanınca iki ses de Si''ye gidip paralel 8''li yapar. Ayrıca beşli (Do diyez) eksik.', 3, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-la-dogru', 'armoni', 'ta-u4', 4, 'tf', 'derived', 'La majörde ii akoru soprano Si4 ve bas Si2 verilerek bu şekilde doldurulmuş. Dolgu kurallara uygundur.

[[G-S4-05]]', '{}', '{"value":true}', 'ii akoru Si-Re-Fa diyez. Tenor Fa diyez3, alto Re4: akor tam, kök katlanmış, sesler aralıkta ve sıralı, komşu sesler arası oktavı geçmiyor. Soprano ile tenor arası 11''li, açık yapı.', 2, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u4-kok-katla', 'armoni', 'ta-u4', 4, 'mcq', 'derived', 'Kök durumundaki bir majör ya da minör üçlüde dört sese tamamlarken genellikle hangi nota katlanır?', '{"choices":["Kök","Üçlü","Beşli","Yeden"]}', '{"index":0}', 'Kök durumundaki üçlülerde kök katlanır. Beşli atlanabilir (üç kök, bir üçlü), üçlü atlanmaz, yeden katlanmaz.', 1, 'Kostka & Payne, 5. bölüm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-egik', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Seslerden biri yerinde kalırken öteki hareket ediyorsa bu hangi harekettir?', '{"choices":["Eğik","Durağan","Benzer","Zıt"]}', '{"index":0}', 'Eğik (oblique) harekette tek ses hareket eder. İkisi de yerinde kalırsa durağan, ters yönlere giderse zıt hareket olur.', 1, 'Kostka & Payne, 5. bölüm (Örnek 5-13)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-benzer-paralel', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Benzer hareketi paralel hareketten ayıran nedir?', '{"choices":["Seslerin arasındaki aralığın değişmesi","Seslerin ters yönlere gitmesi","Seslerden birinin yerinde kalması","Seslerin aynı notaya varması"]}', '{"index":0}', 'İkisinde de sesler aynı yöne gider. Paralel harekette aradaki aralık aynı kalır (3''lüden 3''lüye), benzer harekette değişir (3''lüden 5''liye).', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-13)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-sol-zit', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Bu iki ses arasındaki hareket hangisidir?

[[G-S5-01]]', '{"choices":["Zıt","Paralel","Benzer","Eğik"]}', '{"index":0}', 'Üst ses Re5''ten Mi5''e çıkıyor, alt ses Si4''ten Sol4''e iniyor: ters yönler, zıt hareket.', 1, 'Kostka & Payne, 5. bölüm (Örnek 5-13)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-fa-benzer', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Bu iki ses arasındaki hareket hangisidir?

[[G-S5-02]]', '{"choices":["Benzer","Paralel","Zıt","Eğik"]}', '{"index":0}', 'İki ses de yukarı gidiyor: alt ses Fa4''ten Sol4''e (2''li), üst ses La4''ten Re5''e (4''lü). Aradaki aralık 3''lüden 5''liye değiştiği için benzer hareket.', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-13)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-neden', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Paralel 5''li ve 8''liler dört sesli yazımda neden kaçınılır?', '{"choices":["İki ses kulakta tek ses gibi kaynaşır","Söylenmesi zor aralıklardır","Akorun üçlüsünü siler","Ses aralığının dışına taşar"]}', '{"index":0}', 'Tam 5''li ve 8''li en kaynaşık aralıklardır. Art arda gelince iki ses ayrı çizgiler gibi değil tek bir kalın ses gibi duyulur ve dört sesin bağımsızlığı bozulur.', 1, 'Kostka & Payne, 5. bölüm (Örnek 5-15)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-re-paralel', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Re majördeki bu I-V geçişinde hangi iki ses paralel 5''li yapıyor?

[[G-S5-03]]', '{"choices":["Tenor ile bas","Soprano ile bas","Alto ile tenor","Soprano ile alto"]}', '{"index":0}', 'Bas Re3''ten La2''ye, tenor La3''ten Mi3''e iniyor: Re-La tam 5''lisinden La-Mi tam 5''lisine aynı yönde. Paralel 5''li.', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-15)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-fa-ikili', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Fa majördeki bu IV-V geçişinde hangi hatalar var?

[[G-S5-04]]', '{"choices":["Paralel 5''li ve paralel 8''li","Yalnız paralel 5''li","Yalnız paralel 8''li","Hata yok"]}', '{"index":0}', 'Bütün sesler bir adım yukarı gidiyor. Bas ile tenor Si bemol-Fa''dan Do-Sol''e (paralel 5''li), bas ile soprano Si bemol''den Do''ya (paralel 8''li) geçiyor. IV-V''de bu hatadan kaçınmak için üst sesler basa zıt yönde iner.', 3, 'Kostka & Payne, 5. bölüm (Örnek 5-15)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-la-dogru', 'armoni', 'ta-u5', 5, 'tf', 'derived', 'La minördeki bu i-V geçişinde paralel 5''li ya da 8''li yoktur.

[[G-S5-05]]', '{}', '{"value":true}', 'Bas La2''den Mi3''e çıkarken tenor Mi4''te kalıyor (eğik), alto La4''ten Sol diyez4''e, soprano Do5''ten Si4''e iniyor. Hiçbir ses çifti tam 5''liden ya da 8''liden aynı türe geçmiyor.', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-15)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-zit-tanim', 'armoni', 'ta-u5', 5, 'tf', 'derived', 'İki ses zıt yönde hareket ederek tam 5''liden tam 12''liye (bileşik 5''li) giderse kusur sayılmaz.', '{}', '{"value":false}', 'Zıt hareketle ardışık 5''li (ya da 8''li) de iki sesi kaynaştırır; dört sesli yazımda paralel 5''li gibi kaçınılır.', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-15 ve sonrası)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-do-zit', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Do majördeki bu I-V geçişinde hangi sorun var?

[[G-S5-07]]', '{"choices":["Zıt hareketle ardışık 5''li","Paralel 8''li","Gizli 8''li","Sorun yok"]}', '{"index":0}', 'Bas Do3''ten Sol2''ye inerken soprano Sol4''ten Re5''e çıkıyor: Do-Sol tam 5''lisinden (12''li) Sol-Re tam 5''lisine (19''lu) zıt yönde. Aralık yine 5''li olduğu için kusurdur.', 3, 'Kostka & Payne, 5. bölüm (Örnek 5-15 ve sonrası)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-gizli-tanim', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Gizli (doğrudan) 5''li ya da 8''li ne zaman zayıf sayılır?', '{"choices":["Dış sesler aynı yönde gidip soprano sıçrarken","İç sesler zıt yönde giderek 5''liye varırken","Bas yerinde kalıp soprano 5''liye varırken","Soprano adımla inip basla 5''li yaparken"]}', '{"index":0}', 'Soprano ile bas aynı yönde giderek tam 5''liye ya da 8''liye varırsa ve soprano bu sırada sıçrarsa aralık vurgulanır ve zayıf duyulur. Soprano adımla gidiyorsa sorun yoktur.', 2, 'Kostka & Payne, 5. bölüm (Örnek 5-15 ve sonrası)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-sol-gizli', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Sol majördeki bu I-V geçişinde hangi zayıflık var?

[[G-S5-06]]', '{"choices":["Gizli 8''li","Paralel 5''li","Örtüşme","Gizli 5''li"]}', '{"index":0}', 'Bas Sol2''den Re3''e, soprano Si4''ten Re5''e çıkıyor: aynı yönde ve soprano 3''lü sıçrıyor. Varılan aralık Re-Re, tam 8''li: gizli 8''li.', 3, 'Kostka & Payne, 5. bölüm (Örnek 5-15 ve sonrası)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-duragan', 'armoni', 'ta-u5', 5, 'tf', 'derived', 'İki ses aynı notalarda kalarak 8''li aralığı korursa (durağan hareket) paralel 8''li kusuru oluşmaz.', '{}', '{"value":true}', 'Kusur için iki sesin de hareket etmesi gerekir. Notalar tekrarlanıyorsa durağan harekettir.', 1, 'Kostka & Payne, 5. bölüm (Örnek 5-16)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-uclu-altili', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Aşağıdaki paralel aralıklardan hangisi serbestçe kullanılır?', '{"choices":["Paralel 3''lü","Paralel 5''li","Paralel 8''li","Paralel aynı ses"]}', '{"index":0}', 'Paralel 3''lü ve 6''lılar seslerin bağımsızlığını bozmaz, armoniye dolgunluk katar. Tam aralıklar (aynı ses, 5''li, 8''li) paralel gidemez.', 1, 'Kostka & Payne, 5. bölüm (Örnek 5-16)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ta-u5-eksik-tam', 'armoni', 'ta-u5', 5, 'mcq', 'derived', 'Üst iki ses tam 5''liden eksik 5''liye (P5 → d5) aynı yönde geçiyor. Kostka & Payne bunu nasıl değerlendirir?', '{"choices":["Kabul edilir","Paralel 5''li kadar kusurludur","Yalnız minörde kabul edilir","Yalnız kadansta kabul edilir"]}', '{"index":0}', 'Tam 5''liden eksik 5''liye geçiş kabul edilir. Tersi (eksik 5''liden tam 5''liye), bas ile bir ses arasında olunca kaçınılır.', 3, 'Kostka & Payne, 5. bölüm (Örnek 5-16)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-roma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-buyuk-harf';
UPDATE questions SET kavram = 'u1-roma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-majorde-vii';
UPDATE questions SET kavram = 'u1-roma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-majorde-minorler';
UPDATE questions SET kavram = 'u1-roma', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-re-major-akor';
UPDATE questions SET kavram = 'u1-roma', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-bb-vi';
UPDATE questions SET kavram = 'u1-minor', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-minor-v';
UPDATE questions SET kavram = 'u1-minor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-yeden-neden';
UPDATE questions SET kavram = 'u1-minor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-minor-iii';
UPDATE questions SET kavram = 'u1-minor', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-re-minor-vii';
UPDATE questions SET kavram = 'u1-cevrim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-alti';
UPDATE questions SET kavram = 'u1-cevrim', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-fa-iv6';
UPDATE questions SET kavram = 'u1-cevrim', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-v65';
UPDATE questions SET kavram = 'u1-cevrim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-42';
UPDATE questions SET kavram = 'u1-analiz', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-koral-3';
UPDATE questions SET kavram = 'u1-analiz', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-koral-9';
UPDATE questions SET kavram = 'u1-analiz', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u1-koral-8';
UPDATE questions SET kavram = 'u1-analiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u1-analiz-adim';
UPDATE questions SET kavram = 'u2-adim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-cogunluk';
UPDATE questions SET kavram = 'u2-adim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-sicrama-sonrasi';
UPDATE questions SET kavram = 'u2-adim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-yedili';
UPDATE questions SET kavram = 'u2-artik', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u2-re-minor-artik';
UPDATE questions SET kavram = 'u2-artik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-artik-iki';
UPDATE questions SET kavram = 'u2-artik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-artik-dort';
UPDATE questions SET kavram = 'u2-tepe', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u2-iki-tepe';
UPDATE questions SET kavram = 'u2-tepe', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u2-son-nota';
UPDATE questions SET kavram = 'u2-tepe', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-kapanis';
UPDATE questions SET kavram = 'u2-akor', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u2-uymayan';
UPDATE questions SET kavram = 'u2-akor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-akor-notasi';
UPDATE questions SET kavram = 'u2-akor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u2-bir-vurus';
UPDATE questions SET kavram = 'u3-aralik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u3-soprano';
UPDATE questions SET kavram = 'u3-aralik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u3-tenor';
UPDATE questions SET kavram = 'u3-aralik', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-re-bas';
UPDATE questions SET kavram = 'u3-aralik', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-eb-sorunsuz';
UPDATE questions SET kavram = 'u3-gecisme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u3-gecisme-tanim';
UPDATE questions SET kavram = 'u3-gecisme', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-la-gecisme';
UPDATE questions SET kavram = 'u3-gecisme', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-do-gecisme';
UPDATE questions SET kavram = 'u3-ortusme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u3-ortusme-tanim';
UPDATE questions SET kavram = 'u3-ortusme', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-sol-ortusme';
UPDATE questions SET kavram = 'u3-ortusme', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u3-fa-sorunsuz';
UPDATE questions SET kavram = 'u4-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u4-yakin-tanim';
UPDATE questions SET kavram = 'u4-yapi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u4-oktav';
UPDATE questions SET kavram = 'u4-yapi', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-hangisi-acik';
UPDATE questions SET kavram = 'u4-yapi', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-mi-acik';
UPDATE questions SET kavram = 'u4-mesafe', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u4-serbest-cift';
UPDATE questions SET kavram = 'u4-mesafe', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-c-hatali';
UPDATE questions SET kavram = 'u4-mesafe', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u4-mesafe-neden';
UPDATE questions SET kavram = 'u4-doldurma', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-bb-eksik';
UPDATE questions SET kavram = 'u4-doldurma', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-si-yeden';
UPDATE questions SET kavram = 'u4-doldurma', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u4-la-dogru';
UPDATE questions SET kavram = 'u4-doldurma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u4-kok-katla';
UPDATE questions SET kavram = 'u5-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-egik';
UPDATE questions SET kavram = 'u5-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-benzer-paralel';
UPDATE questions SET kavram = 'u5-hareket', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-sol-zit';
UPDATE questions SET kavram = 'u5-hareket', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-fa-benzer';
UPDATE questions SET kavram = 'u5-paralel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-neden';
UPDATE questions SET kavram = 'u5-paralel', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-re-paralel';
UPDATE questions SET kavram = 'u5-paralel', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-fa-ikili';
UPDATE questions SET kavram = 'u5-paralel', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-la-dogru';
UPDATE questions SET kavram = 'u5-zit-gizli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-zit-tanim';
UPDATE questions SET kavram = 'u5-zit-gizli', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-do-zit';
UPDATE questions SET kavram = 'u5-zit-gizli', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-gizli-tanim';
UPDATE questions SET kavram = 'u5-zit-gizli', yedek = 0, etiketler = 'turetilmis,notali' WHERE id = 'ta-u5-sol-gizli';
UPDATE questions SET kavram = 'u5-kabul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-duragan';
UPDATE questions SET kavram = 'u5-kabul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-uclu-altili';
UPDATE questions SET kavram = 'u5-kabul', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ta-u5-eksik-tam';
