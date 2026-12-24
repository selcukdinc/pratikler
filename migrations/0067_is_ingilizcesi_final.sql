-- Bu dosya scripts/sorular-sql.ts ile icerik/is-ingilizcesi/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u1', 'is-ingilizcesi', 'Electric Motors & Motor Drives', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u2', 'is-ingilizcesi', 'Electric Vehicles & Charging Systems', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u3', 'is-ingilizcesi', 'Embedded Systems & IoT', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u4', 'is-ingilizcesi', 'Solar Energy Systems', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u5', 'is-ingilizcesi', 'Job Ads & Applications', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u6', 'is-ingilizcesi', 'Power Electronics', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u7', 'is-ingilizcesi', 'Battery Technologies', 7, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u8', 'is-ingilizcesi', 'Wireless Communication Systems', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u9', 'is-ingilizcesi', 'Smart Grids', 9, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u10', 'is-ingilizcesi', 'Industrial Automation & PLCs', 10, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u11', 'is-ingilizcesi', 'Robotics', 11, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u12', 'is-ingilizcesi', 'Cybersecurity in Industrial Control Systems', 12, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u13', 'is-ingilizcesi', 'Biomedical Instrumentation', 13, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('ie-u14', 'is-ingilizcesi', 'Artificial Intelligence in Electrical Engineering', 14, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa07', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the word that completes the sentence.**

A motor drive adjusts speed and _____ for the machine.', '{"choices":["torque","range","sunlight","firmware","grid"]}', '{"index":0}', 'Motor sürücüsü hızı (speed) ve **torku** (torque) ayarlar. Range araç menzili, firmware cihaz yazılımı, grid elektrik şebekesidir.', 1, 'Quiz (26.10.2026), Grup A, soru 7', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa12', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The engineer tests a motor drive. (2) First, she measures the motor speed. (3) Then, she checks whether torque changes as expected. (4) Finally, she records the efficiency result. (5) The solar farm produces power on sunny days.', '{"choices":["(3)","(2)","(4)","(1)","(5)"]}', '{"index":4}', 'Paragraf bir motor sürücüsünün test adımlarını (First, Then, Finally) anlatıyor. Güneş tarlasının güneşli günlerde güç ürettiğini söyleyen **5. cümle** konunun dışında.', 1, 'Quiz (26.10.2026), Grup A, soru 12', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa17', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the correct Turkish translation.**

“The drive adjusts torque when the load changes.”', '{"choices":["Sürücü yükü değiştirmek için motoru kapatır.","Yük değiştiğinde sürücü torku ayarlar.","Sürücü torku sabit tutmak için veriyi siler.","Yük değiştiğinde sürücü ışınımı ölçer.","Tork değiştiğinde sürücü yükü kaldırır."]}', '{"index":1}', '*adjusts torque* = torku ayarlar, *when the load changes* = yük değiştiğinde. Özne sürücü (the drive), değişen şey yük.', 1, 'Quiz (26.10.2026), Grup A, soru 17', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa22', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the correct English translation.**

“Motor sürücüsü değişen yüke göre hızı ayarlar.”', '{"choices":["The motor drive adjusts speed as the load changes.","The motor drive changes the load into speed.","The motor drive is adjusted by speed changes the load.","The motor changes the drive as speed loads.","The motor drive adjusts sunlight as the load changes."]}', '{"index":0}', 'Özne *the motor drive*, fiil *adjusts speed* (hızı ayarlar), *as the load changes* = yük değiştikçe. Diğer cümlelerde özne-nesne yer değiştirmiş ya da edilgen yapı bozuk.', 1, 'Quiz (26.10.2026), Grup A, soru 22', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb02', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the correct meaning.**

What does “speed control” mean?', '{"choices":["The amount of sunlight reaching a surface","Information available as events happen","The duties of the person in the role","A charger built into a vehicle","Adjusting how fast a motor runs"]}', '{"index":4}', '*Speed control* motorun ne kadar hızlı döndüğünü ayarlamaktır. Diğerleri sırasıyla irradiance, real-time data, responsibilities ve on-board charger tanımları.', 1, 'Quiz (26.10.2026), Grup B, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb07', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the word that completes the sentence.**

The _____ is the rotating part of an electric motor.', '{"choices":["inverter","rotor","connector","stator","sensor"]}', '{"index":1}', '**Rotor** motorun dönen (rotating) parçasıdır; **stator** ise sabit (stationary) kalan parçadır.', 1, 'Quiz (26.10.2026), Grup B, soru 7', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb12', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The smart thermostat sends room data online. (2) A factory uses an AC motor. (3) Its drive adjusts the motor speed. (4) The team measures energy use at different loads. (5) They use the results to discuss efficiency.', '{"choices":["(1)","(2)","(3)","(5)","(4)"]}', '{"index":0}', 'Paragraf bir fabrikadaki AC motorun hızını ve verimini anlatıyor. Akıllı termostatın veri göndermesi (**1. cümle**) IoT konusudur, paragrafa uymaz.', 1, 'Quiz (26.10.2026), Grup B, soru 12', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb17', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the correct Turkish translation.**

“The stator stays still while the rotor turns.”', '{"choices":["Stator ve rotor güneş ışığını ölçer.","Rotor dönerken stator sabit kalır.","Stator dönerken rotor sabit kalır.","Rotor ve stator aynı hızda döner.","Rotor dururken stator hızlanır."]}', '{"index":1}', '*stays still* = sabit kalır, *while the rotor turns* = rotor dönerken. Sabit kalan stator, dönen rotordur; tersini söyleyen çeviri yanlıştır.', 1, 'Quiz (26.10.2026), Grup B, soru 17', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb22', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'original', '**Choose the correct English translation.**

“Stator sabit kalırken rotor döner.”', '{"choices":["The rotor and stator turn while still.","The stator turns while the rotor stays still.","The rotor stays still when the stator turns.","The rotor turns while the stator stays still.","The stator is turned by the rotor stays still."]}', '{"index":3}', 'Ana cümle *the rotor turns* (rotor döner), yan cümle *while the stator stays still* (stator sabit kalırken).', 1, 'Quiz (26.10.2026), Grup B, soru 22', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-motor-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What is an “electric motor”?', '{"choices":["A machine that changes electrical energy into motion","A device that stores energy for later use","A device that measures temperature or light","A cable that connects a vehicle to a charger","A program stored inside a device"]}', '{"index":0}', 'Elektrik motoru elektrik enerjisini harekete (mekanik enerjiye) çeviren makinedir. Diğerleri energy storage, sensor, connector ve firmware tanımları.', 1, '1. ünite, Electric motor ve kullanım alanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-motor-kullanim', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'Which of these devices does **not** need an electric motor to do its main job?', '{"choices":["A washing machine","An elevator","A ceiling fan","A solar panel","A water pump"]}', '{"index":3}', 'Çamaşır makinesi, asansör, vantilatör ve su pompası hareket üretmek için motor kullanır. Güneş paneli hareket etmez; ışıktan elektrik üretir.', 1, '1. ünite, Electric motor ve kullanım alanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-motor-tr', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Electric motors change electrical energy into mechanical motion.”', '{"choices":["Elektrik motorları mekanik hareketi elektrik enerjisine çevirir.","Elektrik motorları elektrik enerjisini mekanik harekete çevirir.","Elektrik motorları elektrik enerjisini bataryada depolar.","Mekanik hareket elektrik motorlarını durdurur.","Elektrik motorları yalnızca mekanik enerjiyle çalışır."]}', '{"index":1}', '*change A into B* = A''yı B''ye çevirmek. Burada A elektrik enerjisi, B mekanik hareket; yönü ters çeviren şık yanlıştır.', 1, '1. ünite, Electric motor ve kullanım alanları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-drive-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “motor drive”?', '{"choices":["The rotating part that turns inside the stator of a motor","An electronic unit that controls a motor''s speed and torque","A cable that carries extra power from a house to the grid","The distance a vehicle can travel","A part that measures sunlight"]}', '{"index":1}', 'Motor sürücüsü (motor drive) motora giden gücü ayarlayarak hızı ve torku kontrol eden elektronik birimdir.', 1, '1. ünite, Motor drive: neden gerekir, ne kontrol eder', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-drive-neden', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'Why do electric motors need drives?', '{"choices":["To change the color of the motor","To make the motor heavier and more stable","To control speed and torque and save energy","To stop the motor from using electricity","To replace the rotor and the stator"]}', '{"index":2}', 'Sürücü motorun hızını ve torkunu yüke göre ayarlar; motor gereğinden hızlı dönmediği için enerji tasarrufu sağlar ve yumuşak kalkış yapar.', 2, '1. ünite, Motor drive: neden gerekir, ne kontrol eder', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-drive-surucusuz', 'is-ingilizcesi', 'ie-u1', 1, 'tf', 'derived', 'If a motor runs without a drive, it may start suddenly, draw a high current and waste energy because it always runs at full speed.', '{}', '{"value":true}', 'Doğru. Sürücüsüz motor ani kalkış yapar (sudden start), yüksek akım çeker (high current) ve hep tam hızda döndüğü için enerji israf eder; makine de daha çabuk yıpranır.', 1, '1. ünite, Motor drive: neden gerekir, ne kontrol eder', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-drive-paragraf', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A conveyor belt carries boxes in a factory. (2) Its motor is controlled by a drive. (3) When more boxes arrive, the drive increases the torque. (4) The car''s range depends on the battery pack. (5) This keeps the belt moving at a steady speed.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf bir konveyör bandının motor sürücüsünü anlatıyor. Aracın menzili ve batarya paketinden söz eden **4. cümle** elektrikli araç konusudur, paragrafa uymaz.', 2, '1. ünite, Motor drive: neden gerekir, ne kontrol eder', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-drive-ornek', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'Which machine is a good example of a machine that uses a motor drive?', '{"choices":["A paper notebook","A ceramic cup","An elevator","A wooden chair","A glass window"]}', '{"index":2}', 'Asansör (elevator) yumuşak kalkış ve duruş için motor sürücüsü kullanır. Konveyör bantları, pompalar, fanlar ve elektrikli araçlar da örnektir.', 1, '1. ünite, Motor drive: neden gerekir, ne kontrol eder', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-speed-kelime', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The fan has three levels of speed _____, so you can choose low, medium or high.', '{"choices":["control","range","storage","connector","grid"]}', '{"index":0}', '*Speed control* hızı ayarlamaktır; vantilatördeki düşük, orta, yüksek kademeleri hız kontrolüdür.', 1, '1. ünite, Speed control', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-speed-en', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct English translation.**

“Hız kontrolü motorun daha az enerji kullanmasına yardımcı olur.”', '{"choices":["Speed control helps the motor use less energy.","The motor helps speed control use more energy.","Speed control uses the motor to make energy.","Less energy helps the motor control speed.","Speed control helps the motor use more torque."]}', '{"index":0}', '*help someone do something* = birinin bir şey yapmasına yardımcı olmak; *use less energy* = daha az enerji kullanmak.', 2, '1. ünite, Speed control', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-speed-fill', 'is-ingilizcesi', 'ie-u1', 1, 'fill', 'derived', 'Complete with one word: A motor drive uses speed ____ to make the motor run slower when the load is light.', '{"blanks":1}', '{"blanks":[["control"]]}', '**Speed control**: motorun hızını ayarlamak. Yük hafifken motoru yavaşlatmak enerji tasarrufu sağlar.', 1, '1. ünite, Speed control', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-torque-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What does “torque” mean?', '{"choices":["The turning force that makes something rotate","The amount of sunlight reaching a surface","The distance an EV can travel on one charge","The time needed to charge a battery","The part of a motor that stays still"]}', '{"index":0}', 'Tork (torque) bir şeyi döndüren kuvvettir. Diğerleri irradiance, range, charging time ve stator tanımları.', 1, '1. ünite, Torque', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-torque-aciklama', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'How would you explain “torque” to a non-engineer?', '{"choices":["It is how hot a motor gets after one hour","It is the twisting force you use to open a tight jar lid","It is the total number of copper wires inside a motor","It is the price you pay for electricity every hour","It is the speed of light in a cable"]}', '{"index":1}', 'Torku mühendis olmayan birine anlatmanın kolay yolu günlük bir örnektir: sıkı bir kavanoz kapağını açmak ya da anahtarla cıvatayı çevirmek için uygulanan **döndürme kuvveti**.', 2, '1. ünite, Torque', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-torque-kelime', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the word that completes the sentence.**

An electric bus needs high _____ to start moving up a steep hill.', '{"choices":["irradiance","firmware","torque","connector","range"]}', '{"index":2}', 'Ağır bir aracı yokuşta harekete geçirmek büyük **döndürme kuvveti**, yani tork ister.', 1, '1. ünite, Torque', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-torque-hiz', 'is-ingilizcesi', 'ie-u1', 1, 'tf', 'derived', '“Torque” and “speed” mean the same thing: both tell us how fast a motor turns.', '{}', '{"value":false}', 'Yanlış. Hız (speed) motorun ne kadar hızlı döndüğünü, tork (torque) ise ne kadar güçlü çevirdiğini anlatır. Sürücü ikisini ayrı ayrı kontrol eder.', 2, '1. ünite, Torque', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-acdc-fark', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'What is the difference between AC and DC motors, in simple words?', '{"choices":["AC motors run on alternating current, DC motors run on direct current","AC motors run on sunlight, DC motors run on fuel","AC motors have no rotor, DC motors have no stator","AC motors are only used in toys, DC motors only in factories","AC motors store energy, DC motors produce sunlight"]}', '{"index":0}', 'AC motor alternatif akımla (ör. şebeke elektriği), DC motor doğru akımla (ör. batarya) çalışır. İkisinde de rotor ve stator vardır.', 1, '1. ünite, AC motor ve DC motor', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-acdc-kelime', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A toy car uses a small _____ motor because it runs on batteries.', '{"choices":["DC","solar","grid","AC","off-grid"]}', '{"index":0}', 'Bataryalar doğru akım (DC) verir; bu yüzden pille çalışan oyuncaklarda küçük **DC motor** kullanılır.', 1, '1. ünite, AC motor ve DC motor', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-acdc-fabrika', 'is-ingilizcesi', 'ie-u1', 1, 'tf', 'derived', 'AC motors are common in factories, pumps and fans because they can run directly from the electricity grid.', '{}', '{"value":true}', 'Doğru. Şebeke elektriği alternatif akımdır; fabrikalardaki pompa, fan ve konveyörlerde AC motorlar yaygındır.', 1, '1. ünite, AC motor ve DC motor', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-inverter-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What is an “inverter”?', '{"choices":["A device that changes DC power into AC power","A part of a motor that turns","A small computer inside a device","A place where EVs are charged","A link to the public electricity network"]}', '{"index":0}', 'Evirici (inverter) doğru akımı (DC) alternatif akıma (AC) çevirir. Motor sürücüleri AC motorun hızını ayarlamak için inverter kullanır.', 1, '1. ünite, Motor sürücüsünde inverter', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-inverter-tr', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The inverter in the drive changes the frequency to control the motor speed.”', '{"choices":["Sürücüdeki evirici motoru durdurmak için frekansı siler.","Motor hızı sürücüdeki eviricinin frekansını ölçer.","Sürücüdeki evirici motor hızını kontrol etmek için frekansı değiştirir.","Sürücüdeki evirici frekansı bataryada depolar.","Evirici, motor hızını değiştirmek için sürücüyü kapatır."]}', '{"index":2}', '*changes the frequency* = frekansı değiştirir, *to control the motor speed* = motor hızını kontrol etmek için. AC motorun hızı beslemenin frekansıyla değişir.', 2, '1. ünite, Motor sürücüsünde inverter', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-eff-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What does “efficiency” mean?', '{"choices":["How fast a motor turns","How much input energy becomes useful output","How far an EV can travel","How much sunlight reaches a panel","How long a battery takes to charge"]}', '{"index":1}', 'Verim (efficiency) giren enerjinin ne kadarının işe yarar çıkışa dönüştüğüdür. Geri kalanı çoğunlukla ısı olarak kaybolur.', 1, '1. ünite, Motorlarda energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-eff-neden', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', 'Why is energy efficiency important in motors?', '{"choices":["Because motors use a lot of electricity, so small savings lower costs","Because efficient motors never need any maintenance or repair","Because efficient motors do not need electricity","Because higher efficiency makes the motor louder and heavier","Because inefficient motors cannot turn"]}', '{"index":0}', 'Motorlar sanayide elektriğin büyük kısmını tüketir. Verimdeki küçük bir artış elektrik faturasını, ısı kaybını ve karbon salımını azaltır.', 2, '1. ünite, Motorlarda energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-eff-kelime', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A motor with high _____ wastes less energy as heat.', '{"choices":["range","efficiency","connector","irradiance","firmware"]}', '{"index":1}', 'Verimi (efficiency) yüksek motor enerjinin daha azını ısı olarak kaybeder.', 1, '1. ünite, Motorlarda energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-eff-en', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct English translation.**

“Verimli motorlar şirketin elektrik maliyetini düşürür.”', '{"choices":["The company reduces efficient motors with electricity.","Efficient motors increase the company''s electricity costs.","Electricity costs reduce the company''s efficient motors.","Efficient motors reduce the company''s electricity costs.","Efficient motors are reduced by the company''s costs."]}', '{"index":3}', 'Özne *efficient motors*, fiil *reduce* (düşürür), nesne *the company''s electricity costs*. *increase* ters anlamdadır.', 2, '1. ünite, Motorlarda energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-stator-anlam', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “stator”?', '{"choices":["The rotating part of a motor","The part of a motor that stays still","A charger built into a vehicle","A device that changes DC into AC","A small computer on a single chip"]}', '{"index":1}', 'Stator motorun sabit kalan parçasıdır; rotor onun içinde döner.', 1, '1. ünite, Rotor ve stator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-stator-kelime', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The rotor spins inside the _____.', '{"choices":["sensor","stator","connector","battery pack","solar farm"]}', '{"index":1}', 'Rotor, sabit duran **stator**un içinde döner.', 1, '1. ünite, Rotor ve stator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-rotor-fill', 'is-ingilizcesi', 'ie-u1', 1, 'fill', 'derived', 'Complete with one word: The part of an electric motor that turns is called the ____.', '{"blanks":1}', '{"blanks":[["rotor"]]}', 'Dönen parça **rotor**, duran parça **stator**dur.', 1, '1. ünite, Rotor ve stator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u1-stator-paragraf', 'is-ingilizcesi', 'ie-u1', 1, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) An electric motor has two main parts. (2) The stator stays still. (3) The rotor turns inside it. (4) The rotor''s shaft drives the machine. (5) A wireless connection lets the device report data.', '{"choices":["(5)","(4)","(3)","(2)","(1)"]}', '{"index":0}', 'Paragraf motorun iki ana parçasını (stator ve rotor) anlatıyor. Kablosuz bağlantıyla veri gönderme (**5. cümle**) IoT konusudur.', 2, '1. ünite, Rotor ve stator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa01', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct meaning.**

What does “regenerative braking” mean?', '{"choices":["A link to the public electricity network","Extra skills or experience that an employer would like","Recovering energy while a vehicle slows down","A part that carries out a physical action","Operating without a connection to the electricity grid"]}', '{"index":2}', 'Rejeneratif frenleme, araç yavaşlarken enerjinin geri kazanılmasıdır: motor jeneratör gibi çalışır ve bataryayı biraz şarj eder.', 1, 'Quiz (26.10.2026), Grup A, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa06', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the word that completes the sentence.**

The charger is available, but its _____ does not fit the vehicle.', '{"choices":["irradiance","connector","rotor","firmware","stator"]}', '{"index":1}', 'Araca takılan fiş **connector**dur. Şarj cihazı boş olsa da fiş tipi araca uymazsa şarj yapılamaz; şarj istasyonlarındaki yaygın sorunlardan biridir.', 1, 'Quiz (26.10.2026), Grup A, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa11', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The driver wants to travel farther. (2) They check the EV’s range before leaving. (3) A motor’s stator stays still during operation. (4) They locate a charging station on the route. (5) They compare charging times at two stations.', '{"choices":["(3)","(2)","(5)","(4)","(1)"]}', '{"index":0}', 'Paragraf bir EV sürücüsünün yolculuk planını anlatıyor (menzil, şarj istasyonu, şarj süresi). Motorun statorundan söz eden **3. cümle** paragrafa uymaz.', 1, 'Quiz (26.10.2026), Grup A, soru 11', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa16', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct Turkish translation.**

“The on-board charger limits how quickly the car accepts AC power.”', '{"choices":["Araç içi şarj cihazı AC gücünü şebekeye satar.","Araç içi şarj cihazı, aracın AC gücü ne kadar hızlı alacağını sınırlar.","Araç içi şarj cihazı motor torkunu artırır.","AC güç, araç içi şarj cihazını tamamen kapatır.","Araç AC gücünü yalnızca güneş panelinden alır."]}', '{"index":1}', '*limits* = sınırlar, *how quickly the car accepts AC power* = aracın AC gücü ne kadar hızlı kabul edeceğini. AC şarjda hızı araçtaki şarj cihazı belirler.', 1, 'Quiz (26.10.2026), Grup A, soru 16', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa21', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct English translation.**

“Hızlı şarj yolculuk sırasında bekleme süresini azaltabilir.”', '{"choices":["Fast charging reduces the trip before waiting.","Fast charging can increase waiting time during a trip.","Fast charging can reduce waiting time during a trip.","Fast charging can reduce range during a trip.","Waiting time can charge a fast trip."]}', '{"index":2}', '*-abilir* = *can*, *azaltmak* = *reduce*, *bekleme süresi* = *waiting time*, *yolculuk sırasında* = *during a trip*.', 1, 'Quiz (26.10.2026), Grup A, soru 21', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb01', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct meaning.**

What is an “on-board charger”?', '{"choices":["Adjusting how fast a motor runs","The amount of sunlight reaching a surface","A charger built into a vehicle","Information available as events happen","The duties of the person in the role"]}', '{"index":2}', '*On-board* = aracın üstünde, içinde. Araç içi şarj cihazı araca yerleşik olan şarj cihazıdır.', 1, 'Quiz (26.10.2026), Grup B, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb06', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the word that completes the sentence.**

The EV’s _____ is lower when the battery is nearly empty.', '{"choices":["range","firmware","irradiance","stator","torque"]}', '{"index":0}', 'Batarya boşaldıkça aracın gidebileceği mesafe, yani **menzili** (range) azalır.', 1, 'Quiz (26.10.2026), Grup B, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb11', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The EV’s battery is almost empty. (2) The driver checks the nearest charging station. (3) The available connector fits the car. (4) PV cells produce electricity from sunlight. (5) The driver estimates the charging time.', '{"choices":["(2)","(4)","(5)","(3)","(1)"]}', '{"index":1}', 'Paragraf bataryası biten bir aracın şarj edilmesini anlatıyor. PV hücrelerinin güneşten elektrik üretmesi (**4. cümle**) güneş enerjisi konusudur.', 1, 'Quiz (26.10.2026), Grup B, soru 11', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb16', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct Turkish translation.**

“Regenerative braking sends some energy back to the battery.”', '{"choices":["Rejeneratif frenleme yalnızca bataryayı soğutur.","Frenleme batarya kapasitesini ölçer.","Rejeneratif frenleme enerjinin bir kısmını bataryaya geri gönderir.","Rejeneratif frenleme bataryadaki tüm enerjiyi kullanır.","Batarya frenleme sırasında motoru şebekeden şarj eder."]}', '{"index":2}', '*sends some energy back* = enerjinin bir kısmını geri gönderir. *some* "bir kısmı" demektir, "tümü" değil.', 1, 'Quiz (26.10.2026), Grup B, soru 16', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb21', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'original', '**Choose the correct English translation.**

“Araç içi şarj cihazı AC gücü batarya için dönüştürür.”', '{"choices":["The on-board charger stores AC power in the motor.","The battery converts the on-board charger into AC power.","The on-board charger converts AC power for the battery.","The on-board charger measures the battery’s range.","AC power converts the battery into an on-board charger."]}', '{"index":2}', 'Özne *the on-board charger*, fiil *converts* (dönüştürür), nesne *AC power*, *for the battery* = batarya için. Batarya DC ile dolar; araç içi şarj cihazı şebekenin AC gücünü DC''ye çevirir.', 1, 'Quiz (26.10.2026), Grup B, soru 21', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-ev-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What is an “electric vehicle (EV)”?', '{"choices":["A vehicle that runs on a battery and an electric motor","A vehicle that runs only on diesel fuel","A machine that produces electricity from sunlight","A station where batteries are sold","A small computer inside a car"]}', '{"index":0}', 'Elektrikli araç benzin ya da dizel yerine bataryadaki elektrikle ve elektrik motoruyla gider.', 1, '2. ünite, Electric vehicle (EV) ve yaygınlaşması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-ev-fark', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'How is an electric vehicle different from a normal car?', '{"choices":["It has no wheels and no brakes","It uses a battery and an electric motor instead of a fuel engine","It can only drive on sunny days","It needs more oil changes and more fuel than a normal car","It always produces more exhaust gas than a diesel car"]}', '{"index":1}', 'Normal araç yakıtla çalışan içten yanmalı motor kullanır; EV ise batarya paketi ve elektrik motoru kullanır, egzoz gazı çıkarmaz ve yağ değişimi gerektirmez.', 1, '2. ünite, Electric vehicle (EV) ve yaygınlaşması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-ev-populer', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'Why are electric vehicles becoming more popular today?', '{"choices":["Because fuel prices are falling everywhere","Because they have lower running costs and zero exhaust emissions","Because charging stations are no longer needed","Because their batteries never lose any capacity over the years","Because they are always cheaper to buy than other cars"]}', '{"index":1}', 'EV''ler kilometre başına daha ucuza gider, egzoz salımı yoktur ve devletler teşvik verir; şarj altyapısı da genişledikçe yaygınlaşıyorlar.', 2, '2. ünite, Electric vehicle (EV) ve yaygınlaşması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-ev-tr', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Electric vehicles produce no exhaust emissions.”', '{"choices":["Elektrikli araçlar egzoz salımı üretmez.","Elektrikli araçlar daha fazla egzoz salımı üretir.","Egzoz salımı elektrikli araçları üretir.","Elektrikli araçlar egzozu bataryada depolar.","Elektrikli araçlar yalnızca egzozla çalışır."]}', '{"index":0}', '*produce no exhaust emissions* = egzoz salımı üretmez. *no* olumsuzluk verir.', 1, '2. ünite, Electric vehicle (EV) ve yaygınlaşması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-station-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “charging station”?', '{"choices":["A place where electric vehicles are charged","A part of a motor that stays still","A large group of solar panels","A program stored in a device","The distance a car can travel"]}', '{"index":0}', 'Şarj istasyonu elektrikli araçların şarj edildiği yerdir.', 1, '2. ünite, Charging station, slow ve fast charging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-turler', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'What are the main types of EV charging?', '{"choices":["Slow AC charging at home and fast DC charging at stations","Solar charging and wind charging only","Fuel charging and oil charging","Wireless charging only, with no cables or connectors at all","Charging only by regenerative braking while driving downhill"]}', '{"index":0}', 'İki ana tür vardır: evde ya da işte saatler süren **yavaş (AC) şarj** ve istasyonlarda dakikalar süren **hızlı (DC) şarj**.', 2, '2. ünite, Charging station, slow ve fast charging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-fast-kelime', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the word that completes the sentence.**

On a long trip, drivers prefer _____ charging because they do not want to wait for hours.', '{"choices":["fast","slow","off-grid","wireless","real-time"]}', '{"index":0}', 'Uzun yolculukta saatlerce beklememek için **hızlı şarj** (fast charging) tercih edilir.', 1, '2. ünite, Charging station, slow ve fast charging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-yavas-ev', 'is-ingilizcesi', 'ie-u2', 2, 'tf', 'derived', 'Slow charging is usually done at home overnight, while fast charging is common at stations on highways.', '{}', '{"value":true}', 'Doğru. Yavaş şarj gece boyunca evde, hızlı şarj ise otoyol üstündeki istasyonlarda yaygındır.', 1, '2. ünite, Charging station, slow ve fast charging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-station-paragraf', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A new charging station opened in the city centre. (2) It has four fast chargers. (3) Drivers can pay with a mobile app. (4) The microcontroller reads data from a sensor. (5) The station is open 24 hours a day.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf yeni açılan bir şarj istasyonunu anlatıyor. Mikrodenetleyicinin sensörden veri okuması (**4. cümle**) gömülü sistemler konusudur.', 2, '2. ünite, Charging station, slow ve fast charging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-time-kelime', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the word that completes the sentence.**

With a home charger, the _____ time is about eight hours.', '{"choices":["charging","torque","irradiance","firmware","stator"]}', '{"index":0}', '**Charging time** bataryanın dolması için geçen süredir.', 1, '2. ünite, Charging time ve kilowatt-hour (kWh)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-kwh-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What does “kilowatt-hour (kWh)” measure?', '{"choices":["The amount of energy used or stored","The turning force of a motor","The amount of sunlight on a surface","The speed of a wireless connection","The number of cells in a solar panel"]}', '{"index":0}', 'Kilovatsaat (kWh) bir **enerji** birimidir: batarya kapasitesi ve tüketilen elektrik kWh ile ölçülür. Örneğin 60 kWh''lik batarya.', 2, '2. ünite, Charging time ve kilowatt-hour (kWh)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-neden-onemli', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'Why does charging speed matter for drivers?', '{"choices":["Because long charging times make trips slower and less convenient","Because fast charging increases the car''s weight","Because slow charging damages the connector every time","Because charging speed changes the color of the battery","Because drivers must charge only at night"]}', '{"index":0}', 'Şarj ne kadar uzun sürerse yolculuk o kadar uzar ve sürücü beklemek zorunda kalır; bu yüzden şarj hızı sürücüler için önemlidir.', 2, '2. ünite, Charging time ve kilowatt-hour (kWh)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-kwh-en', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct English translation.**

“Batarya paketi 60 kilovatsaat enerji depolar.”', '{"choices":["The battery pack uses 60 kilowatt-hours of range.","The battery pack stores 60 kilowatt-hours of energy.","Energy stores the battery pack in 60 kilowatt-hours.","The battery pack is stored by 60 kilowatt-hours.","The battery pack charges 60 hours of energy."]}', '{"index":1}', '*depolar* = *stores*, *60 kilovatsaat enerji* = *60 kilowatt-hours of energy*. Özne *the battery pack*.', 2, '2. ünite, Charging time ve kilowatt-hour (kWh)', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-range-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What does “range” mean for an EV?', '{"choices":["The distance a vehicle can travel on one charge","The time needed to fully charge the battery","The turning force of the motor","The plug that connects the car to a charger","The price of one kilowatt-hour"]}', '{"index":0}', 'Menzil (range) aracın tek şarjla gidebileceği mesafedir. Diğerleri charging time, torque, connector tanımları.', 1, '2. ünite, Range', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-range-kaygi', 'is-ingilizcesi', 'ie-u2', 2, 'tf', 'derived', 'Range is important for an EV because drivers worry about running out of battery before they reach a charging station.', '{}', '{"value":true}', 'Doğru. Bu kaygıya "range anxiety" denir: sürücü bir sonraki şarj istasyonuna yetişemeyeceğinden endişe eder.', 2, '2. ünite, Range', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-range-soguk', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Cold weather can reduce an EV’s range.”', '{"choices":["Soğuk hava elektrikli aracın menzilini artırır.","Soğuk hava elektrikli aracın menzilini azaltabilir.","Elektrikli aracın menzili soğuk havayı azaltır.","Soğuk havada elektrikli araç şarj edilemez.","Elektrikli araçlar soğuk havada daha hızlı şarj olur."]}', '{"index":1}', '*can reduce* = azaltabilir, *an EV''s range* = elektrikli aracın menzili. Soğuk batarya daha az enerji verir.', 2, '2. ünite, Range', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-range-fill', 'is-ingilizcesi', 'ie-u2', 2, 'fill', 'derived', 'Complete with one word: This EV has a ____ of 400 km, so it can travel 400 km on one charge.', '{"blanks":1}', '{"blanks":[["range"]]}', 'Tek şarjla gidilebilecek mesafe **range** (menzil).', 1, '2. ünite, Range', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-battery-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “battery pack”?', '{"choices":["A large battery made of many cells that powers the vehicle","A long cable that connects the car to the public grid","A program that controls a smart device","A large group of solar panels in a field outside the city","The rotating part of an electric motor"]}', '{"index":0}', 'Batarya paketi, birçok hücreden oluşan ve aracı besleyen büyük bataryadır.', 1, '2. ünite, Battery pack', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-battery-kelime', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ is the most expensive part of an electric vehicle.', '{"choices":["connector","battery pack","solar farm","firmware","sensor"]}', '{"index":1}', 'Elektrikli aracın en pahalı parçası genellikle **batarya paketi**dir; bu yüzden EV''lerin satın alma fiyatı yüksektir.', 1, '2. ünite, Battery pack', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-regen-kelime', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the word that completes the sentence.**

When the car slows down, regenerative _____ sends energy back to the battery.', '{"choices":["braking","charging","range","storage","connection"]}', '{"index":0}', '**Regenerative braking**: araç yavaşlarken motor jeneratör gibi çalışır ve enerjiyi bataryaya geri gönderir.', 1, '2. ünite, Regenerative braking', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-regen-en', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct English translation.**

“Rejeneratif frenleme şehir içi sürüşte menzili artırır.”', '{"choices":["Regenerative braking reduces range in city driving.","City driving increases regenerative braking range.","Regenerative braking increases range in city driving.","Range increases regenerative braking in the city.","Regenerative braking is increased by city range."]}', '{"index":2}', '*artırır* = *increases*, *menzili* = *range*, *şehir içi sürüşte* = *in city driving*. Şehirde sık fren yapıldığı için geri kazanılan enerji fazladır.', 2, '2. ünite, Regenerative braking', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-connector-anlam', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “connector” at a charging station?', '{"choices":["The plug that connects the charging cable to the car","The distance a car can travel on one full charge","The program that runs inside the charging station","The part of a motor that turns","The amount of sunlight on the station"]}', '{"index":0}', 'Konnektör, şarj kablosunu araca bağlayan fiştir. Farklı araçlar farklı konnektör tipleri kullanabilir.', 1, '2. ünite, Connector ve şarj istasyonundaki sorunlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-sorunlar', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'Which of these is **not** a typical problem at charging stations?', '{"choices":["Long queues of cars waiting to charge","A broken charger that does not work","A connector that does not fit the car","A payment app that does not accept the card","Too much sunlight on the car''s roof"]}', '{"index":4}', 'Şarj istasyonlarındaki tipik sorunlar kuyruklar, bozuk şarj cihazı, uymayan konnektör ve ödeme sorunlarıdır. Aracın tavanına düşen güneş ışığı bir şarj sorunu değildir.', 2, '2. ünite, Connector ve şarj istasyonundaki sorunlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-connector-tr', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Some charging stations have connectors that do not fit every car.”', '{"choices":["Her araç bütün şarj istasyonlarına uyar.","Bazı şarj istasyonlarında her araca uymayan konnektörler vardır.","Bazı araçların şarj istasyonunda konnektörü yoktur.","Konnektörler bazı şarj istasyonlarını kapatır.","Bazı şarj istasyonları her araca konnektör satar."]}', '{"index":1}', '*have connectors* = konnektörleri vardır, *that do not fit every car* = her araca uymayan.', 2, '2. ünite, Connector ve şarj istasyonundaki sorunlar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-obc-kelime', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the word that completes the sentence.**

At a slow AC charger, the car''s _____ changes AC power into DC for the battery.', '{"choices":["on-board charger","stator","solar farm","actuator","rotor"]}', '{"index":0}', 'AC şarjda şebekenin alternatif akımını bataryanın istediği doğru akıma araç içindeki **on-board charger** çevirir.', 2, '2. ünite, On-board charger', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-obc-fill', 'is-ingilizcesi', 'ie-u2', 2, 'fill', 'derived', 'Complete: A charger that is built into the vehicle is called an ____ charger.', '{"blanks":1}', '{"blanks":[["on-board","onboard","on board"]]}', '**On-board charger**: araç içi şarj cihazı.', 2, '2. ünite, On-board charger', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-dezavantaj', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'Which of these is a **disadvantage** of electric vehicles?', '{"choices":["Low running costs","Quiet driving","Long charging time","Zero exhaust emissions","Regenerative braking"]}', '{"index":2}', 'Uzun şarj süresi, sınırlı menzil, yüksek batarya fiyatı ve yetersiz istasyon EV''lerin dezavantajlarıdır. Düşük işletme maliyeti, sessizlik ve sıfır egzoz avantajdır.', 2, '2. ünite, EV''lerin avantaj ve dezavantajları, şarjın geleceği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-gelecek', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', 'How are charging systems likely to improve in the future?', '{"choices":["Faster chargers, more stations and wireless charging","Fewer stations and longer charging times","Charging only with diesel generators","Removing connectors from all cars","Charging only on sunny days"]}', '{"index":0}', 'Gelecekte daha hızlı şarj cihazları, daha çok istasyon, kablosuz şarj ve araçtan şebekeye enerji verme (vehicle-to-grid) beklenir.', 2, '2. ünite, EV''lerin avantaj ve dezavantajları, şarjın geleceği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u2-avantaj-en', 'is-ingilizcesi', 'ie-u2', 2, 'mcq', 'derived', '**Choose the correct English translation.**

“Elektrikli araçların bakım maliyeti daha düşüktür.”', '{"choices":["Electric vehicles have higher maintenance costs.","Maintenance costs are lower than electric vehicles.","Electric vehicles have lower maintenance costs.","Electric vehicles lower the cost of fuel engines.","Electric vehicles need maintenance to lower costs."]}', '{"index":2}', '*daha düşük* = *lower*, *bakım maliyeti* = *maintenance costs*. EV''de yağ değişimi ve egzoz sistemi olmadığı için bakım ucuzdur.', 2, '2. ünite, EV''lerin avantaj ve dezavantajları, şarjın geleceği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa04', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct meaning.**

What is an “actuator”?', '{"choices":["Operating without a connection to the electricity grid","Recovering energy while a vehicle slows down","A link to the public electricity network","Extra skills or experience that an employer would like","A part that carries out a physical action"]}', '{"index":4}', 'Aktüatör (eyleyici) fiziksel bir eylem yapan parçadır: motor, valf, röle. Sensör ölçer, aktüatör harekete geçer.', 1, 'Quiz (26.10.2026), Grup A, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa09', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the word that completes the sentence.**

The device reads the sensor and then activates the _____.', '{"choices":["actuator","charger","solar farm","inverter","stator"]}', '{"index":0}', 'Gömülü sistemde akış: sensör okunur, karar verilir, **aktüatör** çalıştırılır (activate).', 1, 'Quiz (26.10.2026), Grup A, soru 9', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa14', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) A smart thermostat reads room temperature. (2) Its sensor sends data to a microcontroller. (3) The controller decides when to turn on heating. (4) Fast charging can shorten an EV trip. (5) The device can report data through a wireless connection.', '{"choices":["(5)","(1)","(3)","(4)","(2)"]}', '{"index":3}', 'Paragraf akıllı termostatın nasıl çalıştığını anlatıyor. Hızlı şarjın EV yolculuğunu kısaltması (**4. cümle**) elektrikli araç konusudur.', 1, 'Quiz (26.10.2026), Grup A, soru 14', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa19', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct Turkish translation.**

“The firmware processes sensor data before sending a command.”', '{"choices":["Sensör verisi yalnızca kablosuz ağda depolanır.","Cihaz yazılımı komuttan sonra sensörü üretir.","Cihaz yazılımı komutu almadan sensörü kapatır.","Cihaz yazılımı komut göndermeden önce sensör verisini işler.","Sensör verisi komut göndermeden önce cihaz yazılımını siler."]}', '{"index":3}', '*processes sensor data* = sensör verisini işler, *before sending a command* = komut göndermeden önce.', 1, 'Quiz (26.10.2026), Grup A, soru 19', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa24', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct English translation.**

“Mikrodenetleyici sensörden gelen veriyi işler.”', '{"choices":["Data from the sensor processes the microcontroller.","The sensor processes data from the microcontroller.","The microcontroller stores the sensor in data.","The microcontroller processes data from the sensor.","The microcontroller is processed by the sensor data."]}', '{"index":3}', 'Özne *the microcontroller*, fiil *processes* (işler), nesne *data from the sensor* (sensörden gelen veri).', 1, 'Quiz (26.10.2026), Grup A, soru 24', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb04', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct meaning.**

What does “real-time data” mean?', '{"choices":["The duties of the person in the role","A charger built into a vehicle","Information available as events happen","Adjusting how fast a motor runs","The amount of sunlight reaching a surface"]}', '{"index":2}', 'Gerçek zamanlı veri, olay olurken gecikmeden elde edilen bilgidir.', 1, 'Quiz (26.10.2026), Grup B, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb09', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the word that completes the sentence.**

The device sends _____ to the cloud through a wireless network.', '{"choices":["data","range","irradiance","energy storage","torque"]}', '{"index":0}', 'IoT cihazı ölçtüğü **veriyi** (data) kablosuz ağ üzerinden buluta gönderir.', 1, 'Quiz (26.10.2026), Grup B, soru 9', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb14', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The IoT sensor reads air temperature. (2) Firmware checks the reading. (3) The microcontroller sends an instruction to an actuator. (4) The actuator switches on a fan. (5) An EV’s range depends on several factors.', '{"choices":["(3)","(1)","(4)","(5)","(2)"]}', '{"index":3}', 'Paragraf sensörden aktüatöre bir IoT döngüsünü anlatıyor. EV menzilinden söz eden **5. cümle** konunun dışında.', 1, 'Quiz (26.10.2026), Grup B, soru 14', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb19', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct Turkish translation.**

“A wireless connection lets the device report data remotely.”', '{"choices":["Kablosuz bağlantı, cihazın veriyi uzaktan iletmesini sağlar.","Cihaz kablosuz bağlantı olmadan veri ölçemez.","Kablosuz bağlantı cihazı uzaktan şarj eder.","Cihaz uzaktan veriyi yalnızca depolar.","Kablosuz bağlantı, cihazın veriyi silmesini sağlar."]}', '{"index":0}', '*lets the device report data* = cihazın veriyi iletmesini sağlar, *remotely* = uzaktan.', 1, 'Quiz (26.10.2026), Grup B, soru 19', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb24', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'original', '**Choose the correct English translation.**

“Aygıt yazılımı sensör verisini gerçek zamanlı işler.”', '{"choices":["The firmware stores a sensor in real time.","The firmware processes sensor data in real time.","The firmware processes data after the device is off.","The firmware is processing real time by data.","The sensor processes firmware data in real time."]}', '{"index":1}', 'Özne *the firmware*, fiil *processes*, nesne *sensor data*, *in real time* = gerçek zamanlı.', 1, 'Quiz (26.10.2026), Grup B, soru 24', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-embedded-anlam', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct meaning.**

What is an “embedded system”?', '{"choices":["A small computer built into a device to do one specific job","A large group of solar panels that supplies power to a city","A plug that connects an electric car to a fast charger","The part of a motor that stays still","A list of duties in a job ad"]}', '{"index":0}', 'Gömülü sistem, bir cihazın içine yerleştirilmiş ve belirli bir işi yapan küçük bilgisayar sistemidir.', 1, '3. ünite, Embedded system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-embedded-ornek', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', 'Which of these is a good example of an embedded system?', '{"choices":["The control board inside a washing machine","A paper map of the city centre","A wooden table in the kitchen","A printed English textbook for students","A glass bottle of water"]}', '{"index":0}', 'Çamaşır makinesinin kontrol kartı tek bir işi (yıkama programını) yürüten gömülü bir sistemdir. Mikrodalga fırın, akıllı saat ve araçlardaki kontrol birimleri de örnektir.', 1, '3. ünite, Embedded system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-embedded-tr', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“An embedded system is designed to perform one specific task.”', '{"choices":["Gömülü sistem birçok görevi aynı anda yapmak için tasarlanır.","Gömülü sistem belirli bir görevi yerine getirmek için tasarlanır.","Belirli bir görev gömülü sistemi tasarlar.","Gömülü sistem görevini bitirince kapanmak için tasarlanır.","Gömülü sistem yalnızca bilgisayarlarda tasarlanabilir."]}', '{"index":1}', '*is designed to* = ... için tasarlanır, *perform one specific task* = belirli bir görevi yerine getirmek.', 2, '3. ünite, Embedded system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-iot-anlam', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct meaning.**

What does “Internet of Things (IoT)” mean?', '{"choices":["Everyday devices that connect to the internet and share data","A website that sells electronic devices to companies","A cable that connects an electric motor to its drive","A large battery inside an electric car","Power that comes from sunlight"]}', '{"index":0}', 'Nesnelerin interneti (IoT), birbirine ve internete bağlanıp veri paylaşan günlük cihazlardır: akıllı termostat, akıllı saat, akıllı priz.', 1, '3. ünite, Internet of Things (IoT) ve smart device', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-smart-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A smart _____ such as a smart plug can be controlled from your phone.', '{"choices":["device","range","stator","farm","grid"]}', '{"index":0}', '**Smart device**: internete bağlanıp uzaktan kontrol edilebilen cihaz.', 1, '3. ünite, Internet of Things (IoT) ve smart device', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-fayda', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', 'What is a benefit of smart/IoT devices at home?', '{"choices":["They can save energy by turning off lights automatically","They never need electricity","They make the internet slower for everyone","They cannot be controlled from a phone","They remove the need for any security"]}', '{"index":0}', 'Evde akıllı cihazlar konfor, uzaktan kontrol, enerji tasarrufu ve güvenlik sağlar; ör. ışıkları otomatik kapatmak.', 2, '3. ünite, Internet of Things (IoT) ve smart device', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-iot-en', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct English translation.**

“Akıllı cihazları telefonumuzdan uzaktan kontrol edebiliriz.”', '{"choices":["Our phone can be controlled by smart devices remotely.","We can control smart devices remotely from our phone.","Smart devices can control our phone remotely.","We can remotely control our phone from smart devices.","We control smart phones to make devices remote."]}', '{"index":1}', 'Özne *we*, *can control* = kontrol edebiliriz, nesne *smart devices*, *remotely from our phone* = telefonumuzdan uzaktan.', 2, '3. ünite, Internet of Things (IoT) ve smart device', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-mcu-anlam', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “microcontroller”?', '{"choices":["A small computer on a single chip that controls a device","A cable that carries data to the cloud","A device that changes DC power into AC power","A station where vehicles are charged","The amount of sunlight on a panel"]}', '{"index":0}', 'Mikrodenetleyici; işlemci, bellek ve giriş-çıkışları tek yongada toplayan, bir cihazı kontrol eden küçük bilgisayardır.', 1, '3. ünite, Microcontroller', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-mcu-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ reads the sensor, makes a decision and controls the motor.', '{"choices":["microcontroller","solar farm","connector","battery pack","stator"]}', '{"index":0}', 'Gömülü sistemin "beyni" **mikrodenetleyicidir**: sensörü okur, karar verir ve aktüatörü kontrol eder.', 1, '3. ünite, Microcontroller', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-mcu-tf', 'is-ingilizcesi', 'ie-u3', 3, 'tf', 'derived', 'A microcontroller is the “brain” of an embedded system: it runs the firmware and controls inputs and outputs.', '{}', '{"value":true}', 'Doğru. Mikrodenetleyici aygıt yazılımını çalıştırır, sensörlerden giriş alır ve aktüatörlere çıkış verir.', 1, '3. ünite, Microcontroller', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-sensor-anlam', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “sensor”?', '{"choices":["A part that measures something like temperature or light","A part that carries out a physical action like opening a valve","A program stored inside a device","A charger that is built into an electric vehicle","A link to the public electricity network"]}', '{"index":0}', 'Sensör sıcaklık, ışık, hareket gibi bir büyüklüğü ölçer. Fiziksel eylemi yapan parça ise aktüatördür.', 1, '3. ünite, Sensor ve actuator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-sensor-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A motion _____ turns on the light when someone enters the room.', '{"choices":["sensor","inverter","range","rotor","grid"]}', '{"index":0}', 'Hareketi algılayan parça **hareket sensörü**dür (motion sensor).', 1, '3. ünite, Sensor ve actuator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-actuator-tf', 'is-ingilizcesi', 'ie-u3', 3, 'tf', 'derived', 'In a smart irrigation system, the valve that opens to let water flow is an actuator.', '{}', '{"value":true}', 'Doğru. Valf fiziksel bir eylem (açılma) yaptığı için aktüatördür; toprak nemini ölçen parça ise sensördür.', 1, '3. ünite, Sensor ve actuator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-actuator-en', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct English translation.**

“Sensör ölçer, aktüatör harekete geçer.”', '{"choices":["The actuator measures, and the sensor acts.","The sensor measures, and the actuator acts.","The sensor and the actuator only measure.","The sensor acts after the actuator measures.","The sensor is measured by the actuator."]}', '{"index":1}', 'Sensör = *the sensor measures* (ölçer), aktüatör = *the actuator acts* (harekete geçer). Rolleri ters çeviren cümle yanlıştır.', 2, '3. ünite, Sensor ve actuator', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-firmware-anlam', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct meaning.**

What is “firmware” in simple words?', '{"choices":["Software stored in a device that controls its hardware","The metal case that protects a device from damage","A cable that connects two devices to each other","A large battery inside a car","The part of a motor that turns"]}', '{"index":0}', 'Aygıt yazılımı (firmware), cihazın donanımında kayıtlı olan ve onu çalıştıran yazılımdır.', 1, '3. ünite, Firmware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-firmware-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The company sent a _____ update to fix a bug in the smart lock.', '{"choices":["firmware","torque","irradiance","range","stator"]}', '{"index":0}', 'Cihazdaki hatayı düzeltmek için gönderilen yazılım güncellemesi **firmware update**tir.', 1, '3. ünite, Firmware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-firmware-fill', 'is-ingilizcesi', 'ie-u3', 3, 'fill', 'derived', 'Complete with one word: The software that is stored inside a microcontroller and controls the device is called ____.', '{"blanks":1}', '{"blanks":[["firmware"]]}', '**Firmware**: aygıt yazılımı.', 1, '3. ünite, Firmware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-iletisim', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', 'How do IoT devices usually communicate with each other?', '{"choices":["Through wireless connections such as Wi-Fi or Bluetooth","Only through printed letters sent by post","Through the motor''s stator","By changing DC power into AC power with an inverter","Only by regenerative braking"]}', '{"index":0}', 'IoT cihazları çoğunlukla Wi-Fi, Bluetooth, Zigbee gibi **kablosuz bağlantılarla** birbirleriyle ve bulutla iletişim kurar.', 2, '3. ünite, Wireless connection ve IoT iletişimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-wireless-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The smartwatch sends your heart rate to your phone over a _____ connection.', '{"choices":["wireless","grid","solar","rotor","fast"]}', '{"index":0}', 'Akıllı saat telefona Bluetooth gibi bir **kablosuz bağlantıyla** veri gönderir.', 1, '3. ünite, Wireless connection ve IoT iletişimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-wireless-paragraf', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Our smart garden uses a soil moisture sensor. (2) The data goes to the cloud over Wi-Fi. (3) The app shows the moisture level on the phone. (4) An inverter changes the panel''s DC output into AC. (5) The user can water the plants from anywhere.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf akıllı bahçe sulama sistemini anlatıyor. Güneş panelinin inverteri (**4. cümle**) güneş enerjisi konusudur.', 2, '3. ünite, Wireless connection ve IoT iletişimi', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-realtime-kelime', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A car''s airbag system must react in _____ time, without any delay.', '{"choices":["real","charging","range","storage","grid"]}', '{"index":0}', '**Real-time**: gecikmeden, olay olurken. Hava yastığı çarpışma anında açılmalıdır.', 1, '3. ünite, Real-time ve data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-data-tr', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The app shows real-time data from the sensors.”', '{"choices":["Uygulama sensörlerden gelen eski verileri siler.","Sensörler uygulamadan gerçek zamanlı veri alır.","Uygulama sensörlerden gelen gerçek zamanlı verileri gösterir.","Uygulama yalnızca gerçek zamanlı sensörleri satar.","Gerçek zamanlı veriler uygulamayı kapatır."]}', '{"index":2}', '*shows* = gösterir, *real-time data* = gerçek zamanlı veri, *from the sensors* = sensörlerden gelen.', 2, '3. ünite, Real-time ve data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-risk', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', 'What is a risk of connecting everything to the internet?', '{"choices":["Hackers may access devices and personal data","Devices will always use less energy","Devices will never need updates","The internet will stop working at home","Sensors will stop measuring temperature"]}', '{"index":0}', 'Her şeyi internete bağlamanın riskleri: bilgisayar korsanları (hackers), kişisel verilerin sızması (privacy), internet kesilince cihazın çalışmaması.', 2, '3. ünite, Akıllı cihazların faydaları ve riskleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-risk-en', 'is-ingilizcesi', 'ie-u3', 3, 'mcq', 'derived', '**Choose the correct English translation.**

“Zayıf parolalar akıllı cihazları saldırılara açık hale getirebilir.”', '{"choices":["Smart devices can make weak passwords open to attacks.","Weak passwords can make smart devices open to attacks.","Attacks can make weak passwords smart.","Strong passwords can make smart devices open to attacks.","Weak passwords are made by smart device attacks."]}', '{"index":1}', 'Özne *weak passwords* (zayıf parolalar), *can make ... open to attacks* = saldırılara açık hale getirebilir.', 2, '3. ünite, Akıllı cihazların faydaları ve riskleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u3-urun', 'is-ingilizcesi', 'ie-u3', 3, 'tf', 'derived', 'A smart plant pot that measures soil moisture and sends a message to your phone is an example of a useful IoT product.', '{}', '{"value":true}', 'Doğru. Sensör (nem), mikrodenetleyici, kablosuz bağlantı ve telefona bildirim; bir IoT ürününün bütün parçaları var.', 1, '3. ünite, Akıllı cihazların faydaları ve riskleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa02', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct meaning.**

What does “grid connection” mean?', '{"choices":["Extra skills or experience that an employer would like","A part that carries out a physical action","A link to the public electricity network","Operating without a connection to the electricity grid","Recovering energy while a vehicle slows down"]}', '{"index":2}', 'Şebeke bağlantısı, sistemin genel elektrik şebekesine (public electricity network) bağlı olmasıdır.', 1, 'Quiz (26.10.2026), Grup A, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa05', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct meaning.**

What does “off-grid” mean?', '{"choices":["Recovering energy while a vehicle slows down","A link to the public electricity network","Extra skills or experience that an employer would like","A part that carries out a physical action","Operating without a connection to the electricity grid"]}', '{"index":4}', '*Off-grid* = şebekeden bağımsız; elektrik şebekesine bağlı olmadan çalışan. Ters anlamlısı *grid connection*.', 1, 'Quiz (26.10.2026), Grup A, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa08', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the word that completes the sentence.**

On cloudy days, lower _____ can reduce a panel’s output.', '{"choices":["precision","torque","range","firmware","irradiance"]}', '{"index":4}', 'Bulutlu havada panele ulaşan güneş ışığı, yani **ışınım** (irradiance) azalır; panelin çıkışı da düşer.', 1, 'Quiz (26.10.2026), Grup A, soru 8', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa13', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The applicant has experience with firmware. (2) Our company designs solar systems. (3) We install panels for small businesses. (4) We also offer energy storage. (5) Our goal is to provide reliable renewable power.', '{"choices":["(5)","(1)","(2)","(4)","(3)"]}', '{"index":1}', 'Paragraf güneş sistemleri kuran bir şirketi tanıtıyor (We, Our). Başvuru sahibinin firmware deneyiminden söz eden **1. cümle** iş ilanı konusudur.', 1, 'Quiz (26.10.2026), Grup A, soru 13', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa18', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct Turkish translation.**

“Energy storage can supply power when sunlight is unavailable.”', '{"choices":["Güneş ışığı enerji depolamayı devre dışı bırakır.","Enerji depolama ışınımı ölçmek için kullanılır.","Enerji depolama yalnızca güneş ışığı varken çalışır.","Güneş ışığı yokken enerji depolama güç sağlayabilir.","Güneş ışığı yokken şebeke bağlantısı zorunlu olarak kesilir."]}', '{"index":3}', '*can supply power* = güç sağlayabilir, *when sunlight is unavailable* = güneş ışığı yokken.', 1, 'Quiz (26.10.2026), Grup A, soru 18', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa23', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct English translation.**

“Şirketimiz şebekeden bağımsız güneş sistemleri sağlıyor.”', '{"choices":["Our company provides solar systems of the grid.","Off-grid solar systems provide our company.","Our company provides off-grid solar systems.","Our company is provided by off-grid solar systems.","Our company provides on-grid motor systems."]}', '{"index":2}', 'Özne *our company*, fiil *provides*, nesne *off-grid solar systems* (şebekeden bağımsız güneş sistemleri).', 1, 'Quiz (26.10.2026), Grup A, soru 23', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb03', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct meaning.**

What does “irradiance” mean?', '{"choices":["Information available as events happen","The duties of the person in the role","A charger built into a vehicle","Adjusting how fast a motor runs","The amount of sunlight reaching a surface"]}', '{"index":4}', 'Işınım (irradiance) bir yüzeye ulaşan güneş ışığının miktarıdır.', 1, 'Quiz (26.10.2026), Grup B, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb08', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the word that completes the sentence.**

A solar system needs an _____ to change DC output into AC power.', '{"choices":["actuator","inverter","microcontroller","on-board charger","rotor"]}', '{"index":1}', 'Panel DC üretir; ev ve şebeke AC kullanır. DC''yi AC''ye **inverter** çevirir.', 1, 'Quiz (26.10.2026), Grup B, soru 8', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb13', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) A solar panel produces DC electricity. (2) A job ad lists the applicant’s responsibilities. (3) An inverter can change it to AC. (4) The system may connect to the grid. (5) A battery can store unused energy.', '{"choices":["(1)","(4)","(3)","(5)","(2)"]}', '{"index":4}', 'Paragraf bir güneş sisteminin parçalarını anlatıyor. İş ilanındaki sorumluluklardan söz eden **2. cümle** konunun dışında.', 1, 'Quiz (26.10.2026), Grup B, soru 13', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb18', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct Turkish translation.**

“The panels produce less power when irradiance is low.”', '{"choices":["Işınım düşük olduğunda paneller daha fazla güç üretir.","Işınım panelin gücünü depolar.","Paneller yalnızca ışınım yokken güç üretir.","Işınım düşük olduğunda paneller daha az güç üretir.","Paneller düşük gücü ışınıma dönüştürür."]}', '{"index":3}', '*produce less power* = daha az güç üretir, *when irradiance is low* = ışınım düşük olduğunda.', 1, 'Quiz (26.10.2026), Grup B, soru 18', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb23', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'original', '**Choose the correct English translation.**

“Enerji depolama gece elektrik sağlayabilir.”', '{"choices":["Electricity can store energy at night.","Energy storage supplies night with electricity.","Energy storage can measure electricity at night.","Energy storage must produce sunlight at night.","Energy storage can supply electricity at night."]}', '{"index":4}', '*sağlayabilir* = *can supply*, *gece* = *at night*. Özne *energy storage*.', 1, 'Quiz (26.10.2026), Grup B, soru 23', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-panel-nasil', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'How does a solar panel produce electricity, in simple words?', '{"choices":["Its PV cells turn sunlight directly into electricity","It burns fuel to heat water","It uses a motor to turn a rotor","It stores wind energy in a battery","It takes electricity from the grid and sells it back"]}', '{"index":0}', 'Güneş panelindeki fotovoltaik (PV) hücreler güneş ışığını doğrudan elektriğe (DC) çevirir.', 1, '4. ünite, Solar panel ve photovoltaic (PV) cell', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-pv-anlam', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “photovoltaic (PV) cell”?', '{"choices":["A cell that converts sunlight into electricity","A cell that stores fuel for a car","A part of a motor that stays still","A small computer inside a device","A cable that links a house to the grid"]}', '{"index":0}', 'Fotovoltaik hücre güneş ışığını elektriğe çeviren hücredir; paneller bu hücrelerden oluşur.', 1, '4. ünite, Solar panel ve photovoltaic (PV) cell', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-pv-kelime', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A solar panel is made of many _____ cells.', '{"choices":["PV","battery","rotor","firmware","kWh"]}', '{"index":0}', 'Güneş paneli birçok **PV (fotovoltaik) hücreden** oluşur.', 1, '4. ünite, Solar panel ve photovoltaic (PV) cell', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-panel-dc', 'is-ingilizcesi', 'ie-u4', 4, 'tf', 'derived', 'Solar panels produce AC electricity, so they do not need an inverter to power home appliances.', '{}', '{"value":false}', 'Yanlış. Paneller **DC** üretir; ev aletleri ve şebeke AC kullandığı için bir inverter gerekir.', 1, '4. ünite, Solar panel ve photovoltaic (PV) cell', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-inverter-neden', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'Why do we need an inverter in a solar system?', '{"choices":["To change the panels'' DC output into AC for homes and the grid","To measure the amount of sunlight that reaches the panels","To clean the solar panels automatically","To store energy for the night","To turn the panels toward the sun during the day"]}', '{"index":0}', 'Panel DC üretir; evdeki cihazlar ve şebeke AC kullanır. **Inverter** DC''yi AC''ye çevirir.', 1, '4. ünite, Güneş sisteminde inverter', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-inverter-en', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct English translation.**

“Evirici panellerden gelen DC gücü AC güce çevirir.”', '{"choices":["The inverter changes AC power from the grid into sunlight.","The panels change the inverter into DC power.","The inverter changes DC power from the panels into AC power.","DC power changes the inverter into AC panels.","The inverter stores DC power from the panels."]}', '{"index":2}', 'Özne *the inverter*, *changes A into B* = A''yı B''ye çevirir: *DC power from the panels* → *AC power*.', 2, '4. ünite, Güneş sisteminde inverter', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-grid-anlam', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'What does “grid connection” mean for a solar system?', '{"choices":["It is linked to the public network and can send extra power to it","The system works only in a desert far from cities","The panels are connected to each other with a strong metal frame","The system uses no inverter and no cables","The panels are placed on a grid of trees"]}', '{"index":0}', 'Şebeke bağlantılı sistem genel elektrik şebekesine bağlıdır: fazla elektriği şebekeye verir, güneş yokken şebekeden alır.', 2, '4. ünite, Grid connection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-grid-tr', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“With a grid connection, extra solar power can be sold to the grid.”', '{"choices":["Şebeke bağlantısıyla fazla güneş enerjisi şebekeye satılabilir.","Şebeke bağlantısı fazla güneş enerjisini depolar.","Şebeke bağlantısı olmadan güneş enerjisi satılamaz ve depolanamaz.","Şebeke bağlantısıyla şebekeden güneş paneli satın alınır.","Fazla güneş enerjisi şebeke bağlantısını keser."]}', '{"index":0}', '*with a grid connection* = şebeke bağlantısıyla, *extra solar power* = fazla güneş enerjisi, *can be sold to the grid* = şebekeye satılabilir (edilgen).', 2, '4. ünite, Grid connection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-grid-kelime', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Our house has a _____ connection, so we can buy electricity at night.', '{"choices":["grid","wireless","rotor","fast","firmware"]}', '{"index":0}', 'Güneş yokken şebekeden elektrik alabilmek için **grid connection** (şebeke bağlantısı) gerekir.', 1, '4. ünite, Grid connection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-offgrid-kelime', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The mountain cabin is _____, so it uses solar panels and batteries for all its power.', '{"choices":["off-grid","on-board","real-time","fast","wireless"]}', '{"index":0}', 'Şebekeye bağlı olmayan yer **off-grid**dir; bütün elektriğini panel ve bataryadan alır.', 1, '4. ünite, Off-grid', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-offgrid-tf', 'is-ingilizcesi', 'ie-u4', 4, 'tf', 'derived', 'An off-grid solar system usually needs energy storage, because it cannot take power from the grid at night.', '{}', '{"value":true}', 'Doğru. Şebekeden bağımsız sistem gece şebekeden elektrik alamaz; bu yüzden bataryayla enerji depolar.', 2, '4. ünite, Off-grid', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-renewable-anlam', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct meaning.**

What does “renewable energy” mean?', '{"choices":["Energy from sources that do not run out, like sunlight and wind","Energy that comes only from burning coal, oil and gas","Energy stored in a phone battery","Energy lost as heat in a motor","Energy that must always be bought from other countries"]}', '{"index":0}', 'Yenilenebilir enerji güneş, rüzgâr, su gibi tükenmeyen kaynaklardan gelen enerjidir.', 1, '4. ünite, Renewable energy ve güneşin avantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-avantaj', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'Which of these is a main advantage of solar energy?', '{"choices":["It is clean and renewable, and it lowers electricity bills","It works the same at night as during the day","It never needs any space","It does not need any equipment","It produces more power on cloudy days"]}', '{"index":0}', 'Güneş enerjisi temiz ve yenilenebilirdir, faturayı düşürür ve bakımı azdır. Gece üretim yapmaz, bulutlu havada daha az üretir.', 1, '4. ünite, Renewable energy ve güneşin avantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-gelecek-en', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct English translation.**

“Güneş enerjisi karbon salımını azaltmaya yardımcı olur.”', '{"choices":["Solar energy helps reduce carbon emissions.","Carbon emissions help reduce solar energy.","Solar energy helps increase carbon emissions.","Solar energy is reduced by carbon emissions.","Solar energy helps carbon emissions to grow."]}', '{"index":0}', '*helps reduce* = azaltmaya yardımcı olur, *carbon emissions* = karbon salımı. Güneşin gelecek için önemli olmasının nedeni budur.', 2, '4. ünite, Renewable energy ve güneşin avantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-gelecek', 'is-ingilizcesi', 'ie-u4', 4, 'tf', 'derived', 'Solar energy is important for the future because fossil fuels will run out and they cause climate change.', '{}', '{"value":true}', 'Doğru. Fosil yakıtlar tükenir ve iklim değişikliğine yol açar; güneş enerjisi temiz ve yenilenebilirdir.', 1, '4. ünite, Renewable energy ve güneşin avantajları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-hava', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'Which weather condition reduces the output of solar panels the most?', '{"choices":["A clear, sunny summer day","A cool, sunny spring morning","Heavy clouds and snow covering the panels","A light wind on a sunny day","A bright day after rain has cleaned the panels"]}', '{"index":2}', 'Yoğun bulut ve panelin üstünü örten kar ışınımı en çok azaltır. Aşırı sıcak, toz ve gölge de çıkışı düşürür; serin ve güneşli hava panel için iyidir.', 2, '4. ünite, Irradiance ve hava koşulları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-sicak', 'is-ingilizcesi', 'ie-u4', 4, 'tf', 'derived', 'Very high temperatures can lower the efficiency of solar panels, even on a sunny day.', '{}', '{"value":true}', 'Doğru. PV hücreleri ısındıkça verimleri düşer; bu yüzden serin ve güneşli günler en iyi koşuldur.', 3, '4. ünite, Irradiance ve hava koşulları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-irr-fill', 'is-ingilizcesi', 'ie-u4', 4, 'fill', 'derived', 'Complete with one word: The amount of sunlight that reaches the surface of a panel is called ____.', '{"blanks":1}', '{"blanks":[["irradiance"]]}', '**Irradiance**: ışınım.', 2, '4. ünite, Irradiance ve hava koşulları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-sinir', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', 'Which of these is a limitation of solar energy?', '{"choices":["It produces no power at night","It has no fuel costs","It is a renewable source","It produces no exhaust gases","It can be used in off-grid places"]}', '{"index":0}', 'Güneşin sınırlılıkları: gece üretim yok, hava koşullarına bağlı, yüksek kurulum maliyeti, geniş alan ihtiyacı. Diğer şıklar avantajdır.', 2, '4. ünite, Panel efficiency ve güneşin sınırlılıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-eff-kelime', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the word that completes the sentence.**

This panel has 22% _____, which means it turns 22% of the sunlight into electricity.', '{"choices":["efficiency","irradiance","range","torque","storage"]}', '{"index":0}', 'Panel **verimi** (efficiency) güneş ışığının ne kadarının elektriğe dönüştüğüdür.', 1, '4. ünite, Panel efficiency ve güneşin sınırlılıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-maliyet-tr', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The installation cost is high, but the panels pay for themselves over time.”', '{"choices":["Kurulum maliyeti düşüktür ama paneller zamanla pahalılaşır.","Kurulum maliyeti yüksektir ama paneller zamanla kendini amorti eder.","Paneller kurulum maliyetini zamanla artırır.","Kurulum maliyeti yüksek olduğu için paneller satılamaz.","Paneller zamanla kurulum maliyetini öder ve kapanır."]}', '{"index":1}', '*the installation cost is high* = kurulum maliyeti yüksek, *pay for themselves over time* = zamanla kendi maliyetini çıkarır (amorti eder).', 2, '4. ünite, Panel efficiency ve güneşin sınırlılıkları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-storage-anlam', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct meaning.**

What does “energy storage” mean?', '{"choices":["Keeping energy, for example in batteries, to use later","Sending all energy to the grid immediately","Measuring the amount of sunlight","Changing DC power into AC power","Turning a motor faster"]}', '{"index":0}', 'Enerji depolama, üretilen enerjiyi sonra kullanmak üzere (örneğin bataryada) saklamaktır.', 1, '4. ünite, Energy storage', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-storage-kelime', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the word that completes the sentence.**

We added a battery for energy _____, so we can use solar power in the evening.', '{"choices":["storage","range","torque","control","farm"]}', '{"index":0}', 'Gündüz üretilen enerjiyi akşam kullanmak için **energy storage** (enerji depolama) gerekir.', 1, '4. ünite, Energy storage', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-farm-anlam', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the correct meaning.**

What is a “solar farm”?', '{"choices":["A large area of solar panels that produces power for the grid","A farm that grows its vegetables using only natural sunlight","A small solar panel on top of a calculator","A battery that stores sunlight","A charger built into a vehicle"]}', '{"index":0}', 'Güneş tarlası (solar farm), çok sayıda panelden oluşan ve şebekeye elektrik veren büyük güneş santralidir.', 1, '4. ünite, Solar farm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u4-farm-paragraf', 'is-ingilizcesi', 'ie-u4', 4, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A new solar farm was built near the city. (2) It has thousands of solar panels. (3) It supplies power to about 10,000 homes. (4) The rotor turns inside the stator. (5) The farm also has large batteries for energy storage.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf yeni bir güneş tarlasını anlatıyor. Rotor ve statordan söz eden **4. cümle** elektrik motoru konusudur.', 2, '4. ünite, Solar farm', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa03', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct meaning.**

What are “preferred qualifications” in a job ad?', '{"choices":["A part that carries out a physical action","Extra skills or experience that an employer would like","Operating without a connection to the electricity grid","Recovering energy while a vehicle slows down","A link to the public electricity network"]}', '{"index":1}', '*Preferred qualifications* zorunlu değildir; işverenin olmasını tercih ettiği ek beceri ya da deneyimlerdir. Zorunlu olanlar *requirements*tır.', 1, 'Quiz (26.10.2026), Grup A, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa10', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the word that completes the sentence.**

I think I am a good _____ because I have built IoT prototypes.', '{"choices":["drive","range","task","fit","grid"]}', '{"index":3}', '*a good fit (for the job)* = pozisyona uygun aday. Başvuruda sık kullanılan bir kalıptır.', 1, 'Quiz (26.10.2026), Grup A, soru 10', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa15', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) The job ad asks for embedded-system experience. (2) PV cells convert sunlight into electrical energy. (3) It lists firmware testing among the responsibilities. (4) The candidate has used microcontrollers in a project. (5) She explains how her project meets the requirement.', '{"choices":["(4)","(5)","(2)","(1)","(3)"]}', '{"index":2}', 'Paragraf bir iş ilanını ve adayın ilana uygunluğunu anlatıyor. PV hücrelerinin güneşten elektrik üretmesi (**2. cümle**) güneş enerjisi konusudur.', 1, 'Quiz (26.10.2026), Grup A, soru 15', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa20', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct Turkish translation.**

“I meet the requirement because I have tested wireless devices.”', '{"choices":["Gereklilikleri karşılasam da kablosuz cihazları test etmedim.","Kablosuz cihazları satmak için iş ilanı yazıyorum.","Kablosuz cihazları test etmeden gerekliliği karşılıyorum.","Kablosuz cihazları test etmek için gereklilikleri değiştiriyorum.","Kablosuz cihazları test ettiğim için gerekliliği karşılıyorum."]}', '{"index":4}', '*I meet the requirement* = gerekliliği karşılıyorum, *because I have tested* = test ettiğim için.', 1, 'Quiz (26.10.2026), Grup A, soru 20', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qa25', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct English translation.**

“Bu pozisyon hem cihaz testini hem de ekip çalışmasını gerektiriyor.”', '{"choices":["This position requires both device testing and teamwork.","Both device testing and teamwork requires this position.","This position requires either device testing nor teamwork.","This position is required both device testing and teamwork.","This position provides both device testing and teamwork."]}', '{"index":0}', '*hem ... hem de* = *both ... and*, *gerektiriyor* = *requires*. *either ... nor* hatalı bir kalıptır (doğrusu *either ... or* ya da *neither ... nor*).', 1, 'Quiz (26.10.2026), Grup A, soru 25', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb05', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct meaning.**

What are “responsibilities” in a job ad?', '{"choices":["A charger built into a vehicle","Adjusting how fast a motor runs","The duties of the person in the role","The amount of sunlight reaching a surface","Information available as events happen"]}', '{"index":2}', '*Responsibilities* pozisyondaki kişinin yapacağı görevlerdir (duties).', 1, 'Quiz (26.10.2026), Grup B, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb10', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the word that completes the sentence.**

One area I still need to _____ is firmware testing.', '{"choices":["improve","measure","charge","connect","provide"]}', '{"index":0}', '*One area I still need to improve is ...* = hâlâ geliştirmem gereken bir alan ... Mülakatta zayıf yönü anlatmanın kalıbıdır.', 1, 'Quiz (26.10.2026), Grup B, soru 10', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb15', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the sentence that does not fit the paragraph.**

(1) A company needs an IoT engineer. (2) The position requires wireless-network knowledge. (3) A motor’s rotor spins inside the stator. (4) The applicant describes a relevant class project. (5) The interviewer asks how the project matches the role.', '{"choices":["(2)","(4)","(5)","(1)","(3)"]}', '{"index":4}', 'Paragraf bir IoT mühendisi pozisyonunu ve mülakatı anlatıyor. Rotor ve statordan söz eden **3. cümle** konunun dışında.', 1, 'Quiz (26.10.2026), Grup B, soru 15', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb20', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct Turkish translation.**

“Among the requirements are programming skills and teamwork.”', '{"choices":["Gereklilikler programlama becerilerini ortadan kaldırır.","Programlama ve ekip çalışması bu işte yasaktır.","Programlama becerileri ekip çalışmasının yerini alır.","Gereklilikler arasında programlama becerileri ve ekip çalışması vardır.","Ekip çalışması yalnızca programcılar içindir."]}', '{"index":3}', '*Among the requirements are ...* = gereklilikler arasında ... vardır. Cümle devrik: özne (programming skills and teamwork) fiilden sonra gelir.', 1, 'Quiz (26.10.2026), Grup B, soru 20', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-qb25', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'original', '**Choose the correct English translation.**

“Bu gerekliliği karşılıyorum çünkü kablosuz sistemlerle çalıştım.”', '{"choices":["I have worked wireless systems because this requirement meets me.","I meet this requirement although I have worked with wireless systems.","I require this work because wireless systems meet me.","I meet this requirement because I have worked with wireless systems.","I meet this requirement because I am worked with wireless systems."]}', '{"index":3}', '*karşılıyorum* = *I meet*, *çünkü* = *because* (although "-e rağmen" demektir), *çalıştım* = *I have worked with*. *I am worked* dilbilgisi olarak yanlıştır.', 1, 'Quiz (26.10.2026), Grup B, soru 25', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-req-anlam', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the correct meaning.**

What are “requirements” in a job ad?', '{"choices":["Skills and experience that the applicant must have","Extra skills that are nice to have but not necessary","The salary and holidays of the job","The address of the company","The duties of the person in the role"]}', '{"index":0}', '*Requirements* adayda mutlaka bulunması gereken beceri ve deneyimlerdir. "Olsa iyi olur" olanlar *preferred qualifications*, görevler *responsibilities*tir.', 1, '5. ünite, İş ilanı: position, requirements, responsibilities, preferred qualifications', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-pref-kelime', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Experience with solar systems is not required, but it is listed under preferred _____.', '{"choices":["qualifications","responsibilities","connections","devices","requirements"]}', '{"index":0}', 'Zorunlu olmayan ama tercih sebebi olan beceriler **preferred qualifications** başlığında listelenir.', 2, '5. ünite, İş ilanı: position, requirements, responsibilities, preferred qualifications', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-resp-kelime', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Testing firmware and writing reports are among the main _____ of this role.', '{"choices":["responsibilities","qualifications","applicants","connectors","sensors"]}', '{"index":0}', 'Pozisyondaki kişinin yapacağı görevler **responsibilities**tir.', 1, '5. ünite, İş ilanı: position, requirements, responsibilities, preferred qualifications', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-pozisyon-tr', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The position requires experience with motor drives.”', '{"choices":["Pozisyon motor sürücüleri deneyimi gerektirir.","Pozisyon motor sürücülerini test etmez.","Motor sürücüleri bu pozisyonu gerektirir.","Pozisyon için motor sürücüsü satın almak gerekir.","Motor sürücüleri deneyimi bu pozisyonda yasaktır."]}', '{"index":0}', '*requires* = gerektirir, *experience with motor drives* = motor sürücüleri deneyimi. Özne *the position*.', 2, '5. ünite, İş ilanı: position, requirements, responsibilities, preferred qualifications', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-ilan-tf', 'is-ingilizcesi', 'ie-u5', 5, 'tf', 'derived', 'In a job ad, “responsibilities” are the duties of the job, while “requirements” are what the applicant must have.', '{}', '{"value":true}', 'Doğru. Sorumluluklar işte yapılacakları, gereklilikler adayda aranan şartları anlatır.', 1, '5. ünite, İş ilanı: position, requirements, responsibilities, preferred qualifications', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-fit-anlam', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the correct meaning.**

What does “I am a good fit for this role” mean?', '{"choices":["My skills and experience match the job well","I am physically strong enough for the job","I want to change the job''s requirements","I am looking for a different job","The job ad has a mistake in it"]}', '{"index":0}', '*A good fit* = uygun aday; becerilerin ve deneyimin pozisyonla örtüşmesi.', 1, '5. ünite, Başvuru dili: meet the requirement, good fit, experience, improve', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-meet-en', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the correct English translation.**

“Mikrodenetleyicilerle bir proje yaptığım için bu gerekliliği karşılıyorum.”', '{"choices":["I meet this requirement because I have done a project with microcontrollers.","This requirement meets me because microcontrollers did a project.","I meet this requirement although I have done a project with microcontrollers.","I require this project because I have met microcontrollers.","I have done this requirement because microcontrollers meet a project."]}', '{"index":0}', '*... için* (sebep) = *because*, *karşılıyorum* = *I meet*, *bir proje yaptım* = *I have done a project*. *although* "-e rağmen" anlamına gelir.', 2, '5. ünite, Başvuru dili: meet the requirement, good fit, experience, improve', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-applicant-kelime', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Every _____ must send a CV and a short cover letter.', '{"choices":["applicant","actuator","inverter","connector","stator"]}', '{"index":0}', 'İşe başvuran kişi **applicant**tır (başvuru sahibi).', 1, '5. ünite, Başvuru dili: meet the requirement, good fit, experience, improve', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-improve-tr', 'is-ingilizcesi', 'ie-u5', 5, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“I am working to improve my teamwork skills.”', '{"choices":["Ekip çalışması becerilerimi geliştirmek için çalışıyorum.","Ekip çalışması becerilerim çok iyi olduğu için çalışmıyorum.","Ekibim benim becerilerimi geliştiriyor.","Ekip çalışması yerine tek başıma çalışıyorum.","Becerilerimi ölçmek için ekip kuruyorum."]}', '{"index":0}', '*I am working to improve* = geliştirmek için çalışıyorum, *my teamwork skills* = ekip çalışması becerilerim.', 2, '5. ünite, Başvuru dili: meet the requirement, good fit, experience, improve', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-u5-teamwork-fill', 'is-ingilizcesi', 'ie-u5', 5, 'fill', 'derived', 'Complete with one word: The job needs someone who can work well with others, so ____ is one of the requirements.', '{"blanks":1}', '{"blanks":[["teamwork","team work"]]}', 'Başkalarıyla iyi çalışabilmek **teamwork**tür (ekip çalışması).', 1, '5. ünite, Başvuru dili: meet the requirement, good fit, experience, improve', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-converter-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

converter', '{"choices":["A circuit that changes electrical energy from one form or level to another","A device that changes direct current into alternating current","A device that changes alternating current into direct current","The electrical potential difference between two points","The flow of electric charge, measured in amperes"]}', '{"index":0}', '*converter* = dönüştürücü.', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-converter-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The DC-DC _____ in the laptop adapter lowers 19 V to 5 V.', '{"choices":["converter","inverter","rectifier","voltage","current"]}', '{"index":0}', '*converter* = dönüştürücü. Cümle: “Dizüstü adaptöründeki DC-DC dönüştürücü 19 V''u 5 V''a düşürür.”', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-inverter-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

inverter', '{"choices":["A device that changes direct current into alternating current","A device that changes alternating current into direct current","The electrical potential difference between two points","The flow of electric charge, measured in amperes","How many times per second a power switch turns on and off"]}', '{"index":0}', '*inverter* = evirici.', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-inverter-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The motor needs AC, so an _____ changes the battery''s DC into AC.', '{"choices":["inverter","rectifier","voltage","current","switching frequency"]}', '{"index":0}', '*inverter* = evirici. Cümle: “Motor AC ister, bu yüzden bir evirici bataryanın DC''sini AC''ye çevirir.”', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-rectifier-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

rectifier', '{"choices":["A device that changes alternating current into direct current","The electrical potential difference between two points","The flow of electric charge, measured in amperes","How many times per second a power switch turns on and off","The ratio of useful output power to input power"]}', '{"index":0}', '*rectifier* = doğrultucu.', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-rectifier-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A diode bridge works as a _____: it turns AC from the grid into DC.', '{"choices":["rectifier","voltage","current","switching frequency","efficiency"]}', '{"index":0}', '*rectifier* = doğrultucu. Cümle: “Diyot köprüsü doğrultucu olarak çalışır: şebekenin AC''sini DC''ye çevirir.”', 1, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-voltage-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

voltage', '{"choices":["The electrical potential difference between two points","The flow of electric charge, measured in amperes","How many times per second a power switch turns on and off","The ratio of useful output power to input power","A material, such as silicon, whose conductivity can be controlled"]}', '{"index":0}', '*voltage* = gerilim.', 1, '6. ünite, Voltage ve current', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-voltage-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ across the output is 12 volts.', '{"choices":["voltage","current","switching frequency","efficiency","semiconductor"]}', '{"index":0}', '*voltage* = gerilim. Cümle: “Çıkıştaki gerilim 12 volttur.”', 1, '6. ünite, Voltage ve current', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-current-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

current', '{"choices":["The flow of electric charge, measured in amperes","How many times per second a power switch turns on and off","The ratio of useful output power to input power","A material, such as silicon, whose conductivity can be controlled","A component used to switch or amplify electrical signals"]}', '{"index":0}', '*current* = akım.', 1, '6. ünite, Voltage ve current', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-current-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The fuse blows when the _____ is higher than 10 amperes.', '{"choices":["current","switching frequency","efficiency","semiconductor","transistor"]}', '{"index":0}', '*current* = akım. Cümle: “Akım 10 amperin üstüne çıkınca sigorta atar.”', 1, '6. ünite, Voltage ve current', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-switching-frequency-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

switching frequency', '{"choices":["How many times per second a power switch turns on and off","The ratio of useful output power to input power","A material, such as silicon, whose conductivity can be controlled","A component used to switch or amplify electrical signals","Moving heat away from a circuit so that it does not overheat"]}', '{"index":0}', '*switching frequency* = anahtarlama frekansı.', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-switching-frequency-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

At a _____ of 100 kHz, the transistor turns on and off 100,000 times per second.', '{"choices":["switching frequency","efficiency","semiconductor","transistor","heat dissipation"]}', '{"index":0}', '*switching frequency* = anahtarlama frekansı. Cümle: “100 kHz anahtarlama frekansında transistör saniyede 100.000 kez açılıp kapanır.”', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-efficiency-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

efficiency', '{"choices":["The ratio of useful output power to input power","A material, such as silicon, whose conductivity can be controlled","A component used to switch or amplify electrical signals","Moving heat away from a circuit so that it does not overheat","A circuit that changes electrical energy from one form or level to another"]}', '{"index":0}', '*efficiency* = verimlilik.', 1, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-efficiency-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

With 95% _____, only 5% of the input power is lost.', '{"choices":["efficiency","semiconductor","transistor","heat dissipation","converter"]}', '{"index":0}', '*efficiency* = verimlilik. Cümle: “%95 verimlilikle giriş gücünün yalnızca %5''i kaybolur.”', 1, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-semiconductor-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

semiconductor', '{"choices":["A material, such as silicon, whose conductivity can be controlled","A component used to switch or amplify electrical signals","Moving heat away from a circuit so that it does not overheat","A circuit that changes electrical energy from one form or level to another","A device that changes direct current into alternating current"]}', '{"index":0}', '*semiconductor* = yarı iletken.', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-semiconductor-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Silicon is the most common _____ material in electronics.', '{"choices":["semiconductor","transistor","heat dissipation","converter","inverter"]}', '{"index":0}', '*semiconductor* = yarı iletken. Cümle: “Silisyum elektronikte en yaygın yarı iletken malzemedir.”', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-transistor-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

transistor', '{"choices":["A component used to switch or amplify electrical signals","Moving heat away from a circuit so that it does not overheat","A circuit that changes electrical energy from one form or level to another","A device that changes direct current into alternating current","A device that changes alternating current into direct current"]}', '{"index":0}', '*transistor* = transistör.', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-transistor-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A power _____ works like a very fast electronic switch.', '{"choices":["transistor","heat dissipation","inverter","rectifier","voltage"]}', '{"index":0}', '*transistor* = transistör. Cümle: “Güç transistörü çok hızlı bir elektronik anahtar gibi çalışır.”', 1, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-heat-dissipation-anlam', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct meaning.**

heat dissipation', '{"choices":["Moving heat away from a circuit so that it does not overheat","A circuit that changes electrical energy from one form or level to another","A device that changes direct current into alternating current","A device that changes alternating current into direct current","The electrical potential difference between two points"]}', '{"index":0}', '*heat dissipation* = ısı dağıtımı.', 1, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-heat-dissipation-kelime', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A heat sink and a fan improve _____ in the power circuit.', '{"choices":["heat dissipation","converter","inverter","rectifier","voltage"]}', '{"index":0}', '*heat dissipation* = ısı dağıtımı. Cümle: “Soğutucu ve fan, güç devresinde ısı dağıtımını iyileştirir.”', 1, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-paragraf1', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Power electronics controls and converts electrical energy. (2) A rectifier converts AC into DC. (3) An inverter converts DC into AC. (4) The applicant sends a CV before the interview. (5) Phone chargers and motor drives use these circuits.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf güç elektroniği devrelerini anlatıyor; özgeçmiş göndermek iş başvurusu konusudur. Uymayan **4. cümle**dir.', 2, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-paragraf2', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Power switches lose some energy as heat. (2) A heat sink moves this heat away from the device. (3) A smart meter sends consumption data to the utility. (4) Without good heat dissipation, the device may fail. (5) Therefore engineers check the temperature during tests.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":2}', 'Paragraf güç devrelerinde ısıyı anlatıyor; akıllı sayaç akıllı şebeke konusudur. Uymayan **3. cümle**dir.', 2, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-tr1', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The switching frequency affects the size and the efficiency of the converter.”', '{"choices":["Anahtarlama frekansı dönüştürücünün boyutunu ve verimliliğini etkiler.","Dönüştürücünün boyutu anahtarlama frekansını ve verimliliği belirler.","Anahtarlama frekansı dönüştürücünün gerilimini ve akımını ölçer.","Dönüştürücü, anahtarlama frekansını ve verimliliği düşürür.","Anahtarlama frekansı dönüştürücünün boyutundan etkilenmez."]}', '{"index":0}', '*affects* = etkiler; özne *switching frequency* (anahtarlama frekansı).', 2, '6. ünite, Semiconductor, transistor ve switching frequency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-tr2', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“High efficiency means less heat and lower energy losses.”', '{"choices":["Yüksek verimlilik daha az ısı ve daha düşük enerji kaybı demektir.","Yüksek ısı daha az verimlilik ve daha düşük enerji demektir.","Yüksek verimlilik daha çok ısı ve daha yüksek enerji kaybı demektir.","Düşük verimlilik daha az ısı ve daha düşük enerji kaybı demektir.","Enerji kayıpları verimliliği ve ısıyı artırır."]}', '{"index":0}', '*less heat* = daha az ısı, *lower energy losses* = daha düşük enerji kayıpları.', 2, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-en1', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct English translation.**

“Doğrultucu, AC''yi DC''ye dönüştürmek için kullanılır.”', '{"choices":["A rectifier is used to convert AC into DC.","A rectifier used to convert DC into AC.","An inverter is used to convert AC into DC.","A rectifier is using to convert AC into DC.","A rectifier is used for convert DC into AC."]}', '{"index":0}', '*is used to + V1* = ... için kullanılır. *used to* tek başına geçmiş alışkanlık anlatır.', 2, '6. ünite, Converter, inverter ve rectifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t6-en2', 'is-ingilizcesi', 'ie-u6', 6, 'mcq', 'derived', '**Choose the correct English translation.**

“Isı dağıtımı aşırı ısınmayı önlemeye yardımcı olur.”', '{"choices":["Heat dissipation helps prevent overheating.","Overheating helps prevent heat dissipation.","Heat dissipation helps increase overheating.","Heat dissipation prevents to help overheating.","Heat dissipation is helped by overheating."]}', '{"index":0}', '*help(s) prevent* = önlemeye yardımcı olmak, *overheating* = aşırı ısınma.', 2, '6. ünite, Efficiency ve heat dissipation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-battery-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

battery', '{"choices":["A device that stores chemical energy and supplies electricity","A common rechargeable battery chemistry in phones and EVs","One full use and refill of a battery''s energy","The total amount of charge or energy a battery can store","Electronics that monitor and protect the cells of a battery pack"]}', '{"index":0}', '*battery* = batarya, pil.', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-battery-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

When there is no socket nearby, the phone runs on its _____.', '{"choices":["battery","lithium-ion","charge cycle","capacity","BMS"]}', '{"index":0}', '*battery* = batarya, pil. Cümle: “Yakında priz yokken telefon bataryasıyla çalışır.”', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-lithium-ion-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

lithium-ion', '{"choices":["A common rechargeable battery chemistry in phones and EVs","One full use and refill of a battery''s energy","The total amount of charge or energy a battery can store","Electronics that monitor and protect the cells of a battery pack","The electrical potential difference between the battery terminals"]}', '{"index":0}', '*lithium-ion* = lityum iyon.', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-lithium-ion-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Most electric cars use _____ cells because they are light and store a lot of energy.', '{"choices":["lithium-ion","charge cycle","capacity","BMS","voltage"]}', '{"index":0}', '*lithium-ion* = lityum iyon. Cümle: “Çoğu elektrikli araç, hafif oldukları ve çok enerji depoladıkları için lityum iyon hücre kullanır.”', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-charge-cycle-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

charge cycle', '{"choices":["One full use and refill of a battery''s energy","The total amount of charge or energy a battery can store","Electronics that monitor and protect the cells of a battery pack","The electrical potential difference between the battery terminals","The energy stored per unit of mass or volume"]}', '{"index":0}', '*charge cycle* = şarj döngüsü.', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-charge-cycle-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Using 50% today and 50% tomorrow counts as one full _____.', '{"choices":["charge cycle","capacity","BMS","voltage","energy density"]}', '{"index":0}', '*charge cycle* = şarj döngüsü. Cümle: “Bugün %50, yarın %50 kullanmak bir tam şarj döngüsü sayılır.”', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-capacity-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

capacity', '{"choices":["The total amount of charge or energy a battery can store","Electronics that monitor and protect the cells of a battery pack","The electrical potential difference between the battery terminals","The energy stored per unit of mass or volume","Able to be charged and used again many times"]}', '{"index":0}', '*capacity* = kapasite.', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-capacity-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A battery with a _____ of 5000 mAh lasts longer than one with 3000 mAh.', '{"choices":["capacity","BMS","voltage","energy density","rechargeable"]}', '{"index":0}', '*capacity* = kapasite. Cümle: “5000 mAh kapasiteli batarya 3000 mAh olandan daha uzun dayanır.”', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-bms-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

BMS', '{"choices":["Electronics that monitor and protect the cells of a battery pack","The electrical potential difference between the battery terminals","The energy stored per unit of mass or volume","Able to be charged and used again many times","To release stored energy while powering a device"]}', '{"index":0}', '*BMS* = batarya yönetim sistemi, *battery management system*.', 1, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-bms-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ monitors every cell and disconnects the pack if it gets too hot.', '{"choices":["BMS","voltage","energy density","rechargeable","discharge"]}', '{"index":0}', '*BMS* = batarya yönetim sistemi, *battery management system*. Cümle: “Batarya yönetim sistemi her hücreyi izler ve paket çok ısınırsa onu ayırır.”', 1, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-voltage-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

voltage', '{"choices":["The electrical potential difference between the battery terminals","The energy stored per unit of mass or volume","Able to be charged and used again many times","To release stored energy while powering a device","Preventing dangerous temperatures and overheating"]}', '{"index":0}', '*voltage* = gerilim.', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-voltage-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ of a full lithium-ion cell is about 4.2 V.', '{"choices":["voltage","energy density","rechargeable","discharge","thermal safety"]}', '{"index":0}', '*voltage* = gerilim. Cümle: “Dolu bir lityum iyon hücrenin gerilimi yaklaşık 4,2 V''tur.”', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-energy-density-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

energy density', '{"choices":["The energy stored per unit of mass or volume","Able to be charged and used again many times","To release stored energy while powering a device","Preventing dangerous temperatures and overheating","A device that stores chemical energy and supplies electricity"]}', '{"index":0}', '*energy density* = enerji yoğunluğu.', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-energy-density-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A high _____ means more energy in the same weight.', '{"choices":["energy density","rechargeable","discharge","thermal safety","battery"]}', '{"index":0}', '*energy density* = enerji yoğunluğu. Cümle: “Yüksek enerji yoğunluğu, aynı ağırlıkta daha çok enerji demektir.”', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-rechargeable-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

rechargeable', '{"choices":["Able to be charged and used again many times","To release stored energy while powering a device","Preventing dangerous temperatures and overheating","A device that stores chemical energy and supplies electricity","A common rechargeable battery chemistry in phones and EVs"]}', '{"index":0}', '*rechargeable* = şarj edilebilir.', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-rechargeable-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Do not throw this battery away; it is _____ and can be used hundreds of times.', '{"choices":["rechargeable","discharge","thermal safety","battery","charge cycle"]}', '{"index":0}', '*rechargeable* = şarj edilebilir. Cümle: “Bu bataryayı atma; şarj edilebilir ve yüzlerce kez kullanılabilir.”', 1, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-discharge-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

discharge', '{"choices":["To release stored energy while powering a device","Preventing dangerous temperatures and overheating","A device that stores chemical energy and supplies electricity","A common rechargeable battery chemistry in phones and EVs","One full use and refill of a battery''s energy"]}', '{"index":0}', '*discharge* = deşarj olmak, boşalmak.', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-discharge-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Batteries _____ when they supply power to a device.', '{"choices":["discharge","thermal safety","battery","lithium-ion","charge cycle"]}', '{"index":0}', '*discharge* = deşarj olmak, boşalmak. Cümle: “Bataryalar bir cihaza güç sağlarken deşarj olur.”', 1, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-thermal-safety-anlam', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct meaning.**

thermal safety', '{"choices":["Preventing dangerous temperatures and overheating","A device that stores chemical energy and supplies electricity","A common rechargeable battery chemistry in phones and EVs","One full use and refill of a battery''s energy","The total amount of charge or energy a battery can store"]}', '{"index":0}', '*thermal safety* = ısıl güvenlik.', 1, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-thermal-safety-kelime', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Cooling plates and temperature sensors are used for _____.', '{"choices":["thermal safety","battery","lithium-ion","charge cycle","capacity"]}', '{"index":0}', '*thermal safety* = ısıl güvenlik. Cümle: “Soğutma plakaları ve sıcaklık sensörleri ısıl güvenlik için kullanılır.”', 1, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-paragraf1', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A battery pack contains many cells. (2) The BMS measures the voltage and temperature of each cell. (3) It stops charging when a cell is full. (4) A robot arm uses a gripper to hold parts. (5) In this way, the pack stays safe.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf batarya yönetim sistemini anlatıyor; tutucu (gripper) robotik konusudur. Uymayan **4. cümle**dir.', 2, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-paragraf2', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) An antenna receives electromagnetic waves. (2) Battery capacity slowly decreases over time. (3) Every charge cycle causes a little wear. (4) High temperature makes this process faster. (5) For this reason, old phones need charging more often.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":0}', 'Paragraf bataryanın zamanla eskimesini anlatıyor; anten kablosuz haberleşme konusudur. Uymayan **1. cümle**dir.', 2, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-tr1', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Battery capacity may decrease after many charge cycles.”', '{"choices":["Batarya kapasitesi çok sayıda şarj döngüsünden sonra azalabilir.","Batarya kapasitesi her şarj döngüsünde mutlaka artar.","Şarj döngüsü sayısı kapasite azaldıkça düşebilir.","Batarya, kapasitesi azalınca çok kez şarj edilmelidir.","Batarya kapasitesi yalnızca ilk şarj döngüsünde ölçülür."]}', '{"index":0}', '*may decrease* = azalabilir (olasılık), *after many charge cycles* = çok sayıda şarj döngüsünden sonra.', 2, '7. ünite, Capacity, charge cycle, voltage ve discharge', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-tr2', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The BMS protects the battery against overcharging and overheating.”', '{"choices":["BMS bataryayı aşırı şarja ve aşırı ısınmaya karşı korur.","BMS bataryanın aşırı şarj olmasına ve ısınmasına yol açar.","Batarya BMS''i aşırı şarja ve aşırı ısınmaya karşı korur.","BMS bataryanın kapasitesini ve enerji yoğunluğunu ölçer.","BMS aşırı ısınan bataryayı yeniden şarj eder."]}', '{"index":0}', '*protect against* = -e karşı korumak.', 2, '7. ünite, BMS ve thermal safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-en1', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct English translation.**

“Lityum iyon bataryalar elektrikli araçlarda yaygın olarak kullanılır.”', '{"choices":["Lithium-ion batteries are widely used in electric vehicles.","Lithium-ion batteries widely use electric vehicles.","Electric vehicles are widely used in lithium-ion batteries.","Lithium-ion batteries are rarely used in electric vehicles.","Lithium-ion batteries is widely used in electric vehicles."]}', '{"index":0}', 'Edilgen yapı: *are widely used*. Özne çoğul olduğu için *are* gelir.', 2, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t7-en2', 'is-ingilizcesi', 'ie-u7', 7, 'mcq', 'derived', '**Choose the correct English translation.**

“Enerji yoğunluğu yüksek olan bataryalar daha hafiftir.”', '{"choices":["Batteries with a high energy density are lighter.","Batteries with a high energy density are heavier.","Batteries with a low energy density are lighter.","Lighter batteries have a lower energy density.","Batteries with high capacity density is lighter."]}', '{"index":0}', '*with a high energy density* = enerji yoğunluğu yüksek olan, *lighter* = daha hafif.', 2, '7. ünite, Battery, lithium-ion ve energy density', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-signal-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

signal', '{"choices":["An electrical or electromagnetic wave that carries information","The range of frequencies that a channel can use","The number of cycles per second, measured in hertz","A part that sends or receives electromagnetic waves","A group of devices that communicate without cables"]}', '{"index":0}', '*signal* = sinyal.', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-signal-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

In the tunnel, my phone loses its _____ and the call ends.', '{"choices":["signal","bandwidth","frequency","antenna","interference"]}', '{"index":0}', '*signal* = sinyal. Cümle: “Tünelde telefonum sinyalini kaybeder ve görüşme kesilir.”', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-bandwidth-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

bandwidth', '{"choices":["The range of frequencies that a channel can use","The number of cycles per second, measured in hertz","A part that sends or receives electromagnetic waves","A group of devices that communicate without cables","Unwanted signals that disturb communication"]}', '{"index":0}', '*bandwidth* = bant genişliği.', 1, '8. ünite, Bandwidth ve data rate', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-bandwidth-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A channel from 2.40 to 2.42 GHz has a _____ of 20 MHz.', '{"choices":["bandwidth","antenna","wireless network","interference","transmitter"]}', '{"index":0}', '*bandwidth* = bant genişliği. Cümle: “2,40-2,42 GHz arasındaki kanalın bant genişliği 20 MHz''dir.”', 1, '8. ünite, Bandwidth ve data rate', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-frequency-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

frequency', '{"choices":["The number of cycles per second, measured in hertz","A part that sends or receives electromagnetic waves","A group of devices that communicate without cables","Unwanted signals that disturb communication","A device that sends out radio signals"]}', '{"index":0}', '*frequency* = frekans.', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-frequency-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

FM radio stations use a _____ between 88 and 108 MHz.', '{"choices":["frequency","antenna","wireless network","interference","transmitter"]}', '{"index":0}', '*frequency* = frekans. Cümle: “FM radyo istasyonları 88-108 MHz arasında bir frekans kullanır.”', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-antenna-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

antenna', '{"choices":["A part that sends or receives electromagnetic waves","A group of devices that communicate without cables","Unwanted signals that disturb communication","A device that sends out radio signals","A device that picks up incoming radio signals"]}', '{"index":0}', '*antenna* = anten.', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-antenna-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The metal _____ on the roof picks up TV waves from the air.', '{"choices":["antenna","wireless network","interference","transmitter","5G"]}', '{"index":0}', '*antenna* = anten. Cümle: “Çatıdaki metal anten havadaki TV dalgalarını yakalar.”', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-wireless-network-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

wireless network', '{"choices":["A group of devices that communicate without cables","Unwanted signals that disturb communication","A device that sends out radio signals","A device that picks up incoming radio signals","The fifth generation of mobile communication"]}', '{"index":0}', '*wireless network* = kablosuz ağ.', 1, '8. ünite, Wireless network ve 5G', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-wireless-network-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

All laptops in the office join the same _____ without cables.', '{"choices":["wireless network","interference","transmitter","receiver","5G"]}', '{"index":0}', '*wireless network* = kablosuz ağ. Cümle: “Ofisteki bütün dizüstü bilgisayarlar aynı kablosuz ağa kablosuz bağlanır.”', 1, '8. ünite, Wireless network ve 5G', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-interference-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

interference', '{"choices":["Unwanted signals that disturb communication","A device that sends out radio signals","A device that picks up incoming radio signals","The fifth generation of mobile communication","The amount of data transferred per second"]}', '{"index":0}', '*interference* = girişim.', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-interference-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The microwave oven causes _____ and the Wi-Fi becomes slow.', '{"choices":["interference","transmitter","receiver","5G","data rate"]}', '{"index":0}', '*interference* = girişim. Cümle: “Mikrodalga fırın girişime yol açar ve Wi-Fi yavaşlar.”', 1, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-transmitter-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

transmitter', '{"choices":["A device that sends out radio signals","A device that picks up incoming radio signals","The fifth generation of mobile communication","The amount of data transferred per second","An electrical or electromagnetic wave that carries information"]}', '{"index":0}', '*transmitter* = verici.', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-transmitter-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ sends the signal, and the receiver gets it.', '{"choices":["transmitter","receiver","5G","data rate","signal"]}', '{"index":0}', '*transmitter* = verici. Cümle: “Verici sinyali gönderir, alıcı onu alır.”', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-receiver-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

receiver', '{"choices":["A device that picks up incoming radio signals","The fifth generation of mobile communication","The amount of data transferred per second","An electrical or electromagnetic wave that carries information","The range of frequencies that a channel can use"]}', '{"index":0}', '*receiver* = alıcı.', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-receiver-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A GPS _____ gets signals from satellites but does not send any.', '{"choices":["receiver","5G","data rate","signal","bandwidth"]}', '{"index":0}', '*receiver* = alıcı. Cümle: “GPS alıcısı uydulardan sinyal alır ama göndermez.”', 1, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-5g-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

5G', '{"choices":["The fifth generation of mobile communication","The amount of data transferred per second","An electrical or electromagnetic wave that carries information","The range of frequencies that a channel can use","The number of cycles per second, measured in hertz"]}', '{"index":0}', '*5G* = beşinci nesil mobil haberleşme.', 1, '8. ünite, Wireless network ve 5G', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-5g-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

_____ is the mobile generation that came after 4G.', '{"choices":["5G","data rate","signal","bandwidth","frequency"]}', '{"index":0}', '*5G* = beşinci nesil mobil haberleşme. Cümle: “5G, 4G''den sonra gelen mobil nesildir.”', 1, '8. ünite, Wireless network ve 5G', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-data-rate-anlam', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct meaning.**

data rate', '{"choices":["The amount of data transferred per second","An electrical or electromagnetic wave that carries information","The range of frequencies that a channel can use","The number of cycles per second, measured in hertz","A part that sends or receives electromagnetic waves"]}', '{"index":0}', '*data rate* = veri hızı.', 1, '8. ünite, Bandwidth ve data rate', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-data-rate-kelime', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the word that completes the sentence.**

At a _____ of 100 megabits per second, the film downloads in a few minutes.', '{"choices":["data rate","signal","antenna","wireless network","interference"]}', '{"index":0}', '*data rate* = veri hızı. Cümle: “Saniyede 100 megabit veri hızıyla film birkaç dakikada iner.”', 1, '8. ünite, Bandwidth ve data rate', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-paragraf1', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A transmitter changes information into a radio signal. (2) The antenna sends the signal through the air. (3) Regenerative braking charges the car battery. (4) The receiver gets the signal on the other side. (5) Finally, the original information is recovered.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":2}', 'Paragraf kablosuz iletimin adımlarını anlatıyor; rejeneratif frenleme elektrikli araç konusudur. Uymayan **3. cümle**dir.', 2, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-paragraf2', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Many devices share the 2.4 GHz band. (2) Their signals can disturb each other. (3) This problem is called interference. (4) Changing the channel often helps. (5) A solar farm covers a large area with panels.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":4}', 'Paragraf sinyal girişimini anlatıyor; güneş santrali yenilenebilir enerji konusudur. Uymayan **5. cümle**dir.', 2, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-tr1', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Thick walls weaken the signal and reduce the data rate.”', '{"choices":["Kalın duvarlar sinyali zayıflatır ve veri hızını düşürür.","Kalın duvarlar sinyali güçlendirir ve veri hızını artırır.","Zayıf sinyal duvarları kalınlaştırır ve veriyi azaltır.","Kalın duvarlar sinyali zayıflatır ama veri hızını artırır.","Veri hızı düşünce sinyal kalın duvarlardan geçer."]}', '{"index":0}', '*weaken* = zayıflatmak, *reduce* = azaltmak, düşürmek.', 2, '8. ünite, Signal, frequency ve interference', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-tr2', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Bandwidth affects how much data a channel can carry.”', '{"choices":["Bant genişliği bir kanalın ne kadar veri taşıyabileceğini etkiler.","Bir kanalın taşıdığı veri bant genişliğini ölçer.","Bant genişliği kanalın ne kadar uzun olduğunu gösterir.","Kanal, bant genişliğinin ne kadar veri taşıdığını etkilemez.","Bant genişliği yalnızca kablolu kanallarda veri taşır."]}', '{"index":0}', '*how much data a channel can carry* = bir kanalın ne kadar veri taşıyabileceği.', 2, '8. ünite, Bandwidth ve data rate', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-en1', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct English translation.**

“Anten, elektromanyetik dalgaları göndermek ve almak için kullanılır.”', '{"choices":["An antenna is used to send and receive electromagnetic waves.","An antenna is used to store and measure electromagnetic waves.","Electromagnetic waves are used to send and receive an antenna.","An antenna used to sending and receiving electromagnetic waves.","A receiver is used to send electromagnetic waves to an antenna."]}', '{"index":0}', '*is used to + V1* = ... için kullanılır; *send and receive* = göndermek ve almak.', 2, '8. ünite, Antenna, transmitter ve receiver', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t8-en2', 'is-ingilizcesi', 'ie-u8', 8, 'mcq', 'derived', '**Choose the correct English translation.**

“5G, 4G''den daha yüksek veri hızı sağlayabilir.”', '{"choices":["5G can provide a higher data rate than 4G.","5G can provide a lower data rate than 4G.","4G can provide a higher data rate than 5G.","5G can provide the higher data rate as 4G.","5G can be provided a higher data rate by 4G."]}', '{"index":0}', 'Karşılaştırma: *higher ... than*. *can provide* = sağlayabilir.', 2, '8. ünite, Wireless network ve 5G', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-smart-grid-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

smart grid', '{"choices":["An electricity network managed with digital communication and control","A device that measures and reports electricity use automatically","Sharing the electrical load evenly between sources or lines","Consumers changing their electricity use when the grid or price requires it","Energy from natural sources such as sun, wind and water"]}', '{"index":0}', '*smart grid* = akıllı şebeke.', 1, '9. ünite, Smart grid ve power distribution', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-smart-grid-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A _____ uses sensors and communication to manage the whole electricity network.', '{"choices":["smart grid","smart meter","load balancing","demand response","renewable energy"]}', '{"index":0}', '*smart grid* = akıllı şebeke. Cümle: “Akıllı şebeke, bütün elektrik ağını yönetmek için sensör ve haberleşme kullanır.”', 1, '9. ünite, Smart grid ve power distribution', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-smart-meter-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

smart meter', '{"choices":["A device that measures and reports electricity use automatically","Sharing the electrical load evenly between sources or lines","Consumers changing their electricity use when the grid or price requires it","Energy from natural sources such as sun, wind and water","Delivering electricity from substations to consumers"]}', '{"index":0}', '*smart meter* = akıllı sayaç.', 1, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-smart-meter-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ in our house sends our consumption to the company every hour.', '{"choices":["smart meter","load balancing","demand response","renewable energy","power distribution"]}', '{"index":0}', '*smart meter* = akıllı sayaç. Cümle: “Evimizdeki akıllı sayaç tüketimimizi her saat şirkete gönderir.”', 1, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-load-balancing-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

load balancing', '{"choices":["Sharing the electrical load evenly between sources or lines","Consumers changing their electricity use when the grid or price requires it","Energy from natural sources such as sun, wind and water","Delivering electricity from substations to consumers","Doing the same work with less energy"]}', '{"index":0}', '*load balancing* = yük dengeleme.', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-load-balancing-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Through _____, part of the load moves from the full line to the empty one.', '{"choices":["load balancing","renewable energy","energy efficiency","real-time data","grid stability"]}', '{"index":0}', '*load balancing* = yük dengeleme. Cümle: “Yük dengeleme sayesinde yükün bir bölümü dolu hattan boş hatta geçer.”', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-demand-response-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

demand response', '{"choices":["Consumers changing their electricity use when the grid or price requires it","Energy from natural sources such as sun, wind and water","Delivering electricity from substations to consumers","Doing the same work with less energy","Information that is available immediately as events happen"]}', '{"index":0}', '*demand response* = talep tarafı katılımı.', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-demand-response-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

In a _____ program, factories use less power at peak hours and pay less.', '{"choices":["demand response","renewable energy","power distribution","real-time data","grid stability"]}', '{"index":0}', '*demand response* = talep tarafı katılımı. Cümle: “Talep tarafı katılımı programında fabrikalar yoğun saatlerde daha az güç kullanır ve daha az öder.”', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-renewable-energy-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

renewable energy', '{"choices":["Energy from natural sources such as sun, wind and water","Delivering electricity from substations to consumers","Doing the same work with less energy","Information that is available immediately as events happen","Keeping voltage and frequency within safe limits"]}', '{"index":0}', '*renewable energy* = yenilenebilir enerji.', 1, '9. ünite, Renewable energy ve energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-renewable-energy-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Wind and solar power are examples of _____.', '{"choices":["renewable energy","power distribution","energy efficiency","real-time data","grid stability"]}', '{"index":0}', '*renewable energy* = yenilenebilir enerji. Cümle: “Rüzgâr ve güneş enerjisi yenilenebilir enerji örnekleridir.”', 1, '9. ünite, Renewable energy ve energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-power-distribution-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

power distribution', '{"choices":["Delivering electricity from substations to consumers","Doing the same work with less energy","Information that is available immediately as events happen","Keeping voltage and frequency within safe limits","A total loss of electricity in a large area"]}', '{"index":0}', '*power distribution* = güç dağıtımı.', 1, '9. ünite, Smart grid ve power distribution', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-power-distribution-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Local lines and transformers are used for _____ to homes.', '{"choices":["power distribution","energy efficiency","real-time data","grid stability","blackout"]}', '{"index":0}', '*power distribution* = güç dağıtımı. Cümle: “Evlere güç dağıtımı için yerel hatlar ve trafolar kullanılır.”', 1, '9. ünite, Smart grid ve power distribution', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-energy-efficiency-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

energy efficiency', '{"choices":["Doing the same work with less energy","Information that is available immediately as events happen","Keeping voltage and frequency within safe limits","A total loss of electricity in a large area","An electricity network managed with digital communication and control"]}', '{"index":0}', '*energy efficiency* = enerji verimliliği.', 1, '9. ünite, Renewable energy ve energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-energy-efficiency-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

LED lamps increase _____: they give the same light with less electricity.', '{"choices":["energy efficiency","real-time data","grid stability","blackout","smart grid"]}', '{"index":0}', '*energy efficiency* = enerji verimliliği. Cümle: “LED lambalar enerji verimliliğini artırır: aynı ışığı daha az elektrikle verirler.”', 1, '9. ünite, Renewable energy ve energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-real-time-data-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

real-time data', '{"choices":["Information that is available immediately as events happen","Keeping voltage and frequency within safe limits","A total loss of electricity in a large area","An electricity network managed with digital communication and control","A device that measures and reports electricity use automatically"]}', '{"index":0}', '*real-time data* = gerçek zamanlı veri.', 1, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-real-time-data-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Operators watch _____ on the screen and see a fault within seconds.', '{"choices":["real-time data","grid stability","smart grid","smart meter","load balancing"]}', '{"index":0}', '*real-time data* = gerçek zamanlı veri. Cümle: “Operatörler ekranda gerçek zamanlı veriyi izler ve arızayı saniyeler içinde görür.”', 1, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-grid-stability-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

grid stability', '{"choices":["Keeping voltage and frequency within safe limits","A total loss of electricity in a large area","An electricity network managed with digital communication and control","A device that measures and reports electricity use automatically","Sharing the electrical load evenly between sources or lines"]}', '{"index":0}', '*grid stability* = şebeke kararlılığı.', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-grid-stability-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Voltage and frequency must stay within limits for _____.', '{"choices":["grid stability","blackout","smart grid","smart meter","load balancing"]}', '{"index":0}', '*grid stability* = şebeke kararlılığı. Cümle: “Şebeke kararlılığı için gerilim ve frekans sınırlar içinde kalmalıdır.”', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-blackout-anlam', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct meaning.**

blackout', '{"choices":["A total loss of electricity in a large area","An electricity network managed with digital communication and control","A device that measures and reports electricity use automatically","Sharing the electrical load evenly between sources or lines","Consumers changing their electricity use when the grid or price requires it"]}', '{"index":0}', '*blackout* = geniş çaplı elektrik kesintisi.', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-blackout-kelime', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the word that completes the sentence.**

After the storm, there was a _____ and the city was dark for hours.', '{"choices":["blackout","smart grid","smart meter","load balancing","demand response"]}', '{"index":0}', '*blackout* = geniş çaplı elektrik kesintisi. Cümle: “Fırtınadan sonra elektrik kesintisi oldu ve şehir saatlerce karanlıkta kaldı.”', 1, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-paragraf1', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Smart meters record electricity use every few minutes. (2) They send this data to the utility company. (3) Customers can also see their consumption on an app. (4) As a result, they learn how to save energy. (5) An ECG records the electrical activity of the heart.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":4}', 'Paragraf akıllı sayaçları anlatıyor; EKG biyomedikal konusudur. Uymayan **5. cümle**dir.', 2, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-paragraf2', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Production and consumption must be equal at every moment. (2) The candidate answers questions about the last job. (3) If demand is too high, the frequency falls. (4) Demand response can lower the consumption quickly. (5) This helps to prevent a blackout.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":1}', 'Paragraf şebekede dengeyi anlatıyor; adayın soruları cevaplaması iş görüşmesi konusudur. Uymayan **2. cümle**dir.', 2, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-tr1', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Demand response reduces consumption when the grid is under pressure.”', '{"choices":["Talep tarafı katılımı, şebeke zorlandığında tüketimi azaltır.","Talep tarafı katılımı, şebeke rahatken tüketimi artırır.","Şebeke zorlandığında tüketim talep tarafını azaltır.","Yük dengeleme, şebeke zorlandığında üretimi durdurur.","Tüketim azaldığında şebeke daha çok zorlanır."]}', '{"index":0}', '*reduces consumption* = tüketimi azaltır, *under pressure* = baskı altında, zorlanan.', 2, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-tr2', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Renewable sources can be integrated into smart grids more easily.”', '{"choices":["Yenilenebilir kaynaklar akıllı şebekelere daha kolay entegre edilebilir.","Akıllı şebekeler yenilenebilir kaynaklardan daha kolay kurulur.","Yenilenebilir kaynaklar akıllı şebekelere entegre edilemez.","Akıllı şebekeler yenilenebilir kaynakları daha pahalı yapar.","Yenilenebilir kaynaklar akıllı şebekeleri daha kolay ölçer."]}', '{"index":0}', '*can be integrated into* = -e entegre edilebilir (edilgen).', 2, '9. ünite, Renewable energy ve energy efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-en1', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct English translation.**

“Akıllı sayaçlar enerji tüketimini ölçer ve veriyi şirkete gönderir.”', '{"choices":["Smart meters measure energy consumption and send the data to the company.","Smart meters measures energy consumption and sends the data to the company.","Smart grids produce energy consumption and send the data to the company.","Energy consumption measures smart meters and sends the company data.","Smart meters measure energy production and store the data at home."]}', '{"index":0}', 'Özne çoğul olduğu için *measure* ve *send* yalın gelir. *energy consumption* = enerji tüketimi.', 2, '9. ünite, Smart meter ve real-time data', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t9-en2', 'is-ingilizcesi', 'ie-u9', 9, 'mcq', 'derived', '**Choose the correct English translation.**

“Yük dengeleme şebeke kararlılığını korumaya yardımcı olur.”', '{"choices":["Load balancing helps maintain grid stability.","Load balancing helps reduce grid stability.","Grid stability helps maintain load balancing.","Load balancing is helped maintain grid stability.","Load balancing helps maintaining of blackout."]}', '{"index":0}', '*help + V1*: *helps maintain* = korumaya yardımcı olur.', 2, '9. ünite, Load balancing, demand response, grid stability ve blackout', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-automation-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

automation', '{"choices":["Using machines and control systems to do work with little human help","An industrial computer that reads inputs and controls outputs","A device that detects physical values such as temperature or position","A device that turns a control signal into physical movement","A repeated process of measuring, deciding and correcting"]}', '{"index":0}', '*automation* = otomasyon.', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-automation-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Thanks to _____, the machines fill the bottles without workers.', '{"choices":["automation","PLC","sensor","actuator","control loop"]}', '{"index":0}', '*automation* = otomasyon. Cümle: “Otomasyon sayesinde makineler şişeleri işçi olmadan doldurur.”', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-plc-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

PLC', '{"choices":["An industrial computer that reads inputs and controls outputs","A device that detects physical values such as temperature or position","A device that turns a control signal into physical movement","A repeated process of measuring, deciding and correcting","A graphical PLC programming language that looks like relay circuits"]}', '{"index":0}', '*PLC* = programlanabilir lojik kontrolör.', 1, '10. ünite, PLC ve ladder logic', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-plc-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ reads the inputs, runs its program and switches the outputs.', '{"choices":["PLC","sensor","actuator","control loop","ladder logic"]}', '{"index":0}', '*PLC* = programlanabilir lojik kontrolör. Cümle: “PLC girişleri okur, programını çalıştırır ve çıkışları açıp kapatır.”', 1, '10. ünite, PLC ve ladder logic', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-sensor-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

sensor', '{"choices":["A device that detects physical values such as temperature or position","A device that turns a control signal into physical movement","A repeated process of measuring, deciding and correcting","A graphical PLC programming language that looks like relay circuits","A series of stations where a product is made step by step"]}', '{"index":0}', '*sensor* = sensör, algılayıcı.', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-sensor-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A temperature _____ measures how hot the oven is.', '{"choices":["sensor","actuator","control loop","ladder logic","production line"]}', '{"index":0}', '*sensor* = sensör, algılayıcı. Cümle: “Sıcaklık sensörü fırının ne kadar sıcak olduğunu ölçer.”', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-actuator-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

actuator', '{"choices":["A device that turns a control signal into physical movement","A repeated process of measuring, deciding and correcting","A graphical PLC programming language that looks like relay circuits","A series of stations where a product is made step by step","Producing more with less time, energy and material"]}', '{"index":0}', '*actuator* = eyleyici.', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-actuator-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The controller sends a command, and the _____ opens the valve.', '{"choices":["actuator","control loop","ladder logic","production line","efficiency"]}', '{"index":0}', '*actuator* = eyleyici. Cümle: “Kontrolör komut gönderir ve eyleyici vanayı açar.”', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-control-loop-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

control loop', '{"choices":["A repeated process of measuring, deciding and correcting","A graphical PLC programming language that looks like relay circuits","A series of stations where a product is made step by step","Producing more with less time, energy and material","Measured output that returns to the controller"]}', '{"index":0}', '*control loop* = kontrol döngüsü.', 1, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-control-loop-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Measure, compare, correct, and repeat: this is a _____.', '{"choices":["control loop","ladder logic","production line","efficiency","feedback"]}', '{"index":0}', '*control loop* = kontrol döngüsü. Cümle: “Ölç, karşılaştır, düzelt ve tekrarla: bu bir kontrol döngüsüdür.”', 1, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-ladder-logic-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

ladder logic', '{"choices":["A graphical PLC programming language that looks like relay circuits","A series of stations where a product is made step by step","Producing more with less time, energy and material","Measured output that returns to the controller","Equipment that protects people and machines from danger"]}', '{"index":0}', '*ladder logic* = merdiven diyagramı mantığı.', 1, '10. ünite, PLC ve ladder logic', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-ladder-logic-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Electricians learn _____ quickly because it looks like a relay diagram.', '{"choices":["ladder logic","production line","efficiency","feedback","safety system"]}', '{"index":0}', '*ladder logic* = merdiven diyagramı mantığı. Cümle: “Elektrikçiler merdiven mantığını çabuk öğrenir, çünkü röle şemasına benzer.”', 1, '10. ünite, PLC ve ladder logic', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-production-line-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

production line', '{"choices":["A series of stations where a product is made step by step","Producing more with less time, energy and material","Measured output that returns to the controller","Equipment that protects people and machines from danger","Using machines and control systems to do work with little human help"]}', '{"index":0}', '*production line* = üretim hattı.', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-production-line-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The car moves along the _____ and gets a new part at every station.', '{"choices":["production line","efficiency","feedback","safety system","automation"]}', '{"index":0}', '*production line* = üretim hattı. Cümle: “Araba üretim hattı boyunca ilerler ve her istasyonda yeni bir parça alır.”', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-efficiency-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

efficiency', '{"choices":["Producing more with less time, energy and material","Measured output that returns to the controller","Equipment that protects people and machines from danger","Using machines and control systems to do work with little human help","An industrial computer that reads inputs and controls outputs"]}', '{"index":0}', '*efficiency* = verimlilik.', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-efficiency-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The new machines raised _____: we now make more products with less energy.', '{"choices":["efficiency","feedback","safety system","PLC","sensor"]}', '{"index":0}', '*efficiency* = verimlilik. Cümle: “Yeni makineler verimliliği artırdı: artık daha az enerjiyle daha çok ürün yapıyoruz.”', 1, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-feedback-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

feedback', '{"choices":["Measured output that returns to the controller","Equipment that protects people and machines from danger","Using machines and control systems to do work with little human help","An industrial computer that reads inputs and controls outputs","A device that detects physical values such as temperature or position"]}', '{"index":0}', '*feedback* = geri besleme.', 1, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-feedback-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The measured speed goes back to the controller as _____.', '{"choices":["feedback","safety system","automation","PLC","sensor"]}', '{"index":0}', '*feedback* = geri besleme. Cümle: “Ölçülen hız, geri besleme olarak kontrolöre döner.”', 1, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-safety-system-anlam', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct meaning.**

safety system', '{"choices":["Equipment that protects people and machines from danger","Using machines and control systems to do work with little human help","An industrial computer that reads inputs and controls outputs","A device that detects physical values such as temperature or position","A device that turns a control signal into physical movement"]}', '{"index":0}', '*safety system* = güvenlik sistemi.', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-safety-system-kelime', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the word that completes the sentence.**

When someone opens the door, the _____ stops the machine at once.', '{"choices":["safety system","automation","control loop","ladder logic","production line"]}', '{"index":0}', '*safety system* = güvenlik sistemi. Cümle: “Biri kapıyı açınca güvenlik sistemi makineyi hemen durdurur.”', 1, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-paragraf1', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) The tank must stay at 60 degrees. (2) A sensor measures the temperature all the time. (3) The PLC compares this value with the target. (4) PV cells convert sunlight into electrical energy. (5) If the tank is cold, the PLC turns on the heater.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf bir sıcaklık kontrol döngüsünü anlatıyor; PV hücreleri güneş enerjisi konusudur. Uymayan **4. cümle**dir.', 2, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-paragraf2', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) The connector of the charging cable does not fit the car. (2) Many factories use automation today. (3) Machines repeat the same task without getting tired. (4) This makes the quality of the products more stable. (5) Workers can then focus on control and maintenance.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":0}', 'Paragraf fabrikalarda otomasyonu anlatıyor; şarj konnektörü elektrikli araç konusudur. Uymayan **1. cümle**dir.', 2, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-tr1', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The sensor detects the box, and the PLC starts the motor.”', '{"choices":["Sensör kutuyu algılar ve PLC motoru çalıştırır.","PLC kutuyu algılar ve sensör motoru çalıştırır.","Sensör kutuyu taşır ve PLC motoru durdurur.","Motor kutuyu algılar ve PLC sensörü çalıştırır.","Sensör motoru algılar ve PLC kutuyu açar."]}', '{"index":0}', '*detect* = algılamak, *start the motor* = motoru çalıştırmak.', 2, '10. ünite, Sensor, actuator ve safety system', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-tr2', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Ladder logic is commonly used to program PLCs.”', '{"choices":["Merdiven mantığı PLC''leri programlamak için yaygın olarak kullanılır.","PLC''ler merdiven mantığını programlamak için nadiren kullanılır.","Merdiven mantığı PLC''lerin içindeki bir donanım parçasıdır.","PLC''ler yalnızca merdiven mantığıyla üretilir.","Merdiven mantığı PLC''leri korumak için kullanılır."]}', '{"index":0}', '*is commonly used to program* = programlamak için yaygın olarak kullanılır.', 2, '10. ünite, PLC ve ladder logic', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-en1', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct English translation.**

“Geri besleme kontrolörün sistemi ayarlamasına yardımcı olur.”', '{"choices":["Feedback helps the controller adjust the system.","The controller helps feedback adjust the system.","Feedback helps the system adjusting the controller.","Feedback prevents the controller from adjusting the system.","Feedback is helped the controller adjust the system."]}', '{"index":0}', '*help + nesne + V1*: *helps the controller adjust*.', 2, '10. ünite, Control loop ve feedback', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t10-en2', 'is-ingilizcesi', 'ie-u10', 10, 'mcq', 'derived', '**Choose the correct English translation.**

“Otomasyon üretim verimliliğini artırabilir.”', '{"choices":["Automation can improve production efficiency.","Automation can improves production efficiency.","Production efficiency can improve automation.","Automation must reduce production efficiency.","Automation can be improved production efficiency."]}', '{"index":0}', '*can* sonrası fiil yalın gelir: *can improve*.', 2, '10. ünite, Automation, production line ve efficiency', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-robot-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

robot', '{"choices":["A programmable machine that can carry out tasks","The part that moves the joints of a machine","The part that gives information about the surroundings","The number of independent ways a mechanism can move","Any tool fixed to the end of a robotic arm"]}', '{"index":0}', '*robot* = robot.', 1, '11. ünite, Robot ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-robot-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The welding _____ works all night in the factory.', '{"choices":["robot","actuator","sensor","degrees of freedom","end effector"]}', '{"index":0}', '*robot* = robot. Cümle: “Kaynak robotu fabrikada bütün gece çalışır.”', 1, '11. ünite, Robot ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-actuator-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

actuator', '{"choices":["The part that moves the joints of a machine","The part that gives information about the surroundings","The number of independent ways a mechanism can move","Any tool fixed to the end of a robotic arm","Finding a route to the target without hitting obstacles"]}', '{"index":0}', '*actuator* = eyleyici.', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-actuator-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

An electric motor is the _____ that moves this joint.', '{"choices":["actuator","sensor","degrees of freedom","end effector","path planning"]}', '{"index":0}', '*actuator* = eyleyici. Cümle: “Bu eklemi hareket ettiren eyleyici bir elektrik motorudur.”', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-sensor-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

sensor', '{"choices":["The part that gives information about the surroundings","The number of independent ways a mechanism can move","Any tool fixed to the end of a robotic arm","Finding a route to the target without hitting obstacles","Doing jobs with machines instead of people"]}', '{"index":0}', '*sensor* = sensör, algılayıcı.', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-sensor-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A distance _____ tells the robot that there is a wall in front of it.', '{"choices":["sensor","degrees of freedom","end effector","path planning","automation"]}', '{"index":0}', '*sensor* = sensör, algılayıcı. Cümle: “Mesafe sensörü robota önünde duvar olduğunu bildirir.”', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-degrees-of-freedom-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

degrees of freedom', '{"choices":["The number of independent ways a mechanism can move","Any tool fixed to the end of a robotic arm","Finding a route to the target without hitting obstacles","Doing jobs with machines instead of people","The unit that calculates and manages the movements"]}', '{"index":0}', '*degrees of freedom* = serbestlik derecesi.', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-degrees-of-freedom-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

An arm with six _____ can reach a point from any direction.', '{"choices":["degrees of freedom","end effector","path planning","automation","controller"]}', '{"index":0}', '*degrees of freedom* = serbestlik derecesi. Cümle: “Altı serbestlik dereceli bir kol bir noktaya her yönden ulaşabilir.”', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-end-effector-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

end effector', '{"choices":["Any tool fixed to the end of a robotic arm","Finding a route to the target without hitting obstacles","Doing jobs with machines instead of people","The unit that calculates and manages the movements","How exactly and consistently an action is repeated"]}', '{"index":0}', '*end effector* = uç işlev elemanı.', 1, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-end-effector-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ can be a welding torch, a camera or a hand.', '{"choices":["end effector","path planning","automation","controller","precision"]}', '{"index":0}', '*end effector* = uç işlev elemanı. Cümle: “Uç işlev elemanı bir kaynak torcu, kamera ya da el olabilir.”', 1, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-path-planning-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

path planning', '{"choices":["Finding a route to the target without hitting obstacles","Doing jobs with machines instead of people","The unit that calculates and manages the movements","How exactly and consistently an action is repeated","A hand-like tool that holds objects"]}', '{"index":0}', '*path planning* = yol planlama.', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-path-planning-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Before it moves, the robot does _____ to avoid the obstacles.', '{"choices":["path planning","controller","precision","gripper","robot"]}', '{"index":0}', '*path planning* = yol planlama. Cümle: “Robot hareket etmeden önce engellerden kaçınmak için yol planlaması yapar.”', 1, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-automation-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

automation', '{"choices":["Doing jobs with machines instead of people","The unit that calculates and manages the movements","How exactly and consistently an action is repeated","A hand-like tool that holds objects","A programmable machine that can carry out tasks"]}', '{"index":0}', '*automation* = otomasyon.', 1, '11. ünite, Robot ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-automation-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Because of _____, dangerous jobs are now done by machines.', '{"choices":["automation","controller","gripper","robot","actuator"]}', '{"index":0}', '*automation* = otomasyon. Cümle: “Otomasyon nedeniyle tehlikeli işler artık makinelerle yapılıyor.”', 1, '11. ünite, Robot ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-controller-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

controller', '{"choices":["The unit that calculates and manages the movements","How exactly and consistently an action is repeated","A hand-like tool that holds objects","A programmable machine that can carry out tasks","The part that moves the joints of a machine"]}', '{"index":0}', '*controller* = kontrolör.', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-controller-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ calculates the next movement and sends commands to the motors.', '{"choices":["controller","precision","gripper","actuator","sensor"]}', '{"index":0}', '*controller* = kontrolör. Cümle: “Kontrolör sonraki hareketi hesaplar ve motorlara komut gönderir.”', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-precision-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

precision', '{"choices":["How exactly and consistently an action is repeated","A hand-like tool that holds objects","A programmable machine that can carry out tasks","The part that moves the joints of a machine","The part that gives information about the surroundings"]}', '{"index":0}', '*precision* = hassasiyet.', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-precision-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The arm repeats the movement with a _____ of 0.02 mm.', '{"choices":["precision","gripper","robot","actuator","sensor"]}', '{"index":0}', '*precision* = hassasiyet. Cümle: “Kol hareketi 0,02 mm hassasiyetle tekrarlar.”', 1, '11. ünite, Sensor, controller ve precision', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-gripper-anlam', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct meaning.**

gripper', '{"choices":["A hand-like tool that holds objects","A programmable machine that can carry out tasks","The part that moves the joints of a machine","The part that gives information about the surroundings","The number of independent ways a mechanism can move"]}', '{"index":0}', '*gripper* = tutucu.', 1, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-gripper-kelime', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ closes its two fingers and picks up the egg gently.', '{"choices":["gripper","actuator","sensor","degrees of freedom","path planning"]}', '{"index":0}', '*gripper* = tutucu. Cümle: “Tutucu iki parmağını kapatır ve yumurtayı nazikçe alır.”', 1, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-paragraf1', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) The tool at the end of the arm is called an end effector. (2) A gripper is one type of end effector. (3) It can pick up boxes, bottles or small parts. (4) Other robots carry a welding tool instead. (5) Smart meters measure electricity consumption.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":4}', 'Paragraf robotun uç elemanlarını anlatıyor; akıllı sayaç akıllı şebeke konusudur. Uymayan **5. cümle**dir.', 2, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-paragraf2', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A mobile robot needs to reach the charging point. (2) First, it builds a map with its sensors. (3) Lithium-ion batteries lose capacity in old phones. (4) Then the controller plans a path without obstacles. (5) The motors follow this path step by step.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":2}', 'Paragraf robotun yolunu nasıl bulduğunu anlatıyor; telefon bataryasının eskimesi batarya konusudur. Uymayan **3. cümle**dir.', 2, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-tr1', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Robots are better than humans at repetitive and precise tasks.”', '{"choices":["Robotlar tekrarlı ve hassas işlerde insanlardan daha iyidir.","İnsanlar tekrarlı ve hassas işlerde robotlardan daha iyidir.","Robotlar tekrarlı işlerde insanlar kadar iyi değildir.","Robotlar insanlara tekrarlı ve hassas işler öğretir.","Robotlar yalnızca insanların yaptığı işleri tekrarlar."]}', '{"index":0}', '*better than ... at* = bir işte -den daha iyi; *repetitive* = tekrarlı, *precise* = hassas.', 2, '11. ünite, Robot ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-tr2', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The end effector is attached to the end of the robotic arm.”', '{"choices":["Uç işlev elemanı robot kolunun ucuna takılır.","Robot kolu uç işlev elemanının içine takılır.","Uç işlev elemanı robot kolunun ucundan sökülür.","Uç işlev elemanı robot kolunu hareket ettirir.","Robot kolunun ucu tutucudan daha uzundur."]}', '{"index":0}', '*is attached to* = -e takılır, bağlanır (edilgen).', 2, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-en1', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct English translation.**

“Yol planlama robotun izleyeceği rotayı belirler.”', '{"choices":["Path planning determines the route the robot will follow.","The robot determines path planning the route will follow.","Path planning follows the route the robot will determine.","Path planning determine the route the robot will follow.","The route determines the path planning of the robot."]}', '{"index":0}', '*determines* = belirler (tekil özne, -s). *the route the robot will follow* = robotun izleyeceği rota.', 2, '11. ünite, Actuator, degrees of freedom ve path planning', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t11-en2', 'is-ingilizcesi', 'ie-u11', 11, 'mcq', 'derived', '**Choose the correct English translation.**

“Tutucu, nesneleri kavramak için kullanılır.”', '{"choices":["A gripper is used to grasp objects.","A gripper used to grasp objects.","Objects are used to grasp a gripper.","A gripper is using to grasp objects.","A gripper is used to detect objects."]}', '{"index":0}', '*is used to grasp* = kavramak için kullanılır.', 2, '11. ünite, End effector ve gripper', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-cybersecurity-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

cybersecurity', '{"choices":["The protection of digital systems, networks and data from attacks","A system that filters network traffic according to rules","A system for monitoring and controlling industrial processes remotely","Finding suspicious or unauthorized activity in a system","Software designed to damage systems or steal data"]}', '{"index":0}', '*cybersecurity* = siber güvenlik.', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-cybersecurity-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The company trains its workers in _____ to stop digital attacks.', '{"choices":["cybersecurity","firewall","SCADA","malware","network"]}', '{"index":0}', '*cybersecurity* = siber güvenlik. Cümle: “Şirket dijital saldırıları durdurmak için çalışanlarına siber güvenlik eğitimi verir.”', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-firewall-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

firewall', '{"choices":["A system that filters network traffic according to rules","A system for monitoring and controlling industrial processes remotely","Finding suspicious or unauthorized activity in a system","Software designed to damage systems or steal data","Connected devices that exchange data"]}', '{"index":0}', '*firewall* = güvenlik duvarı.', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-firewall-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ blocks connections that are not allowed by its rules.', '{"choices":["firewall","SCADA","intrusion detection","malware","network"]}', '{"index":0}', '*firewall* = güvenlik duvarı. Cümle: “Güvenlik duvarı kurallarının izin vermediği bağlantıları engeller.”', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-scada-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

SCADA', '{"choices":["A system for monitoring and controlling industrial processes remotely","Finding suspicious or unauthorized activity in a system","Software designed to damage systems or steal data","Connected devices that exchange data","A weakness that an attacker can use"]}', '{"index":0}', '*SCADA* = merkezi denetleme ve veri toplama (SCADA).', 1, '12. ünite, SCADA ve network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-scada-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Operators use _____ screens to monitor pumps in distant stations.', '{"choices":["SCADA","malware","vulnerability","encryption","access control"]}', '{"index":0}', '*SCADA* = merkezi denetleme ve veri toplama (SCADA). Cümle: “Operatörler uzak istasyonlardaki pompaları izlemek için SCADA ekranlarını kullanır.”', 1, '12. ünite, SCADA ve network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-intrusion-detection-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

intrusion detection', '{"choices":["Finding suspicious or unauthorized activity in a system","Software designed to damage systems or steal data","Connected devices that exchange data","A weakness that an attacker can use","Changing data into a form that cannot be read without a key"]}', '{"index":0}', '*intrusion detection* = saldırı tespiti.', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-intrusion-detection-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ system gives an alarm when it sees a suspicious login.', '{"choices":["intrusion detection","malware","vulnerability","encryption","threat"]}', '{"index":0}', '*intrusion detection* = saldırı tespiti. Cümle: “Saldırı tespit sistemi şüpheli bir giriş görünce alarm verir.”', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-malware-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

malware', '{"choices":["Software designed to damage systems or steal data","Connected devices that exchange data","A weakness that an attacker can use","Changing data into a form that cannot be read without a key","Deciding who may use a system or see its data"]}', '{"index":0}', '*malware* = kötü amaçlı yazılım.', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-malware-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The computer was infected with _____ after someone opened a fake e-mail.', '{"choices":["malware","network","vulnerability","encryption","access control"]}', '{"index":0}', '*malware* = kötü amaçlı yazılım. Cümle: “Biri sahte bir e-postayı açınca bilgisayara kötü amaçlı yazılım bulaştı.”', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-network-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

network', '{"choices":["Connected devices that exchange data","A weakness that an attacker can use","Changing data into a form that cannot be read without a key","Deciding who may use a system or see its data","A person or event that may cause harm to a system"]}', '{"index":0}', '*network* = ağ.', 1, '12. ünite, SCADA ve network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-network-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The office _____ connects fifty computers and two printers.', '{"choices":["network","vulnerability","encryption","access control","threat"]}', '{"index":0}', '*network* = ağ. Cümle: “Ofis ağı elli bilgisayarı ve iki yazıcıyı birbirine bağlar.”', 1, '12. ünite, SCADA ve network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-vulnerability-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

vulnerability', '{"choices":["A weakness that an attacker can use","Changing data into a form that cannot be read without a key","Deciding who may use a system or see its data","A person or event that may cause harm to a system","The protection of digital systems, networks and data from attacks"]}', '{"index":0}', '*vulnerability* = güvenlik açığı.', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-vulnerability-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Old software often has a _____, so install the updates.', '{"choices":["vulnerability","encryption","access control","cybersecurity","firewall"]}', '{"index":0}', '*vulnerability* = güvenlik açığı. Cümle: “Eski yazılımda çoğu zaman bir güvenlik açığı bulunur, bu yüzden güncellemeleri kur.”', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-encryption-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

encryption', '{"choices":["Changing data into a form that cannot be read without a key","Deciding who may use a system or see its data","A person or event that may cause harm to a system","The protection of digital systems, networks and data from attacks","A system that filters network traffic according to rules"]}', '{"index":0}', '*encryption* = şifreleme.', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-encryption-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Because of _____, the stolen file cannot be read without the key.', '{"choices":["encryption","threat","firewall","SCADA","intrusion detection"]}', '{"index":0}', '*encryption* = şifreleme. Cümle: “Şifreleme nedeniyle çalınan dosya anahtar olmadan okunamaz.”', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-access-control-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

access control', '{"choices":["Deciding who may use a system or see its data","A person or event that may cause harm to a system","The protection of digital systems, networks and data from attacks","A system that filters network traffic according to rules","A system for monitoring and controlling industrial processes remotely"]}', '{"index":0}', '*access control* = erişim kontrolü.', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-access-control-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

With _____, only two engineers can change the settings.', '{"choices":["access control","threat","firewall","SCADA","intrusion detection"]}', '{"index":0}', '*access control* = erişim kontrolü. Cümle: “Erişim kontrolüyle ayarları yalnızca iki mühendis değiştirebilir.”', 1, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-threat-anlam', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct meaning.**

threat', '{"choices":["A person or event that may cause harm to a system","The protection of digital systems, networks and data from attacks","A system that filters network traffic according to rules","A system for monitoring and controlling industrial processes remotely","Finding suspicious or unauthorized activity in a system"]}', '{"index":0}', '*threat* = tehdit.', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-threat-kelime', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the word that completes the sentence.**

An angry former employee can be a serious _____ to the company.', '{"choices":["threat","cybersecurity","firewall","SCADA","intrusion detection"]}', '{"index":0}', '*threat* = tehdit. Cümle: “Kızgın bir eski çalışan şirket için ciddi bir tehdit olabilir.”', 1, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-paragraf1', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A power plant uses several layers of protection. (2) The firewall filters the traffic from outside. (3) Access control limits who can log in. (4) A charging station can fill an EV battery in an hour. (5) Encryption keeps the data secret.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf bir santralin siber korumasını anlatıyor; şarj istasyonu elektrikli araç konusudur. Uymayan **4. cümle**dir.', 2, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-paragraf2', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) An attacker looks for a weak point in the system. (2) This weak point is called a vulnerability. (3) Old software and simple passwords are common examples. (4) Regular updates close many of these holes. (5) A rotor turns inside the stator of a motor.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":4}', 'Paragraf güvenlik açıklarını anlatıyor; rotor ve stator elektrik motoru konusudur. Uymayan **5. cümle**dir.', 2, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-tr1', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Encryption protects sensitive data from unauthorized access.”', '{"choices":["Şifreleme hassas verileri yetkisiz erişime karşı korur.","Yetkisiz erişim hassas verileri şifrelemeye karşı korur.","Şifreleme yetkili kişilerin verilere erişmesini engeller.","Hassas veriler şifrelemeyi yetkisiz erişime açar.","Güvenlik duvarı hassas verileri yetkisiz kişilere gönderir."]}', '{"index":0}', '*protect from* = -den / -e karşı korumak, *unauthorized access* = yetkisiz erişim.', 2, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-tr2', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“A cyberattack on a SCADA system can stop production.”', '{"choices":["SCADA sistemine yapılan bir siber saldırı üretimi durdurabilir.","SCADA sistemi üretime yapılan siber saldırıyı durdurabilir.","Üretimin durması SCADA sistemine siber saldırı başlatır.","SCADA sistemine yapılan bir siber saldırı üretimi hızlandırır.","Siber saldırı yapan sistem SCADA üretimini durdurmalıdır."]}', '{"index":0}', '*a cyberattack on* = -e yapılan siber saldırı, *can stop* = durdurabilir.', 2, '12. ünite, SCADA ve network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-en1', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct English translation.**

“Erişim kontrolü, sistemi kimlerin kullanabileceğini sınırlar.”', '{"choices":["Access control limits who can use the system.","Access control limits what the system can use.","The system limits who can control the access.","Access control limit who can use the system.","Access control lets everyone use the system."]}', '{"index":0}', '*limits* = sınırlar (tekil özne, -s), *who can use* = kimlerin kullanabileceği.', 2, '12. ünite, Firewall, encryption, access control ve intrusion detection', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t12-en2', 'is-ingilizcesi', 'ie-u12', 12, 'mcq', 'derived', '**Choose the correct English translation.**

“Kötü amaçlı yazılım endüstriyel sistemlere zarar verebilir.”', '{"choices":["Malware can damage industrial systems.","Malware can protect industrial systems.","Industrial systems can damage malware.","Malware can be damaged by industrial systems.","Malware can damages industrial systems."]}', '{"index":0}', '*can* sonrası fiil yalın gelir: *can damage* = zarar verebilir.', 2, '12. ünite, Threat, vulnerability ve malware', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-biomedical-device-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

biomedical device', '{"choices":["Equipment used for measurement, diagnosis or treatment in healthcare","A device that turns a biological quantity into a measurable signal","A circuit that makes a weak signal stronger","Following a person''s health condition with devices","A recording of the electrical activity of the heart"]}', '{"index":0}', '*biomedical device* = biyomedikal cihaz.', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-biomedical-device-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A blood pressure monitor is a simple _____.', '{"choices":["biomedical device","patient monitoring","ECG","measurement accuracy","safety"]}', '{"index":0}', '*biomedical device* = biyomedikal cihaz. Cümle: “Tansiyon aleti basit bir biyomedikal cihazdır.”', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-biosensor-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

biosensor', '{"choices":["A device that turns a biological quantity into a measurable signal","A circuit that makes a weak signal stronger","Following a person''s health condition with devices","A recording of the electrical activity of the heart","A conductive part that connects the skin to the measuring system"]}', '{"index":0}', '*biosensor* = biyosensör.', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-biosensor-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A glucose _____ detects the sugar level in the blood.', '{"choices":["biosensor","signal amplifier","patient monitoring","ECG","measurement accuracy"]}', '{"index":0}', '*biosensor* = biyosensör. Cümle: “Glikoz biyosensörü kandaki şeker düzeyini algılar.”', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-signal-amplifier-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

signal amplifier', '{"choices":["A circuit that makes a weak signal stronger","Following a person''s health condition with devices","A recording of the electrical activity of the heart","A conductive part that connects the skin to the measuring system","How close a measured value is to the true value"]}', '{"index":0}', '*signal amplifier* = sinyal yükselteci.', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-signal-amplifier-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Heart signals are only about 1 mV, so a _____ makes them larger.', '{"choices":["signal amplifier","patient monitoring","ECG","electrode","measurement accuracy"]}', '{"index":0}', '*signal amplifier* = sinyal yükselteci. Cümle: “Kalp sinyalleri yalnızca yaklaşık 1 mV''tur, bu yüzden bir sinyal yükselteci onları büyütür.”', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-patient-monitoring-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

patient monitoring', '{"choices":["Following a person''s health condition with devices","A recording of the electrical activity of the heart","A conductive part that connects the skin to the measuring system","How close a measured value is to the true value","Working without causing harm to the patient or the user"]}', '{"index":0}', '*patient monitoring* = hasta takibi.', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-patient-monitoring-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

In intensive care, _____ continues day and night.', '{"choices":["patient monitoring","ECG","electrode","measurement accuracy","calibration"]}', '{"index":0}', '*patient monitoring* = hasta takibi. Cümle: “Yoğun bakımda hasta takibi gece gündüz sürer.”', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-ecg-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

ECG', '{"choices":["A recording of the electrical activity of the heart","A conductive part that connects the skin to the measuring system","How close a measured value is to the true value","Working without causing harm to the patient or the user","Comparing a device with a reference and adjusting it"]}', '{"index":0}', '*ECG* = elektrokardiyografi (EKG).', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-ecg-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The doctor looked at the _____ to check the heart rhythm.', '{"choices":["ECG","electrode","measurement accuracy","safety","calibration"]}', '{"index":0}', '*ECG* = elektrokardiyografi (EKG). Cümle: “Doktor kalp ritmini kontrol etmek için EKG''ye baktı.”', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-electrode-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

electrode', '{"choices":["A conductive part that connects the skin to the measuring system","How close a measured value is to the true value","Working without causing harm to the patient or the user","Comparing a device with a reference and adjusting it","Methods such as MRI and X-ray that show the inside of the body"]}', '{"index":0}', '*electrode* = elektrot.', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-electrode-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The nurse places an _____ on the skin to pick up the signal.', '{"choices":["electrode","measurement accuracy","safety","calibration","medical imaging"]}', '{"index":0}', '*electrode* = elektrot. Cümle: “Hemşire sinyali almak için cilde bir elektrot yerleştirir.”', 1, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-measurement-accuracy-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

measurement accuracy', '{"choices":["How close a measured value is to the true value","Working without causing harm to the patient or the user","Comparing a device with a reference and adjusting it","Methods such as MRI and X-ray that show the inside of the body","Equipment used for measurement, diagnosis or treatment in healthcare"]}', '{"index":0}', '*measurement accuracy* = ölçüm doğruluğu.', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-measurement-accuracy-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The thermometer shows 37.0 and the real value is 37.0, so the _____ is high.', '{"choices":["measurement accuracy","calibration","medical imaging","biomedical device","biosensor"]}', '{"index":0}', '*measurement accuracy* = ölçüm doğruluğu. Cümle: “Termometre 37,0 gösteriyor ve gerçek değer 37,0; demek ki ölçüm doğruluğu yüksek.”', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-safety-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

safety', '{"choices":["Working without causing harm to the patient or the user","Comparing a device with a reference and adjusting it","Methods such as MRI and X-ray that show the inside of the body","Equipment used for measurement, diagnosis or treatment in healthcare","A device that turns a biological quantity into a measurable signal"]}', '{"index":0}', '*safety* = güvenlik.', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-safety-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

Good insulation is important for the _____ of the patient.', '{"choices":["safety","calibration","medical imaging","biomedical device","biosensor"]}', '{"index":0}', '*safety* = güvenlik. Cümle: “İyi yalıtım hastanın güvenliği için önemlidir.”', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-calibration-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

calibration', '{"choices":["Comparing a device with a reference and adjusting it","Methods such as MRI and X-ray that show the inside of the body","Equipment used for measurement, diagnosis or treatment in healthcare","A device that turns a biological quantity into a measurable signal","A circuit that makes a weak signal stronger"]}', '{"index":0}', '*calibration* = kalibrasyon.', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-calibration-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

During _____, the device is compared with a reference and adjusted.', '{"choices":["calibration","medical imaging","biomedical device","biosensor","signal amplifier"]}', '{"index":0}', '*calibration* = kalibrasyon. Cümle: “Kalibrasyon sırasında cihaz bir referansla karşılaştırılır ve ayarlanır.”', 1, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-medical-imaging-anlam', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct meaning.**

medical imaging', '{"choices":["Methods such as MRI and X-ray that show the inside of the body","Equipment used for measurement, diagnosis or treatment in healthcare","A device that turns a biological quantity into a measurable signal","A circuit that makes a weak signal stronger","Following a person''s health condition with devices"]}', '{"index":0}', '*medical imaging* = tıbbi görüntüleme.', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-medical-imaging-kelime', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the word that completes the sentence.**

MRI and X-ray are two methods of _____.', '{"choices":["medical imaging","biomedical device","biosensor","signal amplifier","ECG"]}', '{"index":0}', '*medical imaging* = tıbbi görüntüleme. Cümle: “MR ve röntgen iki tıbbi görüntüleme yöntemidir.”', 1, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-paragraf1', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) The heart produces very small electrical signals. (2) Electrodes on the skin pick up these signals. (3) A PLC controls the conveyor belt in the factory. (4) An amplifier makes them larger. (5) Then the ECG appears on the screen.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":2}', 'Paragraf EKG''nin nasıl alındığını anlatıyor; PLC ve taşıma bandı endüstriyel otomasyon konusudur. Uymayan **3. cümle**dir.', 2, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-paragraf2', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) Medical devices must give correct results. (2) For this reason, they are calibrated regularly. (3) A technician compares the device with a reference. (4) If there is an error, the device is adjusted. (5) 5G offers a higher data rate than 4G.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":4}', 'Paragraf tıbbi cihazların kalibrasyonunu anlatıyor; 5G kablosuz haberleşme konusudur. Uymayan **5. cümle**dir.', 2, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-tr1', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Without calibration, the device may give wrong results.”', '{"choices":["Kalibrasyon yapılmazsa cihaz yanlış sonuç verebilir.","Kalibrasyon yapılırsa cihaz yanlış sonuç verebilir.","Yanlış sonuç veren cihaz kalibrasyon yapamaz.","Kalibrasyon yapılmazsa cihaz mutlaka doğru sonuç verir.","Cihaz sonuç vermezse kalibrasyon yanlış olabilir."]}', '{"index":0}', '*without calibration* = kalibrasyon olmadan, *may give* = verebilir.', 2, '13. ünite, Measurement accuracy, calibration ve safety', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-tr2', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“The amplifier increases the amplitude of the weak signal.”', '{"choices":["Yükselteç zayıf sinyalin genliğini artırır.","Yükselteç güçlü sinyalin frekansını azaltır.","Zayıf sinyal yükseltecin genliğini artırır.","Yükselteç zayıf sinyalin gürültüsünü ölçer.","Yükselteç sinyali zayıflatıp genliğini korur."]}', '{"index":0}', '*amplitude* = genlik, *weak* = zayıf.', 2, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-en1', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct English translation.**

“EKG kalbin elektriksel aktivitesini kaydeder.”', '{"choices":["An ECG records the electrical activity of the heart.","The heart records the electrical activity of an ECG.","An ECG record the electrical activity of the heart.","An ECG increases the electrical activity of the heart.","An ECG is recorded by the activity of electricity."]}', '{"index":0}', '*records* = kaydeder (tekil özne, -s).', 2, '13. ünite, ECG, electrode, biosensor ve signal amplifier', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t13-en2', 'is-ingilizcesi', 'ie-u13', 13, 'mcq', 'derived', '**Choose the correct English translation.**

“Hasta takibi, hastanın durumu hakkında bilgi sağlar.”', '{"choices":["Patient monitoring provides information about the patient''s condition.","The patient''s condition provides monitoring about information.","Patient monitoring provides the patient''s condition with treatment.","Patient monitoring provide information about the patient''s condition.","Patient monitoring needs no information about the patient''s condition."]}', '{"index":0}', '*provides information about* = hakkında bilgi sağlar; *condition* = durum.', 2, '13. ünite, Biomedical device, patient monitoring ve medical imaging', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-artificial-intelligence-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

artificial intelligence', '{"choices":["Computer systems doing tasks that need human-like thinking","A method in which computers learn patterns from data","A structure of connected artificial units arranged in layers","The examples used to teach a system","A statement about a future or unknown value"]}', '{"index":0}', '*artificial intelligence* = yapay zekâ.', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-artificial-intelligence-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The field of _____ is wide: it includes machine learning.', '{"choices":["artificial intelligence","machine learning","neural network","training data","prediction"]}', '{"index":0}', '*artificial intelligence* = yapay zekâ. Cümle: “Yapay zekâ, makine öğrenmesini de içeren geniş alandır.”', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-machine-learning-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

machine learning', '{"choices":["A method in which computers learn patterns from data","A structure of connected artificial units arranged in layers","The examples used to teach a system","A statement about a future or unknown value","Finding errors or unusual conditions in a machine"]}', '{"index":0}', '*machine learning* = makine öğrenmesi.', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-machine-learning-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

In _____, the computer learns from examples instead of fixed rules.', '{"choices":["machine learning","training data","prediction","fault detection","algorithm"]}', '{"index":0}', '*machine learning* = makine öğrenmesi. Cümle: “Makine öğrenmesinde bilgisayar sabit kurallar yerine örneklerden öğrenir.”', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-neural-network-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

neural network', '{"choices":["A structure of connected artificial units arranged in layers","The examples used to teach a system","A statement about a future or unknown value","Finding errors or unusual conditions in a machine","A set of steps for solving a problem"]}', '{"index":0}', '*neural network* = yapay sinir ağı.', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-neural-network-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

A _____ has many connected units, similar to cells in the brain.', '{"choices":["neural network","training data","prediction","fault detection","algorithm"]}', '{"index":0}', '*neural network* = yapay sinir ağı. Cümle: “Yapay sinir ağında beyindeki hücrelere benzeyen, birbirine bağlı çok sayıda birim vardır.”', 1, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-training-data-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

training data', '{"choices":["The examples used to teach a system","A statement about a future or unknown value","Finding errors or unusual conditions in a machine","A set of steps for solving a problem","The result of learning, used for making decisions"]}', '{"index":0}', '*training data* = eğitim verisi.', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-training-data-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

We need thousands of labelled photos as _____ before the system can learn.', '{"choices":["training data","prediction","fault detection","algorithm","model"]}', '{"index":0}', '*training data* = eğitim verisi. Cümle: “Sistemin öğrenebilmesi için eğitim verisi olarak binlerce etiketli fotoğraf gerekir.”', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-prediction-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

prediction', '{"choices":["A statement about a future or unknown value","Finding errors or unusual conditions in a machine","A set of steps for solving a problem","The result of learning, used for making decisions","Running a process without human control"]}', '{"index":0}', '*prediction* = tahmin.', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-prediction-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The _____ for tomorrow''s energy demand is 420 MWh.', '{"choices":["prediction","fault detection","algorithm","automation","artificial intelligence"]}', '{"index":0}', '*prediction* = tahmin. Cümle: “Yarının enerji talebi için tahmin 420 MWh''tir.”', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-fault-detection-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

fault detection', '{"choices":["Finding errors or unusual conditions in a machine","A set of steps for solving a problem","The result of learning, used for making decisions","Running a process without human control","Searching for the best solution under given limits"]}', '{"index":0}', '*fault detection* = arıza tespiti.', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-fault-detection-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The system uses vibration data for _____ and warns us before the motor breaks.', '{"choices":["fault detection","algorithm","model","automation","artificial intelligence"]}', '{"index":0}', '*fault detection* = arıza tespiti. Cümle: “Sistem arıza tespiti için titreşim verisini kullanır ve motor bozulmadan bizi uyarır.”', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-algorithm-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

algorithm', '{"choices":["A set of steps for solving a problem","The result of learning, used for making decisions","Running a process without human control","Searching for the best solution under given limits","Computer systems doing tasks that need human-like thinking"]}', '{"index":0}', '*algorithm* = algoritma.', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-algorithm-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

An _____ is like a recipe: it gives the steps in order.', '{"choices":["algorithm","model","automation","optimization","artificial intelligence"]}', '{"index":0}', '*algorithm* = algoritma. Cümle: “Algoritma bir yemek tarifi gibidir: adımları sırayla verir.”', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-model-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

model', '{"choices":["The result of learning, used for making decisions","Running a process without human control","Searching for the best solution under given limits","Computer systems doing tasks that need human-like thinking","A method in which computers learn patterns from data"]}', '{"index":0}', '*model* = model.', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-model-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

After the training, we test the _____ with new data.', '{"choices":["model","automation","optimization","artificial intelligence","machine learning"]}', '{"index":0}', '*model* = model. Cümle: “Eğitimden sonra modeli yeni verilerle test ederiz.”', 1, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-automation-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

automation', '{"choices":["Running a process without human control","Searching for the best solution under given limits","Computer systems doing tasks that need human-like thinking","A method in which computers learn patterns from data","A structure of connected artificial units arranged in layers"]}', '{"index":0}', '*automation* = otomasyon.', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-automation-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

With full _____, the plant runs at night without any operator.', '{"choices":["automation","machine learning","neural network","training data","prediction"]}', '{"index":0}', '*automation* = otomasyon. Cümle: “Tam otomasyonla tesis geceleri operatör olmadan çalışır.”', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-optimization-anlam', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct meaning.**

optimization', '{"choices":["Searching for the best solution under given limits","Computer systems doing tasks that need human-like thinking","A method in which computers learn patterns from data","A structure of connected artificial units arranged in layers","The examples used to teach a system"]}', '{"index":0}', '*optimization* = optimizasyon.', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-optimization-kelime', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the word that completes the sentence.**

The aim of _____ is to find the cheapest schedule within the limits.', '{"choices":["optimization","neural network","training data","fault detection","algorithm"]}', '{"index":0}', '*optimization* = optimizasyon. Cümle: “Optimizasyonun amacı sınırlar içindeki en ucuz planı bulmaktır.”', 1, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-paragraf1', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) A motor makes a different sound before it fails. (2) Sensors record the vibration of the motor. (3) The model compares it with normal data. (4) Off-grid houses have no connection to the public network. (5) If there is a difference, the system reports a fault.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":3}', 'Paragraf yapay zekâyla arıza tespitini anlatıyor; şebekeden bağımsız evler güneş enerjisi konusudur. Uymayan **4. cümle**dir.', 2, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-paragraf2', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the sentence that does not fit the paragraph.**

(1) First, engineers collect training data. (2) The employer lists the responsibilities in the job ad. (3) Then the algorithm learns patterns from the data. (4) The result is called a model. (5) Finally, the model makes predictions for new inputs.', '{"choices":["(1)","(2)","(3)","(4)","(5)"]}', '{"index":1}', 'Paragraf bir modelin nasıl eğitildiğini anlatıyor; iş ilanındaki sorumluluklar iş başvurusu konusudur. Uymayan **2. cümle**dir.', 2, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-tr1', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“Machine learning uses training data to make predictions.”', '{"choices":["Makine öğrenmesi tahmin yapmak için eğitim verisi kullanır.","Eğitim verisi makine öğrenmesini tahmin etmek için kullanılır.","Makine öğrenmesi tahmin yapmadan eğitim verisi üretir.","Tahminler makine öğrenmesine eğitim verisi olarak verilmez.","Makine öğrenmesi eğitim verisi olmadan tahmin yapar."]}', '{"index":0}', '*to make predictions* = tahmin yapmak için, *training data* = eğitim verisi.', 2, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-tr2', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct Turkish translation.**

“AI can help engineers detect faults before they become serious.”', '{"choices":["Yapay zekâ, mühendislerin arızaları ciddileşmeden tespit etmesine yardımcı olabilir.","Yapay zekâ, mühendislerin arızaları ciddileştikten sonra onarmasını sağlar.","Mühendisler, yapay zekânın arızalarını ciddileşmeden tespit edebilir.","Yapay zekâ, ciddi arızaları mühendislerden gizleyebilir.","Mühendisler arızaları tespit etmek için yapay zekâ kullanamaz."]}', '{"index":0}', '*help + nesne + V1* = birinin bir şey yapmasına yardımcı olmak; *before they become serious* = ciddileşmeden önce.', 2, '14. ünite, Fault detection, optimization ve automation', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-en1', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct English translation.**

“Yapay sinir ağı bir makine öğrenmesi modeli türüdür.”', '{"choices":["A neural network is a type of machine learning model.","A machine learning model is a type of neural data.","A neural network is typed by a machine learning model.","Machine learning is a type of neural network.","A neural network are a type of machine learning model."]}', '{"index":0}', '*a type of* = bir türü. Tekil özneyle *is* gelir.', 2, '14. ünite, AI, machine learning ve neural network', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('ie-t14-en2', 'is-ingilizcesi', 'ie-u14', 14, 'mcq', 'derived', '**Choose the correct English translation.**

“Eğitim verisi modeli eğitmek için kullanılır.”', '{"choices":["Training data is used to train the model.","The model is used to train the training data.","Training data used to train the model.","Training data is used to testing the model.","Training data is using to train the model."]}', '{"index":0}', '*is used to + V1*: ... için kullanılır.', 2, '14. ünite, Training data, algorithm, model ve prediction', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa07';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa12';
UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa17';
UPDATE questions SET kavram = 'u1-speed', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa22';
UPDATE questions SET kavram = 'u1-speed', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb02';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb07';
UPDATE questions SET kavram = 'u1-efficiency', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb12';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb17';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb22';
UPDATE questions SET kavram = 'u1-motor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-motor-anlam';
UPDATE questions SET kavram = 'u1-motor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-motor-kullanim';
UPDATE questions SET kavram = 'u1-motor', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-motor-tr';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-drive-anlam';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-drive-neden';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-drive-surucusuz';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-drive-paragraf';
UPDATE questions SET kavram = 'u1-drive', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-drive-ornek';
UPDATE questions SET kavram = 'u1-speed', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-speed-kelime';
UPDATE questions SET kavram = 'u1-speed', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-speed-en';
UPDATE questions SET kavram = 'u1-speed', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-speed-fill';
UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-torque-anlam';
UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-torque-aciklama';
UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-torque-kelime';
UPDATE questions SET kavram = 'u1-torque', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-torque-hiz';
UPDATE questions SET kavram = 'u1-acdc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-acdc-fark';
UPDATE questions SET kavram = 'u1-acdc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-acdc-kelime';
UPDATE questions SET kavram = 'u1-acdc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-acdc-fabrika';
UPDATE questions SET kavram = 'u1-inverter', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-inverter-anlam';
UPDATE questions SET kavram = 'u1-inverter', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-inverter-tr';
UPDATE questions SET kavram = 'u1-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-eff-anlam';
UPDATE questions SET kavram = 'u1-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-eff-neden';
UPDATE questions SET kavram = 'u1-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-eff-kelime';
UPDATE questions SET kavram = 'u1-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-eff-en';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-stator-anlam';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-stator-kelime';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-rotor-fill';
UPDATE questions SET kavram = 'u1-rotor-stator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u1-stator-paragraf';
UPDATE questions SET kavram = 'u2-regen', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa01';
UPDATE questions SET kavram = 'u2-connector', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa06';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa11';
UPDATE questions SET kavram = 'u2-obc', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa16';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa21';
UPDATE questions SET kavram = 'u2-obc', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb01';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb06';
UPDATE questions SET kavram = 'u2-connector', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb11';
UPDATE questions SET kavram = 'u2-regen', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb16';
UPDATE questions SET kavram = 'u2-obc', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb21';
UPDATE questions SET kavram = 'u2-ev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-ev-anlam';
UPDATE questions SET kavram = 'u2-ev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-ev-fark';
UPDATE questions SET kavram = 'u2-ev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-ev-populer';
UPDATE questions SET kavram = 'u2-ev', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-ev-tr';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-station-anlam';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-turler';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-fast-kelime';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-yavas-ev';
UPDATE questions SET kavram = 'u2-charging', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-station-paragraf';
UPDATE questions SET kavram = 'u2-time', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-time-kelime';
UPDATE questions SET kavram = 'u2-time', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-kwh-anlam';
UPDATE questions SET kavram = 'u2-time', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-neden-onemli';
UPDATE questions SET kavram = 'u2-time', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-kwh-en';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-range-anlam';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-range-kaygi';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-range-soguk';
UPDATE questions SET kavram = 'u2-range', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-range-fill';
UPDATE questions SET kavram = 'u2-battery', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-battery-anlam';
UPDATE questions SET kavram = 'u2-battery', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-battery-kelime';
UPDATE questions SET kavram = 'u2-regen', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-regen-kelime';
UPDATE questions SET kavram = 'u2-regen', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-regen-en';
UPDATE questions SET kavram = 'u2-connector', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-connector-anlam';
UPDATE questions SET kavram = 'u2-connector', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-sorunlar';
UPDATE questions SET kavram = 'u2-connector', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-connector-tr';
UPDATE questions SET kavram = 'u2-obc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-obc-kelime';
UPDATE questions SET kavram = 'u2-obc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-obc-fill';
UPDATE questions SET kavram = 'u2-proscons', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-dezavantaj';
UPDATE questions SET kavram = 'u2-proscons', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-gelecek';
UPDATE questions SET kavram = 'u2-proscons', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u2-avantaj-en';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa04';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa09';
UPDATE questions SET kavram = 'u3-iot', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa14';
UPDATE questions SET kavram = 'u3-firmware', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa19';
UPDATE questions SET kavram = 'u3-mcu', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa24';
UPDATE questions SET kavram = 'u3-realtime', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb04';
UPDATE questions SET kavram = 'u3-realtime', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb09';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb14';
UPDATE questions SET kavram = 'u3-wireless', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb19';
UPDATE questions SET kavram = 'u3-firmware', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb24';
UPDATE questions SET kavram = 'u3-embedded', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-embedded-anlam';
UPDATE questions SET kavram = 'u3-embedded', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-embedded-ornek';
UPDATE questions SET kavram = 'u3-embedded', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-embedded-tr';
UPDATE questions SET kavram = 'u3-iot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-iot-anlam';
UPDATE questions SET kavram = 'u3-iot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-smart-kelime';
UPDATE questions SET kavram = 'u3-iot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-fayda';
UPDATE questions SET kavram = 'u3-iot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-iot-en';
UPDATE questions SET kavram = 'u3-mcu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-mcu-anlam';
UPDATE questions SET kavram = 'u3-mcu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-mcu-kelime';
UPDATE questions SET kavram = 'u3-mcu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-mcu-tf';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-sensor-anlam';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-sensor-kelime';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-actuator-tf';
UPDATE questions SET kavram = 'u3-sensor-actuator', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-actuator-en';
UPDATE questions SET kavram = 'u3-firmware', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-firmware-anlam';
UPDATE questions SET kavram = 'u3-firmware', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-firmware-kelime';
UPDATE questions SET kavram = 'u3-firmware', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-firmware-fill';
UPDATE questions SET kavram = 'u3-wireless', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-iletisim';
UPDATE questions SET kavram = 'u3-wireless', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-wireless-kelime';
UPDATE questions SET kavram = 'u3-wireless', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-wireless-paragraf';
UPDATE questions SET kavram = 'u3-realtime', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-realtime-kelime';
UPDATE questions SET kavram = 'u3-realtime', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-data-tr';
UPDATE questions SET kavram = 'u3-risks', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-risk';
UPDATE questions SET kavram = 'u3-risks', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-risk-en';
UPDATE questions SET kavram = 'u3-risks', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u3-urun';
UPDATE questions SET kavram = 'u4-grid', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa02';
UPDATE questions SET kavram = 'u4-offgrid', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa05';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa08';
UPDATE questions SET kavram = 'u4-renewable', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa13';
UPDATE questions SET kavram = 'u4-storage', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa18';
UPDATE questions SET kavram = 'u4-offgrid', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa23';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb03';
UPDATE questions SET kavram = 'u4-inverter', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb08';
UPDATE questions SET kavram = 'u4-inverter', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb13';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb18';
UPDATE questions SET kavram = 'u4-storage', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb23';
UPDATE questions SET kavram = 'u4-panel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-panel-nasil';
UPDATE questions SET kavram = 'u4-panel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-pv-anlam';
UPDATE questions SET kavram = 'u4-panel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-pv-kelime';
UPDATE questions SET kavram = 'u4-panel', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-panel-dc';
UPDATE questions SET kavram = 'u4-inverter', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-inverter-neden';
UPDATE questions SET kavram = 'u4-inverter', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-inverter-en';
UPDATE questions SET kavram = 'u4-grid', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-grid-anlam';
UPDATE questions SET kavram = 'u4-grid', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-grid-tr';
UPDATE questions SET kavram = 'u4-grid', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-grid-kelime';
UPDATE questions SET kavram = 'u4-offgrid', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-offgrid-kelime';
UPDATE questions SET kavram = 'u4-offgrid', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-offgrid-tf';
UPDATE questions SET kavram = 'u4-renewable', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-renewable-anlam';
UPDATE questions SET kavram = 'u4-renewable', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-avantaj';
UPDATE questions SET kavram = 'u4-renewable', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-gelecek-en';
UPDATE questions SET kavram = 'u4-renewable', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-gelecek';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-hava';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-sicak';
UPDATE questions SET kavram = 'u4-irradiance', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-irr-fill';
UPDATE questions SET kavram = 'u4-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-sinir';
UPDATE questions SET kavram = 'u4-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-eff-kelime';
UPDATE questions SET kavram = 'u4-efficiency', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-maliyet-tr';
UPDATE questions SET kavram = 'u4-storage', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-storage-anlam';
UPDATE questions SET kavram = 'u4-storage', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-storage-kelime';
UPDATE questions SET kavram = 'u4-farm', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-farm-anlam';
UPDATE questions SET kavram = 'u4-farm', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u4-farm-paragraf';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa03';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa10';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa15';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa20';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qa25';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb05';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb10';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb15';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb20';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'cikmis' WHERE id = 'ie-qb25';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-req-anlam';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-pref-kelime';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-resp-kelime';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-pozisyon-tr';
UPDATE questions SET kavram = 'u5-ilan', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-ilan-tf';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-fit-anlam';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-meet-en';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-applicant-kelime';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-improve-tr';
UPDATE questions SET kavram = 'u5-basvuru', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-u5-teamwork-fill';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-converter-anlam';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-converter-kelime';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-inverter-anlam';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-inverter-kelime';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-rectifier-anlam';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-rectifier-kelime';
UPDATE questions SET kavram = 'u6-buyukluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-voltage-anlam';
UPDATE questions SET kavram = 'u6-buyukluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-voltage-kelime';
UPDATE questions SET kavram = 'u6-buyukluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-current-anlam';
UPDATE questions SET kavram = 'u6-buyukluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-current-kelime';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-switching-frequency-anlam';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-switching-frequency-kelime';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-efficiency-anlam';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-efficiency-kelime';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-semiconductor-anlam';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-semiconductor-kelime';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-transistor-anlam';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-transistor-kelime';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-heat-dissipation-anlam';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-heat-dissipation-kelime';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-paragraf1';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-paragraf2';
UPDATE questions SET kavram = 'u6-anahtar', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-tr1';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-tr2';
UPDATE questions SET kavram = 'u6-donusum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-en1';
UPDATE questions SET kavram = 'u6-verim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t6-en2';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-battery-anlam';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-battery-kelime';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-lithium-ion-anlam';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-lithium-ion-kelime';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-charge-cycle-anlam';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-charge-cycle-kelime';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-capacity-anlam';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-capacity-kelime';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-bms-anlam';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-bms-kelime';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-voltage-anlam';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-voltage-kelime';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-energy-density-anlam';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-energy-density-kelime';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-rechargeable-anlam';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-rechargeable-kelime';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-discharge-anlam';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-discharge-kelime';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-thermal-safety-anlam';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-thermal-safety-kelime';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-paragraf1';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-paragraf2';
UPDATE questions SET kavram = 'u7-omur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-tr1';
UPDATE questions SET kavram = 'u7-guvenlik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-tr2';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-en1';
UPDATE questions SET kavram = 'u7-batarya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t7-en2';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-signal-anlam';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-signal-kelime';
UPDATE questions SET kavram = 'u8-hiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-bandwidth-anlam';
UPDATE questions SET kavram = 'u8-hiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-bandwidth-kelime';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-frequency-anlam';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-frequency-kelime';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-antenna-anlam';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-antenna-kelime';
UPDATE questions SET kavram = 'u8-ag', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-wireless-network-anlam';
UPDATE questions SET kavram = 'u8-ag', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-wireless-network-kelime';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-interference-anlam';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-interference-kelime';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-transmitter-anlam';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-transmitter-kelime';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-receiver-anlam';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-receiver-kelime';
UPDATE questions SET kavram = 'u8-ag', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-5g-anlam';
UPDATE questions SET kavram = 'u8-ag', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-5g-kelime';
UPDATE questions SET kavram = 'u8-hiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-data-rate-anlam';
UPDATE questions SET kavram = 'u8-hiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-data-rate-kelime';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-paragraf1';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-paragraf2';
UPDATE questions SET kavram = 'u8-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-tr1';
UPDATE questions SET kavram = 'u8-hiz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-tr2';
UPDATE questions SET kavram = 'u8-donanim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-en1';
UPDATE questions SET kavram = 'u8-ag', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t8-en2';
UPDATE questions SET kavram = 'u9-sebeke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-smart-grid-anlam';
UPDATE questions SET kavram = 'u9-sebeke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-smart-grid-kelime';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-smart-meter-anlam';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-smart-meter-kelime';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-load-balancing-anlam';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-load-balancing-kelime';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-demand-response-anlam';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-demand-response-kelime';
UPDATE questions SET kavram = 'u9-enerji', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-renewable-energy-anlam';
UPDATE questions SET kavram = 'u9-enerji', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-renewable-energy-kelime';
UPDATE questions SET kavram = 'u9-sebeke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-power-distribution-anlam';
UPDATE questions SET kavram = 'u9-sebeke', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-power-distribution-kelime';
UPDATE questions SET kavram = 'u9-enerji', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-energy-efficiency-anlam';
UPDATE questions SET kavram = 'u9-enerji', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-energy-efficiency-kelime';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-real-time-data-anlam';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-real-time-data-kelime';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-grid-stability-anlam';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-grid-stability-kelime';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-blackout-anlam';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-blackout-kelime';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-paragraf1';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-paragraf2';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-tr1';
UPDATE questions SET kavram = 'u9-enerji', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-tr2';
UPDATE questions SET kavram = 'u9-olcum', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-en1';
UPDATE questions SET kavram = 'u9-denge', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t9-en2';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-automation-anlam';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-automation-kelime';
UPDATE questions SET kavram = 'u10-plc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-plc-anlam';
UPDATE questions SET kavram = 'u10-plc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-plc-kelime';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-sensor-anlam';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-sensor-kelime';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-actuator-anlam';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-actuator-kelime';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-control-loop-anlam';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-control-loop-kelime';
UPDATE questions SET kavram = 'u10-plc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-ladder-logic-anlam';
UPDATE questions SET kavram = 'u10-plc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-ladder-logic-kelime';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-production-line-anlam';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-production-line-kelime';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-efficiency-anlam';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-efficiency-kelime';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-feedback-anlam';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-feedback-kelime';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-safety-system-anlam';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-safety-system-kelime';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-paragraf1';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-paragraf2';
UPDATE questions SET kavram = 'u10-saha', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-tr1';
UPDATE questions SET kavram = 'u10-plc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-tr2';
UPDATE questions SET kavram = 'u10-dongu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-en1';
UPDATE questions SET kavram = 'u10-otomasyon', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t10-en2';
UPDATE questions SET kavram = 'u11-robot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-robot-anlam';
UPDATE questions SET kavram = 'u11-robot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-robot-kelime';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-actuator-anlam';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-actuator-kelime';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-sensor-anlam';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-sensor-kelime';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-degrees-of-freedom-anlam';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-degrees-of-freedom-kelime';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-end-effector-anlam';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-end-effector-kelime';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-path-planning-anlam';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-path-planning-kelime';
UPDATE questions SET kavram = 'u11-robot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-automation-anlam';
UPDATE questions SET kavram = 'u11-robot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-automation-kelime';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-controller-anlam';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-controller-kelime';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-precision-anlam';
UPDATE questions SET kavram = 'u11-algi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-precision-kelime';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-gripper-anlam';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-gripper-kelime';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-paragraf1';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-paragraf2';
UPDATE questions SET kavram = 'u11-robot', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-tr1';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-tr2';
UPDATE questions SET kavram = 'u11-hareket', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-en1';
UPDATE questions SET kavram = 'u11-uc', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t11-en2';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-cybersecurity-anlam';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-cybersecurity-kelime';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-firewall-anlam';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-firewall-kelime';
UPDATE questions SET kavram = 'u12-sistem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-scada-anlam';
UPDATE questions SET kavram = 'u12-sistem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-scada-kelime';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-intrusion-detection-anlam';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-intrusion-detection-kelime';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-malware-anlam';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-malware-kelime';
UPDATE questions SET kavram = 'u12-sistem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-network-anlam';
UPDATE questions SET kavram = 'u12-sistem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-network-kelime';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-vulnerability-anlam';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-vulnerability-kelime';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-encryption-anlam';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-encryption-kelime';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-access-control-anlam';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-access-control-kelime';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-threat-anlam';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-threat-kelime';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-paragraf1';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-paragraf2';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-tr1';
UPDATE questions SET kavram = 'u12-sistem', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-tr2';
UPDATE questions SET kavram = 'u12-koruma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-en1';
UPDATE questions SET kavram = 'u12-tehdit', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t12-en2';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-biomedical-device-anlam';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-biomedical-device-kelime';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-biosensor-anlam';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-biosensor-kelime';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-signal-amplifier-anlam';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-signal-amplifier-kelime';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-patient-monitoring-anlam';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-patient-monitoring-kelime';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-ecg-anlam';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-ecg-kelime';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-electrode-anlam';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-electrode-kelime';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-measurement-accuracy-anlam';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-measurement-accuracy-kelime';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-safety-anlam';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-safety-kelime';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-calibration-anlam';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-calibration-kelime';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-medical-imaging-anlam';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-medical-imaging-kelime';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-paragraf1';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-paragraf2';
UPDATE questions SET kavram = 'u13-dogruluk', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-tr1';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-tr2';
UPDATE questions SET kavram = 'u13-sinyal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-en1';
UPDATE questions SET kavram = 'u13-cihaz', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t13-en2';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-artificial-intelligence-anlam';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-artificial-intelligence-kelime';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-machine-learning-anlam';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-machine-learning-kelime';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-neural-network-anlam';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-neural-network-kelime';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-training-data-anlam';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-training-data-kelime';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-prediction-anlam';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-prediction-kelime';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-fault-detection-anlam';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-fault-detection-kelime';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-algorithm-anlam';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-algorithm-kelime';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-model-anlam';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-model-kelime';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-automation-anlam';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-automation-kelime';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-optimization-anlam';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-optimization-kelime';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-paragraf1';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-paragraf2';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-tr1';
UPDATE questions SET kavram = 'u14-uygulama', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-tr2';
UPDATE questions SET kavram = 'u14-ogrenme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-en1';
UPDATE questions SET kavram = 'u14-veri', yedek = 0, etiketler = 'turetilmis' WHERE id = 'ie-t14-en2';
