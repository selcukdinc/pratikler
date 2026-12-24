// 5. ünite: hareket türleri, paralel, zıt ve gizli 5'li/8'liler (Kostka & Payne,
// 5. bölüm, Örnek 5-13 ve sonrası)
import { turet, type Soru } from "./yardimci.ts";

const U = 5;
const REF = "Kostka & Payne, 5. bölüm";

export const unite5: Soru[] = [
  ...turet(U, "u5-hareket", `${REF} (Örnek 5-13)`, [
    {
      id: "ta-u5-egik", tip: "mcq", zorluk: 1,
      soru: "Seslerden biri yerinde kalırken öteki hareket ediyorsa bu hangi harekettir?",
      secenekler: ["Eğik", "Durağan", "Benzer", "Zıt"],
      dogru: 0,
      aciklama: "Eğik (oblique) harekette tek ses hareket eder. İkisi de yerinde kalırsa durağan, ters yönlere giderse zıt hareket olur.",
    },
    {
      id: "ta-u5-benzer-paralel", tip: "mcq", zorluk: 2,
      soru: "Benzer hareketi paralel hareketten ayıran nedir?",
      secenekler: ["Seslerin arasındaki aralığın değişmesi", "Seslerin ters yönlere gitmesi", "Seslerden birinin yerinde kalması", "Seslerin aynı notaya varması"],
      dogru: 0,
      aciklama: "İkisinde de sesler aynı yöne gider. Paralel harekette aradaki aralık aynı kalır (3'lüden 3'lüye), benzer harekette değişir (3'lüden 5'liye).",
    },
    {
      id: "ta-u5-sol-zit", tip: "mcq", zorluk: 1,
      soru: "Bu iki ses arasındaki hareket hangisidir?\n\n[[G-S5-01]]",
      secenekler: ["Zıt", "Paralel", "Benzer", "Eğik"],
      dogru: 0,
      aciklama: "Üst ses Re5'ten Mi5'e çıkıyor, alt ses Si4'ten Sol4'e iniyor: ters yönler, zıt hareket.",
    },
    {
      id: "ta-u5-fa-benzer", tip: "mcq", zorluk: 2,
      soru: "Bu iki ses arasındaki hareket hangisidir?\n\n[[G-S5-02]]",
      secenekler: ["Benzer", "Paralel", "Zıt", "Eğik"],
      dogru: 0,
      aciklama: "İki ses de yukarı gidiyor: alt ses Fa4'ten Sol4'e (2'li), üst ses La4'ten Re5'e (4'lü). Aradaki aralık 3'lüden 5'liye değiştiği için benzer hareket.",
    },
  ]),
  ...turet(U, "u5-paralel", `${REF} (Örnek 5-15)`, [
    {
      id: "ta-u5-neden", tip: "mcq", zorluk: 1,
      soru: "Paralel 5'li ve 8'liler dört sesli yazımda neden kaçınılır?",
      secenekler: ["İki ses kulakta tek ses gibi kaynaşır", "Söylenmesi zor aralıklardır", "Akorun üçlüsünü siler", "Ses aralığının dışına taşar"],
      dogru: 0,
      aciklama: "Tam 5'li ve 8'li en kaynaşık aralıklardır. Art arda gelince iki ses ayrı çizgiler gibi değil tek bir kalın ses gibi duyulur ve dört sesin bağımsızlığı bozulur.",
    },
    {
      id: "ta-u5-re-paralel", tip: "mcq", zorluk: 2,
      soru: "Re majördeki bu I-V geçişinde hangi iki ses paralel 5'li yapıyor?\n\n[[G-S5-03]]",
      secenekler: ["Tenor ile bas", "Soprano ile bas", "Alto ile tenor", "Soprano ile alto"],
      dogru: 0,
      aciklama: "Bas Re3'ten La2'ye, tenor La3'ten Mi3'e iniyor: Re-La tam 5'lisinden La-Mi tam 5'lisine aynı yönde. Paralel 5'li.",
    },
    {
      id: "ta-u5-fa-ikili", tip: "mcq", zorluk: 3,
      soru: "Fa majördeki bu IV-V geçişinde hangi hatalar var?\n\n[[G-S5-04]]",
      secenekler: ["Paralel 5'li ve paralel 8'li", "Yalnız paralel 5'li", "Yalnız paralel 8'li", "Hata yok"],
      dogru: 0,
      aciklama: "Bütün sesler bir adım yukarı gidiyor. Bas ile tenor Si bemol-Fa'dan Do-Sol'e (paralel 5'li), bas ile soprano Si bemol'den Do'ya (paralel 8'li) geçiyor. IV-V'de bu hatadan kaçınmak için üst sesler basa zıt yönde iner.",
    },
    {
      id: "ta-u5-la-dogru", tip: "tf", zorluk: 2,
      soru: "La minördeki bu i-V geçişinde paralel 5'li ya da 8'li yoktur.\n\n[[G-S5-05]]",
      dogru: true,
      aciklama: "Bas La2'den Mi3'e çıkarken tenor Mi4'te kalıyor (eğik), alto La4'ten Sol diyez4'e, soprano Do5'ten Si4'e iniyor. Hiçbir ses çifti tam 5'liden ya da 8'liden aynı türe geçmiyor.",
    },
  ]),
  ...turet(U, "u5-zit-gizli", `${REF} (Örnek 5-15 ve sonrası)`, [
    {
      id: "ta-u5-zit-tanim", tip: "tf", zorluk: 2,
      soru: "İki ses zıt yönde hareket ederek tam 5'liden tam 12'liye (bileşik 5'li) giderse kusur sayılmaz.",
      dogru: false,
      aciklama: "Zıt hareketle ardışık 5'li (ya da 8'li) de iki sesi kaynaştırır; dört sesli yazımda paralel 5'li gibi kaçınılır.",
    },
    {
      id: "ta-u5-do-zit", tip: "mcq", zorluk: 3,
      soru: "Do majördeki bu I-V geçişinde hangi sorun var?\n\n[[G-S5-07]]",
      secenekler: ["Zıt hareketle ardışık 5'li", "Paralel 8'li", "Gizli 8'li", "Sorun yok"],
      dogru: 0,
      aciklama: "Bas Do3'ten Sol2'ye inerken soprano Sol4'ten Re5'e çıkıyor: Do-Sol tam 5'lisinden (12'li) Sol-Re tam 5'lisine (19'lu) zıt yönde. Aralık yine 5'li olduğu için kusurdur.",
    },
    {
      id: "ta-u5-gizli-tanim", tip: "mcq", zorluk: 2,
      soru: "Gizli (doğrudan) 5'li ya da 8'li ne zaman zayıf sayılır?",
      secenekler: ["Dış sesler aynı yönde gidip soprano sıçrarken", "İç sesler zıt yönde giderek 5'liye varırken", "Bas yerinde kalıp soprano 5'liye varırken", "Soprano adımla inip basla 5'li yaparken"],
      dogru: 0,
      aciklama: "Soprano ile bas aynı yönde giderek tam 5'liye ya da 8'liye varırsa ve soprano bu sırada sıçrarsa aralık vurgulanır ve zayıf duyulur. Soprano adımla gidiyorsa sorun yoktur.",
    },
    {
      id: "ta-u5-sol-gizli", tip: "mcq", zorluk: 3,
      soru: "Sol majördeki bu I-V geçişinde hangi zayıflık var?\n\n[[G-S5-06]]",
      secenekler: ["Gizli 8'li", "Paralel 5'li", "Örtüşme", "Gizli 5'li"],
      dogru: 0,
      aciklama: "Bas Sol2'den Re3'e, soprano Si4'ten Re5'e çıkıyor: aynı yönde ve soprano 3'lü sıçrıyor. Varılan aralık Re-Re, tam 8'li: gizli 8'li.",
    },
  ]),
  ...turet(U, "u5-kabul", `${REF} (Örnek 5-16)`, [
    {
      id: "ta-u5-duragan", tip: "tf", zorluk: 1,
      soru: "İki ses aynı notalarda kalarak 8'li aralığı korursa (durağan hareket) paralel 8'li kusuru oluşmaz.",
      dogru: true,
      aciklama: "Kusur için iki sesin de hareket etmesi gerekir. Notalar tekrarlanıyorsa durağan harekettir.",
    },
    {
      id: "ta-u5-uclu-altili", tip: "mcq", zorluk: 1,
      soru: "Aşağıdaki paralel aralıklardan hangisi serbestçe kullanılır?",
      secenekler: ["Paralel 3'lü", "Paralel 5'li", "Paralel 8'li", "Paralel aynı ses"],
      dogru: 0,
      aciklama: "Paralel 3'lü ve 6'lılar seslerin bağımsızlığını bozmaz, armoniye dolgunluk katar. Tam aralıklar (aynı ses, 5'li, 8'li) paralel gidemez.",
    },
    {
      id: "ta-u5-eksik-tam", tip: "mcq", zorluk: 3,
      soru: "Üst iki ses tam 5'liden eksik 5'liye (P5 → d5) aynı yönde geçiyor. Kostka & Payne bunu nasıl değerlendirir?",
      secenekler: ["Kabul edilir", "Paralel 5'li kadar kusurludur", "Yalnız minörde kabul edilir", "Yalnız kadansta kabul edilir"],
      dogru: 0,
      aciklama: "Tam 5'liden eksik 5'liye geçiş kabul edilir. Tersi (eksik 5'liden tam 5'liye), bas ile bir ses arasında olunca kaçınılır.",
    },
  ]),
];
