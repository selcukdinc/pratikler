import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  baslik: "Hareket Türleri ve Paralel 5'li/8'liler",
  ozet: "İki sesin birbirine göre beş hareket türünü, paralel 5'li ve 8'lilerin neden yasak olduğunu, zıt ve gizli 5'li/8'lileri ve kusur sayılmayan durumları gör.",
  bolumler: [
    {
      baslik: "Beş hareket türü",
      metin: md(`
Bir akordan ötekine geçerken herhangi iki ses birbirine göre beş biçimde hareket eder (Kostka & Payne, Örnek 5-13):

- **Durağan** (static): iki ses de yerinde kalır.
- **Eğik** (oblique): seslerden biri yerinde kalır, öteki hareket eder.
- **Zıt** (contrary): sesler ters yönlere gider.
- **Benzer** (similar): sesler aynı yöne gider ama aradaki aralık değişir (3'lüden 5'liye gibi).
- **Paralel** (parallel): sesler aynı yöne gider ve aradaki aralık aynı kalır (3'lüden 3'lüye).

[[G-H5-01]]

Benzer ile paraleli ayırmak için iki akordaki aralığı say: aynıysa paralel, değiştiyse benzer. Büyük 3'lüden küçük 3'lüye geçmek de paraleldir; önemli olan aralığın sayısıdır.

Sanal Lab'daki **Hareket türü** senaryosu bu ayrımı sınırsız örnekle çalıştırır.
`),
      lab: "hareket",
      dene: ["ta-u5-egik"],
    },
    {
      baslik: "Paralel 5'li ve 8'li",
      metin: md(`
Tam 5'li ve tam 8'li (ve aynı ses) en kaynaşık aralıklardır: iki ses bu aralıklarda neredeyse tek bir ses gibi duyulur. İki ses tam 5'liden tam 5'liye ya da tam 8'liden tam 8'liye **aynı yönde** geçerse bu kaynaşma sürer ve iki ayrı çizgi tek bir kalın çizgiye dönüşür. Dört sesin bağımsızlığına dayanan yazımda **paralel 5'li ve paralel 8'li** bu yüzden kaçınılır (Örnek 5-15).

Aşağıda Do majörde I'den ii'ye geçişte bütün sesler bir adım yukarı gidiyor: bas ile tenor Do-Sol'den Re-La'ya (paralel 5'li), bas ile soprano Do'dan Re'ye (paralel 8'li).

[[G-H5-02]]

Çözüm genellikle üst seslerin basa **zıt yönde** gitmesidir. Bas yukarı çıkarken üst üç ses aşağı iner:

[[G-H5-03]]

Paralelleri bulmak için her geçişte altı ses çiftini tek tek kontrol et: S-A, S-T, S-B, A-T, A-B, T-B. İlk akorda tam 5'li ya da 8'li olan çiftlerin ikinci akorda ne yaptığına bak.

Sanal Lab'daki **Paralel avı** senaryosunda rastgele geçişlerde bu çiftleri bulabilirsin.
`),
      lab: "paralel-avi",
      dene: ["ta-u5-neden"],
    },
    {
      baslik: "Zıt ve gizli 5'li/8'liler",
      metin: md(`
**Zıt hareketle ardışık 5'li ve 8'li.** İki ses zıt yönde giderek tam 5'liden tam 12'liye (bileşik 5'li) ya da tam 8'liden tam 15'liye geçerse aralığın türü yine aynıdır. Kostka & Payne bunları da paraleller gibi kaçınılacak hareketler sayar.

[[G-H5-04]]

**Gizli (doğrudan) 5'li ve 8'li.** Soprano ile bas aynı yönde giderek tam 5'liye ya da 8'liye **varırsa** ve soprano bu sırada **sıçrarsa**, aralık kulakta vurgulanır. Bu durum kesin bir hata değil ama zayıf (poor) sayılır. Soprano adımla gidiyorsa sorun yoktur; iç seslerde de genellikle aranmaz.

[[G-H5-05]]

Sanal Lab'ın denetimi zıt hareketle ardışık 5'li/8'lileri hata, gizli 5'li/8'lileri uyarı olarak gösterir.
`),
      dene: ["ta-u5-gizli-tanim"],
    },
    {
      baslik: "Kusur sayılmayan durumlar",
      metin: md(`
Her tam aralık tekrarı kusur değildir (Örnek 5-16):

- **Durağan 5'li ve 8'li:** iki ses de aynı notada kalıyorsa hareket yoktur, kusur da yoktur.
- **Eğik hareket:** seslerden biri yerinde kalıyorsa paralel oluşmaz.
- **Tam 5'liden eksik 5'liye:** aynı yönde de olsa kabul edilir. Tersi, eksik 5'liden tam 5'liye geçiş, bas ile bir ses arasında olunca kaçınılır.
- **Paralel 3'lü ve 6'lılar:** serbesttir; armoniyi dolgunlaştırır. Paralel 4'lüler de üst seslerde kullanılabilir.

[[G-H5-06]]

Bu ünitenin bütün kurallarını bir arada denemek için Sanal Lab'daki **Ses yürütme tezgahı**nı aç: hatalı koralleri düzelt ya da boş sayfaya kendi dört sesli yazını yaz. Her notada bütün kurallar yeniden denetlenir.
`),
      lab: "tezgah",
      dene: ["ta-u5-uclu-altili"],
    },
  ],
  test: ["ta-u5-benzer-paralel", "ta-u5-sol-zit", "ta-u5-fa-benzer", "ta-u5-re-paralel", "ta-u5-fa-ikili", "ta-u5-la-dogru", "ta-u5-zit-tanim", "ta-u5-do-zit", "ta-u5-sol-gizli", "ta-u5-duragan", "ta-u5-eksik-tam"],
};
