// Derslerdeki "Kendini dene" sorusu -> üstüne sırayla binen benzer sorular
// (src/components/KartYigini.tsx). fark: bu soruda öncekinde olmayan ne var;
// cevabı ele vermez. icerik.test.ts denetler.
import type { BenzerSoru } from "../../../src/lib/icerik";

export const BENZER: Record<string, BenzerSoru[]> = {
  // 5, 6 ve 9. ünite
  "km-t25-03d": [{ id: "km-v24-03", fark: "Bu kez element değil, kavramın adı soruluyor." }],
  "km-vd-11": [{ id: "km-vd-12", fark: "Gram değil, tanecik sayısı isteniyor: bir geçiş daha var." }],
  "km-vd-22": [{ id: "km-vd-23", fark: "Etken değil, korozyonun türü soruluyor." }],
  // 1. ünite
  "km-u1-homojen-ornek": [
    { id: "km-u1-cozelti-fill", fark: "Şık yok, adı sen yazacaksın." },
    { id: "km-u1-karisim-kaynama", fark: "Örneği tanımak yetmiyor, nasıl davrandığını da bilmelisin." },
  ],
  "km-u1-fizik-cozunme": [{ id: "km-u1-ozellik-yanicilik", fark: "Bu kez olay değil, özellik soruluyor." }],
  "km-u1-ayirma-yag-su": [
    { id: "km-u1-ayrimsal-alkol", fark: "Bu iki sıvı birbirinde çözünüyor." },
    { id: "km-u1-suzme-fill", fark: "Bileşenlerden biri katı." },
  ],
  "km-u1-kristal-sicak-suzme": [{ id: "km-u1-kristal-yikama", fark: "Bir sonraki adım: çözücünün sıcaklığına ve miktarına dikkat." }],
  // 2. ünite
  "km-u2-birim-ml": [{ id: "km-u2-birim-mg", fark: "Arada bir basamak daha var." }],
  "km-u2-sicaklik-k": [
    { id: "km-u2-sicaklik-f-c", fark: "Toplamak yetmiyor; işlem sırası önemli." },
    { id: "km-u2-mutlak-sifir-fill", fark: "Hesap yok, ölçeğin başlangıcı soruluyor." },
  ],
  "km-u2-yogunluk-hesap": [{ id: "km-u2-yogunluk-ust", fark: "Sayıları bölmek yerine yorumlayacaksın." }],
  "km-u2-kanun-proust": [{ id: "km-u2-katli-tf", fark: "Adı benzeyen öteki kanun." }],
  // 3. ünite
  "km-u3-dalton-gecerli": [{ id: "km-u3-dalton-izotop", fark: "Bu kez çürütülen görüş ve nedeni." }],
  "km-u3-rutherford-bosluk": [
    { id: "km-u3-thomson-model", fark: "Deneyin çürüttüğü model." },
    { id: "km-u3-notron-chadwick", fark: "Deneyin neyi göstermediği de sorulur." },
  ],
  "km-u3-tanecik-notron": [
    { id: "km-u3-kutle-numarasi-fill", fark: "Kullandığın sayının adı." },
    { id: "km-u3-izotop-ortak", fark: "Aynı elementin iki atomu karşılaştırılıyor." },
  ],
  "km-u3-bohr-temel-hal": [{ id: "km-u3-bohr-sinir", fark: "Modelin nerede işe yaramadığı." }],
  // 4. ünite
  "km-u4-foton-enerji-karsilastir": [{ id: "km-u4-foton-enerji", fark: "Karşılaştırmak yetmiyor, hesapla; nm'yi metreye çevir." }],
  "km-u4-debroglie-kutle": [{ id: "km-bz-debroglie-hiz", fark: "Kütle sabit, hız değişiyor." }],
  "km-u4-kuantum-l-degeri": [
    { id: "km-t25-03c", fark: "Harften sayıya geçeceksin." },
    { id: "km-t25-03b", fark: "Bir sonraki sayı: mℓ. Sıfırı unutma." },
  ],
  "km-u4-dizilim-hund-n": [
    { id: "km-u4-dizilim-4s3d", fark: "Dolma sırası her zaman sayı sırası değil." },
    { id: "km-u4-dizilim-cr", fark: "Kurala uymayan bir element." },
  ],
  // 7. ünite
  "km-t25-04d": [{ id: "km-bz-peroksit", fark: "Bağın iki ucundaki atomlara bak." }],
  "km-t25-04a": [
    { id: "km-t25-20c", fark: "Üçlü bağ yok, iki tane ikili bağ var." },
    { id: "km-t25-04b", fark: "Yapıyı sana vermiyor, kendin çizeceksin." },
  ],
  "km-t25-08c": [
    { id: "km-t25-20d", fark: "İkili bağ kaç bölge sayılır?" },
    { id: "km-v24-04", fark: "Beş merkez atomu birden karşılaştır." },
  ],
  "km-t25-08d": [
    { id: "km-t25-08a", fark: "Şekli belirleyen çifti kendin say." },
    { id: "km-t25-08b", fark: "Şekilden açıya geç." },
  ],
  "km-t25-20a": [{ id: "km-t25-20e", fark: "Çiftler nerede? Yalnız merkez atoma bakma." }],
  // 8. ünite
  "km-t25-15b": [{ id: "km-t25-15c", fark: "Ortada iyon yok; molekül polar mı?" }],
  "km-t25-17b": [{ id: "km-t25-17d", fark: "Kütleler eşit, farkı başka bir şey yaratıyor." }],
  "km-t25-17e": [
    { id: "km-v24-17", fark: "H'nin hangi atoma bağlı olduğuna bak." },
    { id: "km-v24-14", fark: "Etkileşimleri güce göre karşılaştır." },
  ],
  "km-v24-19": [{ id: "km-bz-hucre-kenar", fark: "Formülü bilmek yetmiyor, kullan." }],
  // 11. ünite
  "km-t25-10b": [{ id: "km-bz-su-baz", fark: "Aynı su, karşısında başka bir madde." }],
  "km-t25-10c": [{ id: "km-bz-lewis-baz", fark: "Tepkimede proton el değiştiriyor mu?" }],
  "km-t25-06b": [
    { id: "km-bz-yumusak-cift", fark: "Önce katyonun sert mi yumuşak mı olduğunu bul." },
    { id: "km-t25-06c", fark: "Örnek yok, tanımın kendisi." },
  ],
  // 14. ünite
  "km-t25-09b": [
    { id: "km-bz-h2so4-ml", fark: "Mol kütlesi verilmiyor." },
    { id: "km-bz-iyon-derisimi", fark: "Tuzun değil, iyonun derişimi isteniyor." },
  ],
  // 17. ünite
  "km-t25-12d": [{ id: "km-t25-18a", fark: "Cl hem parantezin içinde hem dışında." }],
  "km-t25-18b": [{ id: "km-t25-11a", fark: "Öteki valans; bu kez hesaplayacaksın." }],
  "km-t25-11b": [{ id: "km-t25-11e", fark: "Ekin ne zaman geldiğini kural olarak söyle." }],
  "km-t25-11d": [{ id: "km-t25-16b", fark: "Dış küre yok, yalnız iyon verilmiş." }],
  "km-t25-16a": [{ id: "km-t25-16e", fark: "Tek örnek değil, bütün olasılıklar." }],
  "km-t25-16c": [{ id: "km-t25-18e", fark: "Ligand sayısı değişti." }],
  // 18. ünite
  "km-t25-02d": [
    { id: "km-t25-02e", fark: "Ters yön: addan formüle." },
    { id: "km-t25-07d", fark: "Formülde oksijen var." },
    { id: "km-t25-02b", fark: "Aynı eksikliği yaratan yapılar birden fazla." },
  ],
  "km-t25-19b": [
    { id: "km-bz-metilsiklopenten", fark: "Halkadan dışarı çıkan bir çizgi var." },
    { id: "km-bz-siklohekzanon", fark: "Çizimde bir harf var." },
    { id: "km-t25-19d", fark: "İki halka bir kenarı paylaşıyor." },
    { id: "km-t25-19e", fark: "İki halkayı bağlayan bir köşe var." },
  ],
  "km-t25-05a": [
    { id: "km-bz-bukuk-zincir", fark: "En düz görünen zincir, en uzun olan mı?" },
    { id: "km-t25-05b", fark: "Birden fazla –OH var." },
    { id: "km-t25-05e", fark: "Addan geriye: karbonları say." },
  ],
  "km-t25-05c": [{ id: "km-bz-etilhekzan", fark: "Dal uçta değil, ama iki karbonlu." }],
  "km-t25-01b": [
    { id: "km-t25-01d", fark: "Zincirde O yerine N var." },
    { id: "km-t25-01e", fark: "Addan formüle geç." },
  ],
  "km-t25-07c": [
    { id: "km-t25-07b", fark: "İki oksijen var." },
    { id: "km-t25-07e", fark: "Formül yok, sınıfların yapısını bilmelisin." },
  ],
  "km-t25-13a": [{ id: "km-t25-13c", fark: "Elektron sayısı bu kez kurala uyuyor mu?" }],
  "km-t25-13d": [
    { id: "km-t25-13b", fark: "Bu kez halka var; eksik olan başka." },
    { id: "km-t25-13e", fark: "Adın çağrıştırdığına dikkat." },
  ],
};
