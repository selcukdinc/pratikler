// Sanal Lab senaryolarının verisi. Pasajlar kendi yazımımızdır; armoni.test.ts her
// koralin kurallara uyduğunu, her doldurma senaryosunun çözümü olduğunu ve hatalı
// korallerde söylenen sayıda hata bulunduğunu sınar.
import { KORAL_G, KORAL_G_ROMA } from "../pasajlar.ts";

export interface AnalizKorali {
  ad: string;
  ton: string;
  pasaj: string;
  roma: string[];
}

export const ANALIZ_KORALLERI: AnalizKorali[] = [
  { ad: "Sol minör", ton: "g", pasaj: KORAL_G, roma: KORAL_G_ROMA },
  { ad: "Fa majör", ton: "F", pasaj: "F3 F4 A4 C5:4, D3 F4 A4 D5:4, Bb2 F4 Bb4 D5:4, C3 E4 G4 C5:4 | F3 F4 A4 C5:4, G3 D4 G4 Bb4:4, C4 E4 G4 C5:2 | F3 F4 A4 C5:1", roma: ["I", "vi", "IV", "V", "I", "ii", "V", "I"] },
  { ad: "La minör", ton: "a", pasaj: "A2 C4 E4 A4:4, D3 D4 F4 A4:4, E3 B3 E4 G#4:4, A3 C4 E4 A4:4 | F3 C4 F4 A4:4, D3 B3 F4 B4:4, E3 B3 E4 G#4:2 | A3 C4 E4 A4:1", roma: ["i", "iv", "V", "i", "VI", "ii°6", "V", "i"] },
  { ad: "Si bemol majör", ton: "Bb", pasaj: "Bb3 D4 F4 Bb4:4, A3 C4 F4 C5:4, G3 D4 G4 Bb4:4, Eb3 Eb4 G4 Bb4:4 | F3 D4 F4 Bb4:4, F3 C4 F4 A4:4, Bb3 D4 F4 Bb4:2", roma: ["I", "V6", "vi", "IV", "I64", "V", "I"] },
  { ad: "Mi minör", ton: "e", pasaj: "E3 E4 G4 B4:4, C3 E4 G4 C5:4, A2 E4 A4 C5:4, B2 D#4 F#4 B4:4 | E3 E4 G4 B4:4, A3 E4 A4 C5:4, B3 D#4 F#4 B4:2 | E3 E4 G4 B4:1", roma: ["i", "VI", "iv", "V", "i", "iv", "V", "i"] },
  { ad: "Do majör", ton: "C", pasaj: "C4 G4 C5 E5:4, G3 G4 B4 D5:4, A3 E4 A4 C5:4, F3 F4 A4 C5:4 | C3 E4 G4 C5:4, F3 D4 A4 D5:4, G3 D4 G4 B4:2 | C4 E4 G4 C5:1", roma: ["I", "V", "vi", "IV", "I", "ii6", "V", "I"] },
];

// Hızlı tanı: rastgele akorlar bu roman rakamlarından seçilir
export const TANI_MAJOR = ["I", "ii", "iii", "IV", "V", "vi", "I6", "ii6", "IV6", "V6", "vi6", "vii°6", "I64"];
export const TANI_MINOR = ["i", "iv", "V", "VI", "III", "i6", "iv6", "V6", "ii°6", "VI6", "vii°6"];

export interface MelodiSenaryosu {
  ton: string;
  roma: string[];
}

// Akor dizisine melodi yazma (her akora bir dörtlük)
export const MELODI_SENARYOLARI: MelodiSenaryosu[] = [
  { ton: "G", roma: ["I", "IV", "V", "I", "vi", "ii", "V", "I"] },
  { ton: "C", roma: ["I", "V", "vi", "IV", "I", "ii", "V", "I"] },
  { ton: "a", roma: ["i", "iv", "V", "i", "VI", "iv", "V", "i"] },
  { ton: "Bb", roma: ["I", "IV", "I", "V", "vi", "IV", "V", "I"] },
  { ton: "e", roma: ["i", "V", "i", "iv", "VI", "iv", "V", "i"] },
  { ton: "D", roma: ["I", "vi", "IV", "V", "I", "IV", "V", "I"] },
  { ton: "d", roma: ["i", "VI", "iv", "V", "i", "iv", "V", "i"] },
];

export interface DoldurmaSenaryosu {
  ton: string;
  roma: string;
  S: string;
  B: string;
  // İstenen yapı; verilmezse serbest
  yapi?: "yakin" | "acik";
}

// Soprano ve bas verilmiş, alto ile tenor doldurulacak
export const DOLDURMA_SENARYOLARI: DoldurmaSenaryosu[] = [
  { ton: "d", roma: "iv", S: "Bb4", B: "G2" },
  { ton: "Eb", roma: "vi", S: "Eb5", B: "C3", yapi: "yakin" },
  { ton: "b", roma: "VI", S: "B4", B: "G2", yapi: "acik" },
  { ton: "E", roma: "ii", S: "C#5", B: "F#2", yapi: "yakin" },
  { ton: "c", roma: "V", S: "D5", B: "G2", yapi: "acik" },
  { ton: "A", roma: "IV", S: "F#5", B: "D3", yapi: "acik" },
  { ton: "f", roma: "iv", S: "F5", B: "Bb2", yapi: "acik" },
  { ton: "D", roma: "vi", S: "D5", B: "B2", yapi: "yakin" },
  { ton: "g", roma: "III", S: "F5", B: "Bb2" },
  { ton: "F", roma: "ii", S: "D5", B: "G2", yapi: "acik" },
];

export interface HataliKoral {
  ad: string;
  ton: string;
  pasaj: string;
  roma: string[];
  // Denetimin bulduğu hata sayısı (uyarılar hariç)
  hata: number;
}

// Tezgahta düzeltilecek koraller: her biri temiz bir koralden birkaç notası bozularak yazıldı
export const HATALI_KORALLER: HataliKoral[] = [
  {
    ad: "Do majör",
    ton: "C",
    pasaj: "C3 G3 E4 C5:4, F3 A3 F4 C5:4, G3 B3 G4 D5:4, C3 C4 G4 E5:4 | A2 E4 A4 C5:4, F2 F4 A4 C5:4, G2 D4 G4 B4:2",
    roma: ["I", "IV", "V", "I", "vi", "IV", "V"],
    hata: 3,
  },
  {
    ad: "La minör",
    ton: "a",
    pasaj: "A2 E3 C4 A4:4, D3 F3 D4 A4:4, E3 G3 E4 B4:4, A2 E3 C4 A4:4 | F2 F3 C4 A4:4, D3 F3 D4 A4:4, E3 E3 G#4 B4:2",
    roma: ["i", "iv", "V", "i", "VI", "iv", "V"],
    hata: 7,
  },
  {
    ad: "Sol majör",
    ton: "G",
    pasaj: "G2 B3 D4 G4:4, C3 C4 E4 G4:4, D3 A3 D4 F#4:4, E3 B3 E4 G4:4 | C3 G3 E4 C5:4, D3 A3 F#4 D5:4, G2 B3 D4 G4:2",
    roma: ["I", "IV", "V", "vi", "IV", "V", "I"],
    hata: 6,
  },
];
