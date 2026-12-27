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

export function SoruOnizleme({ type, prompt, choices, dogruSik, bosluk, explanation, aciklamaBasligi, ust }: Props) {
  const ayrik = type === "fill" || type === "num" ? bosluklariAyir(prompt, bosluk) : null;
  return (
    <article className="question">
      <header>
        <span className="q-num">Soru</span>
        {ust}
      </header>
      <Markdown text={(ayrik ? ayrik.metin : prompt) || "Soru metni burada görünür."} />
      {type === "tf" && <div className="sik-listesi"><Sik name="onizleme" harf="D" harfGizli secili={false}>Doğru</Sik><Sik name="onizleme" harf="Y" harfGizli secili={false}>Yanlış</Sik></div>}
      {type === "mcq" && (
        <div className="sik-listesi">
          {choices.map((c, i) => (
            <Sik key={i} name="onizleme" harf={String.fromCharCode(65 + i)} secili={false} durum={dogruSik === i ? "dogru" : undefined}>{inline(c)}</Sik>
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
      {explanation && (
        <footer>
          {aciklamaBasligi && <strong>{aciklamaBasligi}</strong>}
          <Cozum key={explanation} text={explanation} tumu />
        </footer>
      )}
    </article>
  );
}
