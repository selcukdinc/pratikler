// 4. ünite: yakın ve açık yapı, komşu sesler arası mesafe, alto-tenor doldurma
// (Kostka & Payne, 5. bölüm; katlama ayrıntıları 6. bölüm)
import { turet, type Soru } from "./yardimci.ts";

const U = 4;
const REF = "Kostka & Payne, 5. bölüm";

export const unite4: Soru[] = [
  ...turet(U, "u4-yapi", REF, [
    {
      id: "ta-u4-yakin-tanim", tip: "mcq", zorluk: 1,
      soru: "Kostka & Payne'e göre yakın yapı (close structure) nedir?",
      secenekler: ["Soprano ile tenor arasının bir oktavdan az olması", "Soprano ile basın arasının bir oktavdan az olması", "Alto ile tenor arasının bir oktavdan az olması", "Tenor ile bas arasının bir oktavdan az olması"],
      dogru: 0,
      aciklama: "Yapıyı soprano ile tenor arasındaki uzaklık belirler: bir oktavdan azsa yakın yapı, bir oktav ya da daha fazlaysa açık yapı. Bas hesaba katılmaz.",
    },
    {
      id: "ta-u4-oktav", tip: "tf", zorluk: 2,
      soru: "Soprano ile tenor arası tam bir oktavsa akor yakın yapıda sayılır.",
      dogru: false,
      aciklama: "Yakın yapı için aradaki uzaklık oktavdan az olmalıdır. Tam oktav ya da daha fazlası açık yapıdır.",
    },
    {
      id: "ta-u4-hangisi-acik", tip: "mcq", zorluk: 2,
      soru: "Aşağıdaki beş dizilişten hangileri açık yapıdadır?\n\n[[G-S4-01]]",
      secenekler: ["b ve e", "a ve d", "b ve c", "yalnız e"],
      dogru: 0,
      sabit: true,
      aciklama: "b'de soprano Do5, tenor Sol3 (11'li); e'de soprano Sol4, tenor Sol3 (tam oktav): ikisi de açık. a ile d'de soprano ile tenor arası oktavdan az: yakın. c'de soprano ile alto arası oktavı aştığı için yazım kurala aykırı.",
    },
    {
      id: "ta-u4-mi-acik", tip: "mcq", zorluk: 2,
      soru: "Mi minörde soprano Do5 ve bas La2 verilmiş, iv akoru doldurulmuş. Akorun yapısı nedir?\n\n[[G-S4-02]]",
      secenekler: ["Açık yapı", "Yakın yapı", "Altoyla tenor arası hatalı", "Soprano ile alto arası hatalı"],
      dogru: 0,
      aciklama: "Tenor La3, soprano Do5: aralarında 10'lu var, bir oktavdan fazla. Alto Mi4 ile tenor arası 5'li, soprano ile alto arası 6'lı: mesafeler kurala uygun.",
    },
  ]),
  ...turet(U, "u4-mesafe", REF, [
    {
      id: "ta-u4-serbest-cift", tip: "mcq", zorluk: 1,
      soru: "Hangi iki komşu ses arasındaki uzaklık bir oktavı aşabilir?",
      secenekler: ["Tenor ile bas", "Soprano ile alto", "Alto ile tenor", "Soprano ile tenor"],
      dogru: 0,
      aciklama: "Soprano-alto ve alto-tenor arası en çok bir oktav olur. Tenor ile bas arası serbesttir; genellikle bas en geniş aralığı bırakır.",
    },
    {
      id: "ta-u4-c-hatali", tip: "mcq", zorluk: 2,
      soru: "Aynı beş dizilişin hangisinde komşu iki ses arası kurala aykırı biçimde geniş?\n\n[[G-S4-01]]",
      secenekler: ["c", "b", "e", "a"],
      dogru: 0,
      aciklama: "c'de soprano Sol5, alto Mi4: aralarında 13'lü var. Soprano ile alto arası bir oktavı geçmemelidir.",
    },
    {
      id: "ta-u4-mesafe-neden", tip: "tf", zorluk: 1,
      soru: "Soprano ile alto arası bir oktavdan fazla açılırsa üst seslerin tınısı kopuk duyulur; bu yüzden kaçınılır.",
      dogru: true,
      aciklama: "Üst üç ses birbirine yakın durursa akor dolgun duyulur; aralarındaki geniş boşluk tınıyı deler.",
    },
  ]),
  ...turet(U, "u4-doldurma", REF, [
    {
      id: "ta-u4-bb-eksik", tip: "mcq", zorluk: 2,
      soru: "Si bemol majörde vi akorunun alto ve tenoru bu şekilde doldurulmuş. Ne yanlış?\n\n[[G-S4-03]]",
      secenekler: ["Akorun üçlüsü yok", "Alto aralığının dışında", "Yeden katlanmış", "Akorun kökü yok"],
      dogru: 0,
      aciklama: "vi akoru Sol-Si bemol-Re'dir. Yazılan notalar Sol, Sol, Re, Re: Si bemol hiç yok. Üçlü akorun majör mü minör mü olduğunu belirlediği için atlanmaz.",
    },
    {
      id: "ta-u4-si-yeden", tip: "mcq", zorluk: 3,
      soru: "Si minörde V akoru bu şekilde doldurulmuş. Asıl hata nedir?\n\n[[G-S4-04]]",
      secenekler: ["Yeden iki kez yazılmış", "Bas aralığının dışında", "Soprano ile alto geçişiyor", "Akorun üçlüsü yok"],
      dogru: 0,
      aciklama: "V akoru Fa diyez-La diyez-Do diyez; La diyez yedendir ve alto ile tenorda iki kez yazılmış. Yeden çözülmek ister; katlanınca iki ses de Si'ye gidip paralel 8'li yapar. Ayrıca beşli (Do diyez) eksik.",
    },
    {
      id: "ta-u4-la-dogru", tip: "tf", zorluk: 2,
      soru: "La majörde ii akoru soprano Si4 ve bas Si2 verilerek bu şekilde doldurulmuş. Dolgu kurallara uygundur.\n\n[[G-S4-05]]",
      dogru: true,
      aciklama: "ii akoru Si-Re-Fa diyez. Tenor Fa diyez3, alto Re4: akor tam, kök katlanmış, sesler aralıkta ve sıralı, komşu sesler arası oktavı geçmiyor. Soprano ile tenor arası 11'li, açık yapı.",
    },
    {
      id: "ta-u4-kok-katla", tip: "mcq", zorluk: 1,
      soru: "Kök durumundaki bir majör ya da minör üçlüde dört sese tamamlarken genellikle hangi nota katlanır?",
      secenekler: ["Kök", "Üçlü", "Beşli", "Yeden"],
      dogru: 0,
      aciklama: "Kök durumundaki üçlülerde kök katlanır. Beşli atlanabilir (üç kök, bir üçlü), üçlü atlanmaz, yeden katlanmaz.",
    },
  ]),
];
