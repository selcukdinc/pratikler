import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  baslik: "Diyatonik Akorlar ve Roman Rakamları",
  ozet: "Bir tonun her basamağına kurulan üçlüleri, roman rakamıyla yazılışlarını, minör tonda yedenin rolünü, çevrim rakamlarını ve dört sesli bir pasajı adım adım analiz etmeyi gör.",
  bolumler: [
    {
      baslik: "Basamaklar ve roman rakamları",
      metin: md(`
Bir majör dizinin her notasının üstüne, yine o dizinin notalarıyla bir üçlü kurabilirsin: basamağın kendisi (kök), bir üçlü yukarısı ve bir beşli yukarısı. Bu akorlara tonun **diyatonik** akorları denir. Analizde her akor, kökünün dizideki basamağını gösteren bir **roman rakamıyla** yazılır.

Roman rakamı yalnız basamağı değil akorun türünü de söyler:

- **Büyük harf** (I, IV, V): majör üçlü. Kökle üçlü arası büyük 3'lü.
- **Küçük harf** (ii, iii, vi): minör üçlü. Kökle üçlü arası küçük 3'lü.
- **Küçük harf ve °** (vii°): eksik üçlü. Küçük 3'lü ve eksik 5'li.
- **Büyük harf ve +** (III+): artık üçlü. Büyük 3'lü ve artık 5'li.

Majör tonda sıra hep aynıdır: **I ii iii IV V vi vii°**. Üç majör (I, IV, V), üç minör (ii, iii, vi) ve bir eksik üçlü (vii°).

[[G-H1-01]]

Basamakların adları da analizde sık geçer: 1 tonik, 2 üst tonik, 3 medyant, 4 alt dominant, 5 dominant, 6 alt medyant, 7 yeden (majörde toniğin yarım ses altındaki nota).

> **Dikkat:** Analizde tonu her zaman başa yaz: "D: ii" ile "C: ii" farklı akorlardır. Büyük harfli ton (D:) majör, küçük harfli ton (d:) minördür.
`),
      dene: ["ta-u1-buyuk-harf"],
    },
    {
      baslik: "Minör tonda akorlar: yeden",
      metin: md(`
Doğal minör dizide 7. basamak toniğin **tam ses** altındadır. Bu yüzden doğal minörde v minör olur ve toniğe güçlü bir çekim yaratmaz. Tonal müzikte bu sorun 7. basamağı yarım ses yükselterek çözülür: yükseltilmiş 7. basamağa **yeden** denir.

Yeden yalnız iki akoru değiştirir:

- **V**: 5. basamağın üçlüsü yükselir, akor majör olur. La minörde Mi-Sol diyez-Si.
- **vii°**: kök yükselir, akor eksik olur. La minörde Sol diyez-Si-Re.

III ve VI ise doğal minörden kurulur (La minörde Do-Mi-Sol ve Fa-La-Do); 7. basamak yükseltilmez. Bu derste minörün diyatonik dizisi şöyledir: **i ii° III iv V VI vii°**.

[[G-H1-02]]

Minör tonda yeden donanımda yazmaz; her geçtiği yerde diyez ya da natürel ile yazılır. Analiz ederken bu değişim işareti ipucudur: Mi minörde Re diyez görüyorsan büyük olasılıkla V ya da vii° akoru vardır.
`),
      dene: ["ta-u1-yeden-neden"],
    },
    {
      baslik: "Çevrimler ve rakamlar",
      metin: md(`
Akorun basında kökten başka bir üye olabilir. Basta hangi üyenin olduğunu roman rakamının yanına yazılan küçük rakamlar söyler. Üçlüler için:

| Basta | Adı | Yazılışı |
|---|---|---|
| kök | kök durumu | I |
| üçlü | birinci çevrim | I6 |
| beşli | ikinci çevrim | I64 |

[[G-H1-03]]

Dört notalı **yedili akorlarda** dört durum vardır: kök durumu **7**, birinci çevrim **65**, ikinci çevrim **43**, üçüncü çevrim (basta yedili) **42** ya da kısaca 2. Bunlar genel bas geleneğinden gelir: rakamlar bastan yukarıdaki aralıkların kısaltmasıdır.

[[G-H1-04]]

> **Dikkat:** Çevrim akorun adını değiştirmez. Sol majörde basta Si olan Sol-Si-Re akoru hâlâ I'dir; yalnızca I6 diye yazılır. Aynı biçimde Fa majörde basta Re (üçlü) olan Si♭-Re-Fa akoru **IV6** diye yazılır.
`),
      dene: ["ta-u1-alti"],
    },
    {
      baslik: "Dört sesli bir pasajı analiz etmek",
      metin: md(`
Dört sesli yazımda bir akorun notaları dört sese dağılmıştır; bazıları iki kez yazılır, sıraları da karışıktır. Analiz için her akorda şu adımları izle:

1. Dört notanın harf adlarını yaz (oktavları önemsiz).
2. Tekrarları at; kalan notaları üçlüler yığını (ör. Re-Fa diyez-La) olacak biçimde diz.
3. Yığının en altındaki nota köktür. Kökün tondaki basamağı roman rakamını verir.
4. Kökle üçlü ve beşli arasındaki aralıklardan türü (büyük harf, küçük harf, °) belirle.
5. Basta hangi üye var bak: kök değilse çevrim rakamını ekle.

Aşağıdaki Re majör koral, kendi yazdığımız kısa bir örnek; altında analizi var. Dinleyip her akoru adımlarla kendin çözmeyi dene, sonra altındaki rakamlarla karşılaştır.

[[G-H1-05]]

Kitaptaki analiz alıştırmalarında (Kostka & Payne, 4. ve 5. bölüm) korallerin altındaki boşluklar tam olarak bu adımlarla doldurulur. Sanal Lab'daki **Roman rakamıyla analiz** senaryosunda farklı tonlarda koraller ve rastgele akorlarla bunu çalışabilirsin.
`),
      lab: "analiz",
      dene: ["ta-u1-analiz-adim"],
    },
  ],
  test: ["ta-u1-majorde-vii", "ta-u1-majorde-minorler", "ta-u1-re-major-akor", "ta-u1-bb-vi", "ta-u1-minor-v", "ta-u1-minor-iii", "ta-u1-re-minor-vii", "ta-u1-fa-iv6", "ta-u1-v65", "ta-u1-42", "ta-u1-koral-3", "ta-u1-koral-9", "ta-u1-koral-8"],
};
