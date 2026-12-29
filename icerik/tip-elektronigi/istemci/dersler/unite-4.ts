import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  baslik: "Biyopotansiyel Ölçümü, Filtreleme ve Sayısallaştırma",
  ozet: "Elektrot–deri arayüzü, yükleme hatası ve empedans dengesizliği; CMRR ve DRL; INA kazancı ve DC ofset; ısıl gürültü ve analog filtreler; örnekleme, aliasing, ADC ve galvanik izolasyon.",
  bolumler: [
    {
      baslik: "Elektrot–deri arayüzü, yükleme hatası ve empedans dengesizliği",
      metin: md(`
**Neden önemli?** Elektrot–deri arayüzü ideal bir kablo değildir; yüksek kaynak empedansı ve iki elektrot arasındaki fark, kuvvetlendiricinin girişinde sinyali zayıflatır ve 50 Hz şebeke parazitini doğrudan işarete çevirir.

**Elektrot–deri eşdeğer devresi.** Metal elektrot ile elektrolit (jel/ter) temas ettiğinde iyon yük dağılımından kaynaklanan doğal bir DC gerilim olan **yarı hücre potansiyeli ($E_{hc}$)** oluşur; iki elektrotun $E_{hc}$ değerleri farklıysa aradaki fark diferansiyel DC ofset olarak devreye girer. Arayüz elektriksel olarak seri jel ve doku dirençleri ($R_{\\text{jel}} + R_{\\text{doku}}$) ile paralel RC bloklarından (elektrot çift tabakası $C_d \\parallel R_d$ ve deri üst tabakası $C_{sc} \\parallel R_{sc}$) oluşur. Kapasitörün reaktansı $X_C = 1/(2\\pi f C)$ olduğundan **frekans yükseldikçe $X_C$ küçülür**, paralel dirençleri kısa devre eder ve toplam empedans azalıp seri $R_{\\text{jel}} + R_{\\text{doku}}$ değerine yaklaşır.

**Yükleme hatası ve giriş empedansı ($R_{in}$).** Elektrot empedansı $Z_e$ ile kuvvetlendirici giriş empedansı $R_{in}$ seri bir gerilim bölücü oluşturur:

$$V_{\\text{giriş}} = V_s \\frac{R_{in}}{Z_e + R_{in}}, \\qquad \\varepsilon = \\frac{V_s - V_{\\text{giriş}}}{V_s} = \\frac{Z_e}{Z_e + R_{in}}$$

[[G-S4-10]]

Hatanın $\\varepsilon_{\\max}$ sınırını aşmaması için $R_{in} \\ge Z_e (1/\\varepsilon_{\\max} - 1)$ gerekir (ör. %1 hata için $R_{in} \\ge 99\\,Z_e$). Payda $Z_e$'yi de içerdiğinden $R_{in}$ 10 katına çıktığında hata tam 10 kat değil, $R_{in} \\gg Z_e$ oldukça 10'a yaklaşan oranda azalır. İletken jel kurudukça $Z_e$ hızla büyüdüğü için tasarımda geniş pay bırakılır:
- **Tipik hedefler:** **EKG** için $R_{in} \\ge 10\\text{ M}\\Omega$, **EEG** için $R_{in} \\ge 100\\text{ M}\\Omega$ (JFET/CMOS girişli op-amp veya bootstrap devresiyle sağlanır).
- **10 MΩ mu, 100 MΩ mu?** İkisi farklı şeydir. $Z_e = 50\\text{ k}\\Omega$ olan bir EEG kaydında hatanın %0,5'i geçmemesi için hesaplanan **en küçük** değer $R_{in} > 9950\\text{ k}\\Omega \\approx 10\\text{ M}\\Omega$'dur. 100 MΩ ise elektrot kuruyup $Z_e$ büyüdüğünde de yetecek **tasarım hedefidir**. Soruda sayılar verilmişse hesapla.

**Elektrot empedans dengesizliği.** Şebeke hatları vücuda kapasitif kuplajla ortak mod akımı ($I_{cm}$) indükler. İki elektrotun empedansları farklıysa ($Z_{e1} \\ne Z_{e2}$), her elektrotta farklı parazit gerilimleri ($V_1 = I_{cm} Z_{e1}$, $V_2 = I_{cm} Z_{e2}$) oluşur ve girişte **diferansiyel bir hata** doğar:

$$V_{d,\\text{hata}} = V_1 - V_2 = I_{cm} (Z_{e1} - Z_{e2})$$

Birim kolaylığı: $1\\text{ nA} \\cdot 1\\text{ k}\\Omega = 1\\ \\mu\\text{V}$. Bu hata artık iki girişin **farkında** olduğu için yükselteç onu gerçek sinyal gibi $A_d$ ile büyütür; **yüksek CMRR bu hatayı bastıramaz**. Jel ve ter sürekli değiştiğinden $Z_{e1} = Z_{e2}$ tutmak pratikte zordur; gerçek çözüm **yüksek $R_{in}$ ve DRL devresidir**.

> **Çözümlü örnek:** $Z_{e1} = 10\\text{ k}\\Omega$, $Z_{e2} = 30\\text{ k}\\Omega$ ve $I_{cm} = 8\\text{ nA}$ ise diferansiyel hata kaç $\\mu\\text{V}$'tur?
>
> $V_1 = 8 \\cdot 10 = 80\\ \\mu\\text{V}$, $V_2 = 8 \\cdot 30 = 240\\ \\mu\\text{V}$ → $|V_{d,\\text{hata}}| = 240 - 80 = 160\\ \\mu\\text{V}$ ($1\\text{ mV}$ EKG'nin %16'sı!).

> **Sık hata:** Empedans dengesizliğinden doğan 50 Hz parazitini "CMRR'si 120 dB olan INA seçerek çözerim" sanmak. Dengesizlik, ortak mod akımını daha INA'ya girmeden diferansiyel gerilime çevirmiştir.
`),
      dene: ["te-u4-yukleme-gerilim", "te-u4-denge-200"],
    },
    {
      baslik: "Ortak mod baskılama (CMRR) ve sağ bacak sürücüsü (DRL)",
      metin: md(`
**Neden önemli?** Vücuda binen 50 Hz şebeke gerilimi EKG ve EEG'den yüzlerce kat büyük olabilir; yükseltecin bu ortak gerilimi bastırıp yalnız iki uç arasındaki farkı büyütmesi gerekir.

**Diferansiyel ve ortak mod gerilimi.** İki giriş $V_1$ ve $V_2$ olduğunda faydalı fark işareti ve her iki uca birlikte binen ortak bileşen şöyle tanımlanır:

$$V_d = V_1 - V_2, \\qquad V_{cm} = \\frac{V_1 + V_2}{2}$$

**CMRR (Ortak Mod Baskılama Oranı).** Diferansiyel kazancın ($A_d$) ortak mod kazancına ($A_{cm}$) oranıdır ve desibel cinsinden verilir:

$$\\text{CMRR (dB)} = 20\\log_{10}\\!\\left(\\frac{A_d}{A_{cm}}\\right) \\quad \\Longleftrightarrow \\quad \\frac{A_d}{A_{cm}} = 10^{\\text{CMRR(dB)}/20}$$

Kısa yol: **her 20 dB, doğrusal oranda 10 kat** demektir ($80\\text{ dB} \\to 10^4$, $100\\text{ dB} \\to 10^5$).

[[G-S4-11]]

Ortak mod kazancı $A_{cm} = A_d / \\text{CMRR}_{\\text{oran}}$ bulunduktan sonra çıkıştaki ortak mod hatası $V_{\\text{out,hata}} = A_{cm} V_{cm}$ olur. Farklı kazançlı devreleri adil kıyaslamak için hata $A_d$'ye bölünerek **girişe indirgenir**:

$$V_{d,\\text{eşd}} = \\frac{A_{cm} V_{cm}}{A_d} = \\frac{V_{cm}}{\\text{CMRR}_{\\text{oran}}}$$

Standart hedefler **EKG için $\\ge 80\\text{ dB}$**, çok daha küçük sinyalli **EEG için $\\ge 100\\text{ dB}$**'dir. Op-amp açık çevrim kazancının yüksek frekansta düşmesi ve parazitik kapasiteler nedeniyle **CMRR frekansla düşer** (ör. 100 dB'den 80 dB'e inerse çıkış hatası 10 kat büyür).

**EEG'de ne kadar CMRR gerekir?** 50 $\\mu$V'luk EEG'de $V_{cm} = 1{,}5\\text{ V}$ olsun ve 50 Hz kalıntısının EEG'nin %1'ini geçmesi istenmesin. İzin verilen girişe indirgenmiş hata $0{,}5\\ \\mu\\text{V}$, gereken oran $1{,}5\\text{ V} / 0{,}5\\ \\mu\\text{V} = 3 \\times 10^6$, yani yaklaşık **130 dB**'dir. DRL bu yüzden önemlidir: $V_{cm}$ küçülürse gereken CMRR de düşer. $A_{cm}$'yi bulmak için CMRR tek başına yetmez, $A_d$ de bilinmelidir.

**Efektif CMRR ve DRL devresi.** Elektrot empedans dengesizliği girişte $V_{d,\\text{hata}}$ oluşturduğunda toplam sistemin dışarıdan görünen **efektif CMRR**'si $\\text{CMRR}_{\\text{ef}} = 20\\log_{10}(V_{cm} / V_{d,\\text{hata}})$ ile sınırlanır; INA'nın kendi CMRR'si ne kadar yüksek olursa olsun sistem bu sınırı aşamaz. **DRL (sağ bacak sürücü)** devresi ise $(V_1 + V_2)/2$ ortak mod gerilimini algılar, tersleyip akım sınırlamasından geçirerek vücuda geri sürer; böylece $V_{cm}$'yi kaynağında azaltır (hasta akımı ve çevrim kararlılığı birlikte denetlenir).

> **Çözümlü örnek:** $A_d = 1000$, $\\text{CMRR} = 80\\text{ dB}$ ve $V_{cm} = 20\\text{ mV}$ iken çıkıştaki ortak mod hatası ve girişe indirgenmiş hata nedir?
>
> 1. $80\\text{ dB} \\to 10^4$ oran: $A_{cm} = 1000 / 10^4 = 0{,}1$.
> 2. Çıkış hatası: $V_{\\text{out,hata}} = 0{,}1 \\cdot 20\\text{ mV} = 2\\text{ mV}$.
> 3. Girişe indirgenmiş hata: $V_{d,\\text{eşd}} = 20\\text{ mV} / 10^4 = 2\\ \\mu\\text{V}$.

> **Dikkat:** Kuvvetlendirici 50 Hz girişimi yüzünden **doyuma** girdiyse tepeler kırpılır ve bilgi kaybolur; sonradan uygulanan bir çentik (notch) filtre kaybolan sinyali geri getiremez.
`),
      dene: ["te-u4-cmrr-vd-vcm", "te-u4-cmrr-hata"],
    },
    {
      baslik: "Enstrümantasyon kuvvetlendiricisi (INA), DC ofset ve kazanç yerleşimi",
      metin: md(`
**Neden önemli?** Biyopotansiyel sinyali tek seferde 1000 kat büyütmeye kalkarsan elektrotun DC ofseti yükselteci anında doyuma sokar ve sinyal tamamen silinir.

**Üç op-amplı INA.** Enstrümantasyon kuvvetlendiricisi (INA), yüksek giriş empedanslı ve yüksek CMRR'li bir fark kuvvetlendiricisidir. İlk iki op-amp yüksek giriş empedanslı tampon+kazanç kademesini, üçüncü op-amp ise fark alıcı ikinci kademeyi oluşturur. Toplam diferansiyel kazanç ve çıkış gerilimi:

$$G = \\left(1 + \\frac{2R}{R_G}\\right)\\frac{R_4}{R_3}, \\qquad V_{\\text{out}} = G(V_1 - V_2) + V_{\\text{REF}}$$

Burada $V_{\\text{REF}}$ çıkışın etrafında salınacağı referans gerilimidir (ör. tek beslemede $V_{cc}/2$). $R_4 = R_3$ ise ikinci kademe kazancı 1'dir (yalnız fark alır). $R_G$ paydadadır: **$R_G$ küçüldükçe kazanç artar**, $R_G$ hiç takılmazsa (açık devre) $G = 1$ olur.

**Entegre INA'lar ve standart direnç seçimi.** Entegre INA'larda $2R$ yonga içinde sabittir:
- **INA128:** $G = 1 + \\dfrac{50\\text{ k}\\Omega}{R_G}$
- **AD620:** $G = 1 + \\dfrac{49{,}4\\text{ k}\\Omega}{R_G}$ (aynı $R_G$'de kazanç INA128'e göre biraz daha küçüktür)

$R_G$ hesaplanırken $G$'den 1 çıkarılır ($R_G = 2R / (G - 1)$). Pratikte E12/E24 gibi standart direnç dizilerinden değer seçildiği için **seçilen standart direncin verdiği gerçek kazanç** her zaman yeniden hesaplanmalıdır.

**24 Ω mu, 27 Ω mu?** 1 mV tepeyi ±2 V'luk ADC'ye taşımak için $G = 2000$ ve $R_G = 50\\,000/1999 \\approx 25{,}01\\ \\Omega$ gerekir. E24'te iki komşu değer vardır:

| $R_G$ | Gerçek kazanç | Sapma | 1 mV için çıkış |
|---|---|---|---|
| 24 Ω | 2084 | +%4,2 | 2,084 V: **±2 V aşılır** |
| 27 Ω | 1853 | −%7,4 | 1,853 V: sınır içinde |

24 Ω hedefe daha yakındır ama tepeyi kırpar; bu yüzden **27 Ω** seçilir.

**DC ofset, doyum ve kazanç yerleşimi.** Elektrot yarı hücre potansiyellerinin farkı, 1 mV'luk EKG'nin altına 100–200 mV'luk **diferansiyel DC ofset** ekleyebilir. Buna doğrudan $G = 1000$ uygulanırsa çıkış $(100 + 1)\\text{ mV} \\times 1000 = 101\\text{ V}$ olmak ister, besleme tavanına çarpıp **doyuma** girer ve EKG kırpılır.

[[G-S4-13]]

Çözüm **kazanç yerleşimidir**:

Düşük kazançlı INA ($G_1$) → HPF (DC ofseti keser) → Yüksek kazançlı 2. kademe ($G_2$)

Toplam kazanç yine $G = G_1 \\cdot G_2$'dir (ör. $10 \\times 100 = 1000$), ancak ofset yalnız $G_1$ ile büyütülüp HPF'de kesildiği için doyum önlenir.

> **Çözümlü örnek:** Çıkışı en fazla $\\pm 4\\text{ V}$ olabilen ilk kademeye $1\\text{ mV}$ EKG ve $199\\text{ mV}$ DC ofset giriyor. Doyuma girmeden en büyük $G_1$ kaç olabilir?
>
> Toplam giriş $1 + 199 = 200\\text{ mV} = 0{,}2\\text{ V}$. Doyum olmaması için $G_1 \\cdot 0{,}2\\text{ V} \\le 4\\text{ V} \\Rightarrow G_1 \\le 20$. Kalan kazanç HPF'den sonra verilir.

> **Sık hata:** $R_G$ hesabında $G = 1 + 50\\text{ k}\\Omega / R_G$ formülündeki "+1" terimini unutmak ya da HPF'yi yüksek kazançlı kademeden sonraya koymak.
`),
      dene: ["te-u4-ina-rg", "te-u4-ofset-gmax"],
    },
    {
      baslik: "Isıl gürültü ve analog filtreler (RC, HPF, çentik)",
      metin: md(`
**Neden önemli?** Analog filtreler hem biyopotansiyelin dışındaki ısıl/çevresel gürültüyü bastırır hem de ADC'den önce bandı sınırlayarak aliasing'i önler; yanlış kesim frekansı ise EKG'nin ST bölümünü bozar.

**Isıl gürültü ve artefakt.** Mutlak $T$ sıcaklığındaki ($T \\approx 300\\text{ K}$) bir $R$ direncinin **eşdeğer gürültü bant genişliğindeki (ENBW = $B$)** ısıl (Johnson–Nyquist) gürültü RMS gerilimi:

$$V_J = \\sqrt{4kTRB} \\qquad (k = 1{,}38 \\times 10^{-23}\\text{ J/K})$$

$V_J$, direncin ve bant genişliğinin kareköküyle ($\\sqrt{R}, \\sqrt{B}$) orantılıdır (direnç 4 katına çıkarsa gürültü 2 katına çıkar). Devrenin kendi elektronik gürültüleri arasında ısıl gürültü, op-amp giriş gürültüsü ve düşük frekanslarda baskın olan **$1/f$ gürültüsü** yer alır; **elektrotun hareketle kayması** ise elektronik gürültü değil **artefakttır**.

**Birinci dereceden RC filtreler.** Hem alçak geçiren (LPF) hem yüksek geçiren (HPF) birinci derece RC filtrenin kesim frekansı aynıdır:

$$f_c = \\frac{1}{2\\pi RC}$$

- **LPF'de** $H(jf) = 1 / (1 + jf/f_c)$: tam $f = f_c$'de genlik $|H| = 1/\\sqrt{2} \\approx 0{,}707$ (**$-3\\text{ dB}$**), faz **$-45^\\circ$**'dir. $f \\gg f_c$ için eğim **$-20\\text{ dB/dekad}$** (her 10 kat frekansta 20 dB düşüş; 100 katta 2 dekad = 40 dB) ve faz $-90^\\circ$'ye yaklaşır.
- **HPF'de** genlik yanıtı $|H(f)| = \\dfrac{f/f_c}{\\sqrt{1 + (f/f_c)^2}}$ olur. Örneğin tanısal EKG için $f_c = 0{,}048\\text{ Hz}$ seçildiğinde $0{,}2\\text{ Hz}$'lik solunum artefaktında $f/f_c \\approx 4{,}15 \\Rightarrow |H| \\approx 0{,}972$ çıkar; yani solunumun %97'si geçer. Ancak $f_c$'yi yükseltmek yavaş değişen ST bölümünü bozabilir.

**Bant geçiren filtre (BPF).** Bir HPF ile bir LPF **seri** bağlanınca iki kesim frekansının arası geçer; tanısal EKG'de $0{,}05\\text{ Hz}$ HPF ve $150\\text{ Hz}$ LPF kullanılır. Bu LPF **50 Hz'i bastırmaz**: 50 Hz geçirme bandının içindedir ve yaklaşık %95'i geçer. Şebeke girişimi için çentik filtre ve DRL gerekir.

**Analog mu, dijital mi?** Analog filtre ADC'den **önce** çalışır ve aliasing'i önleyen odur; değiştirmek için devreyi değiştirmek gerekir ve fazı bozar. Dijital filtre ADC'den **sonra** çalışır, yazılımla değiştirilir; **FIR** yapısı **tam doğrusal faz** verebilir, yani bütün frekansları aynı süre geciktirip dalga biçimini korur.

**Çentik (notch) filtre.** $f_0$ (ör. $50\\text{ Hz}$) merkezli dar bir bandı bastırır; keskinliği **kalite faktörü $Q$** ile ölçülür ve $-3\\text{ dB}$ bant genişliği:

$$BW = \\frac{f_0}{Q}$$

$Q$ çok büyütülürse çentik daralır (EKG'ye daha az dokunur), ancak şebeke frekansı azıcık kayarsa ıskalar ve keskin QRS darbelerinde **çınlama (ringing)** artar.

**Örnek ölçüm bantları (5–7. hafta notu):** EKG $0{,}05\\text{–}150\\text{ Hz}$, EEG $0{,}5\\text{–}100\\text{ Hz}$, yüzey EMG $20\\text{–}500\\text{ Hz}$ (20 Hz alt sınır hareket artefaktını azaltır), **EOG** (göz hareketi) $0{,}1\\text{–}100\\text{ Hz}$, **PCG** (fonokardiyogram — kalp sesleri) $20\\text{–}2000\\text{ Hz}$. Sayısal filtre örneklemedeki aliasing'i ve analog kırpılmayı geri alamayacağı için bant sınırlama **ADC'den önce** analog tarafta yapılır.

> **Çözümlü örnek:** $R = 10\\text{ k}\\Omega$, $C = 100\\text{ nF}$ olan RC alçak geçiren filtrenin kesim frekansı nedir? $15{,}9\\text{ kHz}$'de zayıflatma kaç dB olur?
>
> 1. $RC = 10^4 \\cdot 10^{-7} = 10^{-3}\\text{ s} \\Rightarrow f_c = 1 / (2\\pi \\cdot 10^{-3}) \\approx 159{,}15\\text{ Hz}$.
> 2. $15{,}9\\text{ kHz}$, $f_c$'nin 100 katıdır ($10^2$, yani 2 dekad) → $2 \\times 20 = 40\\text{ dB}$ zayıflatma.

> **Sık hata:** $0{,}05\\text{ Hz}$'lik HPF'nin $0{,}2\\text{ Hz}$'lik solunum kaymasını tamamen temizlediğini sanmak. $0{,}2\\text{ Hz}$ kesim frekansının 4 katı üstünde olduğundan neredeyse kayıpsız geçer.
`),
      dene: ["te-u4-rc-fc", "te-u4-notch-q"],
    },
    {
      baslik: "Örnekleme, aliasing, ADC ve galvanik izolasyon",
      metin: md(`
**Neden önemli?** Analog sinyal sayısala dönerken örnekleme hızı ve bit sayısı doğru seçilmezse sahte frekanslar (aliasing) oluşur; ayrıca hasta tarafı ile harici işlemci arasında galvanik izolasyon kurulmazsa cihaz güvenli olmaz.

**Örnekleme ve ayrık zaman geçişi.** Sürekli zamanlı sinüzoid $x_a(t) = A\\cos(2\\pi F t)$ biçiminde yazılır (açısal frekans $\\omega = 2\\pi F$). Örtüşmeyi önleyen en düşük hız olan **Nyquist hızı** $F_{s,\\min} = 2F$'dir (ör. üst sınırı $150\\text{ Hz}$ olan EEG için $256\\text{ örnek/s}$ yetmez, çünkü $256/2 = 128 < 150$; notta $512\\text{ örnek/s}$ kullanılır).

Sinyal $F_s$ hızıyla örneklendiğinde $t = n / F_s$ konur ve normalize frekans $f = F / F_s$ ile ayrık sinyal elde edilir:

$$x(n) = A\\cos\\!\\left(2\\pi \\frac{F}{F_s} n\\right)$$

**Aliasing (örtüşme).** $F > F_s/2$ olduğunda spektrum katlanır; kosinüsün $\\cos(2\\pi n - \\theta) = \\cos(\\theta)$ periyodikliği gereği sinyal kayıtta $[0, F_s/2]$ aralığında sahte bir frekans gibi görünür:

$$F_{\\text{alias}} = |F - k F_s|$$

[[G-S4-12]]

Örneğin $F = 100\\text{ Hz}$, $F_s = 150\\text{ Hz}$ ile örneklenirse $|100 - 150| = 50\\text{ Hz}$ olarak görünür ve şebeke parazitiyle karışır. Aliasing sayısal filtreyle veya bit artırarak düzeltilemez; **ADC'den önce analog alçak geçiren filtre** şarttır.

**ADC'nin üç aşaması ve kuantalama.** ADC sırasıyla **örnekleme** (zamanı ayrıklaştırma) → **nicemleme / kuantalama** (genliği basamaklara yuvarlama) → **kodlama** (ikili koda çevirme) adımlarıyla çalışır. Adım büyüklüğü:

$$a = \\frac{V_{\\max} - V_{\\min}}{2^N}$$

Bipolar aralıkta ($-2\\text{ V}$ ile $+2\\text{ V}$) toplam açıklık $2\\text{ V}$ değil **$4\\text{ V}$**'tur! Adımın $a_{\\max}$'tan küçük olması için $2^N > (V_{\\max} - V_{\\min}) / a_{\\max}$ sağlanmalıdır.

**Hasta tarafı ve galvanik izolasyon.** Elektriksel güvenlik için ölçüm sistemi **galvanik izolasyon sınırı** ile ikiye ayrılır:
- **Hasta tarafı ($GND_{\\text{hasta}}$):** elektrot, **giriş koruma** (defibrilatör/ESD'ye karşı seri direnç + diyot/TVS), INA, analog filtre, ADC ve izolatörün hasta yüzü.
- **Harici taraf ($GND_{\\text{harici}}$):** **harici MCU ve ekran**.

Yalnız veri hattına dijital izolatör/optokuplör koymak tek başına yetmez; **güç beslemesi** (izole DC/DC dönüştürücü), referans topraklar ve kaçak yollar da birlikte yalıtılmalıdır.

> **Çözümlü örnek:** $x_a(t) = 3\\cos(100\\pi t)$ sinyali $F_s = 75\\text{ Hz}$ ile örneklenip tekrar analoğa çevrilirse hangi frekans elde edilir?
>
> 1. $2\\pi F = 100\\pi \\Rightarrow F = 50\\text{ Hz}$. Nyquist sınırı $F_s/2 = 37{,}5\\text{ Hz}$ olduğundan aliasing oluşur.
> 2. $F_{\\text{alias}} = |50 - 75| = 25\\text{ Hz}$ → çıkışta $3\\cos(50\\pi t)$ olarak görünür.

> **Sık hata:** Bipolar $\\pm 2\\text{ V}$ ADC aralığının açıklığını $2\\text{ V}$ almak. Açıklık $V_{\\max} - V_{\\min} = 2 - (-2) = 4\\text{ V}$'tur.
`),
      dene: ["te-u4-alias-100", "te-u4-adc-adim"],
    },
  ],
  test: [
    "te-u4-yukleme-frekans",
    "te-u4-denge-cmrr",
    "te-u4-cmrr-efektif",
    "te-u4-drl",
    "te-u4-ina-r4r3",
    "te-u4-ofset-sira",
    "te-u4-gurultu-isil",
    "te-u4-rc-kesim",
    "te-u4-alias-80",
    "te-u4-izolasyon-ref",
    "te-u4-f-ina-e24",
    "te-u4-f-cmrr-eeg",
    "te-u4-f-lpf50",
  ],
};
