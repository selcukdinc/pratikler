import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  baslik: "Ses Aralıkları, Geçişme ve Örtüşme",
  ozet: "Dört sesli yazımın dört sesini, her birinin ses aralığını ve seslerin birbirinin alanına girmesinin iki biçimini (geçişme ve örtüşme) gör.",
  bolumler: [
    {
      baslik: "Dört ses ve aralıkları",
      metin: md(`
Armoni alıştırmaları dört sesli koro düşünülerek yazılır: **soprano**, **alto**, **tenor** ve **bas**. Piyano yazısında soprano ile alto sol anahtarı portesinde, tenor ile bas fa anahtarı portesindedir. Aynı portedeki iki sesi ayırmak için üst sesin sapı yukarı, alt sesin sapı aşağı çizilir.

Her sesin rahatça söyleyebileceği bir aralık vardır. Kostka & Payne'in verdiği aralıklar (5. bölüm):

| Ses | Aralık |
|---|---|
| Soprano | Do4 – Sol5 |
| Alto | Sol3 – Re5 |
| Tenor | Do3 – Sol4 |
| Bas | Mi2 – Do4 |

Do4 orta Do'dur: sol anahtarında portenin altındaki ilk ek çizgi, fa anahtarında üstündeki ilk ek çizgi.

[[G-H3-01]]

> **Dikkat:** Tenor fa anahtarında yazıldığı için çoğu zaman üstteki ek çizgilere çıkar; Mi4 ya da Fa4 tenor için olağandır. Alto ise sol anahtarında aşağıdaki ek çizgilere iner.

Sanal Lab'daki **Ses aralığı ve geçişme dedektifi** senaryosunda rastgele akorlarda aralık dışına taşan sesleri bulabilirsin.
`),
      lab: "aralik-dedektifi",
      dene: ["ta-u3-soprano"],
    },
    {
      baslik: "Geçişme",
      metin: md(`
Dört ses yukarıdan aşağı hep aynı sırada durmalıdır: soprano en üstte, bas en altta. Alttaki bir ses aynı akorda üstteki sesin üstüne çıkarsa buna **geçişme** (voice crossing) denir. Örneğin tenorun altodan yüksek bir nota söylemesi. Geçişmede sesler kulakta yer değiştirir ve çizgiler karışır; dört sesli alıştırmalarda kaçınılır.

[[G-H3-02]]

Geçişmenin en sık nedeni yanlış portede yazmaktır: tenoru fa anahtarında yazarken sol anahtarındaki altonun hangi notada olduğuna bakmamak. Her akorda dört sesi yukarıdan aşağı okuyup sıralı olduklarını kontrol et.
`),
      dene: ["ta-u3-gecisme-tanim"],
    },
    {
      baslik: "Örtüşme",
      metin: md(`
**Örtüşme** (voice overlap) iki akor arasında olur. Bir ses, komşu sesin **bir önceki** notasının ötesine geçerse sesler örtüşür: tenor, altonun bir önceki notasından yükseğe çıkar ya da alto, tenorun bir önceki notasından aşağı iner. İkinci akorda sıra bozulmasa bile kulak bir sesin ötekinin yolunu kestiğini duyar.

Aşağıdaki örnekte tenor Sol3'ten Sol4'e çıkıyor. İkinci akorda tenor yine altonun altında (alto Si4'te), yani geçişme yok; ama tenor altonun bir önceki notası Mi4'ü aştığı için örtüşme var. Kostka & Payne'deki geçişme ve örtüşme örnekleri (5. bölüm) bu iki durumu yan yana gösterir.

[[G-H3-03]]

Örtüşmeyi önlemenin en kolay yolu, sesleri bir akordan ötekine olabildiğince **az hareketle**, ortak notaları aynı seste tutarak götürmektir.
`),
      dene: ["ta-u3-ortusme-tanim"],
    },
  ],
  test: ["ta-u3-tenor", "ta-u3-re-bas", "ta-u3-eb-sorunsuz", "ta-u3-la-gecisme", "ta-u3-do-gecisme", "ta-u3-sol-ortusme", "ta-u3-fa-sorunsuz"],
};
