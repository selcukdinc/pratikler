// Final Hazırlık etiketini alan sorular: 2020 finalinin konuları, vizeden sonraki üniteler
// ve vizede tekrar eden hesaplar. Sıra istemci/final.ts'teki öncelik sırasıdır.
export const FINAL_SORULARI = new Set([
  // Geri yayılım hesabı (2020 finali, soru 4 ve 5)
  "ys-f20-4", "ys-f20-5", "ys-u7-b-ileri", "ys-u7-b-th", "ys-u7-b-cikti-agirlik", "ys-u7-b-ara-agirlik", "ys-u7-eski-agirlik",
  "ys-u7-xor-bias", "ys-u7-xor-ileri", "ys-u7-xor-momentum", "ys-u6-ileri", "ys-u6-th", "ys-u6-delta-cikti", "ys-u6-momentum", "ys-u6-delta-ara", "ys-u6-zincir",
  // Aktivasyon fonksiyonları (soru 1)
  "ys-f20-1", "ys-u2-sigmoid", "ys-u2-tanh", "ys-u2-adim-esik", "ys-u2-aralik", "ys-u2-turev",
  // Elman ve geri dönüşümlü ağlar (soru 2)
  "ys-f20-2", "ys-u10-kismi", "ys-u10-tam", "ys-u10-geri-yayilim-fark", "ys-u10-elman-tur", "ys-u10-icerik-gorev", "ys-u10-elman-sayi", "ys-u10-elman-iki-adim", "ys-u10-elman-egitim",
  // ART (soru 3)
  "ys-f20-3", "ys-u9-kdh", "ys-u9-uc-ozellik", "ys-u9-f1f2", "ys-u9-sira", "ys-u9-kabul", "ys-u9-ret", "ys-u9-ro", "ys-u9-kazanan", "ys-u9-sinif-sayisi", "ys-u9-art1-art2",
  // SOM ve LVQ
  "ys-d1-29", "ys-d1-30", "ys-u8-uzaklik", "ys-u8-ic-carpim", "ys-u8-guncelle", "ys-u8-azalma", "ys-u8-lvq-sabit", "ys-u8-lvq-yanlis", "ys-u8-lvq-dogru", "ys-u8-lvq2", "ys-u8-lvqx",
  // Hopfield
  "ys-u10-hop-aktivasyon", "ys-u10-hop-agirlik", "ys-u10-hop-duzeltme",
  // ÇKA tasarım kararları
  "ys-u7-p", "ys-u7-ezber", "ys-u7-lambda-buyuk", "ys-u7-momentum-kucuk", "ys-u7-guncelleme-sayisi", "ys-u7-durdurma", "ys-u7-budama",
  // Vizede tekrar eden hesaplar
  "ys-v20-4", "ys-v20-5", "ys-u4-adim", "ys-u4-and", "ys-u5-adim", "ys-u5-epok",
]);
