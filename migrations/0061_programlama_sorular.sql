-- Bu dosya scripts/sorular-sql.ts ile icerik/programlama/sorular'dan üretildi, elle düzenlemeyin.

INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u1', 'programlama', 'Algoritma ve Akış Diyagramı', 1, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u2', 'programlama', 'Değişkenler, Veri Tipleri ve Giriş-Çıkış', 2, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u3', 'programlama', 'Operatörler ve İfadeler', 3, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u4', 'programlama', 'Karar Yapıları', 4, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u5', 'programlama', 'Döngüler', 5, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u6', 'programlama', 'Diziler ve String''ler', 6, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u7', 'programlama', 'Fonksiyonlar', 7, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;
INSERT INTO topics (id, practice_id, title, week, sort) VALUES ('pr-u8', 'programlama', 'İşaretçiler, Bellek ve Dosyalar', 8, 1)
  ON CONFLICT(id) DO UPDATE SET title = excluded.title, week = excluded.week, sort = excluded.sort;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-sozde', 'programlama', 'pr-u1', 1, 'tf', 'original', 'Pseudo (sözde) kod, gerçek kodun anlaşılmaması için yazılan sahte koddur.', '{}', '{"value":false}', 'Tam tersi: sözde kod, algoritmayı herkes anlasın diye bir programlama dilinin kurallarına bağlı kalmadan yazmaktır.', 1, 'Bütünleme, 2025-2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-derleyici', 'programlama', 'pr-u1', 1, 'tf', 'original', 'Derleyicinin hata vermemesi, kodun hatasız ve istenilen göreve uygun olduğunu gösterir.', '{}', '{"value":false}', 'Derleyici yalnızca yazım kurallarını ve tipleri denetler. Yanlış formül ya da yanlış koşul gibi mantık hataları derlenir ama yanlış sonuç verir.', 1, 'Bütünleme, 2025-2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-zorlastirma', 'programlama', 'pr-u1', 1, 'tf', 'original', 'Programlama dilleri, bu derste olduğu gibi insanların işlerini zorlaştırmak için ortaya çıkmıştır.', '{}', '{"value":false}', 'Hocanın şakası: diller, makine kodu yazmak yerine işi insanın anlayacağı biçimde anlatabilmek için ortaya çıkmıştır.', 1, 'Bütünleme, 31.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-buyuk-algoritma', 'programlama', 'pr-u1', 1, 'yaz', 'original', 'Kullanıcıdan iki sayı alınacak ve büyük olan ekrana yazdırılacaktır. İki sayı eşitse "Sayılar eşit" yazdırılmalıdır.

a) Algoritmasını oluşturunuz.
b) Akış diyagramını oluşturunuz (şekilleri ve okları sözle anlatabilirsin).', '{}', '{}', '**Algoritma**

1. Başla
2. a ve b sayılarını kullanıcıdan al
3. a = b ise "Sayılar eşit" yaz, 6. adıma git
4. a > b ise a''yı yaz, 6. adıma git
5. b''yi yaz
6. Bitir

**Akış diyagramı**

- Oval: Başla
- Paralelkenar: a, b gir
- Eşkenar dörtgen: a = b mi? Evet oku "Sayılar eşit" çıktısına gider
- Hayır oku ikinci eşkenar dörtgene gider: a > b mi? Evet oku a çıktısına, Hayır oku b çıktısına gider
- Üç çıktının oku da Bitir ovalinde birleşir', 2, 'Vize, 15.11.2024, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ortanca', 'programlama', 'pr-u1', 1, 'yaz', 'original', 'Kullanıcıdan üç sayı alınacak ve bu sayılardan **ortanca** sayı ekrana yazdırılacaktır. Bu problemin akış diyagramını oluşturunuz (şekilleri ve okları sözle anlatabilirsin).', '{}', '{}', '- Oval: Başla
- Paralelkenar: a, b, c gir
- Karar 1: (a ≥ b ve a ≤ c) ya da (a ≤ b ve a ≥ c) mi? Evet: ortanca a, çıktı a
- Hayır, karar 2: (b ≥ a ve b ≤ c) ya da (b ≤ a ve b ≥ c) mi? Evet: çıktı b
- Hayır: çıktı c
- Bütün çıktılar Bitir ovalinde birleşir

Ortanca, diğer iki sayının **arasında** kalan sayıdır; ilk iki karar bunu a ve b için sınar, ikisi de değilse geriye c kalır.', 3, 'Vize, 06.11.2025, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-algoritma', 'programlama', 'pr-u1', 1, 'mcq', 'derived', 'Aşağıdakilerden hangisi bir algoritmanın özelliği **değildir**?', '{"choices":["Belirli bir programlama diline bağlı olması","Sonlu sayıda adımda bitmesi","Her adımının açık ve kesin olması","Girdiden çıktı üretmesi"]}', '{"index":0}', 'Algoritma dilden bağımsızdır; aynı algoritma C, Python ya da kâğıt üzerinde yazılabilir.', 1, '1. ünite, Algoritma ve sözde kod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-adim-izle', 'programlama', 'pr-u1', 1, 'num', 'derived', 'Aşağıdaki algoritma çalıştırılınca ekrana ne yazılır?

1. T = 0, S = 1
2. T = T + S
3. S = S + 2
4. S ≤ 7 ise 2. adıma git
5. T''yi yaz', '{"blanks":1}', '{"blanks":[["16"]]}', 'S sırayla 1, 3, 5, 7 olur ve her biri toplanır: 1 + 3 + 5 + 7 = 16. S = 9 olunca koşul bozulur.', 2, '1. ünite, Algoritma ve sözde kod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-karar', 'programlama', 'pr-u1', 1, 'mcq', 'derived', 'Akış diyagramında karar (karşılaştırma) hangi şekille gösterilir?', '{"choices":["Eşkenar dörtgen","Paralelkenar","Dikdörtgen","Oval"]}', '{"index":0}', 'Eşkenar dörtgenden Evet ve Hayır olmak üzere iki ok çıkar. Oval başla/bitir, paralelkenar klavyeden giriş, dikdörtgen işlemdir.', 1, '1. ünite, Akış diyagramı sembolleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-giris-sekil', 'programlama', 'pr-u1', 1, 'mcq', 'derived', 'Akış diyagramında klavyeden veri girişi hangi şekille gösterilir?', '{"choices":["Paralelkenar","Altıgen","Eşkenar dörtgen","Oval"]}', '{"index":0}', 'Sınavdaki sembol listesinde klavyeden giriş paralelkenar, döngü altıgendir.', 1, '1. ünite, Akış diyagramı sembolleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-islem-sekil', 'programlama', 'pr-u1', 1, 'tf', 'derived', 'Akış diyagramında "toplam = a + b" gibi bir hesap dikdörtgen içine yazılır.', '{}', '{"value":true}', 'Dikdörtgen işlem sembolüdür.', 1, '1. ünite, Akış diyagramı sembolleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-hata-turu', 'programlama', 'pr-u1', 1, 'mcq', 'derived', 'İki sayının ortalamasını bulması beklenen kodda hangi tür hata vardır?

```
float a = 4, b = 8, ort;
ort = a + b / 2;
printf("%.1f", ort);
```

', '{"choices":["Mantık hatası","Sözdizimi hatası","Bağlama hatası","Hata yoktur"]}', '{"index":0}', 'Kod derlenir ama bölme toplamadan önce yapıldığı için 6 yerine 8.0 yazar. Doğrusu `(a + b) / 2`.', 2, '1. ünite, Derleme, sözdizimi hatası ve mantık hatası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t1-noktali-virgul', 'programlama', 'pr-u1', 1, 'mcq', 'derived', '`int x = 5` satırının sonunda noktalı virgül unutulursa ne olur?', '{"choices":["Derleyici sözdizimi hatası verir","Program çalışır, x 0 olur","Program çalışırken çöker","Derleyici satırı yok sayar"]}', '{"index":0}', 'Deyimlerin sonundaki noktalı virgül C''nin yazım kuralıdır; eksikse kod derlenmez.', 1, '1. ünite, Derleme, sözdizimi hatası ve mantık hatası', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-isim24', 'programlama', 'pr-u2', 2, 'fill', 'original', 'Aşağıdaki değişken isimleri C''de geçerli midir? (geçerli / geçersiz)

Boşluk 1: `babisko_Asuman`, Boşluk 2: `_C`, Boşluk 3: `*****fEnErBaHcE`, Boşluk 4: `a.b`, Boşluk 5: `Kara kartal8`', '{"blanks":5}', '{"blanks":[["geçerli"],["geçerli"],["geçersiz","geçerli değil"],["geçersiz","geçerli değil"],["geçersiz","geçerli değil"]]}', 'Değişken adı yalnızca harf, rakam ve alt çizgi içerir, rakamla başlayamaz.

- `babisko_Asuman` ve `_C`: geçerli (alt çizgiyle başlayabilir)
- `*****fEnErBaHcE`: `*` özel karakterdir
- `a.b`: nokta kullanılamaz
- `Kara kartal8`: boşluk kullanılamaz', 2, 'Vize, 15.11.2024, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-isim25', 'programlama', 'pr-u2', 2, 'fill', 'original', 'Aşağıdaki değişken isim ve atamaları C''de geçerli midir? (geçerli / geçersiz)

Boşluk 1: `int 2sayi = 10;`, Boşluk 2: `float _ortalama = 85.6;`, Boşluk 3: `char isim-soyisim = ''A'';`, Boşluk 4: `double toplam = 12.34;`, Boşluk 5: `int if = 5;`', '{"blanks":5}', '{"blanks":[["geçersiz","geçerli değil"],["geçerli"],["geçersiz","geçerli değil"],["geçerli"],["geçersiz","geçerli değil"]]}', '- `2sayi`: isim rakamla başlayamaz
- `isim-soyisim`: `-` çıkarma işlecidir, isimde kullanılamaz
- `if`: C''nin ayrılmış kelimesidir
- `_ortalama` ve `toplam` geçerlidir', 2, 'Vize, 06.11.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-int4', 'programlama', 'pr-u2', 2, 'tf', 'original', 'Bir int değişkeni 4 byte yer kaplar.', '{}', '{"value":true}', 'Bugünkü 32 ve 64 bit derleyicilerde int 4 byte''tır. C standardı yalnızca en az 2 byte olmasını şart koşar; kesin değer `sizeof(int)` ile öğrenilir.', 1, 'Final, 10.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-char8', 'programlama', 'pr-u2', 2, 'tf', 'original', '32 bit işlemcilerde bir char değişkeni **8 bit** yer kaplar.', '{}', '{"value":true}', 'char 1 byte, yani 8 bittir; işlemcinin 32 bit olması bunu değiştirmez.', 1, 'Final, 09.01.2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-char-sadece', 'programlama', 'pr-u2', 2, 'tf', 'original', 'char veri tipi sadece alfabe ve noktalama işaretleri için kullanılır.', '{}', '{"value":false}', 'char aslında küçük bir tam sayıdır (1 byte); rakamları, kontrol karakterlerini ve küçük sayıları da tutar. `''A''` ile 65 aynı değerdir.', 1, 'Bütünleme, 31.01.2025, soru 1 ve Bütünleme, 2025-2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ondalik', 'programlama', 'pr-u2', 2, 'tf', 'original', 'C''de ondalıklı sayılar farklı değişken türlerine atanabilir.', '{}', '{"value":true}', 'float, double ve long double ondalıklı sayı tutar; duyarlıkları farklıdır. int''e atanırsa kesirli kısım atılır.', 1, 'Bütünleme, 2025-2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-tanim', 'programlama', 'pr-u2', 2, 'tf', 'original', 'C programlama dilinde, bir değişkene değer atamadan önce mutlaka tanımlanması gerekir.', '{}', '{"value":true}', 'Derleyicinin değişkenin tipini bilmesi gerekir; tanımlanmamış ada atama derleme hatasıdır. Tanım ve atama aynı satırda olabilir: `int x = 5;`.', 1, 'Bütünleme, 31.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-kure-hata', 'programlama', 'pr-u2', 2, 'yaz', 'original', 'Aşağıdaki program bir kürenin hacmini hesaplamakta ve mantıksal ve sözdizimi hataları içermektedir. Hataları bulup düzeltiniz (hacim formülü 4.0/3.0·π·r³).

```
#include <stdio.h>
int main()
{
    float PI “3.14159”
    int yaricap
    float hacim;
    printf("Kurenin yaricapini giriniz: ")
    scanf("%c",radius)
    hacim = 4.0/3.0 * PI * PI * PI;
    printf("%f yaricapli kurenin hacmi %f\\n\\n"; yaricap, hacim);
    return 0;
}
```

', '{}', '{}', 'Hatalar: PI satırında `=` ve `;` yok, değer tırnak içinde; `int yaricap` sonunda `;` yok; printf ve scanf sonunda `;` yok; `%c` yerine `%d`; `radius` diye bir değişken yok ve `&` unutulmuş; formülde yarıçap yerine PI''nin küpü alınmış; son printf''te `;` yerine virgül olmalı ve int değişken `%f` ile yazdırılmış.

```
#include <stdio.h>
int main()
{
    float PI = 3.14159;
    int yaricap;
    float hacim;
    printf("Kurenin yaricapini giriniz: ");
    scanf("%d", &yaricap);
    hacim = 4.0/3.0 * PI * yaricap * yaricap * yaricap;
    printf("%d yaricapli kurenin hacmi %f\\n\\n", yaricap, hacim);
    return 0;
}
```

', 2, 'Vize, 15.11.2024, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-daire-hata', 'programlama', 'pr-u2', 2, 'yaz', 'original', 'Aşağıdaki program bir dairenin alan ve çevresini hesaplamaktadır. Kod mantıksal ve sözdizimi hataları içermektedir. Hataları bulup programı düzeltiniz.

```
include stdio.h
int main()
{
    float yarıçap, alan, cevre;
    int PI = 3.14159
    printf("Dairenin yaricapini giriniz: );
    scanf("%c", yaricap);
    cevre = PI * yaricap * yaricap;
    alan = 2 * PI * yaricap;
    printf("Alan = %.2, Çevre = %.2f/n", alan, cevre);
    return
}
```

', '{}', '{}', 'Hatalar: `#include <stdio.h>` yazılmalı; değişken adında Türkçe karakter var ve kodun kalanında `yaricap` kullanılmış; PI int olduğu için 3''e yuvarlanır, sonunda `;` yok; ilk printf''in tırnağı kapanmamış; `%c` yerine `%f` ve `&yaricap`; alan ile çevre formülleri yer değiştirmiş; `%.2` yerine `%.2f`, `/n` yerine `\\n`; `return 0;` olmalı.

```
#include <stdio.h>
int main()
{
    float yaricap, alan, cevre;
    float PI = 3.14159;
    printf("Dairenin yaricapini giriniz: ");
    scanf("%f", &yaricap);
    alan = PI * yaricap * yaricap;
    cevre = 2 * PI * yaricap;
    printf("Alan = %.2f, Cevre = %.2f\\n", alan, cevre);
    return 0;
}
```

', 2, 'Vize, 06.11.2025, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-gecerli', 'programlama', 'pr-u2', 2, 'mcq', 'derived', 'Aşağıdakilerden hangisi C''de geçerli bir değişken adıdır?', '{"choices":["`_sayac2`","`2sayac`","`sayac-2`","`return`"]}', '{"index":0}', 'Alt çizgi başta olabilir. Rakamla başlamak, tire kullanmak ve ayrılmış kelime (`return`) geçersizdir.', 1, '2. ünite, Geçerli değişken isimleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-buyuk-kucuk', 'programlama', 'pr-u2', 2, 'tf', 'derived', 'C''de `Toplam` ve `toplam` aynı değişkendir.', '{}', '{"value":false}', 'C büyük-küçük harfe duyarlıdır; ikisi ayrı değişkendir.', 1, '2. ünite, Geçerli değişken isimleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-gb', 'programlama', 'pr-u2', 2, 'num', 'derived', 'Bellek kapasitesi ikilik düzende (1024 katlı) hesaplanırsa 1 GB kaç MB''dir?', '{"blanks":1}', '{"blanks":[["1024±0"]]}', 'İkilik düzende her basamak 2¹⁰ = 1024 kattır. Sınavlarda "1000MB = 1 GB" ve "1000kB = 1 MB" doğru-yanlış olarak soruldu: derste ikilik düzen esas alındıysa yanlış, SI önekleri (disk üreticilerinin kullandığı 1000 kat) esas alındıysa doğrudur. Hangisinin beklendiğini hocana sor.', 1, '2. ünite, Veri tipleri ve boyutları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-int-atama', 'programlama', 'pr-u2', 2, 'num', 'derived', '`int x = 7.9;` satırından sonra x''in değeri kaçtır?', '{"blanks":1}', '{"blanks":[["7±0"]]}', 'Ondalıklı değer int''e atanırken yuvarlanmaz, kesirli kısmı atılır.', 1, '2. ünite, Veri tipleri ve boyutları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-char-toplam', 'programlama', 'pr-u2', 2, 'mcq', 'derived', '`char h = ''A'' + 2;` satırından sonra `printf("%c", h);` ne yazar?', '{"choices":["C","A2","67","B"]}', '{"index":0}', '''A'' 65''tir; 65 + 2 = 67, yani ''C''. `%d` ile yazdırılsaydı 67 görünürdü.', 2, '2. ünite, Veri tipleri ve boyutları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-ampersand', 'programlama', 'pr-u2', 2, 'mcq', 'derived', 'Klavyeden int bir `yas` değişkeni okumak için hangisi doğrudur?', '{"choices":["`scanf(\"%d\", &yas);`","`scanf(\"%d\", yas);`","`scanf(\"%f\", &yas);`","`scanf(yas, \"%d\");`"]}', '{"index":0}', 'scanf değeri yazacağı yerin adresini ister (`&yas`); int''in belirteci `%d`''dir.', 1, '2. ünite, printf ve scanf', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-ondalik-yaz', 'programlama', 'pr-u2', 2, 'fill', 'derived', '`float x = 3.14159;` değişkenini virgülden sonra iki basamakla (3.14) yazdırmak için printf''te hangi biçim belirteci kullanılır?', '{"blanks":1}', '{"blanks":[["%.2f"]]}', 'Noktadan sonraki sayı, yazdırılacak ondalık basamak sayısıdır.', 1, '2. ünite, printf ve scanf', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-bosluk-c', 'programlama', 'pr-u2', 2, 'mcq', 'derived', '`scanf(" %c", &islem);` satırında `%c`''den önceki boşluk ne işe yarar?', '{"choices":["Girişte kalan Enter''ı atlar","Ekrana bir boşluk yazar","İki karakter okunmasını sağlar","Karakteri büyük harfe çevirir"]}', '{"index":0}', 'Sayı okunurken basılan Enter girişte kalır; boşluk olmasaydı `%c` onu okurdu. 2025-2026 bütünlemesindeki hesap makinesi kodunda bu yüzden vardır.', 3, '2. ünite, printf ve scanf', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t2-hata-satir', 'programlama', 'pr-u2', 2, 'mcq', 'derived', 'Bu kodda derleyicinin hata vereceği satır hangisidir?

```
1  #include <stdio.h>
2  int main() {
3      int a = 5
4      printf("%d", a);
5      return 0;
6  }
```

', '{"choices":["3. satır","1. satır","4. satır","5. satır"]}', '{"index":0}', '3. satırın sonunda noktalı virgül yok. (Derleyici eksikliği bir sonraki satıra gelince fark eder, mesajda 4. satır da görünebilir.)', 2, '2. ünite, Koddaki hatayı bulma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-sonuc-a', 'programlama', 'pr-u3', 3, 'num', 'original', '`sonuc = 10.0+2.0/1.0-2.0*2.0;` ifadesinde sonuc değeri kaç olur?', '{"blanks":1}', '{"blanks":[["8"]]}', 'Önce bölme ve çarpma: 2.0/1.0 = 2.0 ve 2.0·2.0 = 4.0. Sonra soldan sağa 10 + 2 − 4 = 8.0.', 1, 'Vize, 15.11.2024, soru 3a', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-sonuc-b', 'programlama', 'pr-u3', 3, 'yaz', 'original', '`sonuc = 10.0+2.0/1.0-2.0*2.0;` ifadesini parantezler yerleştirerek sonuç 9.0 olacak şekilde tekrar yazınız.', '{}', '{}', '`sonuc = 10.0+2.0/((1.0-2.0)*2.0);`

İçteki parantez −1.0, onun 2.0 ile çarpımı −2.0 olur. 2.0/(−2.0) = −1.0 ve 10.0 − 1.0 = 9.0.

İpucu: 10''dan 9''a inmek için ikinci terimin −1 olması gerekir; bu da bölenin −2 olması demektir.', 3, 'Vize, 15.11.2024, soru 3b', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-zincir', 'programlama', 'pr-u3', 3, 'num', 'original', 'Aşağıdaki kodun çıktısı ne olur?

```
int a = 4, b = 2, c = 1;
int sonuc = a > b > c;
printf("%d", sonuc);
```

', '{"blanks":1}', '{"blanks":[["0±0"]]}', 'Karşılaştırma soldan sağa yapılır: `a > b` doğru, yani 1. Sonra `1 > c`, yani 1 > 1 yanlış: 0. Matematikteki a > b > c için `a > b && b > c` yazılır.', 2, 'Vize, 06.11.2025, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-oncelik', 'programlama', 'pr-u3', 3, 'num', 'derived', '`int x = 2 + 3 * 4 - 6 / 2;` satırından sonra x kaçtır?', '{"blanks":1}', '{"blanks":[["11±0"]]}', '3·4 = 12, 6/2 = 3; 2 + 12 − 3 = 11.', 1, '3. ünite, Aritmetik ve işlem önceliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-donusum', 'programlama', 'pr-u3', 3, 'mcq', 'derived', '`int a = 7, b = 2;` iken 3.5 sonucunu hangisi verir?', '{"choices":["`(float) a / b`","`a / b`","`(float) (a / b)`","`a % b`"]}', '{"index":0}', 'Bölmeden önce taraflardan biri float olmalı. `(float) (a / b)` önce tam sayı bölmesini yapar, 3.0 verir.', 2, '3. ünite, Aritmetik ve işlem önceliği', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-bolme-mod', 'programlama', 'pr-u3', 3, 'num', 'derived', '17 sayısı için aşağıdaki ifadelerin değerini yaz.

Boşluk 1: `17 / 5`, Boşluk 2: `17 % 5`', '{"blanks":2}', '{"blanks":[["3±0"],["2±0"]]}', 'İki int bölününce kesirli kısım atılır: 3. Kalan: 17 − 3·5 = 2.', 1, '3. ünite, Tam sayı bölmesi ve mod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-son-basamak', 'programlama', 'pr-u3', 3, 'mcq', 'derived', 'Pozitif bir `int n` sayısının son basamağını hangisi verir?', '{"choices":["`n % 10`","`n / 10`","`n - 10`","`10 % n`"]}', '{"index":0}', '10''a bölümden kalan son basamaktır; `n / 10` ise son basamağı atar. Basamak sayma ve basamak toplama sorularının temelidir.', 1, '3. ünite, Tam sayı bölmesi ve mod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-uc-uzeri', 'programlama', 'pr-u3', 3, 'num', 'derived', '`float h = 4 / 3 * 3.0;` satırından sonra h kaçtır?', '{"blanks":1}', '{"blanks":[["3"]]}', '`4 / 3` iki int''in bölmesidir ve 1 verir; 1·3.0 = 3.0. Bu yüzden küre hacminde `4.0/3.0` yazılır.', 2, '3. ünite, Tam sayı bölmesi ve mod', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-on-son', 'programlama', 'pr-u3', 3, 'num', 'derived', 'Kod çalışınca değişkenler kaç olur?

```
int a = 5, b, c;
b = a++;
c = ++a;
```

Boşluk 1: a, Boşluk 2: b, Boşluk 3: c', '{"blanks":3}', '{"blanks":[["7±0"],["5±0"],["7±0"]]}', '`a++` önce eski değeri verir (b = 5), sonra a 6 olur. `++a` önce artırır: a = 7, c = 7.', 2, '3. ünite, Artırma ve atama operatörleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-bilesik', 'programlama', 'pr-u3', 3, 'num', 'derived', '`int x = 10; x -= 3; x *= 2;` satırlarından sonra x kaçtır?', '{"blanks":1}', '{"blanks":[["14±0"]]}', 'x = 10 − 3 = 7, sonra 7·2 = 14.', 1, '3. ünite, Artırma ve atama operatörleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-ve-veya', 'programlama', 'pr-u3', 3, 'num', 'derived', '`int a = 3, b = 0;` iken ifadelerin değerini (0 ya da 1) yaz.

Boşluk 1: `a && b`, Boşluk 2: `a || b`, Boşluk 3: `!a`', '{"blanks":3}', '{"blanks":[["0±0"],["1±0"],["0±0"]]}', 'C''de sıfır dışındaki her değer doğrudur. a doğru, b yanlış: VE 0, VEYA 1, a''nın değili 0.', 2, '3. ünite, Karşılaştırma ve mantıksal operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-kisa-devre', 'programlama', 'pr-u3', 3, 'num', 'derived', 'Kodun sonunda b kaçtır?

```
int a = 0, b = 5;
if (a && b++)
    b = 100;
```

', '{"blanks":1}', '{"blanks":[["5±0"]]}', 'a yanlış olduğu için `&&`''in sonucu bellidir; sağ taraf (`b++`) hiç çalışmaz. b 5 kalır.', 3, '3. ünite, Karşılaştırma ve mantıksal operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t3-esittir', 'programlama', 'pr-u3', 3, 'mcq', 'derived', 'Bir değişkenin 5''e eşit olup olmadığını sınayan ifade hangisidir?', '{"choices":["`x == 5`","`x = 5`","`x := 5`","`x === 5`"]}', '{"index":0}', '`=` atamadır; `if (x = 5)` yazılırsa x 5 olur ve koşul her zaman doğru çıkar.', 1, '3. ünite, Karşılaştırma ve mantıksal operatörler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-dogru-yanlis', 'programlama', 'pr-u4', 4, 'mcq', 'original', 'Aşağıdaki kod parçasının çıktısı ne olur?

```
int a = 5, b = 10, c = 0;
if (a > 2 && b < 5 || !c)
    printf("Dogru");
else
    printf("Yanlis");
```

', '{"choices":["Dogru","Yanlis","DogruYanlis","Hata verir"]}', '{"index":0}', '`&&`, `||`''den önce yapılır: (5 > 2 && 10 < 5) yanlış. c = 0 olduğu için `!c` doğru. yanlış || doğru = doğru.', 2, 'Vize, 06.11.2025, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-uclu', 'programlama', 'pr-u4', 4, 'num', 'original', 'Aşağıdaki kod parçasının çıktısı ne olur?

```
int a = 5, b = 3;
printf("%d", a > b + 2 ? a - b : b - a);
```

', '{"blanks":1}', '{"blanks":[["-2±0"]]}', 'Toplama karşılaştırmadan önce yapılır: 5 > 3 + 2, yani 5 > 5 yanlış. İki noktadan sonraki kısım çalışır: b − a = −2.', 2, 'Vize, 06.11.2025, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-asil-else', 'programlama', 'pr-u4', 4, 'mcq', 'derived', 'Kodun çıktısı ne olur?

```
int x = 3, y = 8;
if (x > 5)
    if (y > 5)
        printf("A");
    else
        printf("B");
printf("C");
```

', '{"choices":["C","BC","AC","B"]}', '{"index":0}', 'else en yakın if''e aittir, yani içteki `if (y > 5)`''e. Dıştaki koşul yanlış olduğu için içteki if-else hiç çalışmaz; yalnızca C yazılır.', 3, '4. ünite, if, else if, else', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-erisilmez', 'programlama', 'pr-u4', 4, 'mcq', 'derived', 'Bu kodda hangi dal **hiçbir** sonuc değeri için çalışmaz?

```
if (sonuc <= 5)
    b += 2;
else if (sonuc > 5)
    b += 6;
else if (sonuc > 11)
    b += 1;
```

', '{"choices":["`b += 1`","`b += 2`","`b += 6`","Hepsi çalışabilir"],"sabit":true}', '{"index":0}', 'Bir sayı ya 5''ten küçük eşittir ya da 5''ten büyük; ilk iki koşul bütün durumları kapsar. 2024 vizesindeki çıktı sorusunun tuzağı budur.', 2, '4. ünite, if, else if, else', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-not', 'programlama', 'pr-u4', 4, 'mcq', 'derived', '`not = 85` için çıktı ne olur?

```
if (not >= 50) printf("G");
if (not >= 70) printf("I");
else printf("Z");
if (not >= 90) printf("P");
```

', '{"choices":["GI","G","GIP","GIZ"]}', '{"index":0}', 'Üç if birbirinden bağımsızdır: ilki doğru (G), ikincisi doğru (I, else atlanır), üçüncüsü yanlış.', 2, '4. ünite, if, else if, else', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-buyuk', 'programlama', 'pr-u4', 4, 'yaz', 'derived', 'Kullanıcıdan iki tam sayı alıp büyük olanı yazan, eşitlerse "Sayılar eşit" yazan C programını yazınız.', '{}', '{}', 'Üç durum var: eşit, birinci büyük, ikinci büyük.

```
#include <stdio.h>
int main()
{
    int a, b;
    printf("Iki sayi giriniz: ");
    scanf("%d %d", &a, &b);
    if (a == b)
        printf("Sayilar esit\\n");
    else if (a > b)
        printf("Buyuk sayi: %d\\n", a);
    else
        printf("Buyuk sayi: %d\\n", b);
    return 0;
}
```

', 1, '4. ünite, if, else if, else', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-mutlak', 'programlama', 'pr-u4', 4, 'mcq', 'derived', 'x''in mutlak değerini veren ifade hangisidir?', '{"choices":["`x < 0 ? -x : x`","`x < 0 ? x : -x`","`x > 0 ? -x : x`","`x ? -x : x`"]}', '{"index":0}', 'Koşul doğruysa soru işaretinden sonraki, yanlışsa iki noktadan sonraki değer alınır. Negatifse işareti değiştirilir.', 1, '4. ünite, Üçlü (koşul) operatörü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-cift-tek', 'programlama', 'pr-u4', 4, 'num', 'derived', '`int n = 7; int s = n % 2 == 0 ? n / 2 : 3 * n + 1;` satırlarından sonra s kaçtır?', '{"blanks":1}', '{"blanks":[["22±0"]]}', '7 tek olduğu için koşul yanlış: 3·7 + 1 = 22.', 1, '4. ünite, Üçlü (koşul) operatörü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-switch-dusme', 'programlama', 'pr-u4', 4, 'mcq', 'derived', '`x = 2` için çıktı ne olur?

```
switch (x) {
    case 1: printf("A");
    case 2: printf("B");
    case 3: printf("C"); break;
    default: printf("D");
}
```

', '{"choices":["BC","B","BCD","ABC"]}', '{"index":0}', 'case 2''de break olmadığı için case 3''e düşülür ve C de yazılır; oradaki break switch''ten çıkarır.', 2, '4. ünite, switch ve break', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t4-switch-tip', 'programlama', 'pr-u4', 4, 'mcq', 'derived', 'switch ile aşağıdaki türlerden hangisi **kullanılamaz**?', '{"choices":["float","int","char","enum"]}', '{"index":0}', 'switch ifadesi tam sayı türünde olmalıdır; char ve enum da tam sayı sayılır.', 2, '4. ünite, switch ve break', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-adim-2', 'programlama', 'pr-u5', 5, 'num', 'original', 'Aşağıdaki kod ilk atama **sayi = 2** ile çalıştırılırsa her adımda ekrana yazılan sayi değerlerini sırayla yazınız.

```
int sayi, i = 1;
while (sayi > 0 && i <= 5) {
    if (sayi % 2 == 0)
        sayi = sayi / 2 + i;
    else if (sayi % 3 == 0)
        sayi = sayi - i * 2;
    else if (sayi % 5 == 0)
        sayi = sayi + 7;
    else
        sayi -= 3;
    printf("%d. adim: sayi = %d\\n", i, sayi);
    if (sayi > 50)
        break;
    i++;
}
printf("Dongu sonlandi. son sayi = %d\\n", sayi);
```

Cevabı köşeli parantezle, boşlukla ayırarak yaz: [1 2 3]', '{"blanks":1}', '{"blanks":[["[2 3 -3]"]]}', '- i = 1: 2 çift, 2/2 + 1 = 2
- i = 2: 2 çift, 2/2 + 2 = 3
- i = 3: 3 tek ve 3''e bölünür, 3 − 3·2 = −3

−3 > 0 yanlış, döngü biter ve "son sayi = -3" yazılır.', 3, 'Vize, 06.11.2025, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-adim-10', 'programlama', 'pr-u5', 5, 'num', 'original', 'Aşağıdaki kod ilk atama **sayi = 10** ile çalıştırılırsa her adımda ekrana yazılan sayi değerlerini sırayla yazınız.

```
int sayi, i = 1;
while (sayi > 0 && i <= 5) {
    if (sayi % 2 == 0)
        sayi = sayi / 2 + i;
    else if (sayi % 3 == 0)
        sayi = sayi - i * 2;
    else if (sayi % 5 == 0)
        sayi = sayi + 7;
    else
        sayi -= 3;
    printf("%d. adim: sayi = %d\\n", i, sayi);
    if (sayi > 50)
        break;
    i++;
}
printf("Dongu sonlandi. son sayi = %d\\n", sayi);
```

Cevabı köşeli parantezle, boşlukla ayırarak yaz: [1 2 3]', '{"blanks":1}', '{"blanks":[["[6 5 12 10 10]"]]}', '- i = 1: 10/2 + 1 = 6
- i = 2: 6/2 + 2 = 5
- i = 3: 5, 5''e bölünür, 5 + 7 = 12
- i = 4: 12/2 + 4 = 10
- i = 5: 10/2 + 5 = 10

i = 6 olunca döngü biter, son sayi = 10.', 3, 'Vize, 06.11.2025, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-islem-sonucu', 'programlama', 'pr-u5', 5, 'num', 'original', 'Aşağıdaki program kaç satır çıktı verir ve **son** satırda hangi değerler yazar?

```
int dizi[] = {2,2,4,7,2,9,5,1};
int a, b, i = 0;
for (a = 3, b = 2; a * b > 0;) {
    int sonuc = (a-- * dizi[i] + b * dizi[i+1]) / 2;
    if (sonuc <= 5)
        b += 2;
    else if (sonuc > 5)
        b += 6;
    else if (sonuc > 11)
        b += 1;
    printf("islem sonucu: %d''dur.a=%d ve b=%d oldu.\\n", sonuc, a, b);
}
```

Boşluk 1: satır sayısı, Boşluk 2: son satırda sonuc, Boşluk 3: son satırda a, Boşluk 4: son satırda b', '{"blanks":4}', '{"blanks":[["3±0"],["11±0"],["0±0"],["16±0"]]}', 'i hiç değişmez, hep dizi[0] = 2 ve dizi[1] = 2 kullanılır. `a--` eski değeri verir, sonra azaltır.

1. tur: (3·2 + 2·2)/2 = 5, a = 2, b = 4
2. tur: (2·2 + 4·2)/2 = 6, a = 1, b = 10
3. tur: (1·2 + 10·2)/2 = 11, a = 0, b = 16

a·b = 0 olunca döngü biter.', 3, 'Vize, 15.11.2024, soru 6', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-zengin', 'programlama', 'pr-u5', 5, 'yaz', 'original', 'Kendisi hariç pozitif tam sayı bölenlerinin toplamı kendisinden büyük olan sayılara zengin (abundant) sayı denir. Örneğin 18 için 1+2+3+6+9 = 21 > 18''dir.

Kullanıcıdan bir tam sayı alan ve zengin olup olmadığını aşağıdaki gibi yazdıran C kodunu, satırların yanına açıklama ekleyerek yazınız.

- "Bölenlerin toplamı 21 olup 18''den büyük olduğu için 18 sayısı zengin bir sayıdır."
- "Bölenlerin toplamı 1 olup 17''den küçük olduğu için 17 sayısı zengin bir sayı değildir."', '{}', '{}', '1''den n/2''ye kadar her sayı denenir; kalansız bölenler toplanır.

```
#include <stdio.h>
int main()
{
    int n, i, toplam = 0;          // toplam sifirdan baslar
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);               // sayiyi oku
    for (i = 1; i <= n / 2; i++)   // n''nin yarisindan buyuk bolen olmaz
        if (n % i == 0)            // kalansiz boluyorsa
            toplam += i;           // toplama ekle
    if (toplam > n)                // zengin sayi kosulu
        printf("Bolenlerin toplami %d olup %d''den buyuk oldugu icin %d sayisi zengin bir sayidir.\\n", toplam, n, n);
    else
        printf("Bolenlerin toplami %d olup %d''den kucuk oldugu icin %d sayisi zengin bir sayi degildir.\\n", toplam, n, n);
    return 0;
}
```

Not: 6 gibi mükemmel sayılarda toplam sayıya eşittir; bu kod onları da "zengin değil" sayar.', 3, 'Vize, 15.11.2024, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-basamak', 'programlama', 'pr-u5', 5, 'yaz', 'original', 'Girilen bir sayının basamak sayısını döngü kullanarak bulan C kodunu yazınız.

1. Kullanıcının bir sayı girmesini isteyiniz.
2. Girilen sayı negatifse pozitif yapınız.
3. Döngü içinde sayının sırasıyla 10''un katlarından (10, 100, 1000...) küçük olup olmadığını kontrol ediniz; küçük olduğu kata göre basamak sayısını belirleyiniz.
4. Ekrana yazdırınız. Örnek: "1245 sayısı 4 basamaklıdır."', '{}', '{}', 'sinir 10, 100, 1000... diye büyür; sayı sinirdan küçük olunca durulur.

```
#include <stdio.h>
int main()
{
    int sayi, pozitif, basamak = 1;
    long long sinir = 10;
    printf("Bir sayi giriniz: ");
    scanf("%d", &sayi);
    pozitif = sayi < 0 ? -sayi : sayi;
    while (pozitif >= sinir) {
        sinir *= 10;
        basamak++;
    }
    printf("%d sayisi %d basamaklidir.\\n", sayi, basamak);
    return 0;
}
```

', 2, 'Vize, 06.11.2025, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-toplam', 'programlama', 'pr-u5', 5, 'num', 'derived', 'Kodun çıktısı kaçtır?

```
int i, t = 0;
for (i = 1; i <= 10; i += 3)
    t += i;
printf("%d", t);
```

', '{"blanks":1}', '{"blanks":[["22±0"]]}', 'i = 1, 4, 7, 10 değerlerini alır: 1 + 4 + 7 + 10 = 22.', 1, '5. ünite, Döngü izleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-ic-ice', 'programlama', 'pr-u5', 5, 'num', 'derived', 'Ekrana kaç yıldız yazılır?

```
int i, j;
for (i = 1; i <= 4; i++)
    for (j = 1; j <= i; j++)
        printf("*");
```

', '{"blanks":1}', '{"blanks":[["10±0"]]}', 'İçteki döngü sırayla 1, 2, 3, 4 kez döner: toplam 10.', 2, '5. ünite, Döngü izleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-basamak-toplam', 'programlama', 'pr-u5', 5, 'num', 'derived', 'Kodun çıktısı kaçtır?

```
int n = 4725, t = 0;
while (n > 0) {
    t += n % 10;
    n /= 10;
}
printf("%d", t);
```

', '{"blanks":1}', '{"blanks":[["18±0"]]}', 'Her turda son basamak toplanıp atılır: 5 + 2 + 7 + 4 = 18.', 2, '5. ünite, Döngü izleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-son-deger', 'programlama', 'pr-u5', 5, 'num', 'derived', '`for (i = 0; i < 3; i++);` döngüsü bittikten sonra i kaçtır?', '{"blanks":1}', '{"blanks":[["3±0"]]}', 'Döngü, koşul bozulunca biter; koşulu bozan ilk değer 3''tür. 2025-2026 bütünlemesinde "i = ?" diye sorulan değer de budur.', 2, '5. ünite, Döngü izleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-do-while', 'programlama', 'pr-u5', 5, 'mcq', 'derived', 'Koşulu baştan yanlış olsa bile gövdesi en az bir kez çalışan döngü hangisidir?', '{"choices":["do-while","while","for","iç içe for"]}', '{"index":0}', 'do-while koşulu sonda denetler.', 1, '5. ünite, for, while ve do-while', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-do-izle', 'programlama', 'pr-u5', 5, 'num', 'derived', 'Kodun çıktısı kaçtır?

```
int x = 20;
do {
    x -= 7;
} while (x > 100);
printf("%d", x);
```

', '{"blanks":1}', '{"blanks":[["13±0"]]}', 'Gövde koşula bakılmadan bir kez çalışır: 20 − 7 = 13. Koşul yanlış, döngü biter.', 2, '5. ünite, for, while ve do-while', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-continue', 'programlama', 'pr-u5', 5, 'num', 'derived', 'Ekrana yazılan sayıları sırayla yaz (köşeli parantezle, boşlukla ayırarak).

```
int i;
for (i = 1; i <= 8; i++) {
    if (i % 2 == 0) continue;
    if (i == 7) break;
    printf("%d ", i);
}
```

', '{"blanks":1}', '{"blanks":[["[1 3 5]"]]}', 'continue çift sayıları atlar, break 7''ye gelince döngüyü bitirir.', 2, '5. ünite, break, continue ve sonsuz döngü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-sonsuz', 'programlama', 'pr-u5', 5, 'mcq', 'derived', 'Aşağıdakilerden hangisi sonsuz döngüdür?', '{"choices":["`for (;;) { }`","`while (0) { }`","`for (i = 0; i < 5; i++) { }`","`do { } while (0);`"]}', '{"index":0}', 'for''da koşul boş bırakılırsa hep doğru sayılır. Kod çözümlerinde break ile çıkmak için kullanılır.', 1, '5. ünite, break, continue ve sonsuz döngü', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t5-faktoriyel', 'programlama', 'pr-u5', 5, 'yaz', 'derived', 'Kullanıcıdan alınan n sayısının faktöriyelini döngüyle hesaplayıp yazdıran C programını yazınız. Negatif sayı girilirse uyarı veriniz.', '{}', '{}', 'Çarpım 1''den başlar; 0''dan başlasaydı sonuç hep 0 olurdu.

```
#include <stdio.h>
int main()
{
    int n, i;
    long long f = 1;
    printf("n: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Negatif sayinin faktoriyeli yoktur.\\n");
        return 0;
    }
    for (i = 2; i <= n; i++)
        f *= i;
    printf("%d! = %lld\\n", n, f);
    return 0;
}
```

', 2, '5. ünite, Döngüyle program yazma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-birlestir-1', 'programlama', 'pr-u6', 6, 'fill', 'original', 'Program iki string alır; uzunlukları farklıysa kısa olanın sonuna, uzun olandan **kısa string''in uzunluğu kadar** karakter ekler. Eşitse alfabetik olarak önce geleni öne yazar. İlk yarıdaki boşlukları doldurunuz.

```
#include <stdio.h>
#include <...1...>
int main() {
    ...2... str1[100], str2[100], result[200];
    ...3... len1, len2;
    fgets(str1, 100, stdin);
    fgets(str2, 100, stdin);
    // Yeni satir karakterini temizle
    str1[strcspn(str1, "\\n")] = 0;
    str2[strcspn(str2, "\\n")] = 0;
    len1 = ...4...(str1);
    len2 = ...4...(str2);
```

Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk', '{"blanks":4}', '{"blanks":[["string.h"],["char"],["int","size_t"],["strlen"]]}', 'strlen, strcpy, strncat ve strcmp `string.h` içindedir. String''ler char dizisidir; uzunluklar tam sayıdır.', 2, 'Final, 10.01.2025, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-birlestir-2', 'programlama', 'pr-u6', 6, 'fill', 'original', 'Aynı programın ikinci yarısındaki boşlukları doldurunuz: uzunlukları farklıysa kısa string''in sonuna, uzun olandan kısa string''in uzunluğu kadar eklenir.

```
...1... (len1 > len2) {
        strncat(str2, str1, ...2...);
        strcpy(result, ...3...);
    } else if (len2 > len1) {
        strncat(str1, str2, ...4...);
        strcpy(result, str1);
    } else {
        if (strcmp(str1, str2) < ...5...) {
            strcpy(result, str1);
            strcat(result, str2);
        } else {
            strcpy(result, str2);
            strcat(result, str1);
        }
    }
    printf("Birlestirilmis string: %s\\n", result);
    return 0;
}
```

Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk', '{"blanks":5}', '{"blanks":[["if"],["len2"],["str2"],["len1"],["0"]]}', '`len1 > len2` ise kısa olan str2''dir: sonuna str1''den len2 karakter eklenir ve sonuç str2''den kopyalanır. Diğer dalda tersidir. `strcmp` ilk string alfabetik olarak önceyse negatif döner.', 3, 'Final, 10.01.2025, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-sesli', 'programlama', 'pr-u6', 6, 'yaz', 'original', 'Aşağıdaki program bir cümledeki sesli harfleri saymaktadır. Noktalı kısımları doldurunuz, ayrıca koddaki hata ve eksikleri bulup düzeltiniz.

```
include <stdio.h>
#include <......>

int main {
    .... ....[100];
    int sesli HarfSayisi = .......
    int i;
    printf("Bir cümle giriniz: ");
    ......(str);

    for (i = 0; str[i] != .....; i++)
        char c = tolower(str[i]);
        if (c == ''a'' || c == ''e'' || c == ''ı'' || C == ''i'' || c == ''o'' || c == ''ö'' || c == ''u'' || c == ''ü'') {
            sesliHarfSayisi.....;
        }
    }

    .....("Cümledeki sesli harf sayısı: d\\n", sesliHarfSayisi);

    return
}
```

', '{}', '{}', 'Hatalar: `#include`''daki `#` yok; `main`''den sonra `()` yok; `sesli HarfSayisi` boşluklu; for''un `{`''i yok; koşulda `C` büyük yazılmış; printf''te `%d` yerine `d` var; `return 0;` olmalı.

Boşluklar: `ctype.h` (tolower için), `char str`, `0;`, `gets`, `''\0''`, `++`, `printf`.

```
#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int sesliHarfSayisi = 0;
    int i;
    printf("Bir cumle giriniz: ");
    fgets(str, 100, stdin);

    for (i = 0; str[i] != ''\0''; i++) {
        char c = tolower(str[i]);
        if (c == ''a'' || c == ''e'' || c == ''i'' || c == ''o'' || c == ''u'') {
            sesliHarfSayisi++;
        }
    }

    printf("Cumledeki sesli harf sayisi: %d\\n", sesliHarfSayisi);
    return 0;
}
```

Sınavdaki `......(str);` boşluğuna `gets` uyar; ama gets dizinin boyunu denetlemediği için C11''de dilden çıkarıldı, doğrusu `fgets`''tir. UTF-8 kullanan derleyicilerde ı, ö, ü tek char''a sığmaz; bu yüzden örnek çözümde yalnızca İngilizce sesli harfler var.', 3, 'Bütünleme, 31.01.2025, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ortak', 'programlama', 'pr-u6', 6, 'fill', 'original', 'Program iki string''in baştan aynı olan harflerini atlayıp farklı kısımlarını birleştirir (kapi ve kale için "pile"). Boşlukları doldurunuz.

```
...1... i = 0;
    ...2...(str1, 100, stdin);
    ...2...(str2, 100, stdin);
    str1[strcspn(str1, "\\n")] = ''\0'';
    str2[strcspn(str2, "\\n")] = ''\0'';
    // Ortak kismi gec
    while (str1[i] != ''\0'' && str2[i] != ''\0'' && str1[i] ...3... str2[i]) {
        i++; }
    // Farkli kisimlari birlestir
    ...4...(result, &str1[i]);   // i. elemandan sonrasini kopyala
    ...5...(result, &str2[i]);   // i. elemandan sonrasini ekle
    printf("Farkli kisimlarin birlesimi: ...6...\\n", result);
```

Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk, Boşluk 6: 6. boşluk', '{"blanks":6}', '{"blanks":[["int"],["fgets"],["=="],["strcpy"],["strcat"],["%s"]]}', 'Harfler aynı oldukça i ilerler. `&str1[i]`, i. harften başlayan string''dir: önce strcpy ile kopyalanır, sonra strcat ile arkasına eklenir.', 2, 'Final, 09.01.2026, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-kelime-sirala', 'programlama', 'pr-u6', 6, 'fill', 'original', 'Program 5 kelimeyi uzunluğuna, uzunluklar eşitse alfabeye göre sıralar. Boşlukları doldurunuz.

```
...1... kelimeler[5][50], temp[50];
    int i, j;
    for (i = 0; i < 5; i++) {
        printf("%d. kelimeyi giriniz: ", ...2...);
        scanf("%s", kelimeler[i]); }
    for (i = 0; i < 4; i++) {
        for (j = i + 1; j < 5; j++) {
            if (...3...(kelimeler[i]) > ...3...(kelimeler[j])) {
                strcpy(...4..., kelimeler[i]);
                strcpy(kelimeler[i], kelimeler[j]);
                strcpy(kelimeler[j], temp);
            }
            else if (strlen(kelimeler[i]) == strlen(kelimeler[j]) &&
                     ...5...(kelimeler[i], kelimeler[j]) > 0) {
                strcpy(temp, kelimeler[i]);
                strcpy(kelimeler[i], kelimeler[j]);
                strcpy(kelimeler[j], temp);
            } } }
```

Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk', '{"blanks":5}', '{"blanks":[["char"],["i + 1","i+1","1+i"],["strlen"],["temp"],["strcmp"]]}', 'Yer değiştirme üç kopyayla yapılır: i''deki temp''e, j''deki i''ye, temp j''ye. strcmp > 0 ise i''deki kelime alfabetik olarak sonradır, yer değiştirir.', 3, 'Bütünleme, 2025-2026, soru 2', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-son-eleman', 'programlama', 'pr-u6', 6, 'mcq', 'derived', '`int a[10];` dizisinin son elemanı hangisidir?', '{"choices":["`a[9]`","`a[10]`","`a[11]`","`a[-1]`"]}', '{"index":0}', 'İndeksler 0''dan başlar. `a[10]` dizinin dışıdır; derleyici uyarmaz, davranış tanımsızdır.', 1, '6. ünite, Diziler ve indeksleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-kaydir', 'programlama', 'pr-u6', 6, 'num', 'derived', 'Döngüden sonra dizinin elemanlarını sırayla yaz (köşeli parantezle, boşlukla ayırarak).

```
int a[5] = {1, 2, 3, 4, 5}, i;
for (i = 1; i < 5; i++)
    a[i] = a[i] + a[i-1];
```

', '{"blanks":1}', '{"blanks":[["[1 3 6 10 15]"]]}', 'Her eleman, güncellenmiş bir öncekiyle toplanır; sonuç birikimli toplamdır.', 2, '6. ünite, Diziler ve indeksleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-eksik-ilk', 'programlama', 'pr-u6', 6, 'num', 'derived', '`int a[5] = {4, 7};` tanımından sonra `a[0] + a[1] + a[4]` kaçtır?', '{"blanks":1}', '{"blanks":[["11±0"]]}', 'Listede verilmeyen elemanlar 0 olur: 4 + 7 + 0 = 11.', 2, '6. ünite, Diziler ve indeksleme', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-strlen-boyut', 'programlama', 'pr-u6', 6, 'num', 'derived', '`char s[20] = "Konya";` için aşağıdaki değerleri yaz.

Boşluk 1: `strlen(s)`, Boşluk 2: `sizeof(s)`', '{"blanks":2}', '{"blanks":[["5±0"],["20±0"]]}', 'strlen sondaki `''\0''` karakterine kadar sayar: 5. sizeof dizinin ayrılan boyudur: 20 byte.', 2, '6. ünite, String ve string.h fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-karsilastir', 'programlama', 'pr-u6', 6, 'mcq', 'derived', 'İki string''in içeriğinin aynı olduğunu sınayan ifade hangisidir?', '{"choices":["`strcmp(s1, s2) == 0`","`s1 == s2`","`strcmp(s1, s2) == 1`","`strcpy(s1, s2)`"]}', '{"index":0}', 'strcmp eşitlikte 0 döner. `s1 == s2` içerikleri değil, dizilerin adreslerini karşılaştırır.', 2, '6. ünite, String ve string.h fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-strcspn', 'programlama', 'pr-u6', 6, 'mcq', 'derived', '`str[strcspn(str, "\\n")] = 0;` satırı ne yapar?', '{"choices":["fgets''in string''e kattığı satır sonunu siler","String''in bütün harflerini siler","String''in sonuna yeni satır ekler","String''in uzunluğunu sıfır olarak yazdırır"]}', '{"index":0}', 'strcspn ilk `\\n`''in indeksini verir; o yere `''\0''` (0) yazılınca string orada biter.', 2, '6. ünite, String ve string.h fonksiyonları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-ilk-gecis', 'programlama', 'pr-u6', 6, 'num', 'derived', 'Dıştaki döngünün **ilk turu** (i = 0) bittiğinde dizi ne olur? Köşeli parantezle, boşlukla ayırarak yaz.

```
int a[4] = {5, 3, 8, 1}, i, j, t;
for (i = 0; i < 3; i++)
    for (j = i + 1; j < 4; j++)
        if (a[i] > a[j]) {
            t = a[i]; a[i] = a[j]; a[j] = t;
        }
```

', '{"blanks":1}', '{"blanks":[["[1 5 8 3]"]]}', 'i = 0: 5 > 3, yer değişir: 3 5 8 1. 3 > 8 yanlış. 3 > 1, yer değişir: 1 5 8 3. İlk turun sonunda en küçük eleman başa gelir.', 3, '6. ünite, Sıralama ve arama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t6-en-buyuk', 'programlama', 'pr-u6', 6, 'yaz', 'derived', 'Kullanıcıdan 10 tam sayı alıp en büyüğünü ve kaçıncı sırada girildiğini yazdıran C programını yazınız.', '{}', '{}', 'En büyük için 0 değil, ilk eleman başlangıç alınır; yoksa bütün sayılar negatifken sonuç yanlış çıkar.

```
#include <stdio.h>
int main()
{
    int a[10], i, enb = 0;
    for (i = 0; i < 10; i++) {
        printf("%d. sayi: ", i + 1);
        scanf("%d", &a[i]);
    }
    for (i = 1; i < 10; i++)
        if (a[i] > a[enb])
            enb = i;
    printf("En buyuk: %d, sirasi: %d\\n", a[enb], enb + 1);
    return 0;
}
```

', 2, '6. ünite, Sıralama ve arama', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-tek-return', 'programlama', 'pr-u7', 7, 'tf', 'original', 'Fonksiyon bloğunun içine en fazla bir tane "return" yazılabilir.', '{}', '{"value":false}', 'İstendiği kadar return yazılabilir (ör. if''in içinde ve sonunda); çalışan ilk return fonksiyonu bitirir.', 1, 'Final, 10.01.2025, soru 1 ve Final, 09.01.2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-kutuphane', 'programlama', 'pr-u7', 7, 'tf', 'original', 'C''de standart kütüphaneler her türlü işlem için yeterlidir.', '{}', '{"value":false}', 'Standart kütüphane temel işleri (giriş-çıkış, string, matematik) kapsar. Grafik, ağ, belirli bir donanım gibi işler için başka kütüphaneler ya da kendi fonksiyonların gerekir.', 1, 'Bütünleme, 31.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-parcalar', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Bir fonksiyon kaç temel parçadan oluşur ve bunlar nelerdir? Ardından belirli aralıkta rastgele sayı üreten `rastgele_sayi` adında fonksiyonun tüm temel parçalarını kullanılabilecek şekilde yazınız.', '{}', '{}', 'Üç temel parça: **prototip** (bildirim), **tanım** (gövde) ve **çağrı**.

```
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int rastgele_sayi(int alt, int ust);          // prototip

int main()
{
    srand(time(NULL));                        // tohum bir kez verilir
    printf("%d\\n", rastgele_sayi(10, 90));    // cagri
    return 0;
}

int rastgele_sayi(int alt, int ust)           // tanim
{
    return alt + rand() % (ust - alt + 1);
}
```

`rand() % n`, 0 ile n−1 arasında sayı verir; aralıkta ust − alt + 1 tane tam sayı vardır.', 2, 'Bütünleme, 31.01.2025, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-top', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Bir top belirli bir yükseklikten bırakılıyor. Yere her çarptığında bir önceki yüksekliğin sin(yükseklik°) katına çıkıyor. Hareket, sektikten sonra çıkacağı yükseklik 0.1 metreden az olana kadar sürüyor.

- İlk yüksekliği 10 ile 90 arasında rastgele üretiniz.
- Her sekmede çıkacağı yüksekliği yazdırınız ("3. sekmede çıkacağı yükseklik 19.05 m").
- Hareket bitince kaç kere sektiğini ve düşey eksende aşağıya doğru aldığı toplam yolu yazdırınız.', '{}', '{}', 'sin radyan ister, derece π/180 ile çarpılır. Aşağı yol, topun her düşüşte aldığı yükseklikler toplamıdır.

```
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double h, yol = 0;
    int sekme = 0;
    srand(time(NULL));
    h = 10 + rand() % 81;                 // 10..90
    printf("Ilk yukseklik %.2f m\\n", h);
    while (h >= 0.1) {
        yol += h;                         // h kadar dustu
        h = h * sin(h * PI / 180);        // sekince cikacagi yukseklik
        sekme++;
        printf("%d. sekmede cikacagi yukseklik %.2f m\\n", sekme, h);
    }
    printf("%d kere sekti, asagi dogru %.2f m yol aldi\\n", sekme, yol);
    return 0;
}
```

Not: ilk yükseklik tam 90 gelirse sin 90° = 1 olduğu için top hep 90 m''ye çıkar ve döngü hemen hemen hiç bitmez; istersen aralığı 10-89 al ya da bir üst sekme sınırı koy. Son düşüş (0.1 m''den az) hesaba katılmadı.', 3, 'Final, 10.01.2025, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-not-fonksiyon', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Aşağıdaki kodun ne yaptığını bir cümleyle açıklayınız. Sonra geçen öğrenci sayısını bulan `gecenOgrencileriSay` ve ortalamayı bulan `sinifOrtalamasi` fonksiyonlarının prototiplerini ve tanımlarını yazınız; main''de `gecenSayisi = gecenOgrencileriSay(gecmeNotlari);` ve `ortalama = sinifOrtalamasi(gecmeNotlari);` çağrıları vardır.

```
#define OGR_SAYISI 5
...
for (i = 0; i < OGR_SAYISI; i++) {
    gecmeNotlari[i] = (vizeNotlari[i] * 0.4) + (finalNotlari[i] * 0.6);
    sinifToplamNotu += gecmeNotlari[i];
    if (gecmeNotlari[i] >= 70) {
        gecenSayisi++;
    }}
sinifOrtalamasi = sinifToplamNotu / OGR_SAYISI;
printf("\\nGecen Ogrenci Sayisi: %d\\n", gecenSayisi);
printf("Sinif Ortalamasi: %.2f\\n", sinifOrtalamasi);
```

', '{}', '{}', 'Kod, 5 öğrencinin vize (%40) ve final (%60) notlarından geçme notunu hesaplar; 70 ve üstü alanların sayısını ve sınıf ortalamasını yazdırır.

```
int gecenOgrencileriSay(float notlar[]);
float sinifOrtalamasi(float notlar[]);

int gecenOgrencileriSay(float notlar[])
{
    int i, sayi = 0;
    for (i = 0; i < OGR_SAYISI; i++)
        if (notlar[i] >= 70)
            sayi++;
    return sayi;
}

float sinifOrtalamasi(float notlar[])
{
    int i;
    float toplam = 0;
    for (i = 0; i < OGR_SAYISI; i++)
        toplam += notlar[i];
    return toplam / OGR_SAYISI;
}
```

Prototipler main''den önce, tanımlar main''den sonra yazılır.', 3, 'Final, 10.01.2025, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-robot-kol', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Yatay hareket edebilen bir robot, 5 metre uzunluğundaki uzvunu döndürerek 5x10 metrelik çalışma alanındaki nesneye erişiyor. Çalışma alanı robotun başlangıcından 5 metre sonra başlıyor; nesnenin yeri alanın başından x, yerden y uzaklıktadır.

Herhangi bir (x, y) noktası için uzvun döndürüleceği açıyı ve yatay hareket miktarını hesaplayan, bu işlemi 3 kere tekrarlayan C kodunu yazınız.

Öneri: önce y''ye göre açıyı, sonra yatay hareketi (x − uzvun yatay bileşeni + 5) hesaplayınız.', '{}', '{}', 'sin(açı) = y/5, yatay bileşen 5·cos(açı).

```
#include <stdio.h>
#include <math.h>
#define PI 3.14159265
#define UZUV 5.0

int main()
{
    double x, y, aci, yatay;
    int i;
    for (i = 1; i <= 3; i++) {
        printf("%d. nesnenin x ve y degeri: ", i);
        scanf("%lf %lf", &x, &y);
        if (x < 0 || x > 10 || y < 0 || y > 5) {
            printf("Nesne calisma alaninin disinda\\n");
            continue;
        }
        aci = asin(y / UZUV);                    // radyan
        yatay = x - UZUV * cos(aci) + 5;
        printf("Aci: %.2f derece, yatay hareket: %.2f m\\n", aci * 180 / PI, yatay);
    }
    return 0;
}
```

Örnek: x = 4, y = 3 için açı 36.87°, yatay hareket 4 − 4 + 5 = 5 m.', 3, 'Bütünleme, 31.01.2025, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-yarisma', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'İki yarışmacı sırayla atış yapıyor. Atış değerleri 0-360 arasında rastgele üretiliyor. Birinci yarışmacı sayının derece cinsinden sinüsü, ikinci yarışmacı kosinüsü kadar puan alıyor. 5 tur sonunda en çok puanı olan kazanıyor; herhangi bir atıştan sonra aradaki fark 3 olursa yarış o anda bitiyor.

Her atıştan sonra puanları ("1. Atış sonucu birinci yarışmacı puanı ..., ikinci yarışmacı puanı ..."), sonunda kazananı yazdıran C programını yazınız.', '{}', '{}', 'Puanlar ondalıklı olduğu için fark tam 3 olmaz; "3 ya da daha fazla" diye denetlenir. `fabs` math.h''tedir.

```
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double p1 = 0, p2 = 0;
    int atis;
    srand(time(NULL));
    for (atis = 1; atis <= 10; atis++) {        // 5 tur x 2 yarismaci
        double r = (rand() % 361) * PI / 180;
        if (atis % 2 == 1)
            p1 += sin(r);
        else
            p2 += cos(r);
        printf("%d. Atis sonucu birinci yarismaci puani %.2f, ikinci yarismaci puani %.2f\\n", atis, p1, p2);
        if (fabs(p1 - p2) >= 3)
            break;
    }
    if (p1 > p2)
        printf("Kazanan birinci yarismacidir\\n");
    else if (p2 > p1)
        printf("Kazanan ikinci yarismacidir\\n");
    else
        printf("Berabere\\n");
    return 0;
}
```

', 3, 'Final, 09.01.2026, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-zengin-fonksiyon', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Aşağıdaki kodu, işaretli kısımları yapan **iki fonksiyonla** tekrar yazınız.

```
#include <stdio.h>
int main() {
    int n, i, toplam = 0;
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);
    //fonksiyon 1 baslangic: pozitif bolenleri bul (kendisi haric)
    for (i = 1; i <= n / 2; i++) {
        if (n % i == 0) {
            toplam += i;
        }
    }   //fonksiyon 1 bitis
    //fonksiyon 2 baslangic
    if (toplam > n) {
        printf("%d bir ZENGIN sayidir.\\n", n);
    } else {
        printf("%d bir zengin sayi DEGILDIR.\\n", n);
    }  //fonksiyon 2 bitis
    return 0; }
```

', '{}', '{}', 'Birinci fonksiyon toplamı döndürür; ikincisi yalnızca yazdırdığı için void''dir.

```
#include <stdio.h>

int bolenToplami(int n);
void sonucYaz(int n, int toplam);

int main() {
    int n;
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);
    sonucYaz(n, bolenToplami(n));
    return 0;
}

int bolenToplami(int n) {
    int i, toplam = 0;
    for (i = 1; i <= n / 2; i++)
        if (n % i == 0)
            toplam += i;
    return toplam;
}

void sonucYaz(int n, int toplam) {
    if (toplam > n)
        printf("%d bir ZENGIN sayidir.\\n", n);
    else
        printf("%d bir zengin sayi DEGILDIR.\\n", n);
}
```

', 2, 'Final, 09.01.2026, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-hesap-makinesi', 'programlama', 'pr-u7', 7, 'yaz', 'original', 'Aşağıdaki program iki sayı ve yapılacak işlemi alıp sonucu hesaplıyor. Sayıları ve işlem türünü parametre olarak alan ve sonucu döndüren **tek bir fonksiyon** tanımlayarak programın tamamını yeniden yazınız.

```
#include <stdio.h>
int main() {
    float x, y, sonuc;
    char islem;
    printf("Iki sayi giriniz: ");
    scanf("%f %f", &x, &y);
    printf("Islem giriniz (+ - *): ");
    scanf(" %c", &islem);
    if (islem == ''+'') {
        sonuc = x + y;
        printf("Sonuc = %.2f\\n", sonuc);
    }
    else if (islem == ''-'') {
        sonuc = x - y;
        printf("Sonuc = %.2f\\n", sonuc);
    }
    else if (islem == ''*'') {
        sonuc = x * y;
        printf("Sonuc = %.2f\\n", sonuc);
    }
    return 0;}
```

', '{}', '{}', 'Yazdırma satırı artık bir kez yazılır.

```
#include <stdio.h>

float hesapla(float x, float y, char islem);

int main() {
    float x, y;
    char islem;
    printf("Iki sayi giriniz: ");
    scanf("%f %f", &x, &y);
    printf("Islem giriniz (+ - *): ");
    scanf(" %c", &islem);
    printf("Sonuc = %.2f\\n", hesapla(x, y, islem));
    return 0;
}

float hesapla(float x, float y, char islem) {
    if (islem == ''+'') return x + y;
    if (islem == ''-'') return x - y;
    if (islem == ''*'') return x * y;
    return 0;
}
```

Özgün program tanımadığı bir işlemde hiçbir şey yazmaz, bu sürüm 0.00 yazar. İstenirse main''de işlem önce denetlenebilir.', 2, 'Bütünleme, 2025-2026, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-robot-hareket', 'programlama', 'pr-u7', 7, 'yaz', 'original', '(0, 0) noktasındaki bir robot en fazla 5 hareket yapıyor. Her harekette gidilecek uzaklık d 0-10 metre, x ekseniyle yapılan açı θ 0-90 derece aralığında rastgele üretiliyor.

Her hareketten sonra x ve y yönündeki yer değiştirmeleri yazdırınız. Robot merkezden 25 metre uzaklaşmışsa durdurunuz. Sonunda son konumu yazdırınız.

Örnek çıktı: "Uzaklik = 8.57 m, Aci = 86.69 derece, dx = 0.50 m, dy = 8.56 m, Yeni konum: (9.23, 23.16)"', '{}', '{}', 'Örnekteki değerler ondalıklı olduğu için rand() sonucu RAND_MAX''e bölünüp aralıkla çarpılır.

```
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double x = 0, y = 0;
    int i;
    srand(time(NULL));
    for (i = 1; i <= 5; i++) {
        double d = 10.0 * rand() / RAND_MAX;
        double aci = 90.0 * rand() / RAND_MAX;
        double dx = d * cos(aci * PI / 180);
        double dy = d * sin(aci * PI / 180);
        x += dx;
        y += dy;
        printf("%d. hareket:\\n", i);
        printf("  Uzaklik = %.2f m, Aci = %.2f derece\\n", d, aci);
        printf("  dx = %.2f m, dy = %.2f m\\n", dx, dy);
        printf("  Yeni konum: (%.2f, %.2f)\\n", x, y);
        if (sqrt(x * x + y * y) >= 25)
            break;
    }
    printf("Robotun son konumu: (%.2f, %.2f)\\n", x, y);
    return 0;
}
```

', 3, 'Bütünleme, 2025-2026, soru 5', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-prototip', 'programlama', 'pr-u7', 7, 'mcq', 'derived', 'İki float alıp float döndüren `ortalama` fonksiyonunun prototipi hangisidir?', '{"choices":["`float ortalama(float a, float b);`","`ortalama(float a, float b);`","`void ortalama(float a, float b);`","`float ortalama[float a, float b];`"]}', '{"index":0}', 'Prototip: dönüş tipi, ad, parantez içinde parametreler ve sonunda noktalı virgül.', 1, '7. ünite, Prototip, tanım ve çağrı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-void', 'programlama', 'pr-u7', 7, 'tf', 'derived', 'Dönüş tipi void olan bir fonksiyon çağırana değer döndürmez.', '{}', '{"value":true}', 'void fonksiyon iş yapar (ör. ekrana yazar) ama değer vermez; `x = f();` biçiminde kullanılamaz.', 1, '7. ünite, Prototip, tanım ve çağrı', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-kopya', 'programlama', 'pr-u7', 7, 'num', 'derived', 'Kodun çıktısı kaçtır?

```
void arttir(int x) { x = x + 10; }

int main() {
    int x = 5;
    arttir(x);
    printf("%d", x);
    return 0;
}
```

', '{"blanks":1}', '{"blanks":[["5±0"]]}', 'C''de parametreler kopyalanır; fonksiyon kendi x''ini değiştirir, main''deki x aynı kalır. Değişmesi için adresi (`&x`) gönderilmelidir.', 2, '7. ünite, Parametre, dönüş değeri ve kapsam', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-return-izle', 'programlama', 'pr-u7', 7, 'num', 'derived', '`f(f(3))` kaçtır?

```
int f(int n) {
    if (n % 2 == 0)
        return n / 2;
    return 3 * n + 1;
}
```

', '{"blanks":1}', '{"blanks":[["5±0"]]}', 'f(3) = 10 (tek). f(10) = 5 (çift). Fonksiyonda iki return var, her çağrıda biri çalışır.', 2, '7. ünite, Parametre, dönüş değeri ve kapsam', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-ozyineleme', 'programlama', 'pr-u7', 7, 'num', 'derived', '`g(5)` kaçtır?

```
int g(int n) {
    if (n <= 1) return 1;
    return n + g(n - 2);
}
```

', '{"blanks":1}', '{"blanks":[["9±0"]]}', 'g(5) = 5 + g(3) = 5 + 3 + g(1) = 5 + 3 + 1 = 9.', 3, '7. ünite, Parametre, dönüş değeri ve kapsam', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-asal', 'programlama', 'pr-u7', 7, 'yaz', 'derived', 'Parametre olarak aldığı tam sayı asalsa 1, değilse 0 döndüren `asalMi` fonksiyonunu ve onu kullanan kısa bir main yazınız.', '{}', '{}', 'Bir bölen bulununca hemen return edilir. 2''den küçükler asal değildir.

```
#include <stdio.h>

int asalMi(int n);

int main() {
    int n;
    printf("Sayi: ");
    scanf("%d", &n);
    printf(asalMi(n) ? "Asal\\n" : "Asal degil\\n");
    return 0;
}

int asalMi(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i <= n / i; i++)
        if (n % i == 0) return 0;
    return 1;
}
```

', 2, '7. ünite, Programı fonksiyonlarla yazma', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-aralik', 'programlama', 'pr-u7', 7, 'mcq', 'derived', '10 ile 90 (ikisi de dahil) arasında rastgele tam sayı üreten ifade hangisidir?', '{"choices":["`10 + rand() % 81`","`rand() % 90`","`10 + rand() % 90`","`10 + rand() % 80`"]}', '{"index":0}', 'Aralıkta 90 − 10 + 1 = 81 sayı var. `rand() % 81` 0-80 verir, 10 eklenince 10-90 olur.', 2, '7. ünite, Rastgele sayı ve math.h', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-radyan', 'programlama', 'pr-u7', 7, 'mcq', 'derived', '30 derecenin sinüsünü doğru hesaplayan ifade hangisidir?', '{"choices":["`sin(30 * PI / 180)`","`sin(30)`","`sin(30 * 180 / PI)`","`sin(PI / 30)`"]}', '{"index":0}', 'math.h''taki sin açıyı radyan olarak bekler; derece π/180 ile çarpılır.', 1, '7. ünite, Rastgele sayı ve math.h', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t7-srand', 'programlama', 'pr-u7', 7, 'mcq', 'derived', '`srand(time(NULL));` satırı yazılmazsa ne olur?', '{"choices":["Her çalışmada aynı sayılar gelir","rand her zaman sıfır verir","Program derlenmez","Sayılar negatif gelir"]}', '{"index":0}', 'rand aynı başlangıç tohumundan hep aynı diziyi üretir; srand tohumu o anki saate göre değiştirir.', 2, '7. ünite, Rastgele sayı ve math.h', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-dinamik', 'programlama', 'pr-u8', 8, 'tf', 'original', 'C''de dinamik bellek ile kullanıcının kontrolünde bellek kullanımı yapılabilir.', '{}', '{"value":true}', 'malloc, calloc ve realloc ile çalışma sırasında bellek ayrılır, free ile geri verilir; ne zaman ve ne kadar ayrılacağına program karar verir.', 1, 'Final, 10.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-uc-mod', 'programlama', 'pr-u8', 8, 'tf', 'original', 'Dosyalarla üç modda işlemler yapılabilir.', '{}', '{"value":true}', 'Temel modlar okuma (`"r"`), yazma (`"w"`) ve eklemedir (`"a"`). Bunların `+` ve `b` ekli çeşitleri de vardır (`"r+"`, `"rb"`).', 1, 'Final, 10.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-r-mod', 'programlama', 'pr-u8', 8, 'tf', 'original', 'Bir .txt dosyası ''r'' modunda açıldığında sadece okuma yapılır.', '{}', '{"value":true}', 'Yazmak için `"w"`, `"a"` ya da `"r+"` gerekir. Dosya yoksa `"r"` ile fopen NULL döner.', 1, 'Final, 09.01.2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-isaretci-int', 'programlama', 'pr-u8', 8, 'tf', 'original', 'İşaretçiler sadece tam sayı türündeki değişkenlere işaret edebilir.', '{}', '{"value":false}', 'Her türün işaretçisi olur: `float *`, `char *`, `struct ogrenci *`, hatta fonksiyon işaretçisi.', 1, 'Bütünleme, 31.01.2025, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-isaretci-artir', 'programlama', 'pr-u8', 8, 'tf', 'original', 'İşaretçilerde ++ operatörü normal sayılardakinden farklı çalışır.', '{}', '{"value":true}', 'Adres 1 değil, gösterdiği türün boyutu kadar artar: `int *p` için `p++` adresi genellikle 4 byte ilerletir, yani bir sonraki elemana geçer.', 2, 'Bütünleme, 2025-2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-hafiza-bir', 'programlama', 'pr-u8', 8, 'tf', 'original', 'C''de bir hafıza bölümü **her zaman** en fazla bir değişken/dizi için ayrılır.', '{}', '{"value":false}', 'union üyeleri aynı bellek bölümünü paylaşır; ayrıca bir işaretçi başka bir değişkenin yerini gösterebilir.', 3, 'Final, 09.01.2026, soru 1', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ptr-25', 'programlama', 'pr-u8', 8, 'num', 'original', 'Programın sonunda dizinin yeni hali ne olarak yazılır? Köşeli parantezle, boşlukla ayırarak yaz.

```
int numbers[5] = {1, 2, 3, 4, 5};
int i;
int *ptr = numbers;

for (i = 0; i < 5; i++) {
    *(ptr + i) = *(ptr - i + 4) * 2;
}

for (i = 0; i < 5; i++) {
    printf("%d ", *(ptr + i));
}
```

', '{"blanks":1}', '{"blanks":[["[10 8 6 16 20]"]]}', 'Her eleman, karşısındaki elemanın 2 katı olur; ama dizi yerinde değiştiği için sonraki adımlar yeni değerleri okur.

- i = 0: 5·2 = 10
- i = 1: 4·2 = 8
- i = 2: 3·2 = 6
- i = 3: numbers[1] artık 8, 8·2 = 16
- i = 4: numbers[0] artık 10, 10·2 = 20', 3, 'Final, 10.01.2025, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ptr-b25', 'programlama', 'pr-u8', 8, 'num', 'original', 'Programın çıktısı ne olur? İki satırı köşeli parantezle, boşlukla ayırarak yaz.

```
int numbers[5] = {1, 3, 5, 7, 11};
int i, j, k, *ptr2, *ptr3;
int *ptr = numbers;
j = 3; k = 5;
numbers[1]=j; numbers[2]=k;
ptr2 = &j; ptr3 = &k;
*ptr3 = *ptr2;
numbers[4]=j; numbers[3]=k++;
for (i = 0; i < 5; i++)
    printf("%d ", *(ptr + i));      // Orijinal dizi
for (i = 0; i < 5; i++)
    *(ptr + i) = *(ptr + i) + (*(ptr + (4 - i)) % 3);
for (i = 0; i < 5; i++)
    printf("%d ", *(ptr + i));      // Guncellenmis dizi
```

Boşluk 1: Orijinal dizi, Boşluk 2: Güncellenmiş dizi', '{"blanks":2}', '{"blanks":[["[1 3 5 3 3]"],["[1 3 7 3 4]"]]}', '`*ptr3 = *ptr2` ile k = 3 olur. numbers[4] = 3; `k++` önce eski değeri verdiği için numbers[3] = 3. Dizi: 1 3 5 3 3.

Güncelleme:
- i = 0: 1 + 3 % 3 = 1
- i = 1: 3 + 3 % 3 = 3
- i = 2: 5 + 5 % 3 = 7
- i = 3: 3 + 3 % 3 = 3
- i = 4: 3 + 1 % 3 = 4', 3, 'Bütünleme, 31.01.2025, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ptr-26', 'programlama', 'pr-u8', 8, 'num', 'original', 'Programın sonunda dizinin yeni hali ne olarak yazılır? Köşeli parantezle, boşlukla ayırarak yaz.

```
int arr[5] = {3, 6, 9, 12, 15};
int i;
int *p = arr;
for (i = 0; i < 5; i++) {
    if (*(p + i) > *(p + 4 - i)) {
        *(p + i) = *(p + i) - *(p + 4 - i) + 1;
    } else {
        *(p + i) = *(p + 4 - i) - *(p + i) - 1;
    }
}
for (i = 0; i < 5; i++)
    printf("%d ", *(p + i));
```

', '{"blanks":1}', '{"blanks":[["[11 5 -1 8 5]"]]}', '- i = 0: 3 > 15 yanlış, 15 − 3 − 1 = 11
- i = 1: 6 > 12 yanlış, 12 − 6 − 1 = 5
- i = 2: 9 > 9 yanlış, 9 − 9 − 1 = −1
- i = 3: 12 > 5 (yeni değer) doğru, 12 − 5 + 1 = 8
- i = 4: 15 > 11 doğru, 15 − 11 + 1 = 5', 3, 'Final, 09.01.2026, soru 3', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-c-ptr-b26', 'programlama', 'pr-u8', 8, 'num', 'original', 'Program çalıştırıldığında değişkenlerin değeri ne olur?

```
int a = 2, b = 5, c = 3, d = 0, e = 1, i, dizi[3]={2, 4, 5};
int *p1 = &a;
int *p2 = &b;
int *p3 = dizi;
for (i = 0; i < 3; i++) {
    (*p1) += i;
    (*p2) -= 1;
    if (a % 2 == 0)
        c += *p2;
    else {
        d += *p1;
    }
    e = a + b;
    *p3 = dizi[i] + i;
    p3++;
}
```

Boşluk 1: a, Boşluk 2: b, Boşluk 3: c, Boşluk 4: d, Boşluk 5: e, Boşluk 6: dizi (köşeli parantezle), Boşluk 7: i', '{"blanks":7}', '{"blanks":[["5±0"],["2±0"],["7±0"],["8±0"],["7±0"],["[2 5 7]"],["3±0"]]}', 'p1 a''yı, p2 b''yi gösterir.

- i = 0: a = 2, b = 4; a çift, c = 7; e = 6; dizi[0] = 2
- i = 1: a = 3, b = 3; a tek, d = 3; e = 6; dizi[1] = 5
- i = 2: a = 5, b = 2; a tek, d = 8; e = 7; dizi[2] = 7

Döngü i = 3 olunca biter.', 3, 'Bütünleme, 2025-2026, soru 4', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-adres-deger', 'programlama', 'pr-u8', 8, 'mcq', 'derived', '`int x = 5, *p = &x;` iken x''in değerini 9 yapan satır hangisidir?', '{"choices":["`*p = 9;`","`p = 9;`","`&p = 9;`","`p = &9;`"]}', '{"index":0}', '`p` adrestir, `*p` o adresteki değerdir. `*p = 9`, x''e 9 yazar.', 1, '8. ünite, İşaretçi, adres ve değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-takas', 'programlama', 'pr-u8', 8, 'yaz', 'derived', 'İki int değişkenin değerlerini yer değiştiren `takas` fonksiyonunu ve main''den çağrısını yazınız.', '{}', '{}', 'Parametreler kopyalandığı için adresler gönderilir.

```
#include <stdio.h>

void takas(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 3, y = 8;
    takas(&x, &y);
    printf("%d %d\\n", x, y);   // 8 3
    return 0;
}
```

', 2, '8. ünite, İşaretçi, adres ve değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-iki-isaretci', 'programlama', 'pr-u8', 8, 'num', 'derived', 'Kodun sonunda değerler kaç olur?

```
int a = 4, b = 7;
int *p = &a, *q = &b;
*p = *q;
q = p;
*q = 1;
```

Boşluk 1: a, Boşluk 2: b', '{"blanks":2}', '{"blanks":[["1±0"],["7±0"]]}', '`*p = *q` ile a = 7. `q = p` ile q da a''yı gösterir; `*q = 1` a''yı 1 yapar. b değişmez.', 2, '8. ünite, İşaretçi, adres ve değer', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-esdeger', 'programlama', 'pr-u8', 8, 'mcq', 'derived', '`int a[5], *p = a;` iken `a[3]` ile aynı elemanı veren ifade hangisidir?', '{"choices":["`*(p + 3)`","`*p + 3`","`p + 3`","`&p[3]`"]}', '{"index":0}', '`*p + 3` ise a[0]''ın değerine 3 ekler; `p + 3` ve `&p[3]` adrestir.', 1, '8. ünite, İşaretçi aritmetiği ve diziler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-artir-oku', 'programlama', 'pr-u8', 8, 'num', 'derived', 'Kodun sonunda değerler kaçtır?

```
int a[4] = {10, 20, 30, 40};
int *p = a, x, y;
x = *p++;
y = *++p;
```

Boşluk 1: x, Boşluk 2: y', '{"blanks":2}', '{"blanks":[["10±0"],["30±0"]]}', '`*p++` önce a[0]''ı verir, sonra p a[1]''e geçer. `*++p` önce a[2]''ye ilerler, sonra okur: 30.', 3, '8. ünite, İşaretçi aritmetiği ve diziler', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-malloc', 'programlama', 'pr-u8', 8, 'mcq', 'derived', 'n elemanlı bir int dizisi için dinamik bellek ayıran satır hangisidir?', '{"choices":["`p = malloc(n * sizeof(int));`","`p = malloc(int, n);`","`p = free(n * sizeof(int));`","`int p[n] = malloc();`"]}', '{"index":0}', 'malloc byte sayısı ister. Ayrılamazsa NULL döner; iş bitince `free(p);` çağrılır.', 2, '8. ünite, Dinamik bellek, struct ve union', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-sizinti', 'programlama', 'pr-u8', 8, 'mcq', 'derived', 'malloc ile ayrılan bellek free ile geri verilmezse ne oluşur?', '{"choices":["Bellek sızıntısı","Sözdizimi hatası","Dosya hatası","Sıfıra bölme"]}', '{"index":0}', 'Program sürdükçe kullanılmayan bellek birikir (memory leak).', 1, '8. ünite, Dinamik bellek, struct ve union', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-w-mod', 'programlama', 'pr-u8', 8, 'mcq', 'derived', 'İçinde veri olan bir dosya `fopen("veri.txt", "w")` ile açılırsa ne olur?', '{"choices":["Eski içerik silinir","Yazılanlar sona eklenir","Dosya yalnızca okunur","fopen her zaman NULL döner"]}', '{"index":0}', '`"w"` dosyayı sıfırdan yazar. Sona eklemek için `"a"` kullanılır.', 2, '8. ünite, Dosya işlemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;
INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('pr-t8-null', 'programlama', 'pr-u8', 8, 'mcq', 'derived', 'Dosya açıldıktan hemen sonra hangi denetim yapılmalıdır?', '{"choices":["İşaretçinin NULL olup olmadığı","Dosyanın kaç satır olduğu","Dosya adının uzunluğu","Dosyanın kapatılıp kapatılmadığı"]}', '{"index":0}', 'fopen başarısızsa NULL döner; denetlenmeden okunursa program çöker. İş bitince `fclose` ile kapatılır.', 2, '8. ünite, Dosya işlemleri', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u1-algoritma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-sozde';
UPDATE questions SET kavram = 'u1-derleme', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-derleyici';
UPDATE questions SET kavram = 'u1-algoritma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-zorlastirma';
UPDATE questions SET kavram = 'u1-algoritma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-buyuk-algoritma';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ortanca';
UPDATE questions SET kavram = 'u1-algoritma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-algoritma';
UPDATE questions SET kavram = 'u1-algoritma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-adim-izle';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-karar';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-giris-sekil';
UPDATE questions SET kavram = 'u1-akis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-islem-sekil';
UPDATE questions SET kavram = 'u1-derleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-hata-turu';
UPDATE questions SET kavram = 'u1-derleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t1-noktali-virgul';
UPDATE questions SET kavram = 'u2-isim', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-isim24';
UPDATE questions SET kavram = 'u2-isim', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-isim25';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-int4';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-char8';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-char-sadece';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ondalik';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-tanim';
UPDATE questions SET kavram = 'u2-hata', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-kure-hata';
UPDATE questions SET kavram = 'u2-hata', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-daire-hata';
UPDATE questions SET kavram = 'u2-isim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-gecerli';
UPDATE questions SET kavram = 'u2-isim', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-buyuk-kucuk';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-gb';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-int-atama';
UPDATE questions SET kavram = 'u2-tip', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-char-toplam';
UPDATE questions SET kavram = 'u2-giris-cikis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-ampersand';
UPDATE questions SET kavram = 'u2-giris-cikis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-ondalik-yaz';
UPDATE questions SET kavram = 'u2-giris-cikis', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-bosluk-c';
UPDATE questions SET kavram = 'u2-hata', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t2-hata-satir';
UPDATE questions SET kavram = 'u3-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-sonuc-a';
UPDATE questions SET kavram = 'u3-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-sonuc-b';
UPDATE questions SET kavram = 'u3-mantiksal', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-zincir';
UPDATE questions SET kavram = 'u3-aritmetik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-oncelik';
UPDATE questions SET kavram = 'u3-aritmetik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-donusum';
UPDATE questions SET kavram = 'u3-tamsayi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-bolme-mod';
UPDATE questions SET kavram = 'u3-tamsayi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-son-basamak';
UPDATE questions SET kavram = 'u3-tamsayi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-uc-uzeri';
UPDATE questions SET kavram = 'u3-artirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-on-son';
UPDATE questions SET kavram = 'u3-artirma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-bilesik';
UPDATE questions SET kavram = 'u3-mantiksal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-ve-veya';
UPDATE questions SET kavram = 'u3-mantiksal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-kisa-devre';
UPDATE questions SET kavram = 'u3-mantiksal', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t3-esittir';
UPDATE questions SET kavram = 'u4-if', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-dogru-yanlis';
UPDATE questions SET kavram = 'u4-uclu', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-uclu';
UPDATE questions SET kavram = 'u4-if', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-asil-else';
UPDATE questions SET kavram = 'u4-if', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-erisilmez';
UPDATE questions SET kavram = 'u4-if', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-not';
UPDATE questions SET kavram = 'u4-if', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-buyuk';
UPDATE questions SET kavram = 'u4-uclu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-mutlak';
UPDATE questions SET kavram = 'u4-uclu', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-cift-tek';
UPDATE questions SET kavram = 'u4-switch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-switch-dusme';
UPDATE questions SET kavram = 'u4-switch', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t4-switch-tip';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-adim-2';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-adim-10';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-islem-sonucu';
UPDATE questions SET kavram = 'u5-yazma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-zengin';
UPDATE questions SET kavram = 'u5-yazma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-basamak';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-toplam';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-ic-ice';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-basamak-toplam';
UPDATE questions SET kavram = 'u5-izleme', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-son-deger';
UPDATE questions SET kavram = 'u5-tur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-do-while';
UPDATE questions SET kavram = 'u5-tur', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-do-izle';
UPDATE questions SET kavram = 'u5-kontrol', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-continue';
UPDATE questions SET kavram = 'u5-kontrol', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-sonsuz';
UPDATE questions SET kavram = 'u5-yazma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t5-faktoriyel';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-birlestir-1';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-birlestir-2';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-sesli';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ortak';
UPDATE questions SET kavram = 'u6-sirala', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-kelime-sirala';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-son-eleman';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-kaydir';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-eksik-ilk';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-strlen-boyut';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-karsilastir';
UPDATE questions SET kavram = 'u6-string', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-strcspn';
UPDATE questions SET kavram = 'u6-sirala', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-ilk-gecis';
UPDATE questions SET kavram = 'u6-sirala', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t6-en-buyuk';
UPDATE questions SET kavram = 'u7-deger', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-tek-return';
UPDATE questions SET kavram = 'u7-parca', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-kutuphane';
UPDATE questions SET kavram = 'u7-parca', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-parcalar';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-top';
UPDATE questions SET kavram = 'u7-yazma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-not-fonksiyon';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-robot-kol';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-yarisma';
UPDATE questions SET kavram = 'u7-yazma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-zengin-fonksiyon';
UPDATE questions SET kavram = 'u7-yazma', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-hesap-makinesi';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-robot-hareket';
UPDATE questions SET kavram = 'u7-parca', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-prototip';
UPDATE questions SET kavram = 'u7-parca', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-void';
UPDATE questions SET kavram = 'u7-deger', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-kopya';
UPDATE questions SET kavram = 'u7-deger', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-return-izle';
UPDATE questions SET kavram = 'u7-deger', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-ozyineleme';
UPDATE questions SET kavram = 'u7-yazma', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-asal';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-aralik';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-radyan';
UPDATE questions SET kavram = 'u7-rastgele', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t7-srand';
UPDATE questions SET kavram = 'u8-bellek', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-dinamik';
UPDATE questions SET kavram = 'u8-dosya', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-uc-mod';
UPDATE questions SET kavram = 'u8-dosya', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-r-mod';
UPDATE questions SET kavram = 'u8-isaretci', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-isaretci-int';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-isaretci-artir';
UPDATE questions SET kavram = 'u8-bellek', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-hafiza-bir';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ptr-25';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ptr-b25';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ptr-26';
UPDATE questions SET kavram = 'u8-isaretci', yedek = 0, etiketler = 'cikmis' WHERE id = 'pr-c-ptr-b26';
UPDATE questions SET kavram = 'u8-isaretci', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-adres-deger';
UPDATE questions SET kavram = 'u8-isaretci', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-takas';
UPDATE questions SET kavram = 'u8-isaretci', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-iki-isaretci';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-esdeger';
UPDATE questions SET kavram = 'u8-aritmetik', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-artir-oku';
UPDATE questions SET kavram = 'u8-bellek', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-malloc';
UPDATE questions SET kavram = 'u8-bellek', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-sizinti';
UPDATE questions SET kavram = 'u8-dosya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-w-mod';
UPDATE questions SET kavram = 'u8-dosya', yedek = 0, etiketler = 'turetilmis' WHERE id = 'pr-t8-null';
