import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("güvenlik başlıkları", () => {
  it("index.html'deki satır içi betiğin özeti CSP'de yazılı (betik değişince public/_headers da değişir)", () => {
    const betik = /<script>([\s\S]*?)<\/script>/.exec(readFileSync("index.html", "utf8"))![1]!;
    const ozet = createHash("sha256").update(betik).digest("base64");
    expect(readFileSync("public/_headers", "utf8")).toContain(`'sha256-${ozet}'`);
  });
});
