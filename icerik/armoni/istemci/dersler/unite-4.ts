import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  baslik: "Yakın ve Açık Yapı",
  ozet: "Bir akorun dört sese dağılışını gör: yakın ve açık yapı, komşu sesler arasındaki en büyük uzaklık ve soprano ile bas verilince alto ile tenoru doldurma.",
  bolumler: [
    {
      baslik: "Yakın yapı ve açık yapı",
      metin: md(`
Aynı akor dört sese çok farklı biçimlerde dağıtılabilir. Kostka & Payne dağılışı **soprano ile tenor arasındaki uzaklığa** göre ikiye ayırır:

- **Yakın yapı** (close structure): soprano ile tenor arası **bir oktavdan az**. Üst üç ses sıkı durur; alto ile tenor arasına akorun başka bir notası sığmaz.
- **Açık yapı** (open structure): soprano ile tenor arası **bir oktav ya da daha fazla**. Üst seslerin arasında boşluk kalır.

Bas yapıyı belirlemez; tenorla bas arası ne olursa olsun yapıya bakılırken soprano ile tenor karşılaştırılır.

[[G-H4-01]]

Koral yazımında iki yapı da kullanılır ve bir parça içinde birinden ötekine geçilir; kitapta "Old One Hundredth" ilahisinin dört sesli yazımı (Örnek 5-8) yakın, açık ve yeniden yakın yapı bölümlerini işaretleyerek bunu gösterir.

> **Dikkat:** Soprano ile tenor arası tam bir oktavsa akor açık yapıdadır. "Oktavdan az" demek, oktavın kendisini dışarıda bırakır.

Sanal Lab'daki **Yakın mı, açık mı?** senaryosu rastgele akorlarla bu ayrımı çalıştırır.
`),
      lab: "yapi",
      dene: ["ta-u4-yakin-tanim", "ta-u4-oktav"],
    },
    {
      baslik: "Komşu sesler arası mesafe",
      metin: md(`
Yapıdan bağımsız bir kural daha var: **soprano ile alto** arası ve **alto ile tenor** arası en çok **bir oktav** olabilir. Tenor ile bas arası serbesttir; bas genellikle tenordan uzak durur ve en geniş aralığı o bırakır.

Bu kural, kilise korolarından gelen dolgun tınının dengesini korur: üst üç ses arasında oktavdan büyük bir boşluk açılınca akor ortasından delinmiş gibi duyulur.

[[G-H4-02]]

Kitabın alıştırmalarında (5. bölüm) beş akorlu bir dizi verilip her birinin yakın mı açık mı olduğu, ya da hangisinde komşu sesler arasının fazla açıldığı sorulur. Önce bu mesafe kuralını kontrol et; ancak mesafeler doğruysa yapıyı adlandır.
`),
      dene: ["ta-u4-serbest-cift"],
    },
    {
      baslik: "Soprano ve bas verilince alto ve tenor",
      metin: md(`
Sınavlarda en sık gelen yazım sorusu: ton, roman rakamı, soprano ve bas verilir; alto ile tenoru sen yazarsın, çoğu zaman istenen yapıda. Adımlar:

1. Akorun notalarını çıkar. Sol majörde IV: Do-Mi-Sol.
2. Soprano ile basın hangi üyeleri aldığına bak. Kök durumundaki bir üçlüde kök iki kez yazılır (**kök katlama**), üçlü mutlaka bulunur.
3. Eksik kalan üyeleri alto ile tenora ver.
4. Yapıyı seç: yakın yapı istendiyse tenoru sopranonun bir oktav altından yukarıda, alto ile tenoru sopranonun hemen altında topla; açık yapı istendiyse üst sesleri birer akor notası aralıkla aç.
5. Kontrol et: sesler aralıkta mı, sıralı mı, komşu üst sesler arası oktavı geçiyor mu, yeden iki kez yazıldı mı?

Sol majörde IV, soprano Mi5 ve bas Do3 verilmiş olsun. Mi üçlü, Do kök; eksik olan Sol (beşli) ve ikinci Do. Yakın yapıda alto Do5, tenor Sol4; açık yapıda alto Sol4, tenor Do4 olur:

[[G-H4-03]]

Şimdi sen dene: Re minörde iv, soprano Si bemol4, bas Sol2. iv akoru Sol-Si bemol-Re; Si bemol sopranoda, Sol basta. Alto ile tenora Re ve ikinci Sol düşer.

[[G-H4-04]]

> **Dikkat:** Minör tonda V akorunun üçlüsü yedendir (Si minörde La diyez). Yeden hiçbir zaman iki kez yazılmaz.

Sanal Lab'daki **Alto ve tenoru doldur** senaryosunda bu soru türünü on hazır ve sınırsız rastgele örnekle çözebilir, yazdığını anında denetletip örnek çözümlerle karşılaştırabilirsin.
`),
      lab: "alto-tenor",
      dene: ["ta-u4-kok-katla"],
    },
  ],
  test: ["ta-u4-hangisi-acik", "ta-u4-mi-acik", "ta-u4-c-hatali", "ta-u4-mesafe-neden", "ta-u4-bb-eksik", "ta-u4-si-yeden", "ta-u4-la-dogru"],
};
