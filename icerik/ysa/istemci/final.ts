// Final çalışma bölümünün içeriği: konular öncelik sırasıyla (2020 finali, vizeden sonraki
// üniteler, vizede tekrar eden hesaplar). bolum, dersteki bölümün sırasıdır (0'dan).
export const FINAL = {
  giris:
    "2020 finalinde beş soru vardı: aktivasyon fonksiyonları (20 puan), kısmi geri dönüşümlü ağ (20), ART (20) ve 2-2-2 ağında bir geri yayılım adımı (toplam hata 15, ağırlıklar 25). Önce geri yayılım hesabını elle, hesap makinesiyle ve süre tutarak çöz; sonra ağ türlerini çizerek anlat. SOM, LVQ ve Hopfield o sınavda çıkmadı ama vizeden sonra işlenen konulardır.",
  konular: [
    { baslik: "Geri yayılım: toplam hata ve ağırlık güncelleme", neden: "2020 finalinde 40 puandı ve aynı kalıp her sayıyla sorulabilir.", hafta: 7, bolum: 1, kavramlar: ["u7-final", "u6-ileri", "u6-hata", "u6-cikti", "u6-ara"] },
    { baslik: "ART ağı: yapı, çalışma mantığı, özellikler", neden: "2020 finalinde 20 puanlık açıklama sorusuydu.", hafta: 9, bolum: 1, kavramlar: ["u9-yapi", "u9-tanim", "u9-tur"] },
    { baslik: "Elman ağı ve kısmi geri dönüşüm", neden: "2020 finalinde 20 puanlık açıklama sorusuydu.", hafta: 10, bolum: 1, kavramlar: ["u10-elman", "u10-geri", "u10-elman-hesap"] },
    { baslik: "Aktivasyon fonksiyonları", neden: "2020 finalinin ilk sorusuydu ve geri yayılım hesabında sigmoid zaten gerekir.", hafta: 2, bolum: 3, kavramlar: ["u2-aktivasyon", "u2-secim"] },
    { baslik: "Bias ve momentumla geri yayılım", neden: "Sunumdaki XOR örneği, final kalıbına bias ve momentum ekler.", hafta: 7, bolum: 0, kavramlar: ["u7-xor", "u6-ornek"] },
    { baslik: "SOM: kazanan ve ağırlık güncelleme", neden: "Vizeden sonra işlenen, iki adımda sorulabilecek kısa bir hesaptır.", hafta: 8, bolum: 2, kavramlar: ["u8-kazanan", "u8-guncelle"] },
    { baslik: "LVQ ve türevleri", neden: "SOM hesabına sınıf kararını ekler; LVQ2 ve LVQ-X karşılaştırması açıklama sorusuna uygundur.", hafta: 8, bolum: 4, kavramlar: ["u8-lvq", "u8-lvq-kural", "u8-turev"] },
    { baslik: "ART1 hesabı", neden: "Benzerlik testi ve güncelleme, sunumda baştan sona çözülen örnektir.", hafta: 9, bolum: 2, kavramlar: ["u9-algoritma", "u9-ornek"] },
    { baslik: "Hopfield ağı", neden: "Elman ile aynı sunumda işlenir ve ağırlık hesabı kısadır.", hafta: 10, bolum: 4, kavramlar: ["u10-hopfield", "u10-hopfield-hesap"] },
    { baslik: "ÇKA kurarken verilen kararlar", neden: "Ezberleme, katsayı seçimi, durdurma ve budama kısa açıklama sorusu olabilir.", hafta: 7, bolum: 4, kavramlar: ["u7-performans", "u7-parametre", "u7-sunum", "u7-boyut"] },
    { baslik: "Perceptron ve ADALINE eğitimi", neden: "2020 vizesinin 60 puanıydı; finalde yeniden sorulabilecek temel hesaptır.", hafta: 4, bolum: 2, kavramlar: ["u4-kural", "u4-epok", "u5-delta", "u5-epok"] },
  ],
};
