import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  donem: "vize",
  baslik: "Algoritma ve Akış Diyagramı",
  ozet: "Algoritma ve sözde kod; akış diyagramı sembolleri; derleyici, sözdizimi hatası ve mantık hatası.",
  bolumler: [
    {
      baslik: "Algoritma ve sözde kod",
      metin: md(`
**Neden önemli?** Kodu yazmaya başlamadan önce çözümü adım adım kurmazsan, hatayı dilde değil düşüncede yaparsın.

**Algoritma**, bir problemi çözmek için izlenen **sonlu**, **açık** ve **kesin** adımlar dizisidir. Bir girdiden çıktı üretir ve **belirli bir programlama diline bağlı değildir** — aynı algoritmayı C, Python ya da kâğıt üzerinde uygulayabilirsin.

**Programlama dilleri** ise bilgisayara 0 ve 1'lerle (makine koduyla) konuşmak yerine, algoritmayı insanın anlayacağı biçimde anlatabilmek için ortaya çıkmıştır.

**Sözde kod (pseudocode)**, algoritmayı bir programlama dilinin yazım kurallarına takılmadan, herkesin okuyabileceği sade cümlelerle yazmaktır. Sahte ya da gizli kod değildir; aksine kodu yazmadan önce fikri netleştirir.

**Algoritma nasıl izlenir?** Değişkenlerin her adımdaki değerini küçük bir tabloda takip edersin; kafadan tutmaya çalışınca bir adım kolayca atlanır.

> **Çözümlü örnek:** Aşağıdaki algoritma çalıştırılınca ekrana ne yazar?
>
> 1. ~T = 0, S = 1~
> 2. ~T = T + S~
> 3. ~S = S + 1~
> 4. ~S <= 4~ ise 2. adıma git
> 5. ~T~'yi yaz
>
> | Tur | S (başta) | T (yeni) | S (yeni) | S <= 4? |
> |---|---|---|---|---|
> | 1 | 1 | 1 | 2 | Evet |
> | 2 | 2 | 3 | 3 | Evet |
> | 3 | 3 | 6 | 4 | Evet |
> | 4 | 4 | 10 | 5 | Hayır |
>
> Koşul ~S = 5~ olunca bozulur, ekrana **10** yazılır.

Karar içeren algoritmalarda (örneğin iki sayıdan büyüğünü ya da üç sayıdan ortancayı bulurken) bütün olasılıkları — **eşitlik** dahil — ayrı adım olarak yaz ve her dalın bitişe ulaştığından emin ol.

> **Sık hata:** Sözde kodu "anlaşılmaması için yazılan sahte kod" sanmak ya da algoritmanın belirli bir programlama diline bağlı olduğunu düşünmek.
`),
      dene: ["pr-t1-algoritma", "pr-t1-adim-izle"],
    },
    {
      baslik: "Akış diyagramı sembolleri",
      metin: md(`
**Neden önemli?** Sınavlarda hem "bu şekil ne işe yarar?" sorusu hem de bir problemin akış diyagramını çizme sorusu gelir.

**Akış diyagramı (flowchart)**, bir algoritmanın standart geometrik şekiller ve yönlü oklarla görsel olarak çizilmiş hâlidir. Her şeklin tek bir görevi vardır; böylece diyagramı okuyan herkes aynı şeyi anlar.

| Şekil | Görevi | Örnek |
|---|---|---|
| **Oval** | Başla ve Bitir | Başla / Bitir |
| **Paralelkenar** | Klavyeden giriş / ekrana çıkış | ~a, b gir~ veya ~sonucu yaz~ |
| **Dikdörtgen** | İşlem ve atama | ~toplam = a + b~ |
| **Eşkenar dörtgen** | Karar (karşılaştırma) | ~a > b mi?~ (Evet / Hayır iki ok) |
| **Altıgen** | Döngü (sayaçlı tekrar) | ~i = 1..10~ |

Eşkenar dörtgenin özel bir kuralı vardır: içindeki sorunun cevabı ya **Evet** ya **Hayır** olur, bu yüzden her zaman **iki ok** çıkar. Tüm dallar sonunda **Bitir** ovalinde birleşir.

> **Çözümlü örnek:** İki sayıdan büyüğünü (eşitse "Eşit") yazdıran akış diyagramının adımları:
>
> 1. **Oval:** Başla
> 2. **Paralelkenar:** ~a, b~ gir
> 3. **Eşkenar dörtgen:** ~a == b~ mi?
>    - **Evet** → **Paralelkenar:** "Eşit" yaz → Bitir
>    - **Hayır** → **Eşkenar dörtgen:** ~a > b~ mi?
>      - **Evet** → **Paralelkenar:** ~a~ yaz → Bitir
>      - **Hayır** → **Paralelkenar:** ~b~ yaz → Bitir
> 4. **Oval:** Bitir

Üç sayıdan **ortanca** olanı bulmak için, bir sayının diğer ikisinin arasında kalıp kalmadığını sınarsın: ~(a >= b ve a <= c) veya (a <= b ve a >= c)~ ise ortanca ~a~'dır; değilse aynı kontrolü ~b~ için yaparsın; o da değilse geriye ~c~ kalır.

> **Sık hata:** Karar için dikdörtgen, işlem için paralelkenar kullanmak ya da eşkenar dörtgenden çıkan oklara Evet/Hayır yazmayı unutmak.
`),
      dene: ["pr-t1-karar", "pr-t1-giris-sekil"],
    },
    {
      baslik: "Derleme ve hata türleri",
      metin: md(`
**Neden önemli?** Kodun derlenip çalışması, doğru sonuç verdiği anlamına gelmez; derleyicinin neyi yakalayıp neyi yakalamadığını bilmek sınavın temel sorularındandır.

**Kaynak kod**, senin C dilinde yazdığın metindir. Bilgisayar bunu doğrudan çalıştıramaz; **derleyici (compiler)** kaynak kodu işlemcinin anladığı **makine koduna** çevirir.

Kodda iki temel hata türü vardır:

| Hata türü | Nedeni | Kim yakalar? | Örnek |
|---|---|---|---|
| **Sözdizimi hatası** (syntax error) | C'nin yazım kurallarına uymamak | **Derleyici** (kod derlenmez) | Satır sonunda ~;~ unutmak, parantezi kapatmamak |
| **Mantık hatası** (logic error) | Yazım doğru ama formül veya koşul yanlış | **Programcı** (kod derlenir ama yanlış sonuç verir) | Ortalama için ~(a + b) / 2~ yerine ~a + b / 2~ yazmak |

Derleyici yalnızca yazım kurallarını ve veri tiplerini denetler; senin aklındaki formülü bilmez. Bu yüzden **derleyicinin hata vermemesi, kodun hatasız olduğunu göstermez**.

> **Çözümlü örnek:** Aşağıdaki iki kod parçasını karşılaştır:
>
> ~~~c
> // 1. Sözdizimi hatası: noktalı virgül eksik, derlenmez
> int x = 5
> printf("%d\\n", x);
>
> // 2. Mantık hatası: derlenir ama (4 + 8) / 2 = 6 yerine 8.0 yazar
> float a = 4, b = 8, ort;
> ort = a + b / 2;
> printf("%.1f\\n", ort);
> ~~~
>
> İkinci kodda bölme toplamadan önce yapıldığı için ~b / 2 = 4~, ardından ~4 + 4 = 8.0~ hesaplanır. Doğrusu ~ort = (a + b) / 2;~ olmalıdır.

> **Sık hata:** "Derleyici hata vermedi, demek ki programım doğru" demek. Her programı bilinen bir iki test değeriyle elle kontrol et.
`),
      dene: ["pr-t1-noktali-virgul", "pr-t1-hata-turu"],
    },
  ],
  test: [
    "pr-c-sozde",
    "pr-c-derleyici",
    "pr-c-zorlastirma",
    "pr-t1-islem-sekil",
    "pr-c-buyuk-algoritma",
    "pr-c-ortanca",
  ],
};
