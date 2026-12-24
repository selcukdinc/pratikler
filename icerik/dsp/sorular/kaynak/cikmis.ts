// Çıkmış sınav soruları: iki sınav kâğıdı (75 dakikalık A, 80 dakikalık B). Kâğıtlarda
// tarih ve cevap anahtarı yok; sonuçlar cikmis.test.ts'de sayısal olarak denetlenir.
import type { Soru, TuretilmisGovde } from "./tipler.ts";

type Yer = { hafta: number; konu: string; kavram: string; sinav: "A" | "B"; no: number };

const c = ({ sinav, no, ...yer }: Yer, s: TuretilmisGovde): Soru => ({ ...s, ...yer, kaynak: "original", cikmis: true, ref: `Çıkmış sınav ${sinav}, soru ${no}` }) as Soru;

const DIZI = "Cevabı köşeli parantezle, boşlukla ayırarak yaz: [1 2 3]";

export const cikmisSorular: Soru[] = [
  c({ sinav: "A", no: 1, hafta: 3, konu: "sinyal-islemleri", kavram: "sinyal-donusum" }, {
    id: "c-a1", zorluk: 3, tip: "num",
    soru: `$x(n) = n$, $0 \\le n \\le 5$ (dışında 0) dizisi için $y(n) = x\\left(\\frac{n}{2} + 3\\right)$ dizisini çiziniz. Çift n değerlerinde, $n = -6, -4, -2, 0, 2, 4$ için y(n) nedir?\n\n${DIZI}`,
    bosluklar: [["[0 1 2 3 4 5]"]],
    aciklama: "n/2 + 3 tam sayı olmalı; bu yalnızca çift n'de olur, tek n'lerde y(n) = 0'dır.\n---\nn = −6: x(0) = 0, n = −4: x(1) = 1, n = −2: x(2) = 2, n = 0: x(3) = 3, n = 2: x(4) = 4, n = 4: x(5) = 5.\n---\nDizi 3 örnek sola kaydırılıp örnekler arasına birer sıfır konmuş olur.",
  }),
  c({ sinav: "A", no: 2, hafta: 4, konu: "konvolusyon-temel", kavram: "dogrudan-hesap" }, {
    id: "c-a2", zorluk: 2, tip: "mcq",
    soru: "$h(n) = \\alpha^n u(n)$ ve $x(n) = \\beta^n u(n)$, $\\alpha \\ne \\beta$ ise $y(n) = x(n) * h(n)$ nedir?",
    secenekler: [
      "$\\frac{\\alpha^{n+1} - \\beta^{n+1}}{\\alpha - \\beta}\\,u(n)$",
      "$\\frac{\\alpha^{n} - \\beta^{n}}{\\alpha - \\beta}\\,u(n)$",
      "$\\frac{\\alpha^{n+1} - \\beta^{n+1}}{\\alpha + \\beta}\\,u(n)$",
      "$(\\alpha\\beta)^{n}\\,u(n)$",
    ],
    dogru: 0,
    aciklama: "$y(n) = \\sum_{k=0}^{n} \\alpha^k \\beta^{n-k} = \\beta^n \\sum_{k=0}^{n} (\\alpha/\\beta)^k$, n ≥ 0.\n---\nGeometrik toplam: $\\beta^n \\frac{1 - (\\alpha/\\beta)^{n+1}}{1 - \\alpha/\\beta} = \\frac{\\alpha^{n+1} - \\beta^{n+1}}{\\alpha - \\beta}$.\n---\nSağlama: n = 0'da sonuç 1 olmalı (h(0)x(0) = 1).",
  }),
  c({ sinav: "A", no: 3, hafta: 8, konu: "fft-temel", kavram: "fft-islem-yuku" }, {
    id: "c-a3", zorluk: 2, tip: "num",
    soru: "Bir karmaşık çarpma 0,5 µs sürüyor ve hesap süresini yalnızca çarpmalar belirliyor. 4096 noktalı DFT doğrudan kaç saniyede, radix-2 FFT ile kaç milisaniyede hesaplanır? (2 ondalık)\n\ndoğrudan = ____ s , FFT = ____ ms",
    bosluklar: [["8.39±0.01"], ["12.29±0.01"]],
    aciklama: "Doğrudan: $4096^2 = 16\\,777\\,216$ çarpma, 0,5 µs ile 8,39 s.\n---\nFFT: $\\frac{4096}{2} \\log_2 4096 = 2048 \\cdot 12 = 24\\,576$ çarpma, 12,29 ms.\n---\nFFT yaklaşık 683 kat hızlıdır.",
  }),
  c({ sinav: "A", no: 4, hafta: 6, konu: "filtreler", kavram: "sistem-baglanti-frekans" }, {
    id: "c-a4a", zorluk: 3, tip: "mcq",
    soru: "Bir sistemde $h_1$ ile, $h_2$ ve ($h_3$, $h_4$ kaskadı) paralel kolları kaskat bağlıdır: $H = H_1(H_2 + H_3 H_4)$. $h_1(n) = \\delta(n) + 0{,}5\\,\\delta(n-2)$, $h_2(n) = h_3(n) = (0{,}2)^n u(n)$, $h_4(n) = 0{,}5\\,\\delta(n-2)$ ise sistemin frekans yanıtı nedir?",
    secenekler: [
      "$\\frac{(1 + 0{,}5e^{-2j\\omega})^2}{1 - 0{,}2e^{-j\\omega}}$",
      "$\\frac{1 + 0{,}5e^{-2j\\omega}}{1 - 0{,}2e^{-j\\omega}}$",
      "$\\frac{(1 + 0{,}5e^{-2j\\omega})^2}{(1 - 0{,}2e^{-j\\omega})^2}$",
      "$\\frac{1 + 0{,}25e^{-4j\\omega}}{1 - 0{,}2e^{-j\\omega}}$",
    ],
    dogru: 0,
    aciklama: "$H_1 = 1 + 0{,}5e^{-2j\\omega}$, $H_2 = H_3 = \\frac{1}{1 - 0{,}2e^{-j\\omega}}$, $H_4 = 0{,}5e^{-2j\\omega}$.\n---\nParalel kısım: $H_2 + H_3H_4 = \\frac{1 + 0{,}5e^{-2j\\omega}}{1 - 0{,}2e^{-j\\omega}}$.\n---\n$H_1$ ile çarpılınca pay karesi olur.",
  }),
  c({ sinav: "A", no: 4, hafta: 6, konu: "dtft", kavram: "ters-sistem" }, {
    id: "c-a4b", zorluk: 3, tip: "num",
    soru: `$H(e^{j\\omega}) = \\frac{(1 + 0{,}5e^{-2j\\omega})^2}{1 - 0{,}2e^{-j\\omega}}$ olan sistemin tersinin birim dürtü yanıtı g(n) olsun (nedensel). g(0), g(1), g(2), g(3), g(4) nedir?\n\n${DIZI}`,
    bosluklar: [["[1 -0.2 -1 0.2 0.75]±0.001"]],
    aciklama: "Ters sistem: $G = \\frac{1 - 0{,}2e^{-j\\omega}}{(1 + 0{,}5e^{-2j\\omega})^2}$.\n---\n$\\frac{1}{(1 - a z)^2} = \\sum (k+1) a^k z^k$ açılımında $a = -0{,}5$, $z = e^{-2j\\omega}$: çift n'de $w(n) = \\left(\\frac{n}{2} + 1\\right)(-0{,}5)^{n/2}$, tek n'de 0. w = 1, 0, −1, 0, 0,75, ...\n---\n$g(n) = w(n) - 0{,}2\\,w(n-1)$: çift n'de w(n), tek n'de −0,2·w(n − 1). Buradan 1, −0,2, −1, 0,2, 0,75.",
  }),
  c({ sinav: "A", no: 5, hafta: 4, konu: "konvolusyon-hesap", kavram: "kaydirma-kurali" }, {
    id: "c-a5a", zorluk: 3, tip: "num",
    soru: `$x(n) = 2\\delta(n) - \\delta(n-2) + \\delta(n-3) - 2\\delta(n-5)$ ve $h(n) = (n+1)[u(n) - u(n-5)]$ ise doğrusal konvolüsyon $y(n) = x(n) * h(n)$ nedir? (n = 0'dan başlayarak)\n\n${DIZI}`,
    bosluklar: [["[2 4 5 7 9 -3 -5 -1 -8 -10]"]],
    aciklama: "x = [2 0 −1 1 0 −2], h = [1 2 3 4 5]. Çıkışın uzunluğu 6 + 5 − 1 = 10.\n---\nKaydırılmış toplam:\n- 2·h: 2 4 6 8 10\n- −1·h (2 kaydırılmış): −1 −2 −3 −4 −5\n- 1·h (3 kaydırılmış): 1 2 3 4 5\n- −2·h (5 kaydırılmış): −2 −4 −6 −8 −10\n---\nToplam: [2 4 5 7 9 −3 −5 −1 −8 −10]. Sağlama: çıkışın toplamı 0 = (x'in toplamı 0)·(h'nin toplamı 15).",
  }),
  c({ sinav: "A", no: 5, hafta: 7, konu: "dairesel-konvolusyon", kavram: "dairesel-dogrusal" }, {
    id: "c-a5b", zorluk: 3, tip: "num",
    soru: `Doğrusal konvolüsyonu [2 4 5 7 9 -3 -5 -1 -8 -10] olan iki dizinin **5 noktalı** dairesel konvolüsyonu nedir?\n\n${DIZI}`,
    bosluklar: [["[-1 -1 4 -1 -1]"]],
    aciklama: "N noktalı dairesel konvolüsyon, doğrusal sonucun N'den sonrasının başa katlanmış halidir: $y_c(n) = y(n) + y(n+5)$.\n---\n2 − 3 = −1, 4 − 5 = −1, 5 − 1 = 4, 7 − 8 = −1, 9 − 10 = −1.\n---\nAyrıca x 6 örnek olduğu için 5 noktalıda x'in son örneği de başa katlanır; sonuç aynıdır.",
  }),
  c({ sinav: "B", no: 1, hafta: 4, konu: "konvolusyon-temel", kavram: "dogrudan-hesap" }, {
    id: "c-b1", zorluk: 3, tip: "num",
    soru: "$x(n) = -n\\,3^n u(-n)$ ve $h(n) = u(-n-6)$ ise $y(n) = x(n) * h(n)$ için aşağıdaki değerleri bulunuz.\n\nBoşluk 1: y(−6), Boşluk 2: y(−7), Boşluk 3: n → −∞ iken y(n)",
    bosluklar: [["0"], ["0.333±0.002"], ["0.75±0.001"]],
    aciklama: "h(n − k), k ≥ n + 6 için 1'dir. x(k) ise k ≤ 0'da vardır: $y(n) = \\sum_{k=n+6}^{0} -k\\,3^k$, n ≤ −6; n > −6'da 0.\n---\nm = −k ile $y(n) = \\sum_{m=0}^{-n-6} m\\,3^{-m}$. n = −6'da yalnız m = 0 terimi var: 0. n = −7'de m = 1 de girer: 1/3.\n---\nn → −∞: $\\sum_{m=0}^{\\infty} m (1/3)^m = \\frac{1/3}{(1 - 1/3)^2} = \\frac{3}{4}$.\n---\nKapalı biçim: $y(n) = \\frac{3}{4} + \\frac{9}{4}(2n + 9)\\,3^{n+4}$, n ≤ −6.",
  }),
  c({ sinav: "B", no: 2, hafta: 8, konu: "fft-temel", kavram: "fft-islem-yuku" }, {
    id: "c-b2", zorluk: 2, tip: "num",
    soru: "Bir karmaşık çarpma 1 ns sürüyor ve hesap süresini yalnızca çarpmalar belirliyor. 4096 noktalı DFT doğrudan kaç milisaniyede, radix-2 FFT ile kaç mikrosaniyede hesaplanır? (2 ondalık)\n\ndoğrudan = ____ ms , FFT = ____ µs",
    bosluklar: [["16.78±0.01"], ["24.58±0.01"]],
    aciklama: "Doğrudan: $4096^2 = 16\\,777\\,216$ ns ≈ 16,78 ms.\n---\nFFT: $2048 \\cdot 12 = 24\\,576$ ns ≈ 24,58 µs.",
  }),
  c({ sinav: "B", no: 3, hafta: 3, konu: "ayrik-sistemler", kavram: "lti" }, {
    id: "c-b3", zorluk: 3, tip: "num",
    soru: "$y(n) - 0{,}25y(n-1) = x(n) - x(n-2)$ fark denklemiyle tanımlı, başlangıçta durgun sistemin $x(n) = \\delta(n)$ girişine yanıtını bulunuz.\n\nBoşluk 1: y(0), Boşluk 2: y(1), Boşluk 3: y(2), Boşluk 4: n ≥ 2 için $y(n) = A(0{,}25)^n$ ise A",
    bosluklar: [["1"], ["0.25"], ["-0.9375±0.0005"], ["-15±0.01"]],
    aciklama: "y(n) = 0,25y(n − 1) + δ(n) − δ(n − 2).\n---\ny(0) = 1, y(1) = 0,25, y(2) = 0,0625 − 1 = −0,9375.\n---\nn ≥ 2'de giriş yoktur, her adımda 0,25 ile çarpılır: $y(n) = (0{,}25)^n - (0{,}25)^{n-2} = (1 - 16)(0{,}25)^n = -15(0{,}25)^n$.",
  }),
  c({ sinav: "B", no: 4, hafta: 6, konu: "dtft", kavram: "ters-sistem" }, {
    id: "c-b4", zorluk: 3, tip: "mcq",
    soru: "$H(e^{j\\omega}) = \\frac{1 - \\frac{1}{4}e^{-j\\omega}}{1 + \\frac{1}{2}e^{-j\\omega}}$ olan sistemin tersinin birim dürtü yanıtı nedir?",
    secenekler: [
      "$\\left(\\frac{1}{4}\\right)^n u(n) + \\frac{1}{2}\\left(\\frac{1}{4}\\right)^{n-1} u(n-1)$",
      "$\\left(\\frac{1}{4}\\right)^n u(n) - \\frac{1}{2}\\left(\\frac{1}{4}\\right)^{n-1} u(n-1)$",
      "$\\left(-\\frac{1}{2}\\right)^n u(n) - \\frac{1}{4}\\left(-\\frac{1}{2}\\right)^{n-1} u(n-1)$",
      "$\\left(\\frac{1}{2}\\right)^n u(n) + \\frac{1}{4}\\left(\\frac{1}{2}\\right)^{n-1} u(n-1)$",
    ],
    dogru: 0,
    aciklama: "$G = \\frac{1}{H} = \\frac{1 + \\frac{1}{2}e^{-j\\omega}}{1 - \\frac{1}{4}e^{-j\\omega}}$.\n---\n$\\frac{1}{1 - \\frac{1}{4}e^{-j\\omega}}$ dizisi $(1/4)^n u(n)$'dir; $\\frac{1}{2}e^{-j\\omega}$ ile çarpmak bir örnek geciktirip yarıya indirir.\n---\nDaha kısa: g(0) = 1, n ≥ 1 için $g(n) = 3(1/4)^n$.",
  }),
  c({ sinav: "B", no: 5, hafta: 7, konu: "dairesel-konvolusyon", kavram: "dairesel-konv" }, {
    id: "c-b5", zorluk: 3, tip: "num",
    soru: `x(n) = [2 0 -1 1 -2] ve h(n) = [-1 1 2 0 1] dizilerinin (ikisi de n = 0'dan başlar) doğrusal ve 5 noktalı dairesel konvolüsyonunu bulunuz. ${DIZI}\n\nBoşluk 1: doğrusal, Boşluk 2: 5 noktalı dairesel`,
    bosluklar: [["[-2 2 5 -2 3 0 -5 1 -2]"], ["[-2 -3 6 -4 3]"]],
    aciklama: "Doğrusal sonucun uzunluğu 5 + 5 − 1 = 9. Kaydırılmış toplam:\n- 2·h: −2 2 4 0 2\n- −1·h (2 kaydırılmış): 1 −1 −2 0 −1\n- 1·h (3 kaydırılmış): −1 1 2 0 1\n- −2·h (4 kaydırılmış): 2 −2 −4 0 −2\n---\nToplam: [−2 2 5 −2 3 0 −5 1 −2].\n---\nDairesel: 5. ve sonraki örnekler başa eklenir: −2 + 0, 2 − 5, 5 + 1, −2 − 2, 3 → [−2 −3 6 −4 3].",
  }),
  c({ sinav: "B", no: 6, hafta: 7, konu: "dairesel-konvolusyon", kavram: "ortusme-ekleme" }, {
    id: "c-b6", zorluk: 3, tip: "num",
    soru: `x(n) = [1 0 1 -1 0 2 -2 1] dizisi, h(n) = [2 -1 -2] filtresinden **6 noktalı** DFT'ler kullanılarak örtüşme-ekleme yöntemiyle geçiriliyor. Bloklar 4 örnek uzunluğundadır. ${DIZI}\n\nBoşluk 1: ilk bloğun çıkışı (6 örnek), Boşluk 2: ikinci bloğun çıkışı (6 örnek), Boşluk 3: y(n) (10 örnek)`,
    bosluklar: [["[2 -1 0 -3 -1 2]"], ["[0 4 -6 0 3 -2]"], ["[2 -1 0 -3 -1 6 -6 0 3 -2]"]],
    aciklama: "Blok uzunluğu L, L + 3 − 1 = 6 olacak biçimde 4 seçilir; böylece 6 noktalı dairesel konvolüsyon doğrusal konvolüsyona eşit olur.\n---\n- [1 0 1 −1] * [2 −1 −2] = [2 −1 0 −3 −1 2]\n- [0 2 −2 1] * [2 −1 −2] = [0 4 −6 0 3 −2]\n---\nİkinci çıkış 4 örnek geciktirilip eklenir. Örtüşen iki örnek: −1 + 0 = −1, 2 + 4 = 6.\n---\ny = [2 −1 0 −3 −1 6 −6 0 3 −2].",
  }),
];
