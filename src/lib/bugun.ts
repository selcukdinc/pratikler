// "Bugün" süzgeci: geçmişe bakmadan, kişinin bugün hangi soruları çözdüğü. Gün Türkiye
// saatiyle başlar (günlük hedefle aynı). Bir soru bugün birkaç kez cevaplandıysa genel
// durumla aynı kural geçerlidir: bugün en az bir kez doğruysa "dogru", değilse "yanlis".

import { useSyncExternalStore } from "react";
import { benzerleriAyikla } from "../../shared/benzerler";
import type { SoruDurumlari } from "../../shared/api";
import { bugunDurumlar, bugunuIzle } from "./kuyruk";

export type BugunSecimi = "bugun-dogru" | "bugun-yanlis" | "bugun-yok";
export const BUGUNLER: [BugunSecimi, string][] = [
  ["bugun-dogru", "Çözdüklerim"], ["bugun-yanlis", "Çözemediklerim"], ["bugun-yok", "Bakmadıklarım"],
];

const DURUM = { "bugun-dogru": "dogru", "bugun-yanlis": "yanlis", "bugun-yok": undefined } as const;

// Listeyi bugünkü duruma göre süzer, aynı bilgiyi soran ikizleri teke indirir. Bugün
// cevaplanan soru, ikizi daha önce çözüldü diye listeden düşmesin: ikizler sonra ayıklanır.
export function bugunSuz<T extends { id: string }>(
  liste: T[], secim: BugunSecimi | "", bugun: SoruDurumlari, denendi: (id: string) => boolean, benzerler: string[][],
): T[] {
  if (!secim) return benzerleriAyikla(liste, denendi, benzerler);
  const uyar = (q: T) => bugun[q.id] === DURUM[secim];
  return secim === "bugun-yok"
    ? benzerleriAyikla(liste, denendi, benzerler).filter(uyar)
    : benzerleriAyikla(liste.filter(uyar), denendi, benzerler);
}

export function bugunSay(bugun: SoruDurumlari): { dogru: number; yanlis: number; toplam: number } {
  const d = Object.values(bugun);
  const dogru = d.filter((x) => x === "dogru").length;
  return { dogru, yanlis: d.length - dogru, toplam: d.length };
}

// Bugünkü durumlar; cevap verdikçe ve gece yarısı kendiliğinden yenilenir
export const useBugun = (): SoruDurumlari => useSyncExternalStore(bugunuIzle, bugunDurumlar);
