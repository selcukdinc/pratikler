// Final sayfasının konu listesi: içerik tekrarlanmaz, derslere ve sorulara yönlendirir.
// hafta: ünite, bolum: dersteki bölümün sırası (0'dan)
export const FINAL = {
  giris:
    "Bu derste elimizde çıkmış sınav yok; sıralama, konuların sunumlarda tuttuğu yere ve hesap sorusuna uygunluğuna göre yapıldı. Önce hesap konularını bitir, sonra EKG, EEG ve görüntüleme bilgilerini tekrar et.",
  konular: [
    { baslik: "Aykırı değer ve IQR", neden: "Çeyrekler, sınırlar ve aykırı değer kararı elle hesaplanır; adım atlamak kolaydır.", hafta: 5, bolum: 3, kavramlar: ["u5-iqr"] },
    { baslik: "Min-max ve z-skor", neden: "İki kısa formül hem düz hem tersten sorulabilir.", hafta: 5, bolum: 4, kavramlar: ["u5-olcek"] },
    { baslik: "Eksik veriyi tamamlama", neden: "Hangi veride hangi yöntemin seçileceği ve doğrusal interpolasyon bir arada sınanır.", hafta: 5, bolum: 5, kavramlar: ["u5-eksik"] },
    { baslik: "Hareketli ortalama ve medyan filtre", neden: "Küçük bir pencerede hesap yaptırmaya ve gürültü türüne göre filtre seçtirmeye uygundur.", hafta: 5, bolum: 6, kavramlar: ["u5-zaman-filtre"] },
    { baslik: "Frekans filtreleri ve kesim frekansı", neden: "EKG'deki şebeke gürültüsünü ve EEG bantlarını ayırmak bu filtrelere dayanır.", hafta: 5, bolum: 7, kavramlar: ["u5-frekans-filtre"] },
    { baslik: "Dağılımın biçimi: çarpıklık ve basıklık", neden: "Ortalama, medyan ve modun sırası ile kurtosis işareti sık karıştırılır.", hafta: 5, bolum: 1, kavramlar: ["u5-merkez", "u5-dagilim"] },
    { baslik: "Histogram eşitleme", neden: "Birikimli oranla yeni ton bulmak, görüntü ünitesinin asıl hesabıdır.", hafta: 6, bolum: 3, kavramlar: ["u6-histogram"] },
    { baslik: "Gri seviye ve 3×3 filtreler", neden: "Tek pikselin yeni değeri birkaç işlemle bulunur.", hafta: 6, bolum: 2, kavramlar: ["u6-gri", "u6-gurultu"] },
    { baslik: "Eşikleme ve geometrik dönüşümler", neden: "Eşiğe eşit piksel ve pozitif dönme yönü klasik tuzaklardır.", hafta: 6, bolum: 5, kavramlar: ["u6-esik", "u6-geometrik"] },
    { baslik: "Fourier serisi ve dönüşümü", neden: "Dirichlet koşulları, genlik ve faz bu ünitenin temelidir.", hafta: 7, bolum: 2, kavramlar: ["u7-seri", "u7-donusum"] },
    { baslik: "FFT ile spektrum okuma", neden: "Frekans adımı, tek taraflı spektrum ve tepe frekansı hesapla sınanabilir.", hafta: 7, bolum: 5, kavramlar: ["u7-dft", "u7-spektrum"] },
    { baslik: "Görüntünün 2B spektrumu", neden: "Desenin yönü ile tepelerin yönü arasındaki ilişki şekil üzerinden sorulabilir.", hafta: 7, bolum: 6, kavramlar: ["u7-goruntu"] },
    { baslik: "STFT ile dalgacığın farkı", neden: "Sabit ve değişken pencere karşılaştırması dalgacık ünitesinin çıkış noktasıdır.", hafta: 8, bolum: 0, kavramlar: ["u8-stft", "u8-dalgacik", "u8-skala"] },
    { baslik: "DWT seviyeleri ve alt bantlar", neden: "Katsayı sayısı ve seviyenin frekans bandı hesaplanır; 2B'de LH ve HL ayrımı istenir.", hafta: 8, bolum: 4, kavramlar: ["u8-dwt", "u8-2d"] },
    { baslik: "Derivasyonlar ve EKG dalgaları", neden: "Hangi iki nokta arasının ölçüldüğü ve P-QRS-T'nin anlamı EKG sorularının çekirdeğidir.", hafta: 1, bolum: 5, kavramlar: ["u1-bipolar", "u1-dalga"] },
    { baslik: "EKG kağıdından kalp hızı ve ritim", neden: "R-R aralığından hız bulmak ve ritmi adlandırmak kısa bir hesaptır.", hafta: 1, bolum: 6, kavramlar: ["u1-kagit", "u1-ritim"] },
    { baslik: "EEG bantları ve uyku evreleri", neden: "Bant sınırları ile evrelerin EEG görünümü birlikte bilinmelidir.", hafta: 2, bolum: 3, kavramlar: ["u2-bant", "u2-nrem", "u2-rem"] },
    { baslik: "EMG, sinir iletim hızı ve hastalıklar", neden: "Nöropati ile miyopatinin ayrımı EMG'nin klinik amacıdır.", hafta: 3, bolum: 6, kavramlar: ["u3-klinik", "u3-eng", "u3-hastalik"] },
    { baslik: "BT, MR ve nükleer tıp karşılaştırması", neden: "Yöntemin fiziksel ilkesi, radyasyonu ve gösterdiği bilgi yan yana sorulur.", hafta: 4, bolum: 3, kavramlar: ["u4-bt", "u4-mr", "u4-nukleer"] },
  ],
};
