// 2. ünite: melodik çizgi (Kostka & Payne, 5. bölüm, "melodik çizgi")
import { turet, type Soru } from "./yardimci.ts";

const U = 2;
const REF = "Kostka & Payne, 5. bölüm";

export const unite2: Soru[] = [
  ...turet(U, "u2-adim", REF, [
    {
      id: "ta-u2-cogunluk", tip: "mcq", zorluk: 1,
      soru: "Basit, söylenebilir bir melodi çoğunlukla nasıl ilerler?",
      secenekler: ["Adımla (2'lilerle)", "3'lü sıçramalarla", "Oktav sıçramalarıyla", "Aynı notayı tekrarlayarak"],
      dogru: 0,
      aciklama: "Söylenebilir melodilerde hareketin çoğu adımdır; sıçramalar renk verir ama azdır.",
    },
    {
      id: "ta-u2-sicrama-sonrasi", tip: "mcq", zorluk: 2,
      soru: "Melodide büyük bir sıçramadan (örneğin 6'lı) sonra genellikle ne gelir?",
      secenekler: ["Zıt yönde bir adım", "Aynı yönde bir sıçrama daha", "Aynı notanın tekrarı", "Aynı yönde bir adım"],
      dogru: 0,
      aciklama: "Büyük sıçrama bir boşluk açar; melodi bu boşluğu zıt yönde adımla doldurarak dengelenir.",
    },
    {
      id: "ta-u2-yedili", tip: "tf", zorluk: 2,
      soru: "Basit melodilerde 7'li sıçrama, adım kadar doğal sayılır.",
      dogru: false,
      aciklama: "7'li sıçrama söylemesi zor bir aralıktır; basit melodilerde kaçınılır.",
    },
  ]),
  ...turet(U, "u2-artik", REF, [
    {
      id: "ta-u2-re-minor-artik", tip: "mcq", zorluk: 2,
      soru: "Re minördeki bu melodide hangi iki nota arasındaki aralık kullanılmamalıdır?\n\n[[G-S2-01]]",
      secenekler: ["3 ile 4 arası", "1 ile 2 arası", "5 ile 6 arası", "6 ile 7 arası"],
      dogru: 0,
      aciklama: "3. nota Si bemol, 4. nota Do diyez: aralarında artık 2'li var. Minörde 6. basamaktan yükseltilmiş 7. basamağa doğrudan gidilince çıkan bu aralık söylemesi zor olduğu için kullanılmaz. 1'den 2'ye (Re-La) inen 4'lüden sonra adımla çıkılıyor; o sıçrama sorunsuz.",
    },
    {
      id: "ta-u2-artik-iki", tip: "mcq", zorluk: 2,
      soru: "La minörde aşağıdaki melodik hareketlerden hangisi artık 2'lidir?",
      secenekler: ["Fa'dan Sol diyeze", "Sol diyezden La'ya", "Mi'den Fa'ya", "Re'den Mi'ye"],
      dogru: 0,
      aciklama: "Fa ile Sol diyez arasında üç yarım ses vardır ama yazımı 2'lidir: artık 2'li. Sol diyez-La ve Mi-Fa küçük 2'li, Re-Mi büyük 2'lidir.",
    },
    {
      id: "ta-u2-artik-dort", tip: "tf", zorluk: 1,
      soru: "Melodide artık 4'lü (triton) sıçraması da artık 2'li gibi kaçınılan bir harekettir.",
      dogru: true,
      aciklama: "Artık aralıklar, artık 2'li ve artık 4'lü başta olmak üzere, basit melodilerde kullanılmaz.",
    },
  ]),
  ...turet(U, "u2-tepe", REF, [
    {
      id: "ta-u2-iki-tepe", tip: "mcq", zorluk: 2,
      soru: "Fa majördeki bu melodinin en belirgin kusuru hangisidir?\n\n[[G-S2-02]]",
      secenekler: ["En yüksek nota iki kez geliyor", "Toniğe varmadan bitiyor", "Artık 2'li sıçrama içeriyor", "Soprano aralığının dışına çıkıyor"],
      dogru: 0,
      aciklama: "Re5, 3. ve 5. notada iki kez geliyor. İyi bir melodinin tek bir tepe noktası olur; tepe tekrarlanınca çizgi doruğa ulaşamamış gibi durur. Melodi Fa ile, yani tonikle bitiyor.",
    },
    {
      id: "ta-u2-son-nota", tip: "mcq", zorluk: 1,
      soru: "Sol majördeki bu melodi sonu kapanış (I) olarak neden zayıftır?\n\n[[G-S2-04]]",
      secenekler: ["Son nota tonik değil", "Son iki nota adımla gidiyor", "Melodi tepeye çıkmıyor", "Son nota çok kısa"],
      dogru: 0,
      aciklama: "Melodi Re'de, yani dominantın kökünde bitiyor. Kapanışta son nota tonik (Sol) olur ve ona genellikle 2→1 ya da 7→1 adımıyla gelinir.",
    },
    {
      id: "ta-u2-kapanis", tip: "mcq", zorluk: 1,
      soru: "Melodinin son toniğine en doğal hangi hareketle gelinir?",
      secenekler: ["2→1 ya da 7→1 adımıyla", "5→1 sıçramasıyla", "3→1 sıçramasıyla", "1→1 tekrarıyla"],
      dogru: 0,
      aciklama: "Son toniğe üstten (2→1) ya da yedenden (7→1) adımla gelmek kapanışı güçlendirir.",
    },
  ]),
  ...turet(U, "u2-akor", REF, [
    {
      id: "ta-u2-uymayan", tip: "mcq", zorluk: 2,
      soru: "Do majördeki bu melodide kaçıncı nota altındaki akora uymuyor?\n\n[[G-S2-03]]",
      secenekler: ["5.", "2.", "4.", "6."],
      dogru: 0,
      aciklama: "5. notanın altında ii (Re-Fa-La) var ama melodi Do'da. Do bu akorun üyesi değil; Re, Fa ya da La yazılmalıydı. 2. nota Fa IV'ün, 6. nota Re V'in üyesidir.",
    },
    {
      id: "ta-u2-akor-notasi", tip: "mcq", zorluk: 1,
      soru: "Re majörde altında V olan bir vuruşta melodi hangi notayı alabilir?",
      secenekler: ["Do diyez", "Re", "Fa diyez", "Si"],
      dogru: 0,
      aciklama: "Re majörde V, La-Do diyez-Mi'dir. Seçeneklerden yalnız Do diyez bu akorun üyesi.",
    },
    {
      id: "ta-u2-bir-vurus", tip: "tf", zorluk: 1,
      soru: "Akor dizisine melodi yazarken her vuruştaki melodi notası o vuruşun akorunun bir üyesi olmalıdır.",
      dogru: true,
      aciklama: "Bu ünitenin alıştırmalarında her akora bir nota düşer ve o nota akordan seçilir; akor dışı (süsleyici) notalar sonraki bölümlerin konusudur.",
    },
  ]),
];
