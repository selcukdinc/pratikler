// 1. ünite: Algoritma ve akış diyagramı
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 1;

export const unite1: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-sozde", tip: "tf", zorluk: 1, kavram: "u1-algoritma", sinav: sinavAdi("but26", 1),
      soru: "Pseudo (sözde) kod, gerçek kodun anlaşılmaması için yazılan sahte koddur.",
      dogru: false,
      aciklama: "Tam tersi: sözde kod, algoritmayı herkes anlasın diye bir programlama dilinin kurallarına bağlı kalmadan yazmaktır.",
    },
    {
      id: "pr-c-derleyici", tip: "tf", zorluk: 1, kavram: "u1-derleme", sinav: sinavAdi("but26", 1),
      soru: "Derleyicinin hata vermemesi, kodun hatasız ve istenilen göreve uygun olduğunu gösterir.",
      dogru: false,
      aciklama: "Derleyici yalnızca yazım kurallarını ve tipleri denetler. Yanlış formül ya da yanlış koşul gibi mantık hataları derlenir ama yanlış sonuç verir.",
    },
    {
      id: "pr-c-zorlastirma", tip: "tf", zorluk: 1, kavram: "u1-algoritma", sinav: sinavAdi("but25", 1),
      soru: "Programlama dilleri, bu derste olduğu gibi insanların işlerini zorlaştırmak için ortaya çıkmıştır.",
      dogru: false,
      aciklama: "Hocanın şakası: diller, makine kodu yazmak yerine işi insanın anlayacağı biçimde anlatabilmek için ortaya çıkmıştır.",
    },
    {
      id: "pr-c-buyuk-algoritma", tip: "yaz", zorluk: 2, kavram: "u1-algoritma", sinav: sinavAdi("vize24", 5),
      soru: "Kullanıcıdan iki sayı alınacak ve büyük olan ekrana yazdırılacaktır. İki sayı eşitse \"Sayılar eşit\" yazdırılmalıdır.\n\na) Algoritmasını oluşturunuz.\nb) Akış diyagramını oluşturunuz (şekilleri ve okları sözle anlatabilirsin).",
      aciklama: "**Algoritma**\n\n1. Başla\n2. a ve b sayılarını kullanıcıdan al\n3. a = b ise \"Sayılar eşit\" yaz, 6. adıma git\n4. a > b ise a'yı yaz, 6. adıma git\n5. b'yi yaz\n6. Bitir\n\n**Akış diyagramı**\n\n- Oval: Başla\n- Paralelkenar: a, b gir\n- Eşkenar dörtgen: a = b mi? Evet oku \"Sayılar eşit\" çıktısına gider\n- Hayır oku ikinci eşkenar dörtgene gider: a > b mi? Evet oku a çıktısına, Hayır oku b çıktısına gider\n- Üç çıktının oku da Bitir ovalinde birleşir",
    },
    {
      id: "pr-c-ortanca", tip: "yaz", zorluk: 3, kavram: "u1-akis", sinav: sinavAdi("vize25", 6),
      soru: "Kullanıcıdan üç sayı alınacak ve bu sayılardan **ortanca** sayı ekrana yazdırılacaktır. Bu problemin akış diyagramını oluşturunuz (şekilleri ve okları sözle anlatabilirsin).",
      aciklama: "- Oval: Başla\n- Paralelkenar: a, b, c gir\n- Karar 1: (a ≥ b ve a ≤ c) ya da (a ≤ b ve a ≥ c) mi? Evet: ortanca a, çıktı a\n- Hayır, karar 2: (b ≥ a ve b ≤ c) ya da (b ≤ a ve b ≥ c) mi? Evet: çıktı b\n- Hayır: çıktı c\n- Bütün çıktılar Bitir ovalinde birleşir\n\nOrtanca, diğer iki sayının **arasında** kalan sayıdır; ilk iki karar bunu a ve b için sınar, ikisi de değilse geriye c kalır.",
    },
  ]),
  ...turet(U, "u1-algoritma", [
    {
      id: "pr-t1-algoritma", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi bir algoritmanın özelliği **değildir**?",
      secenekler: ["Belirli bir programlama diline bağlı olması", "Sonlu sayıda adımda bitmesi", "Her adımının açık ve kesin olması", "Girdiden çıktı üretmesi"],
      dogru: 0,
      aciklama: "Algoritma dilden bağımsızdır; aynı algoritma C, Python ya da kâğıt üzerinde yazılabilir.",
    },
    {
      id: "pr-t1-adim-izle", tip: "num", zorluk: 2,
      soru: "Aşağıdaki algoritma çalıştırılınca ekrana ne yazılır?\n\n1. T = 0, S = 1\n2. T = T + S\n3. S = S + 2\n4. S ≤ 7 ise 2. adıma git\n5. T'yi yaz",
      bosluklar: [["16"]],
      aciklama: "S sırayla 1, 3, 5, 7 olur ve her biri toplanır: 1 + 3 + 5 + 7 = 16. S = 9 olunca koşul bozulur.",
    },
  ]),
  ...turet(U, "u1-akis", [
    {
      id: "pr-t1-karar", tip: "mcq", zorluk: 1,
      soru: "Akış diyagramında karar (karşılaştırma) hangi şekille gösterilir?",
      secenekler: ["Eşkenar dörtgen", "Paralelkenar", "Dikdörtgen", "Oval"],
      dogru: 0,
      aciklama: "Eşkenar dörtgenden Evet ve Hayır olmak üzere iki ok çıkar. Oval başla/bitir, paralelkenar klavyeden giriş, dikdörtgen işlemdir.",
    },
    {
      id: "pr-t1-giris-sekil", tip: "mcq", zorluk: 1,
      soru: "Akış diyagramında klavyeden veri girişi hangi şekille gösterilir?",
      secenekler: ["Paralelkenar", "Altıgen", "Eşkenar dörtgen", "Oval"],
      dogru: 0,
      aciklama: "Sınavdaki sembol listesinde klavyeden giriş paralelkenar, döngü altıgendir.",
    },
    {
      id: "pr-t1-islem-sekil", tip: "tf", zorluk: 1,
      soru: "Akış diyagramında \"toplam = a + b\" gibi bir hesap dikdörtgen içine yazılır.",
      dogru: true,
      aciklama: "Dikdörtgen işlem sembolüdür.",
    },
  ]),
  ...turet(U, "u1-derleme", [
    {
      id: "pr-t1-hata-turu", tip: "mcq", zorluk: 2,
      soru: `İki sayının ortalamasını bulması beklenen kodda hangi tür hata vardır?${kod(String.raw`
float a = 4, b = 8, ort;
ort = a + b / 2;
printf("%.1f", ort);
`)}`,
      secenekler: ["Mantık hatası", "Sözdizimi hatası", "Bağlama hatası", "Hata yoktur"],
      dogru: 0,
      aciklama: "Kod derlenir ama bölme toplamadan önce yapıldığı için 6 yerine 8.0 yazar. Doğrusu ~(a + b) / 2~.",
    },
    {
      id: "pr-t1-noktali-virgul", tip: "mcq", zorluk: 1,
      soru: "~int x = 5~ satırının sonunda noktalı virgül unutulursa ne olur?",
      secenekler: ["Derleyici sözdizimi hatası verir", "Program çalışır, x 0 olur", "Program çalışırken çöker", "Derleyici satırı yok sayar"],
      dogru: 0,
      aciklama: "Deyimlerin sonundaki noktalı virgül C'nin yazım kuralıdır; eksikse kod derlenmez.",
    },
  ]),
];
