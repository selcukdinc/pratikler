import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_9: Ders = {
  hafta: 9,
  donem: "vize",
  baslik: "Metaller, yarı iletkenler ve korozyon",
  ozet: "Metal ve ametallerin özellikleri; n ve p tipi yarı iletkenler; korozyon etkenleri, türleri ve korunma.",
  bolumler: [
    {
      baslik: "Metaller ve ametaller",
      metin: md(`
**Neden önemli?** Soru, özelliği verip "fiziksel mi, kimyasal mı?" diye sorar. Ölçüt 1. ünitedekiyle aynıdır: madde değişmeden ölçülüyorsa fizikseldir.

| | Metal | Ametal |
|---|---|---|
| Hâl (oda sıcaklığı) | Katı (cıva sıvı) | Katı, sıvı ya da gaz |
| Isı ve elektrik | İletir | İletmez (grafit dışında) |
| Dövme, tel çekme | Olur | Olmaz, kırılır |
| Yoğunluk | Çoğunlukla yüksek | Düşük |
| Bağ yaparken | Elektron **verir** | Elektron **alır** ya da **ortaklaşır** |

Metaller elektriği iletir, çünkü dış elektronları tek bir atoma bağlı kalmaz, bütün örgüde dolaşır.

Tablonun ilk dört satırı **fiziksel**, son satırı **kimyasal** özelliktir. Ametallerin kendi aralarında kovalent bağ kurup çok atomlu moleküller oluşturması (O₂, P₄, S₈) da bağ yapmayla ilgilidir: **kimyasal**.
`),
    },
    {
      baslik: "Yarı iletkenler: n ve p tipi",
      metin: md(`
**Neden önemli?** Soruda bir örgü ve ortasında yabancı bir atom verilir. Yabancı atomun grubuna bakmak yeter.

**Yarı iletken**, iletkenliği metal ile yalıtkan arasında olan maddedir: silisyum (Si) ve germanyum (Ge). İkisi de 4A grubundadır; her atom 4 değerlik elektronuyla 4 komşusuna bağlanır, boşta elektron kalmaz.

Örgüye az miktarda başka bir element katılınca iletkenlik artar. Buna **katkılama** denir.

| Katılan atom | Değerlik elektronu | Ne olur? | Tür |
|---|---|---|---|
| 5A: P, As, Sb | 5 | 4'ü bağa girer, **1 elektron artar** | **n tipi** (negatif) |
| 3A: B, Al, Ga, In | 3 | Bir bağda **1 elektron eksik** kalır: **boşluk** | **p tipi** (pozitif) |

Boşluğa komşu elektron atlar, boşluk yer değiştirir; artı yük taşınıyormuş gibi olur.

> **Çözümlü örnek:** Ge örgüsüne As katılırsa hangi tip olur?
>
> 1. Örgü Ge: 4A
> 2. As: 5A, bir elektron fazla → n tipi

> **Sık hata:** Örgü ile katkıyı ters okumak. Örgünün kendisi 4A (Si, Ge) olmalıdır; katkı, **ortadaki** tek atomdur.
`),
    },
    {
      baslik: "Korozyon ve korunma",
      metin: md(`
**Neden önemli?** Korozyon türlerini ayıran şey, aşınmayı neyin başlattığıdır.

**Korozyon**, metalin çevresiyle tepkimeye girip aşınmasıdır; demirin paslanması gibi. Metal elektron verir. Elektron veren yere **anot**, elektronun gittiği yere **katot** denir; aşınan hep **anottur**.

**Etkenler** birlikte çalışır: elektrokimyasal (iki farklı metal, iletken sıvı), fiziksel (sıcaklık, gerilme), çevresel (nem, tuz), endüstriyel (fabrika gazları).

| Tür | Neden olur, nasıl görünür? |
|---|---|
| **Galvanik** | İki farklı metal birbirine değer; aktif olan aşınır |
| **Çukurcuk** (pitting) | Yüzeyde küçük, derin delikler açılır |
| **Gerilmeli** (stress) | Metal hem çekme gerilmesi hem aşındırıcı ortam altındadır; çatlar |
| **Pullanma** (exfoliation) | Yüzey tabaka tabaka kalkar |
| **Kaçak akım** | Raylı sistemden toprağa kaçan doğru akım, yer altı borusundan çıktığı yeri anot yapıp hızla aşındırır |

**Korunma yolları**

- **Uygun malzeme seçimi:** ortama dayanıklı metal ya da alaşım.
- **Doğru tasarım:** su ve nem biriken köşe bırakmamak.
- **Kaplama:** boya ya da başka bir metalle havayı ve suyu kesmek.
- **Katodik koruma:** metali katot yapmak. Örneğin demire daha aktif bir metal (Mg, Zn) bağlanır; o anot olup aşınır, demir korunur.

Eritme, dökme, dövme gibi işlemler metali **şekillendirir**, korumaz.
`),
      dene: ["km-vd-22"],
    },
  ],
  test: ["km-v24-20", "km-vd-24", "km-vd-25"],
};
