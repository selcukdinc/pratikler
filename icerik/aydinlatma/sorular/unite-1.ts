// 1. ünite: Tesisat tarifleri (Elektrik İç Tesisleri Yönetmeliği, tanımlar)
import { sinav, turet, type Soru } from "./yardimci.ts";

const U = 1;
const SIRA = "Enerjinin yolu: şebeke → yapı bağlantı hattı → yapı giriş hattı → yapı bağlantı kutusu → **ana kolon** → ana pano → **kolon** → dağıtım tablosu → **linye** → son buat → **sorti** → lamba ya da priz.";

export const unite1: Soru[] = [
  ...sinav(U, [
    {
      id: "at-c-hatlar", tip: "yaz", zorluk: 2, kavram: "u1-linye",
      soru: "Ana kolon hattı, kolon hattı, linye hattı ve sorti hattını tarif ediniz.",
      aciklama: `- **Ana kolon hattı:** Dağıtım şirketinin besleme noktasından tüketicinin ilk dağıtım noktasına (ana tablo, ana pano, sayaç) kadar olan hat.\n- **Kolon hattı:** İlk dağıtım noktasından diğer dağıtım tablolarına giden hatlar.\n- **Linye hattı:** Dağıtım tablosundan son buata kadar olan hat (sigorta ile buat arası).\n- **Sorti hattı:** Linye üzerindeki buattan aydınlatma armatürüne ya da prize kadar olan hat.\n\n${SIRA}`,
    },
    {
      id: "at-c-yapi", tip: "yaz", zorluk: 2, kavram: "u1-giris",
      soru: "Yapı bağlantı hattı ile yapı giriş hattını tarif ediniz.",
      aciklama: "- **Yapı bağlantı hattı** (besleme, irtibat ya da rakordman hattı): Dağıtım şebekesi ile yapı giriş hattı arasındaki bağlantıdır; dağıtım direğinden ya da kablosundan binaya gelen bölüm.\n- **Yapı giriş hattı:** Havai hatta, yapının dışındaki izolatörler ile yapı bağlantı kutusu arasındaki hattır. Yer altından girişte, kablonun yapıya girdiği nokta ile yapı bağlantı kutusu arasıdır.\n\nİkisinin sınırı yapının kendisidir: bağlantı hattı dışarıda, giriş hattı yapıya girişten kutuya kadardır.",
    },
    {
      id: "at-c-tesisler", tip: "yaz", zorluk: 2, kavram: "u1-tesis",
      soru: "Kuvvetli akım tesisi, zayıf akım tesisi, şebeke, dağıtım şebekesi ve tüketici tesisini tarif ediniz.",
      aciklama: "- **Kuvvetli akım tesisi:** İnsanlar, hayvanlar ve eşyalar için bazı durumlarda tehlikeli olabilen ve elektrik enerjisinin üretimi, dönüştürülmesi, iletimi, dağıtımı ve kullanılmasını sağlayan tesis.\n- **Zayıf akım tesisi:** Normal durumda insan ve eşya için tehlikeli olmayan akımların geçtiği tesis: telefon, zil, anten, yangın alarmı.\n- **Şebeke:** Akım kaynağından tüketim araçlarının bağlantı ucuna kadar olan hava hatları ve kabloların tümü.\n- **Dağıtım şebekesi:** Akım kaynağından tüketici tesisine kadar olan bölüm.\n- **Tüketici tesisi:** Yapı bağlantı kutusundan sonraki bölüm.",
    },
  ]),
  ...turet(U, "u1-tesis", [
    {
      id: "at-t1-zayif", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi zayıf akım tesisidir?",
      secenekler: ["Yangın alarm tesisatı", "Priz tesisatı", "Motor besleme hattı", "Aydınlatma linyesi"],
      dogru: 0,
      aciklama: "Telefon, zil, anten ve yangın alarmı zayıf akım; aydınlatma, priz ve motor devreleri kuvvetli akım tesisidir.",
    },
    {
      id: "at-t1-tuketici", tip: "mcq", zorluk: 2,
      soru: "Tüketici tesisi nereden başlar?",
      secenekler: ["Yapı bağlantı kutusundan sonra", "Dağıtım trafosundan sonra", "Şebeke direğinden sonra", "Son buattan sonra"],
      dogru: 0,
      aciklama: "Yapı bağlantı kutusu, dağıtım şebekesi ile tüketici tesisi arasındaki sınırdır.",
    },
  ]),
  ...turet(U, "u1-giris", [
    {
      id: "at-t1-rakordman", tip: "mcq", zorluk: 1,
      soru: "\"Rakordman hattı\" ya da \"irtibat hattı\" hangi hattın başka adıdır?",
      secenekler: ["Yapı bağlantı hattı", "Yapı giriş hattı", "Kolon hattı", "Linye hattı"],
      dogru: 0,
      aciklama: "Dağıtım şebekesini yapı giriş hattına bağlayan hattır.",
    },
    {
      id: "at-t1-giris-yeri", tip: "tf", zorluk: 2,
      soru: "Havai hatla beslenen yapıda, izolatörler ile yapı bağlantı kutusu arasındaki hat yapı giriş hattıdır.",
      dogru: true,
      aciklama: "Yer altından beslemede ise kablonun yapıya girdiği nokta ile kutu arasıdır.",
    },
  ]),
  ...turet(U, "u1-kolon", [
    {
      id: "at-t1-ana-kolon", tip: "mcq", zorluk: 1,
      soru: "Dağıtım şirketinin besleme noktasından ana panoya kadar olan hat hangisidir?",
      secenekler: ["Ana kolon hattı", "Kolon hattı", "Linye hattı", "Sorti hattı"],
      dogru: 0,
      aciklama: SIRA,
    },
    {
      id: "at-t1-kolon", tip: "mcq", zorluk: 1,
      soru: "Apartmanın ana panosundan 3. kattaki dairenin dağıtım tablosuna giden hat hangisidir?",
      secenekler: ["Kolon hattı", "Ana kolon hattı", "Sorti hattı", "Yapı giriş hattı"],
      dogru: 0,
      aciklama: "İlk dağıtım noktasından diğer tablolara giden hatlar kolon hattıdır.",
    },
  ]),
  ...turet(U, "u1-linye", [
    {
      id: "at-t1-sorti", tip: "mcq", zorluk: 1,
      soru: "Buattan prize kadar olan hat hangisidir?",
      secenekler: ["Sorti hattı", "Linye hattı", "Kolon hattı", "Ana kolon hattı"],
      dogru: 0,
      aciklama: "Linye tablodan son buata kadardır; buattan lambaya ya da prize giden son parça sortidir.",
    },
    {
      id: "at-t1-siralama", tip: "mcq", zorluk: 2,
      soru: "Enerjinin tüketiciye geliş sırası hangisinde doğrudur?",
      secenekler: ["Ana kolon, kolon, linye, sorti", "Kolon, ana kolon, linye, sorti", "Ana kolon, linye, kolon, sorti", "Linye, sorti, ana kolon, kolon"],
      dogru: 0,
      aciklama: SIRA,
    },
    {
      id: "at-t1-linye-sigorta", tip: "tf", zorluk: 1,
      soru: "Linye hattı, dağıtım tablosundaki sigortadan başlayıp son buatta biter.",
      dogru: true,
      aciklama: "Her linyenin tabloda kendi sigortası vardır; aydınlatma ve priz linyeleri ayrılır.",
    },
  ]),
];
