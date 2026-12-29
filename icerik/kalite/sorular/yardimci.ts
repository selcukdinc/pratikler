// Kalite ve Güvence Sistemleri soru yardımcısı. Sorular final çalışma sorularındaki
// metniyle kalır; şıklı sorular mcq, açık uçlular yaz olur. Konu kimliği kg-h<hafta>.
import { kalite } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru } from "../../tipler.ts";

const { sinavdan } = yardimcilar(kalite.kavramlar);

interface Govde {
  // Çalışma sorularındaki soru numarası (1-75)
  no: number;
  kavram: string;
  zorluk: 1 | 2 | 3;
  soru: string;
  aciklama: string;
  secenekler?: string[];
  dogru?: number;
}

export const calisma = (hafta: number, liste: Govde[]): Soru[] =>
  sinavdan(
    hafta,
    `kg-h${hafta}`,
    liste.map(({ no, ...s }) => ({ ...s, id: `kg-${String(no).padStart(2, "0")}`, tip: s.secenekler ? "mcq" : "yaz", sinav: `Final çalışma soruları, soru ${no}` }) as SinavGovde),
  ).map((s) => ({ ...s, etiketler: ["calisma"] }));
