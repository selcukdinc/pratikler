import { describe, expect, it } from "vitest";
import { htmlKacir, kabuk, kodSablonu, metinParagraflari, type KodAmaci } from "./eposta-sablon";

describe("htmlKacir", () => {
  it("HTML özel karakterlerinin tamamını kaçırır", () => {
    expect(htmlKacir(`<script>alert("x" & 'y')</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;",
    );
  });
});

describe("kabuk", () => {
  it("ortak tablo yapısını, koyu tema meta etiketlerini, ön başlığı ve altbilgiyi üretir", () => {
    const html = kabuk({
      baslik: "Deneme Başlığı",
      onBaslik: "Ön izleme metni",
      etiket: "BİLDİRİM",
      icerikHtml: "<p>Merhaba</p>",
    });

    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain('<html lang="tr"');
    expect(html).toContain('<meta name="color-scheme" content="light dark" />');
    expect(html).toContain('<meta name="supported-color-schemes" content="light dark" />');
    expect(html).toContain("@media (prefers-color-scheme: dark)");
    expect(html).toContain("<!--[if mso]>");
    expect(html).toContain('role="presentation"');
    expect(html).toContain("Ön izleme metni");
    expect(html).toContain("&#847;&zwnj;&nbsp;");
    expect(html).toContain("Deneme Başlığı");
    expect(html).toContain("BİLDİRİM");
    expect(html).toContain("<p>Merhaba</p>");
    expect(html).toContain("pratikler.selcukdinc.dev");
  });

  it("baslik, onBaslik ve etiket alanlarındaki zararlı HTML'i kaçırır", () => {
    const zararli = `<script>alert("a" & 'b')</script>`;
    const kacirilmis = htmlKacir(zararli);
    const html = kabuk({
      baslik: zararli,
      onBaslik: zararli,
      etiket: zararli,
      icerikHtml: "<p>Temiz</p>",
    });

    expect(html).not.toContain("<script>");
    expect(html).toContain(`<title>${kacirilmis}</title>`);
    expect(html).toContain(kacirilmis);
  });

  it("SVG, base64 görsel, harici yazı tipi veya takip pikseli içermez", () => {
    const html = kabuk({ baslik: "Test", icerikHtml: "<p>İçerik</p>" });

    expect(html.toLowerCase()).not.toContain("<svg");
    expect(html.toLowerCase()).not.toContain("data:image");
    expect(html.toLowerCase()).not.toContain("<img");
    expect(html.toLowerCase()).not.toContain("fonts.googleapis.com");
    expect(html.toLowerCase()).not.toContain("@import");
    expect(html.toLowerCase()).not.toContain("url(http");
  });
});

describe("kodSablonu", () => {
  const amaclar: Array<{ amac: KodAmaci; beklenenBaslik: string; beklenenEtiket: string }> = [
    { amac: "kayit", beklenenBaslik: "Pratikler&#39;e hoş geldin", beklenenEtiket: "HESAP DOĞRULAMA" },
    { amac: "reset", beklenenBaslik: "Parolanı sıfırla", beklenenEtiket: "PAROLA SIFIRLAMA" },
    { amac: "email", beklenenBaslik: "Yeni e-postanı doğrula", beklenenEtiket: "E-POSTA DEĞİŞİKLİĞİ" },
  ];

  it("üç amaç için de ayrı başlık, 15 dakika uyarısı, güvenlik notu ve altbilgi içerir", () => {
    const basliklar = new Set<string>();

    for (const { amac, beklenenBaslik, beklenenEtiket } of amaclar) {
      const html = kodSablonu({ amac, kod: "482913" });
      basliklar.add(beklenenBaslik);

      expect(html).toContain(beklenenBaslik);
      expect(html).toContain(beklenenEtiket);
      expect(html).toContain("15 dakika");
      expect(html).toContain("yok sayabilirsin");
      expect(html).toContain("kimseyle paylaşma");
      expect(html).toContain("pratikler.selcukdinc.dev");
      expect(html.toLowerCase()).not.toContain("<svg");
      expect(html.toLowerCase()).not.toContain("data:image");
    }

    expect(basliklar.size).toBe(3);
  });

  it("6 haneli kodu bölmeden tek parça kopyalanabilir düğüm olarak yazar", () => {
    const kod = "739204";
    const html = kodSablonu({ amac: "kayit", kod });

    const eslesme = html.match(/class="ep-kod"[^>]*>([^<]+)</);
    expect(eslesme).not.toBeNull();
    expect(eslesme![1]).toBe(kod);
    expect(html).toContain("letter-spacing:");
    expect(html).toContain("ui-monospace");
  });

  it("cumle ve kod alanlarındaki kullanıcı kaynaklı HTML'i kaçırır", () => {
    const zararliCumle = `<img src=x onerror="alert('xss')"> & <b>selam</b>`;
    const zararliKod = `<script>123456</script>`;
    const html = kodSablonu({ amac: "reset", kod: zararliKod, cumle: zararliCumle });

    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img ");
    expect(html).toContain(htmlKacir(zararliCumle));
    expect(html).toContain(htmlKacir(zararliKod));
  });
});

describe("metinParagraflari", () => {
  it("düz metni güvenli paragraflara çevirir ve yalnızca http(s) bağlantıları link yapar", () => {
    const html = metinParagraflari(
      `Merhaba <script>x</script>\nSatır 2\n\nBak: https://pratikler.selcukdinc.dev/mesajlar/1\n\njavascript:alert(1)`,
    );

    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;x&lt;/script&gt;<br />Satır 2");
    expect(html).toContain('href="https://pratikler.selcukdinc.dev/mesajlar/1"');
    expect(html).not.toContain('href="javascript:');
  });
});
