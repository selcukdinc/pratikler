// Final çalışma sayfası: öncelik sırası ve okunacak bölümler. Buradaki kavramların
// soruları "Final Hazırlık" etiketini alır (sorular/index.ts finalKavramlari).
export const FINAL = {
  giris:
    "Final kapsamı durum makineleri ve vize konularıdır, FIFO da sorulabilir. Sıralama bu bilgiye, Ocak 2023 finaline ve Kasım 2024 vizesine göre yapıldı.",
  konular: [
    { baslik: "Diyagramdan Verilog koda", neden: "2023 finalinin 30 puanlık sorusu verilen FSM diyagramının kodunu istedi.", hafta: 6, bolum: 4, kavramlar: ["u6-diyagram", "u6-yazim"] },
    { baslik: "Moore, Mealy ve durum tablosu", neden: "Her FSM sorusu, çıkışın duruma mı girişe mi bağlı olduğunu ayırmakla başlar.", hafta: 6, bolum: 1, kavramlar: ["u6-tanim", "u6-zaman", "u6-kodlama"] },
    { baslik: "Dizi yakalayıcı ve şifre makineleri", neden: "Vize çalışma notlarında 101 şifresi çözüldü ve finalde FSM bekleniyor.", hafta: 6, bolum: 5, kavramlar: ["u6-dizi", "u6-kilit"] },
    { baslik: "Yapısal koddan şema çizme", neden: "Hem 2023 finalinde (20 puan) hem 2024 vizesinde (25 puan) soruldu.", hafta: 2, bolum: 5, kavramlar: ["u2-yapisal"] },
    { baslik: "Toplayıcı ve hiyerarşi", neden: "2023 finalinde topla4 ile topla8 yazdırıldı (25 puan).", hafta: 3, bolum: 3, kavramlar: ["u3-toplayici"] },
    { baslik: "Sayıcılar", neden: "2024 vizesinde yüklenebilir sayıcı, karşılaştırıcı ve 50-100 sayıcısı soruldu (30 puan).", hafta: 4, bolum: 3, kavramlar: ["u4-sayici", "u4-aralik"] },
    { baslik: "Sayı sabitleri ve bellek dizisi", neden: "İki sınavda da neredeyse aynı sayılarla ve dizi tanımıyla soruldu.", hafta: 2, bolum: 2, kavramlar: ["u2-sabit", "u4-dizi"] },
    { baslik: "Testbench gecikmesi ve dalga formu", neden: "2024 vizesinde f1_tb dalga formu çizdirildi (20 puan).", hafta: 5, bolum: 1, kavramlar: ["u5-gecikme"] },
    { baslik: "FIFO", neden: "Sorulabileceği söylendi; önce işaretçileri ve dolu/boş koşullarını bil.", hafta: 7, bolum: 1, kavramlar: ["u7-fifo", "u7-bayrak", "u7-es"] },
  ],
};
