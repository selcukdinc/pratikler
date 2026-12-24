// 4. ünite: Gerilim düşümü ve kesit seçimi
import { sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 4;
const FORMUL = "$\\Delta U = \\frac{\\sqrt{3}}{\\kappa q} \\sum l_k i_{pk}$";
const HAT_3 = "380 V'luk kaynaktan 100 m sonra A (i_{p1} = 30 A), 200 m sonra B (i_{p2} = 20 A), 300 m sonra C (i_{p3} = 25 A) noktasında yük var.";
const MOMENT_3 = "Kaynağa göre akım momentleri: 100·30 + 200·20 + 300·25 = 14 500 A·m.";

export const unite4: Soru[] = [
  ...sinav(U, [
    {
      id: "ed-c-kesit-18", tip: "num", zorluk: 2, kavram: "u4-kesit", sinav: sinavAdi("final18", 3),
      soru: `3 fazlı, tek taraftan beslenen bakır hatta ${HAT_3} Kesit her yerde aynı olacak ve en fazla %5 gerilim düşümüne izin veriliyor. f(φ) = 1, κ = 56 m/Ω·mm². Hesaplanan en küçük kesiti ve seçilecek standart kesiti bulunuz.\n\n(Standart kesitler: 4, 6, 10, 16, 25, 35, 50, 70, 95 mm²)\n\nBoşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)`,
      bosluklar: [["23.6±0.2"], ["25±0"]],
      aciklama: `İzin verilen düşüm: %5·380 = 19 V.\n---\n${MOMENT_3}\n---\n${FORMUL} formülünden $q = \\frac{\\sqrt{3} \\cdot 14500}{56 \\cdot 19} = 23{,}6$ mm².\n---\nBir üst standart kesit **25 mm²** seçilir. Denetim: 25 mm² ile düşüm 17,9 V, yani %4,72.`,
    },
    {
      id: "ed-c-yuzde-21", tip: "num", zorluk: 2, kavram: "u4-dusum", sinav: sinavAdi("but21", 3),
      soru: `3 fazlı bakır hatta ${HAT_3} Reaktif akımlar sırayla 10 A, 6 A ve 0 A'dir. Kesit her yerde 35 mm², f(φ) = 1, κ = 56 m/Ω·mm². Hat boyunca oluşacak gerilim düşümünü bulunuz.\n\nBoşluk 1: ΔU (V), Boşluk 2: yüzde gerilim düşümü (%)`,
      bosluklar: [["12.81±0.1"], ["3.37±0.03"]],
      aciklama: `f(φ) = 1 kabulü hat reaktansını ihmal etmek demektir; reaktif akımlar gerilim düşümüne girmez, yalnızca aktif akımlar kullanılır.\n---\n${MOMENT_3}\n---\n$\\Delta U = \\frac{\\sqrt{3} \\cdot 14500}{56 \\cdot 35} = 12{,}81$ V.\n---\n%ΔU = 12,81/380·100 = %3,37.`,
    },
    {
      id: "ed-c-dalli-21", tip: "num", zorluk: 3, kavram: "u4-dalli", sinav: sinavAdi("but21", 5),
      soru: "3 fazlı, 380 V'luk bakır hatta kesit her yerde aynı olacak. Ana hatta kaynaktan 100 m sonra 10 A'lik yük, ondan 50 m sonra bir ayrım noktası var. Ayrımdan ana hat 400 m daha gidip 20 A'lik yükü besliyor. Ayrımdan çıkan dalda 80 m sonra 15 A, ondan 70 m sonra 10 A'lik yük var. Akımlar aktiftir, f(φ) = 1, κ = 56 m/Ω·mm² ve izin verilen düşüm %5'tir. Kesiti belirleyiniz.\n\n(Standart kesitler: 4, 6, 10, 16, 25, 35, 50, 70, 95 mm²)\n\nBoşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)",
      bosluklar: [["25.64±0.2"], ["35±0"]],
      aciklama: "Önce hangi uçta düşümün en büyük olduğu bulunur. Her parçadan geçen akım, gerisindeki yüklerin toplamıdır.\n---\nOrtak kısım: 100 m'de 10 + 20 + 15 + 10 = 55 A, 50 m'de 45 A. Moment: 100·55 + 50·45 = 7 750 A·m.\n---\n- Ana hattın ucu: 7 750 + 400·20 = **15 750 A·m**.\n- Dalın ucu: 7 750 + 80·25 + 70·10 = 10 450 A·m.\n\nEn büyük düşüm ana hattın ucundadır.\n---\n$q = \\frac{\\sqrt{3} \\cdot 15750}{56 \\cdot 19} = 25{,}64$ mm². 25 mm² yetmez; **35 mm²** seçilir (düşüm 13,9 V, %3,66).",
    },
  ]),
  ...turet(U, "u4-dusum", [
    {
      id: "ed-t4-tek-yuk", tip: "num", zorluk: 1,
      soru: "3 fazlı bakır hattın 150 m uzağındaki tek yük 20 A aktif akım çekiyor. Kesit 16 mm², κ = 56 m/Ω·mm², f(φ) = 1. Gerilim düşümü kaç volttur?",
      bosluklar: [["5.8±0.04"]],
      aciklama: "$\\Delta U = \\frac{\\sqrt{3} \\cdot 150 \\cdot 20}{56 \\cdot 16} = 5{,}80$ V.",
    },
    {
      id: "ed-t4-tek-faz", tip: "num", zorluk: 2,
      soru: "**Tek fazlı** 220 V'luk hatta 40 m uzakta 10 A'lik omik yük var. İletken 2,5 mm² bakır (κ = 56 m/Ω·mm²). Gerilim düşümü kaç volttur?",
      bosluklar: [["5.71±0.04"]],
      aciklama: "Tek fazda akım gidiş ve dönüş iletkeninden geçer, çarpan $\\sqrt{3}$ yerine 2'dir: $\\Delta U = \\frac{2 \\cdot 40 \\cdot 10}{56 \\cdot 2{,}5} = 5{,}71$ V (%2,6).",
    },
    {
      id: "ed-t4-kesit-iki-kat", tip: "mcq", zorluk: 1,
      soru: "Yükler ve uzunluk aynı kalıp kesit iki katına çıkarılırsa gerilim düşümü ne olur? (f(φ) = 1)",
      secenekler: ["Yarıya iner", "İki katına çıkar", "Değişmez", "Dörtte birine iner"],
      dogru: 0,
      aciklama: "Düşüm kesitle ters orantılıdır. (Akımın karesine bağlı olan güç kaybı da aynı akımda yarıya iner, çünkü direnç yarılanır.)",
    },
    {
      id: "ed-t4-f-fi", tip: "mcq", zorluk: 2,
      soru: "Gerilim düşümü hesabında f(φ) = 1 almak ne anlama gelir?",
      secenekler: ["Hattın reaktansının ihmal edilmesi", "Yükün saf kapasitif olması", "Hattın direncinin sıfır alınması", "Şebeke frekansının sıfır alınması"],
      dogru: 0,
      aciklama: "$f(\\varphi) = 1 + \\frac{x}{r}\\tan\\varphi$; x/r küçükse (küçük kesitli hatlar, kablolar) 1'e çok yakındır.",
    },
  ]),
  ...turet(U, "u4-kesit", [
    {
      id: "ed-t4-kesit-bul", tip: "num", zorluk: 2,
      soru: "3 fazlı 380 V'luk bakır hatta kaynaktan 50 m sonra 40 A, 150 m sonra 20 A aktif akım çekiliyor. En fazla %3 düşüme izin var, f(φ) = 1, κ = 56 m/Ω·mm².\n\nBoşluk 1: hesaplanan kesit (mm²), Boşluk 2: standart kesit (mm²)",
      bosluklar: [["13.57±0.1"], ["16±0"]],
      aciklama: "İzin verilen düşüm 11,4 V; moment 50·40 + 150·20 = 5 000 A·m. $q = \\frac{\\sqrt{3} \\cdot 5000}{56 \\cdot 11{,}4} = 13{,}57$ mm², bir üst standart kesit 16 mm².",
    },
    {
      id: "ed-t4-ust-kesit", tip: "tf", zorluk: 1,
      soru: "Hesap 23,6 mm² verirse 16 mm² ile 25 mm² arasından 25 mm² seçilir.",
      dogru: true,
      aciklama: "Küçük kesit seçilirse düşüm sınırı aşar; her zaman bir üst standart kesit alınır. Seçilen kesitin akım taşıma kapasitesi de ayrıca denetlenir.",
    },
  ]),
  ...turet(U, "u4-dalli", [
    {
      id: "ed-t4-dalli-yontem", tip: "mcq", zorluk: 2,
      soru: "Dallı bir hatta kesit gerilim düşümüne göre seçilirken hangi yol esas alınır?",
      secenekler: ["Toplam gerilim düşümü en büyük olan yol", "Metre olarak en uzun olan yol", "En çok yük bağlı olan dal", "Kaynağa en yakın dal"],
      dogru: 0,
      aciklama: "Belirleyici olan yalnızca uzunluk ya da akım değil, ikisinin çarpımlarının toplamıdır; her uç için hesaplanıp en büyüğü alınır.",
    },
    {
      id: "ed-t4-dalli-hesap", tip: "num", zorluk: 2,
      soru: "Kaynaktan 100 m sonra hat ikiye ayrılıyor. Birinci dal 60 m sonra 30 A, ikinci dal 150 m sonra 10 A'lik yükü besliyor. En büyük akım momenti kaç A·m'dir?",
      bosluklar: [["5800"]],
      aciklama: "Ortak kısım 100·40 = 4 000. Birinci uç: 4 000 + 60·30 = 5 800. İkinci uç: 4 000 + 150·10 = 5 500. Kısa dal daha büyük düşüm verir.",
    },
  ]),
];
