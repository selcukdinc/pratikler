// E-posta gönderimi Resend HTTP API'siyle yapılır. RESEND_API_KEY tanımlı
// değilse gönderim kapalıdır; yerel geliştirmede EPOSTA_KONSOL=1 ile kod
// konsola yazılır. Anahtar `wrangler secret put RESEND_API_KEY` ile eklenir.

import { KOD_HANE } from "../shared/hesap";
import { htmlKacir, kabuk, kodSablonu, metinParagraflari } from "./eposta-sablon";

const ilkSatir = (metin: string) => metin.trim().split(/\r?\n/)[0]?.slice(0, 140) || "";

export interface EpostaEnv {
  RESEND_API_KEY?: string;
  MAIL_FROM?: string;
  EPOSTA_KONSOL?: string;
  // Kullanıcı mesajları ve soru önerileri bu adrese iletilir; tanımlı değilse iletim kapalıdır
  YONETICI_EPOSTA?: string;
}

export const epostaAcik = (env: EpostaEnv) => !!env.RESEND_API_KEY || env.EPOSTA_KONSOL === "1";

const GONDEREN = "Pratikler <pratikler@mail.selcukdinc.dev>";

const AMAC = {
  kayit: { konu: "Kayıt kodun", cumle: "Pratikler hesabını açmak için bu kodu gir" },
  reset: { konu: "Parola sıfırlama kodun", cumle: "Parolanı sıfırlamak için bu kodu gir" },
  email: { konu: "E-posta doğrulama kodun", cumle: "Yeni e-posta adresini doğrulamak için bu kodu gir" },
} as const;

export async function kodGonder(env: EpostaEnv, alici: string, kod: string, amac: keyof typeof AMAC): Promise<void> {
  const { konu, cumle } = AMAC[amac];
  const metin =
    `${cumle}: ${kod}\n\nKod 15 dakika geçerli. Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.\n\n` +
    "pratikler.selcukdinc.dev";

  if (!env.RESEND_API_KEY) {
    if (env.EPOSTA_KONSOL === "1") {
      console.log(`[eposta] ${alici} · ${konu} · ${kod}`);
      return;
    }
    throw new Error("e-posta gönderimi kapalı");
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM || GONDEREN,
      to: [alici],
      subject: `${konu}: ${kod}`,
      text: metin,
      html: kodSablonu({ amac, kod, cumle }),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

export function dogrulamaKodu(): string {
  // Bölümden gelen kayma ihmal edilebilir (2^32, 10^6'nın yanında çok büyük)
  return String(crypto.getRandomValues(new Uint32Array(1))[0]! % 10 ** KOD_HANE).padStart(KOD_HANE, "0");
}

// Bilgilendirme e-postası (ör. yöneticinin cevabı). Gönderim kapalıysa sessizce geçilir.
export async function bildirimGonder(env: EpostaEnv, alici: string, konu: string, metin: string): Promise<void> {
  if (!env.RESEND_API_KEY) {
    if (env.EPOSTA_KONSOL === "1") console.log(`[eposta] ${alici} · ${konu}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM || GONDEREN,
      to: [alici],
      subject: konu,
      text: metin,
      html: kabuk({
        baslik: konu,
        etiket: "BİLDİRİM",
        onBaslik: ilkSatir(metin),
        icerikHtml: metinParagraflari(metin),
      }),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

// Kullanıcıdan yöneticiye gelen bir mesajın (yazışma, cevap, soru önerisi) e-posta kopyası.
// reply_to kullanıcının adresidir: e-postada "Yanıtla" doğrudan kullanıcıya gider.
export interface YoneticiIletisi {
  konu: string;
  // Kim, hangi pratikten, ne yazdı; düz metin
  metin: string;
  // Paneldeki ilgili sayfa
  baglanti: string;
  yanitla?: string | null;
}

export function yoneticiIletisiGovdesi(env: EpostaEnv, i: YoneticiIletisi) {
  const guvenliBaglanti = htmlKacir(i.baglanti);
  const baglantiHtml = /^https?:\/\//.test(i.baglanti)
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 0 0;"><tr><td><a href="${guvenliBaglanti}" class="ep-dugme" style="display:inline-block;background-color:#4a2c14;color:#fbf6ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;line-height:1;text-decoration:none;padding:12px 18px;border-radius:8px;">Panelde aç</a></td></tr></table>`
    : `<p class="ep-metin" style="margin:14px 0 0 0;font-size:14px;color:#4d3b2e;">Panelde aç: ${guvenliBaglanti}</p>`;

  return {
    from: env.MAIL_FROM || GONDEREN,
    to: [env.YONETICI_EPOSTA!],
    subject: i.konu,
    text: `${i.metin}\n\nPanelde aç: ${i.baglanti}`,
    html: kabuk({
      baslik: i.konu,
      etiket: "YÖNETİM",
      onBaslik: ilkSatir(i.metin),
      icerikHtml: `${metinParagraflari(i.metin)}${baglantiHtml}`,
    }),
    ...(i.yanitla ? { reply_to: i.yanitla } : {}),
  };
}

export async function yoneticiyeIlet(env: EpostaEnv, i: YoneticiIletisi): Promise<void> {
  if (!env.YONETICI_EPOSTA) return;
  if (!env.RESEND_API_KEY) {
    if (env.EPOSTA_KONSOL === "1") console.log(`[eposta] ${env.YONETICI_EPOSTA} · ${i.konu}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(yoneticiIletisiGovdesi(env, i)),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
}
