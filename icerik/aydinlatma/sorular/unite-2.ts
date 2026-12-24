// 2. ünite: Anahtar bağlantıları. Şemalar istemci/gorseller.ts içindedir (G-S2-1..4).
import { sinav, turet, type Soru } from "./yardimci.ts";

const U = 2;
const CIZIM = "bağlantısının **açık** ve **kapalı** şemasını çiziniz, ne işe yaradığını yazınız.\n\n(Kâğıda çiz, sonra örnek çözümdeki şemayla karşılaştır.)";
const KURAL = "Nötr doğrudan lambaya gider; faz sigortadan sonra anahtara girer, anahtardan çıkan iletken lambaya gider.";

export const unite2: Soru[] = [
  ...sinav(U, [
    {
      id: "at-c-basit", tip: "yaz", zorluk: 1, kavram: "u2-basit",
      soru: `Basit (tek kutuplu) anahtar ${CIZIM}`,
      aciklama: `[[G-S2-1]]\n\nBir lambayı ya da bir lamba grubunu tek yerden yakıp söndürür. ${KURAL}\n\nKapalı şemada bütün iletkenler tek çizgidir; çizginin üstündeki çentikler iletken sayısını gösterir. Burada her parçada 2 iletken vardır.`,
    },
    {
      id: "at-c-komutator", tip: "yaz", zorluk: 2, kavram: "u2-komutator",
      soru: `Komütatör anahtar ${CIZIM}`,
      aciklama: `[[G-S2-2]]\n\nİki lamba grubunu **tek yerden**, ayrı ayrı ya da birlikte yakar (ör. 1 + 2 lambalı avize). ${KURAL}\n\nAnahtara bir faz girer, iki dönüş iletkeni çıkar: anahtar inişinde 3, lambaya giden hatta nötr ile birlikte 3 iletken vardır.`,
    },
    {
      id: "at-c-vaviyen", tip: "yaz", zorluk: 3, kavram: "u2-vaviyen",
      soru: `Vaviyen anahtar ${CIZIM}`,
      aciklama: `[[G-S2-3]]\n\nBir lambayı **iki ayrı yerden** yakıp söndürür (uzun koridor, merdiven, iki kapılı oda).\n\nFaz birinci anahtarın ortak ucuna girer. İki anahtarın diğer uçları iki ara iletkenle birbirine bağlanır. İkinci anahtarın ortak ucu lambaya, nötr doğrudan lambaya gider. İki anahtar aynı ara iletkene basıyorsa lamba yanar; birinin konumu değişince söner.\n\nKapalı şemada anahtar inişlerinde 3'er, iki buat arasında 3 (nötr ve iki ara iletken), lambaya giden parçada 2 iletken vardır.`,
    },
    {
      id: "at-c-deviyator", tip: "yaz", zorluk: 3, kavram: "u2-deviyator",
      soru: `Deviyatör (ara vaviyen) ${CIZIM}`,
      aciklama: `[[G-S2-4]]\n\nBir lambayı **üç ya da daha çok yerden** kumanda eder (çok katlı merdiven, uzun koridor).\n\nUçlarda birer vaviyen, aralarında ara vaviyen vardır. Ara vaviyenin dört ucu vardır: bir konumda iki ara iletkeni düz geçirir, öbüründe çaprazlar. Her çaprazlama lambanın durumunu değiştirir. Kumanda yeri arttıkça araya bir ara vaviyen daha eklenir.\n\nKapalı şemada ara vaviyen inişinde 4, vaviyen inişlerinde 3 iletken vardır.`,
    },
  ]),
  ...turet(U, "u2-basit", [
    {
      id: "at-t2-faz-anahtar", tip: "mcq", zorluk: 1,
      soru: "Aydınlatma devresinde anahtar hangi iletkene konur?",
      secenekler: ["Faz iletkenine", "Nötr iletkenine", "Toprak iletkenine", "Faz ve toprak iletkenine"],
      dogru: 0,
      aciklama: "Anahtar nötre konursa lamba söner, ama duyda faz kalır; lambayı değiştiren kişi çarpılabilir.",
    },
  ]),
  ...turet(U, "u2-komutator", [
    {
      id: "at-t2-avize", tip: "mcq", zorluk: 1,
      soru: "Bir avizenin 1 lambası ile diğer 2 lambasını tek yerden, ayrı ayrı yakmak için hangi anahtar kullanılır?",
      secenekler: ["Komütatör", "Vaviyen", "Ara vaviyen", "Basit anahtar"],
      dogru: 0,
      aciklama: "Komütatör, tek kutuda iki bağımsız devre açıp kapar.",
    },
    {
      id: "at-t2-komutator-iletken", tip: "num", zorluk: 2,
      soru: "Komütatör anahtarın buattan anahtara inen borusunda kaç iletken bulunur?",
      bosluklar: [["3±0"]],
      aciklama: "Bir faz girişi ve iki lamba dönüşü. Nötr anahtara inmez.",
    },
  ]),
  ...turet(U, "u2-vaviyen", [
    {
      id: "at-t2-koridor", tip: "mcq", zorluk: 1,
      soru: "Uzun bir koridorun iki başından aynı lambayı yakıp söndürmek için ne gerekir?",
      secenekler: ["İki vaviyen anahtar", "İki basit anahtar", "Bir komütatör anahtar", "Bir ara vaviyen anahtar"],
      dogru: 0,
      aciklama: "İki basit anahtar seri bağlansa lamba ancak ikisi de kapalıyken, paralel bağlansa biri kapalıyken hep yanardı.",
    },
    {
      id: "at-t2-vaviyen-durum", tip: "mcq", zorluk: 2,
      soru: "Vaviyen bağlantıda lamba yanıyorken iki anahtarın **ikisinin de** konumu değiştirilirse lamba ne olur?",
      secenekler: ["Yanmaya devam eder", "Söner", "Sigorta atar", "Yarı parlak yanar"],
      dogru: 0,
      aciklama: "Birinci değişiklik söndürür, ikincisi yeniden yakar: iki anahtar yine aynı ara iletkene basar.",
    },
  ]),
  ...turet(U, "u2-deviyator", [
    {
      id: "at-t2-bes-yer", tip: "num", zorluk: 2,
      soru: "Bir lamba 5 ayrı yerden kumanda edilecek. Kaç vaviyen ve kaç ara vaviyen gerekir?\n\nBoşluk 1: vaviyen, Boşluk 2: ara vaviyen",
      bosluklar: [["2±0"], ["3±0"]],
      aciklama: "Uçlarda her zaman 2 vaviyen bulunur; geri kalan 5 − 2 = 3 yere ara vaviyen konur.",
    },
    {
      id: "at-t2-ara-uc", tip: "num", zorluk: 1,
      soru: "Ara vaviyen anahtarın kaç bağlantı ucu vardır?",
      bosluklar: [["4±0"]],
      aciklama: "İki giriş ve iki çıkış; konumuna göre düz ya da çapraz bağlar.",
    },
  ]),
  ...turet(U, "u2-sema", [
    {
      id: "at-t2-centik", tip: "mcq", zorluk: 1,
      soru: "Kapalı şemada hat çizgisinin üstündeki çentikler neyi gösterir?",
      secenekler: ["Borudaki iletken sayısını", "İletkenin kesitini", "Hattın uzunluğunu", "Sigortanın akımını"],
      dogru: 0,
      aciklama: "Üç çentik üç iletken demektir. Kesit ve boru çapı ayrıca yazılır.",
    },
    {
      id: "at-t2-etiket", tip: "mcq", zorluk: 2,
      soru: "Kapalı şemadaki \"PØ18\" yazısı ne anlama gelir?",
      secenekler: ["18 mm çaplı plastik boru", "18 mm² kesitli iletken", "18 A anma akımlı sigorta", "18 W güçlü lamba"],
      dogru: 0,
      aciklama: "P plastik (PVC) boruyu, Ø18 çapını gösterir. Aydınlatma hattında yanında 1,5 mm² iletken ve 6 A sigorta yazar.",
    },
    {
      id: "at-t2-acik-kapali", tip: "tf", zorluk: 1,
      soru: "Açık şemada her iletken ayrı ayrı çizilir; kapalı şemada aynı borudaki iletkenler tek çizgiyle gösterilir.",
      dogru: true,
      aciklama: "Açık şema bağlantının nasıl yapılacağını, kapalı şema (tek hat) tesisatın plandaki yerini anlatır.",
    },
  ]),
];
