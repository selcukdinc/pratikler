import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { md } from "../dersler/tipler";
import { Markdown } from "./Markdown";

const ciz = (s: string) => renderToStaticMarkup(<Markdown text={md(s)} />);

describe("Markdown", () => {
  it("kalın yazının içindeki kodu çizer, koddaki yıldız kalını bölmez", () => {
    expect(ciz("**~*p~ (değer):** oku")).toBe('<div class="md"><p><strong><code>*p</code> (değer):</strong> oku</p></div>');
  });
  it("not kutusundaki kod bloğu kutunun içinde kalır", () => {
    expect(ciz('> **Çözümlü örnek:** bak\n>\n> ~~~c\n> printf("a\\\\n");\n>\n> x = 1;\n> ~~~\n>\n> Son.')).toBe(
      '<div class="md"><aside class="not not-ornek"><p><strong>Çözümlü örnek:</strong> bak</p><pre class="code">printf(&quot;a\\n&quot;);\n\nx = 1;</pre><p>Son.</p></aside></div>',
    );
  });
});
