// Kullanıcı adlarında argo ve hakaret süzgeci. Kayıtta ve ad değiştirmede kullaniciAdiHatasi çağırır.
// Adlar yalnızca a-z, 0-9 ve _ içerdiği için sözcükler Türkçe harfsiz yazılır.

// Başka sözcüklerin içinde geçmeyenler: adın neresinde olursa olsun yakalanır
const HER_YERDE = [
  "orospu", "orosbu", "siktir", "sikey", "sikerim", "yarrak", "dalyarak", "amcik", "amina", "kahpe", "gavat", "pezevenk", "ibne",
  "gotveren", "gotlek", "serefsiz", "kaltak", "surtuk", "yavsak", "gerizekali", "ananiski", "tassak",
  "fuck", "bitch", "nigger", "nigga", "faggot", "whore", "pussy", "asshole", "motherf", "porn", "penis", "vajina", "vagina", "hitler",
];

// Masum sözcüklerin içinde de geçenler (klasik, gotik, nazik, kapital): yalnızca ad ya da
// _ ve rakamla ayrılmış bir parçası tam olarak buysa yakalanır
const TEK_BASINA = [
  "sik", "sikik", "sikis", "sikici", "sikim", "sikko", "yarak", "got", "gotos", "pic", "picler", "pust", "amk", "amq", "aq", "mk", "am",
  "oc", "dassak", "salak", "aptal", "mal", "dangalak", "embesil", "seks", "sex", "sexy", "dick", "cock", "cunt", "slut", "shit",
  "ass", "rape", "nazi",
];

// "Amina" ve "Emina" kişi adıdır; yalnızca devamı küfürse yakalanır
const AD_OLABILIR: Record<string, string> = { amina: "amina(?:k|q|s|goy)" };

// Her harf uzatılabilir: "siiiktir"
const uzayan = (s: string) => [...s].map((h) => `${h}+`).join("");
const IC = new RegExp(HER_YERDE.map((s) => AD_OLABILIR[s] ?? uzayan(s)).join("|"));
const TAM = new RegExp(`^(?:${TEK_BASINA.map(uzayan).join("|")})$`);

const RAKAM: Record<string, string> = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b", 9: "g" };

export function argoVar(ad: string): boolean {
  const k = ad.toLowerCase();
  const rakamli = k.replace(/[0-9]/g, (r) => RAKAM[r] ?? r);
  const butun = [k.replace(/[0-9_]/g, ""), k.replace(/_/g, ""), rakamli.replace(/_/g, "")];
  return butun.some((s) => IC.test(s)) || [...butun, ...k.split(/[0-9_]+/), ...rakamli.split("_")].some((s) => TAM.test(s));
}
