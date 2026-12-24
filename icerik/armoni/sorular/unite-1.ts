// 1. ünite: diyatonik akorlar ve roman rakamları (Kostka & Payne, 4. bölüm)
import { turet, type Soru } from "./yardimci.ts";

const U = 1;
const REF = "Kostka & Payne, 4. bölüm";

export const unite1: Soru[] = [
  ...turet(U, "u1-roma", REF, [
    {
      id: "ta-u1-buyuk-harf", tip: "mcq", zorluk: 1,
      soru: "Roman rakamı büyük harfle (IV gibi) yazılmışsa akor hangi türdendir?",
      secenekler: ["Majör üçlü", "Minör üçlü", "Eksik üçlü", "Artık üçlü"],
      dogru: 0,
      aciklama: "Büyük harf majör, küçük harf minör üçlüdür. Eksik üçlü küçük harf ve ° ile (vii°), artık üçlü büyük harf ve + ile (III+) yazılır.",
    },
    {
      id: "ta-u1-majorde-vii", tip: "mcq", zorluk: 1,
      soru: "Majör tonda yedinci basamağa kurulan üçlü nasıl yazılır?",
      secenekler: ["vii°", "VII", "vii", "VII+"],
      dogru: 0,
      aciklama: "Do majörde Si-Re-Fa: Si ile Re arası küçük 3'lü, Si ile Fa arası eksik 5'li. Küçük 3'lü ve eksik 5'liden oluşan akor eksik üçlüdür: vii°.",
    },
    {
      id: "ta-u1-majorde-minorler", tip: "mcq", zorluk: 2,
      soru: "Majör tonda hangi üç basamağın üçlüsü minördür?",
      secenekler: ["ii, iii ve vi", "ii, IV ve vi", "iii, V ve vi", "I, IV ve V"],
      dogru: 0,
      aciklama: "Majörde I, IV ve V majör; ii, iii ve vi minör; vii° eksiktir.",
    },
    {
      id: "ta-u1-re-major-akor", tip: "mcq", zorluk: 2,
      soru: "Re majörde aşağıdaki akorun roman rakamı nedir?\n\n[[G-S1-01]]",
      secenekler: ["ii", "IV", "vi", "iii"],
      dogru: 0,
      aciklama: "Notalar Mi, Sol ve Si: üçlü yığını Mi-Sol-Si, kök Mi. Mi, Re majörün 2. basamağıdır; Mi-Sol küçük 3'lü olduğu için akor minör: ii. Basta kök olduğu için çevrim rakamı yok.",
    },
    {
      id: "ta-u1-bb-vi", tip: "mcq", zorluk: 2,
      soru: "Si bemol majörde aşağıdaki akor hangisidir?\n\n[[G-S1-06]]",
      secenekler: ["vi", "iii", "I6", "ii"],
      dogru: 0,
      aciklama: "Sol, Si bemol ve Re: kök Sol. Sol, Si bemol majörün 6. basamağı; Sol-Si bemol küçük 3'lü, akor minör: vi.",
    },
  ]),
  ...turet(U, "u1-minor", REF, [
    {
      id: "ta-u1-minor-v", tip: "mcq", zorluk: 2,
      soru: "Mi minörde aşağıdaki akorun roman rakamı nedir?\n\n[[G-S1-02]]",
      secenekler: ["V", "v", "III", "VII"],
      dogru: 0,
      aciklama: "Si, Re diyez ve Fa diyez: kök Si, Mi minörün 5. basamağı. Re diyez, yükseltilmiş 7. basamaktır (yeden); Si-Re diyez büyük 3'lü olduğu için akor majör: V.",
    },
    {
      id: "ta-u1-yeden-neden", tip: "tf", zorluk: 1,
      soru: "Minör tonda V akorunun majör olması için dizinin 7. basamağı yarım ses yükseltilir.",
      dogru: true,
      aciklama: "Doğal minörde 7. basamak toniğin tam ses altındadır ve v minördür. Yükseltilince yarım ses altına gelir (yeden), V majör ve vii° eksik olur.",
    },
    {
      id: "ta-u1-minor-iii", tip: "mcq", zorluk: 2,
      soru: "La minörde Do-Mi-Sol akoru nasıl yazılır?",
      secenekler: ["III", "iii", "III+", "VI"],
      dogru: 0,
      aciklama: "Do, La minörün 3. basamağı. III doğal minörden gelir (Sol yükseltilmez); Do-Mi-Sol majör üçlü: III. Sol diyez kullanılsaydı artık üçlü III+ olurdu.",
    },
    {
      id: "ta-u1-re-minor-vii", tip: "mcq", zorluk: 3,
      soru: "Re minörde aşağıdaki akor hangisidir?\n\n[[G-S1-07]]",
      secenekler: ["vii°", "VII", "V", "iii"],
      dogru: 0,
      aciklama: "Do diyez, Mi ve Sol: kök Do diyez, yani yükseltilmiş 7. basamak (yeden). Do diyez-Mi küçük 3'lü, Do diyez-Sol eksik 5'li: vii°. Doğal Do'nun üstüne kurulsaydı VII olurdu.",
    },
  ]),
  ...turet(U, "u1-cevrim", REF, [
    {
      id: "ta-u1-alti", tip: "mcq", zorluk: 1,
      soru: "I6 yazısındaki 6 neyi söyler?",
      secenekler: ["Basta akorun üçlüsü var", "Basta akorun beşlisi var", "Akorun yedilisi var", "Akor 6. basamakta"],
      dogru: 0,
      aciklama: "6, birinci çevrimdir: basta üçlü vardır. 64 ikinci çevrim (basta beşli); basamak rakamın kendisiyle (I, vi) gösterilir.",
    },
    {
      id: "ta-u1-fa-iv6", tip: "mcq", zorluk: 2,
      soru: "Fa majörde aşağıdaki akorun tam adı nedir?\n\n[[G-S1-03]]",
      secenekler: ["IV6", "IV", "vi", "IV64"],
      dogru: 0,
      aciklama: "Notalar Si bemol, Re ve Fa: kök Si bemol, Fa majörün 4. basamağı, majör üçlü. Basta Re, yani üçlü var: birinci çevrim, IV6.",
    },
    {
      id: "ta-u1-v65", tip: "mcq", zorluk: 3,
      soru: "Sol majörde aşağıdaki yedili akor hangisidir?\n\n[[G-S1-04]]",
      secenekler: ["V65", "V7", "V43", "vii°6"],
      dogru: 0,
      aciklama: "Re, Fa diyez, La ve Do: kökü Re olan dominant yedili. Basta Fa diyez, yani üçlü var; yedili akorun birinci çevrimi 65 ile yazılır: V65.",
    },
    {
      id: "ta-u1-42", tip: "tf", zorluk: 2,
      soru: "Yedili akorda basta yedili varsa çevrim rakamı 42 (ya da 2) yazılır.",
      dogru: true,
      aciklama: "Yedili akorların rakamları: kök durumu 7, birinci çevrim 65, ikinci çevrim 43, üçüncü çevrim (basta yedili) 42.",
    },
  ]),
  ...turet(U, "u1-analiz", REF, [
    {
      id: "ta-u1-koral-3", tip: "mcq", zorluk: 2,
      soru: "Sol minördeki bu koralde 3. akorun roman rakamı nedir?\n\n[[G-S1-05]]",
      secenekler: ["V", "v", "III", "vii°"],
      dogru: 0,
      aciklama: "3. akorda Re, Fa diyez ve La var: kök Re, 5. basamak. Fa diyez yeden olduğu için akor majör: V.",
    },
    {
      id: "ta-u1-koral-9", tip: "mcq", zorluk: 3,
      soru: "Aynı koralde 9. akor hangisidir?\n\n[[G-S1-05]]",
      secenekler: ["ii°6", "iv", "ii°", "VI6"],
      dogru: 0,
      aciklama: "9. akorda Do, La, Do ve Mi bemol var: üçlü yığını La-Do-Mi bemol, kök La. La, Sol minörün 2. basamağı; La-Mi bemol eksik 5'li, akor eksik: ii°. Basta Do (üçlü) olduğu için ii°6.",
    },
    {
      id: "ta-u1-koral-8", tip: "mcq", zorluk: 2,
      soru: "Aynı koralde 8. akorun basında Si bemol var. Akor hangisidir?\n\n[[G-S1-05]]",
      secenekler: ["i6", "III", "i64", "VI"],
      dogru: 0,
      aciklama: "Notalar Si bemol, Sol, Re ve Sol: kök Sol, yani i. Basta üçlü (Si bemol) olduğu için birinci çevrim: i6.",
    },
    {
      id: "ta-u1-analiz-adim", tip: "mcq", zorluk: 1,
      soru: "Dört sesli bir akoru analiz ederken kökü bulmanın yolu hangisidir?",
      secenekler: ["Notaları üçlüler yığını olarak dizip en alttakini bulmak", "Bastaki notayı her durumda akorun kökü saymak", "Sopranodaki en yüksek notayı akorun kökü saymak", "En çok tekrarlanan notayı akorun kökü saymak"],
      dogru: 0,
      aciklama: "Akorun notaları üst üste üçlüler olacak biçimde dizilince en alttaki nota köktür. Bas yalnız kök durumunda köktür; çevrimde basta üçlü ya da beşli olur.",
    },
  ]),
];
