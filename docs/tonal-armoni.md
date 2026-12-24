# Tonal Armoni pratiği: inceleme ve ekleme akışı

Batı müziği nazariyatı dersi (Kostka, Payne & Almén, *Tonal Harmony*) için `/armoni` pratiği. Kaynak olarak gelen 65 ekran görüntüsünün 16'sı incelendi; hepsi 4. bölümün sonu ile 5. bölümden (ses yürütme ilkeleri).

## Ekran görüntülerinin konu haritası

| Görüntü | Konu | Pratikteki karşılığı |
|---|---|---|
| G, B♭, d melodileri; "Compose simple melodies" (D, e, F dizileri) | Akor dizisine melodi yazma | 2. ünite, **Akor dizisine melodi yaz** senaryosu |
| g minör koral, analiz boşlukları | Roman rakamıyla analiz | 1. ünite, **Roman rakamıyla analiz** (koral + hızlı tanı) |
| Geçişme / örtüşme ("no, unless parts cross"), Örnek 5-9, 5-10, 5-11 | Ses aralıkları, geçişme, örtüşme | 3. ünite, **Ses aralığı ve geçişme dedektifi** |
| a-e dizilişleri, Örnek 5-8 (close/open), F majör 3/4 koral | Yakın-açık yapı, komşu ses mesafesi | 4. ünite, **Yakın mı, açık mı?** |
| S-B verilmiş, A-T doldurma (F: vi, e: iv, A: ii, g: VI) | Alto ve tenoru doldurma | 4. ünite, **Alto ve tenoru doldur** (10 hazır + rastgele) |
| Örnek 5-13 (static, oblique, contrary, similar, parallel) | Hareket türleri | 5. ünite, **Hareket türü** |
| Örnek 5-14, 5-15, 5-16, 5-17 | Paralel, zıt ve gizli 5'li/8'li; kusur sayılmayanlar | 5. ünite, **Paralel avı** ve **Ses yürütme tezgahı** |

Kitabın nota görselleri ve alıştırma pasajları kopyalanmadı; her örnek `icerik/armoni/pasajlar.ts`'te kendi yazdığımız eşdeğer pasajlarla yeniden yazıldı, yalnızca bölüm/örnek numarasına atıf yapıldı.

## Soru ve senaryo türleri

- **Tanıma:** roman rakamı, çevrim, hareket türü, yakın/açık yapı (çoktan seçmeli, notalı).
- **Hata bulma:** aralık dışı ses, geçişme, örtüşme, paralel/zıt/gizli 5'li-8'li, eksik üçlü, yeden katlama.
- **Doldurma ve yazma:** alto-tenor doldurma, melodi yazma, serbest dört sesli yazım (Sanal Lab, porteye tıklayarak).
- **Analiz:** koral boşluklarına roman rakamı (Sanal Lab).

Bütün kurallar `src/armoni/denetim.ts`'te; şekillerin ne gösterdiği (`beklenen`) ve senaryoların çözülebilirliği `icerik/armoni/armoni.test.ts`'te bu denetimle sınanır.

## Kalan 49 görüntüyü ekleme akışı

1. Görüntüleri bir kerede değil bölüm bölüm gönder (ör. "6. bölüm, 12 görüntü"). Her görüntü için konu, soru türü ve örnek numarası çıkarılır.
2. Yeni bölüm yeni bir ünite olur (`meta.ts` `uniteler`, `kavramlar`); ünite içinde kavram başına en az bir soru.
3. Her örnek için `pasajlar.ts`'e kendi pasajımız ve `beklenen` alanı yazılır; kural gerekiyorsa (ör. 6. bölümün katlama ayrıntıları, 7. bölümün dizi kuralları) önce `denetim.ts`'e kural ve testi eklenir.
4. Sorular `sorular/unite-N.ts`'e, ders `istemci/dersler/unite-N.ts`'e, senaryo verisi `istemci/senaryolar.ts`'e eklenir.
5. `npm run sorular:sql -- armoni migrations/NNNN_armoni_uniteN.sql` ve gerekirse `armoni:current_week` ayarını yükselten küçük bir migration.
6. `npm run denetle`.
