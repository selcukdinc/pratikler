// Yazılmakta olan bir sorunun sitede nasıl görüneceği: panelde ve soru öner sayfasında.

import { Cozum } from "./Cozum";
import type { ReactNode } from "react";
import { Sik } from "./Sik";
import { Markdown, inline } from "./Markdown";
import { boslukEtiketi, bosluklariAyir } from "../lib/bosluk";

interface Props {
  type: "tf" | "mcq" | "fill" | "num" | "code";
  prompt: string;
  choices: string[];
  dogruSik?: number;
  bosluk: number;
  explanation: string;
  aciklamaBasligi?: string;
  ust?: ReactNode;
}

const ORNEK_METIN: Record<Props["type"], string> = {
  mcq: "Örnek: Aşağıdakilerden hangisi bu kavramın temel özelliğidir?",
  tf: "Örnek: Bu ifade her koşulda geçerlidir.",
  fill: "Örnek: Verilen işlem sonucunda elde edilen değer nedir?",
  num: "Örnek: Devrenin çıkış gerilimi kaç volttur?",
  code: "Örnek: Verilen giriş için beklenen çıkışı üreten kodu yaz.",
};

const ORNEK_SIKLAR = [
  "Doğru olan birinci seçenek",
  "İkinci seçenek",
  "Üçüncü seçenek",
  "Dördüncü seçenek",
];

export function SoruOnizleme({ type, prompt, choices, dogruSik, bosluk, explanation, aciklamaBasligi, ust }: Props) {
  const bos = !prompt.trim() && !explanation.trim() && (type !== "mcq" || choices.every((c) => !c.trim()));
  const gosterilenMetin = bos ? ORNEK_METIN[type] : prompt;
  const gosterilenSiklar = bos ? ORNEK_SIKLAR : choices;
  const gosterilenAciklama = bos ? "Cevaptan sonra görünecek kısa açıklama burada yer alır." : explanation;
  const ayrik = !bos && (type === "fill" || type === "num") ? bosluklariAyir(prompt, bosluk) : null;

  return (
    <article className={`question${bos ? " onizleme-ornek" : ""}`}>
      <header>
        <span className="q-num">{bos ? "Örnek görünüm" : "Soru"}</span>
        {ust}
      </header>
      <Markdown text={(ayrik ? ayrik.metin : gosterilenMetin) || "Soru metni burada görünür."} />
      {type === "tf" && <div className="sik-listesi"><Sik name="onizleme" harf="D" harfGizli secili={false}>Doğru</Sik><Sik name="onizleme" harf="Y" harfGizli secili={false}>Yanlış</Sik></div>}
      {type === "mcq" && (
        <div className="sik-listesi">
          {gosterilenSiklar.map((c, i) => (
            <Sik key={i} name="onizleme" harf={String.fromCharCode(65 + i)} secili={false} durum={dogruSik === i ? "dogru" : undefined}>
              {c.trim() ? inline(c) : <span className="hint">{String.fromCharCode(65 + i)} şıkkı…</span>}
            </Sik>
          ))}
        </div>
      )}
      {(type === "fill" || type === "num") && (
        <div className="choices">
          {Array.from({ length: bosluk }, (_, i) => (
            <label key={i} className="bosluk">
              <span className="bosluk-etiket">
                {boslukEtiketi(i, bosluk)}
                {ayrik?.adlar[i] && <>: {inline(ayrik.adlar[i]!)}</>}
              </span>
              <input className="mono" disabled />
            </label>
          ))}
        </div>
      )}
      {gosterilenAciklama && (
        <footer>
          {aciklamaBasligi && <strong>{aciklamaBasligi}</strong>}
          <Cozum key={gosterilenAciklama} text={gosterilenAciklama} tumu />
        </footer>
      )}
    </article>
  );
}
