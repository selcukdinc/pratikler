// Elle hazırlanmış benzer sorusu (istemci içeriğinde benzerSorular) olmayan sorular için
// "Benzerini çöz" yığını: aynı kavramın, sayfada görünmeyen soruları.
import type { Question } from "../../shared/api";

const EN_COK = 3;

function farki(ust: Question, q: Question): string {
  if (q.type !== ust.type) {
    if (q.type === "tf") return "Bu kez bir cümle verilecek: doğru mu, yanlış mı?";
    if (q.type === "mcq") return "Aynı konu, bu kez şıklı.";
    if (q.type === "yaz") return "Bu kez çözümü baştan sona sen yazacaksın.";
    return ust.type === "mcq" ? "Şık yok, cevabı sen yazacaksın." : "Cevabı sen yazacaksın.";
  }
  if (q.difficulty > ust.difficulty) return "Aynı konu, bir adım daha zor.";
  if (q.difficulty < ust.difficulty) return "Aynı konu, daha kısa bir soru.";
  return "Aynı konuya başka yerden bakıyor.";
}

// haric: sayfada zaten duran sorular; seçilenler de eklenir ki iki yığında aynı soru çıkmasın
export function benzerleriBul(ust: Question, havuz: Iterable<Question>, haric: Set<string>, ikizler: string[][]): { q: Question; fark: string }[] {
  if (!ust.kavram || ust.type === "code") return [];
  const ikiz = new Set(ikizler.filter((g) => g.includes(ust.id)).flat());
  const secilen: Question[] = [];
  // Yakın zorluktan başlar; eşit uzaklıkta zor olan sonra gelir
  const adaylar = [...havuz]
    .filter((q) => q.kavram === ust.kavram && q.week === ust.week && q.type !== "code" && q.id !== ust.id && !haric.has(q.id) && !ikiz.has(q.id))
    .sort((a, b) => Math.abs(a.difficulty - ust.difficulty) - Math.abs(b.difficulty - ust.difficulty) || a.difficulty - b.difficulty);
  for (const q of adaylar) {
    if (secilen.length === EN_COK) break;
    if (ikizler.some((g) => g.includes(q.id) && secilen.some((s) => g.includes(s.id)))) continue;
    secilen.push(q);
    haric.add(q.id);
  }
  return secilen.sort((a, b) => a.difficulty - b.difficulty).map((q) => ({ q, fark: farki(ust, q) }));
}
