// İşlemsel e-postalar için ortak HTML kabuğu ve doğrulama kodu şablonu.
// E-posta istemcileri (Gmail, Outlook, Apple Mail) için tablo tabanlı düzen,
// satır içi stiller, sistem yazı tipleri ve açık/koyu tema desteği kullanır.
// Görsel veya SVG içermez; yalnızca HTML/CSS ile sıcak "kahve" temasını yansıtır.

export type KodAmaci = "kayit" | "reset" | "email";

export interface KabukSecenekleri {
  baslik: string;
  icerikHtml: string;
  onBaslik?: string;
  etiket?: string;
}

export interface KodSablonuSecenekleri {
  amac: KodAmaci;
  kod: string;
  cumle?: string;
}

const SITE_ADRESI = "pratikler.selcukdinc.dev";
const SITE_URL = `https://${SITE_ADRESI}`;

const YAZI_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const YAZI_SERIF = "Georgia, 'Times New Roman', serif";
const YAZI_MONO = "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

// Kullanıcıdan gelen tüm metinleri HTML bağlamında güvenli hale getirir.
export function htmlKacir(metin: string): string {
  return metin
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Düz metni güvenli HTML paragraflarına dönüştürür; yalnızca http(s) bağlantıları tıklanabilir yapar.
export function metinParagraflari(metin: string): string {
  const paragraflar = metin
    .trim()
    .split(/\n{2,}/)
    .filter((p) => p.trim().length > 0);

  return paragraflar
    .map((p) => {
      const parcalar = p.split(/(https?:\/\/[^\s<>"]+)/g);
      const html = parcalar
        .map((parca, i) => {
          if (i % 2 === 1) {
            const guvenli = htmlKacir(parca);
            return `<a href="${guvenli}" class="ep-baglanti" style="color:#8a4512;text-decoration:underline;word-break:break-all;">${guvenli}</a>`;
          }
          return htmlKacir(parca).replace(/\n/g, "<br />");
        })
        .join("");
      return `<p class="ep-metin" style="margin:0 0 14px 0;font-family:${YAZI_SANS};font-size:15px;line-height:1.6;color:#2e2118;">${html}</p>`;
    })
    .join("");
}

const AMAC_METIN: Record<KodAmaci, { etiket: string; baslik: string; varsayilanCumle: string; onBaslikEki: string }> = {
  kayit: {
    etiket: "HESAP DOĞRULAMA",
    baslik: "Pratikler'e hoş geldin",
    varsayilanCumle: "Pratikler hesabını açmak için bu kodu gir",
    onBaslikEki: "Kayıt doğrulama kodun",
  },
  reset: {
    etiket: "PAROLA SIFIRLAMA",
    baslik: "Parolanı sıfırla",
    varsayilanCumle: "Parolanı sıfırlamak için bu kodu gir",
    onBaslikEki: "Parola sıfırlama kodun",
  },
  email: {
    etiket: "E-POSTA DEĞİŞİKLİĞİ",
    baslik: "Yeni e-postanı doğrula",
    varsayilanCumle: "Yeni e-posta adresini doğrulamak için bu kodu gir",
    onBaslikEki: "E-posta doğrulama kodun",
  },
};

export function kabuk({ baslik, icerikHtml, onBaslik, etiket }: KabukSecenekleri): string {
  const guvenliBaslik = htmlKacir(baslik);
  const onIzleme = onBaslik ? htmlKacir(onBaslik) : guvenliBaslik;
  const gizliDolgu = "&#847;&zwnj;&nbsp;".repeat(40);
  const etiketHtml = etiket
    ? `<p class="ep-ust-etiket" style="margin:0 0 6px 0;font-family:${YAZI_SANS};font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#8a4512;">${htmlKacir(etiket)}</p>\n                    `
    : "";

  return `<!DOCTYPE html>
<html lang="tr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${guvenliBaslik}</title>
  <!--[if mso]>
  <noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
  <![endif]-->
  <style>
    :root { color-scheme: light dark; supported-color-schemes: light dark; }
    body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    @media only screen and (max-width: 600px) {
      .ep-sarici { padding: 16px 12px !important; }
      .ep-govde { padding: 24px 20px 22px 20px !important; }
      .ep-alt-kutu { padding: 16px 20px 20px 20px !important; }
      .ep-baslik { font-size: 22px !important; }
      .ep-kod { font-size: 30px !important; letter-spacing: 0.22em !important; padding-left: 0.22em !important; }
    }
    @media (prefers-color-scheme: dark) {
      body, .ep-dis { background-color: #191613 !important; color: #e2d8cc !important; }
      .ep-kart { background-color: #24201c !important; border-color: #3d342c !important; }
      .ep-serit { background-color: #c48a4e !important; }
      .ep-rozet { background-color: #c48a4e !important; color: #1a1410 !important; }
      .ep-marka { color: #f5eadb !important; }
      .ep-marka-alt { color: #a89886 !important; }
      .ep-ust-etiket { color: #d9a46c !important; }
      .ep-baslik { color: #f7efe3 !important; }
      .ep-metin { color: #ddd2c4 !important; }
      .ep-kod-kutu { background-color: #302923 !important; border-color: #4f4236 !important; }
      .ep-kod { color: #fbf3e6 !important; }
      .ep-sure { color: #c7b8a6 !important; }
      .ep-uyari { background-color: #2c2620 !important; border-left-color: #c48a4e !important; color: #cbbba8 !important; }
      .ep-ayirici { border-top-color: #3a322a !important; }
      .ep-alt { color: #a89886 !important; }
      .ep-baglanti { color: #e3a76a !important; }
      .ep-dugme { background-color: #c48a4e !important; color: #1a1410 !important; }
    }
  </style>
</head>
<body class="ep-dis" style="margin:0;padding:0;background-color:#efe5d6;color:#2e2118;font-family:${YAZI_SANS};">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${onIzleme}${gizliDolgu}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="ep-dis" style="width:100%;background-color:#efe5d6;margin:0;padding:0;">
    <tr>
      <td align="center" class="ep-sarici" style="padding:32px 16px;">
        <!--[if mso]>
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td>
        <![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;margin:0 auto;">
          <tr>
            <td class="ep-kart" style="background-color:#fbf6ee;border:1px solid #d9c5a7;border-radius:12px;overflow:hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="ep-serit" style="height:4px;line-height:4px;font-size:4px;background-color:#b07a45;">&nbsp;</td>
                </tr>
                <tr>
                  <td class="ep-govde" style="padding:30px 32px 24px 32px;">
                    <!-- Marka başlığı (yalnızca HTML/CSS) -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;">
                      <tr>
                        <td class="ep-rozet" align="center" valign="middle" width="36" height="36" style="width:36px;height:36px;background-color:#4a2c14;border-radius:9px;font-family:${YAZI_SERIF};font-size:20px;font-weight:700;line-height:36px;color:#fbf6ee;text-align:center;">P</td>
                        <td style="padding-left:11px;vertical-align:middle;">
                          <div class="ep-marka" style="font-family:${YAZI_SERIF};font-size:19px;font-weight:700;line-height:1.15;color:#2e2118;letter-spacing:-0.2px;">Pratikler</div>
                          <div class="ep-marka-alt" style="font-family:${YAZI_SANS};font-size:11px;line-height:1.3;color:#6e5848;">${SITE_ADRESI}</div>
                        </td>
                      </tr>
                    </table>

                    ${etiketHtml}<h1 class="ep-baslik" style="margin:0 0 14px 0;font-family:${YAZI_SERIF};font-size:24px;font-weight:700;line-height:1.25;color:#2e2118;letter-spacing:-0.2px;">${guvenliBaslik}</h1>

                    ${icerikHtml}
                  </td>
                </tr>
                <tr>
                  <td class="ep-alt-kutu" style="padding:0 32px 24px 32px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td class="ep-ayirici" style="border-top:1px solid #ebdfcc;padding-top:16px;">
                          <p class="ep-alt" style="margin:0;font-family:${YAZI_SANS};font-size:12px;line-height:1.6;color:#6e5848;">
                            Pratikler &middot; <a href="${SITE_URL}" class="ep-baglanti" style="color:#8a4512;text-decoration:none;font-weight:600;">${SITE_ADRESI}</a>
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td></tr></table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function kodSablonu({ amac, kod, cumle }: KodSablonuSecenekleri): string {
  const bilgi = AMAC_METIN[amac];
  const hamCumle = (cumle ?? bilgi.varsayilanCumle).trim();
  const noktalama = /[.!?:]$/.test(hamCumle) ? "" : ".";
  const guvenliCumle = `${htmlKacir(hamCumle)}${noktalama}`;
  const guvenliKod = htmlKacir(kod);

  const icerikHtml = `
                    <p class="ep-metin" style="margin:0 0 22px 0;font-family:${YAZI_SANS};font-size:15px;line-height:1.6;color:#4d3b2e;">${guvenliCumle} Kodu tek dokunuşla seçip kopyalayabilirsin.</p>

                    <!-- Tek parça kopyalanabilir 6 haneli doğrulama kodu -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;">
                      <tr>
                        <td align="center" class="ep-kod-kutu" style="background-color:#f0e4d1;border:1px solid #d9c5a7;border-radius:10px;padding:22px 16px;">
                          <div class="ep-kod" style="font-family:${YAZI_MONO};font-size:36px;font-weight:700;line-height:1.2;letter-spacing:0.28em;padding-left:0.28em;color:#2e2118;user-select:all;-webkit-user-select:all;">${guvenliKod}</div>
                          <div class="ep-sure" style="margin-top:10px;font-family:${YAZI_SANS};font-size:13px;line-height:1.4;color:#6e5848;">Bu kod <strong>15 dakika</strong> geçerli.</div>
                        </td>
                      </tr>
                    </table>

                    <!-- Güvenlik notu -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0;">
                      <tr>
                        <td class="ep-uyari" style="background-color:#f7efe3;border-left:3px solid #b07a45;border-radius:0 8px 8px 0;padding:12px 16px;font-family:${YAZI_SANS};font-size:13px;line-height:1.55;color:#4d3b2e;">
                          Bu isteği sen yapmadıysan bu e-postayı güvenle yok sayabilirsin. Güvenliğin için kodu kimseyle paylaşma.
                        </td>
                      </tr>
                    </table>`;

  return kabuk({
    baslik: bilgi.baslik,
    etiket: bilgi.etiket,
    onBaslik: `${bilgi.onBaslikEki}: ${kod} — 15 dakika geçerli.`,
    icerikHtml,
  });
}
