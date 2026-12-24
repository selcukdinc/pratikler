// 3. ünite: ses aralıkları, geçişme ve örtüşme (Kostka & Payne, 5. bölüm)
import { turet, type Soru } from "./yardimci.ts";

const U = 3;
const REF = "Kostka & Payne, 5. bölüm";

export const unite3: Soru[] = [
  ...turet(U, "u3-aralik", REF, [
    {
      id: "ta-u3-soprano", tip: "mcq", zorluk: 1,
      soru: "Kostka & Payne'e göre sopranonun ses aralığı hangisidir?",
      secenekler: ["Do4 - Sol5", "Sol3 - Re5", "Do3 - Sol4", "Mi2 - Do4"],
      dogru: 0,
      aciklama: "Soprano Do4-Sol5, alto Sol3-Re5, tenor Do3-Sol4, bas Mi2-Do4. Do4 orta Do'dur.",
    },
    {
      id: "ta-u3-tenor", tip: "mcq", zorluk: 1,
      soru: "Aşağıdaki notalardan hangisi tenorun ses aralığının dışındadır?",
      secenekler: ["La4", "Do3", "Mi4", "Sol4"],
      dogru: 0,
      aciklama: "Tenor Do3'ten Sol4'e kadar çıkar; La4 bu aralığın bir adım üstündedir.",
    },
    {
      id: "ta-u3-re-bas", tip: "mcq", zorluk: 2,
      soru: "Re majördeki bu akorda hangi ses kendi aralığının dışında?\n\n[[G-S3-03]]",
      secenekler: ["Bas", "Tenor", "Alto", "Soprano"],
      dogru: 0,
      aciklama: "Bas Re2'de; basın aralığı Mi2'den başlar. Tenor La3, alto Fa diyez4 ve soprano Re5 kendi aralıklarında.",
    },
    {
      id: "ta-u3-eb-sorunsuz", tip: "tf", zorluk: 2,
      soru: "Mi bemol majördeki bu akorda dört ses de kendi aralığında ve hiçbir ses geçişmiyor.\n\n[[G-S3-01]]",
      dogru: true,
      aciklama: "Bas Mi bemol3, tenor Sol3, alto Mi bemol4, soprano Si bemol4: hepsi aralıkta ve alttan üste sıralı. Soprano ile alto arası 5'li, alto ile tenor arası 6'lı.",
    },
  ]),
  ...turet(U, "u3-gecisme", REF, [
    {
      id: "ta-u3-gecisme-tanim", tip: "mcq", zorluk: 1,
      soru: "Seslerin geçişmesi nedir?",
      secenekler: ["Alttaki bir sesin üstteki sesin üstüne çıkması", "İki sesin aynı notada buluşması", "Bir sesin oktav sıçraması", "Bir sesin aralığının dışına çıkması"],
      dogru: 0,
      aciklama: "Aynı akorda, örneğin altonun sopranonun ya da tenorun altonun üstüne çıkmasına geçişme denir. Dört sesli yazımda kaçınılır; seslerin sırası soprano, alto, tenor, bas olarak kalmalıdır.",
    },
    {
      id: "ta-u3-la-gecisme", tip: "mcq", zorluk: 2,
      soru: "La majördeki bu akorda hangi sorunlar var?\n\n[[G-S3-02]]",
      secenekler: ["Alto aralık dışında ve sopranonun üstünde", "Yalnız tenor kendi aralığının dışında", "Bas ile tenor geçişiyor", "Hiçbir sorun yok"],
      dogru: 0,
      aciklama: "Alto Mi5'te: altonun aralığı Re5'te biter. Soprano Do diyez5'te olduğu için alto sopranonun üstüne de çıkmış: geçişme.",
    },
    {
      id: "ta-u3-do-gecisme", tip: "mcq", zorluk: 2,
      soru: "Do majördeki bu akorda hangi iki ses geçişiyor?\n\n[[G-S3-06]]",
      secenekler: ["Alto ile soprano", "Tenor ile alto", "Bas ile tenor", "Soprano ile tenor"],
      dogru: 0,
      aciklama: "Alto Sol4, soprano Mi4: alto sopranonun üstünde. Tenor Sol3 ile bas Do3 sıralı.",
    },
  ]),
  ...turet(U, "u3-ortusme", REF, [
    {
      id: "ta-u3-ortusme-tanim", tip: "mcq", zorluk: 2,
      soru: "Seslerin örtüşmesi hangi durumda olur?",
      secenekler: ["Bir ses, komşu sesin bir önceki notasını aşınca", "İki ses aynı akorda yer değiştirince", "Bir ses aynı notada kalınca", "İki ses paralel 3'lü yapınca"],
      dogru: 0,
      aciklama: "Örtüşme iki akor arasında olur: örneğin tenor, altonun bir önceki notasının üstüne çıkarsa ya da alto, tenorun bir önceki notasının altına inerse. Aynı akorda sıra bozulmasa bile sesler kulakta birbirine karışır.",
    },
    {
      id: "ta-u3-sol-ortusme", tip: "mcq", zorluk: 3,
      soru: "Sol majördeki bu geçişte hangi ses örtüşme yapıyor?\n\n[[G-S3-05]]",
      secenekler: ["Tenor", "Alto", "Soprano", "Bas"],
      dogru: 0,
      aciklama: "Tenor Re3'ten Do4'e çıkıyor; altonun bir önceki notası Si3'tü. Tenor altonun eski notasını aştığı için örtüşme var. İkinci akorda sıra bozulmuyor (Do4 altonun Mi4'ünün altında), bu yüzden geçişme değil örtüşmedir.",
    },
    {
      id: "ta-u3-fa-sorunsuz", tip: "tf", zorluk: 2,
      soru: "Fa majördeki bu I-V geçişinde örtüşme vardır.\n\n[[G-S3-04]]",
      dogru: false,
      aciklama: "Bas Fa3'ten Do3'e, tenor La3'ten Sol3'e, alto Fa4'ten Mi4'e iniyor, soprano Do5'te kalıyor. Hiçbir ses komşu sesin önceki notasını aşmıyor.",
    },
  ]),
];
