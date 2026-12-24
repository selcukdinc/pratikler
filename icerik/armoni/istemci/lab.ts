// Tonal Armoni Sanal Lab'i: porteye nota yazılan, kurallarla anında denetlenen senaryolar.
// Bileşenler ayrı parçalar olarak yalnızca açıldıklarında yüklenir.
import { createElement, lazy } from "react";
import type { Deney } from "../../../src/lab/deneyler";

const analiz = lazy(() => import("./etkilesim/analiz").then((m) => ({ default: () => createElement(m.AnalizDeneyi) })));
const melodi = lazy(() => import("./etkilesim/melodi").then((m) => ({ default: () => createElement(m.MelodiDeneyi) })));
const dortSes = (ad: "AralikDedektifi" | "YapiDeneyi" | "AltoTenorDeneyi") => lazy(() => import("./etkilesim/dortSes").then((m) => ({ default: () => createElement(m[ad]) })));
const hareket = (ad: "HareketDeneyi" | "ParalelAvi" | "Tezgah") => lazy(() => import("./etkilesim/hareket").then((m) => ({ default: () => createElement(m[ad]) })));

export const DENEYLER: Deney[] = [
  { id: "analiz", ad: "Roman rakamıyla analiz", unite: 1, bilesen: analiz, ozet: "Koralleri akor akor analiz et ya da rastgele gelen akorları tanı; çevrim rakamı dahil anında denetlenir." },
  { id: "melodi", ad: "Akor dizisine melodi yaz", unite: 2, bilesen: melodi, ozet: "Verilen roman rakamlarına her akora bir nota düşecek bir melodi yaz; melodiyi altına yazılan üç sesle birlikte dinle." },
  { id: "aralik-dedektifi", ad: "Ses aralığı ve geçişme dedektifi", unite: 3, bilesen: dortSes("AralikDedektifi"), ozet: "Rastgele akorlarda aralığından taşan, geçişen ya da örtüşen sesleri bul." },
  { id: "yapi", ad: "Yakın mı, açık mı?", unite: 4, bilesen: dortSes("YapiDeneyi"), ozet: "Akorun yakın ya da açık yapıda olduğunu, ya da komşu sesler arasının fazla açıldığını tanı." },
  { id: "alto-tenor", ad: "Alto ve tenoru doldur", unite: 4, bilesen: dortSes("AltoTenorDeneyi"), ozet: "Soprano, bas ve roman rakamı verilmiş; alto ile tenoru istenen yapıda yaz, kurallarla denetle, örnek çözümlerle karşılaştır." },
  { id: "hareket", ad: "Hareket türü", unite: 5, bilesen: hareket("HareketDeneyi"), ozet: "İki sesin durağan, eğik, zıt, benzer ya da paralel hareket ettiğini tanı." },
  { id: "paralel-avi", ad: "Paralel avı", unite: 5, bilesen: hareket("ParalelAvi"), ozet: "İki akor arasında paralel ya da zıt hareketle ardışık 5'li ve 8'li yapan ses çiftlerini bul." },
  { id: "tezgah", ad: "Ses yürütme tezgahı", unite: 5, bilesen: hareket("Tezgah"), ozet: "Hatalı koralleri düzelt ya da boş sayfaya kendi dört sesli yazını yaz; bütün kurallar yazarken denetlenir." },
];
