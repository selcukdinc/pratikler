// Final sayfasının konu listesi: 9 Ocak 2025 finalindeki 20 sorunun konulara dağılımı.
// Sıra, sınavdaki soru sayısına ve konunun vizede de sorulup sorulmadığına göredir.
// hafta: ünite, bolum: dersteki bölümün sırası (0'dan). kavramlar "final" etiketi alır.
import type { FinalCalisma } from "../../../src/lib/icerik";

export const FINAL: FinalCalisma = {
  giris:
    "Sıralama 2025 finalindeki 20 soruya dayanır: 7'si organik kimyadan, 4'ü kompleks bileşiklerden, 5'i bağ, şekil ve moleküller arası etkileşimden, 2'si asit-bazdan, 1'er tanesi kuantum sayıları ve molariteden geldi. Yani 11 soru iki konudan çıktı. Üç soru da 2024 vizesindekilerin aynısı ya da çok yakınıydı; vize sorularını atlama. Elimizde tek final var, bu yüzden liste bir tahmindir: önce üst sıraları bitir, sonra kalan konuları da gözden geçir.",
  konular: [
    { baslik: "Kapalı formül ve doymuşluk", neden: "3 soru (2, 14, 19). Halka ve ikili bağ sayıp H bulmak hepsini çözer.", hafta: 18, bolum: 0, kavramlar: ["u18-hidrokarbon"] },
    { baslik: "Kompleksin parçaları", neden: "2 soru (12, 18). Ligand, dişlilik, koordinasyon sayısı ve yük aynı formülden okunur.", hafta: 17, bolum: 0, kavramlar: ["u17-yapi"] },
    { baslik: "Fonksiyonel gruplar ve C=O", neden: "2 soru (1, 7). Ester, amit ve karbonil ayrımı şıklarda çeldirici olarak da geçiyor.", hafta: 18, bolum: 2, kavramlar: ["u18-fonksiyonel"] },
    { baslik: "Molekülün şekli ve polarlığı", neden: "2 soru (8, 20). CO₂ sorusu 2024 vizesindekinin aynısıydı.", hafta: 7, bolum: 3, kavramlar: ["u7-vsepr"] },
    { baslik: "Moleküller arası etkileşim ve hidrojen bağı", neden: "2 soru (15, 17). İkisi de 2024 vizesinde başka moleküllerle soruldu.", hafta: 8, bolum: 0, kavramlar: ["u8-etkilesim-turu", "u8-hidrojen-bagi"] },
    { baslik: "Komplekslerin şekli ve manyetikliği", neden: "1 soru (16), ama tek soruda beş bilgi: hibritleşme, ad, şekil, manyetiklik, koordinasyon sayısı.", hafta: 17, bolum: 2, kavramlar: ["u17-geometri"] },
    { baslik: "Kompleks adlandırma", neden: "1 soru (11) ve 16. sorunun bir şıkkı. Addan formüle geçiş kolay puandır.", hafta: 17, bolum: 1, kavramlar: ["u17-adlandirma"] },
    { baslik: "IUPAC adlandırma", neden: "1 soru (5). En uzun zinciri görmek ve hatalı adı elemek yeter.", hafta: 18, bolum: 1, kavramlar: ["u18-adlandirma"] },
    { baslik: "Aromatiklik şartları", neden: "1 soru (13). Dört şart, bir tuzak: koku şart değildir.", hafta: 18, bolum: 3, kavramlar: ["u18-aromatik"] },
    { baslik: "Asit-baz tanımları", neden: "1 soru (10). Beş tanımın anahtar sözcüğünü bil; başka biri sorulabilir.", hafta: 11, bolum: 0, kavramlar: ["u11-asit-baz-tanim"] },
    { baslik: "Sert ve yumuşak asitler", neden: "1 soru (6). Grupta aşağı inildikçe yumuşaklık artar.", hafta: 11, bolum: 1, kavramlar: ["u11-sert-yumusak"] },
    { baslik: "Molarite", neden: "Sınavın tek hesap sorusu (9). Seyreltme aynı bilgiden sorulabilir.", hafta: 14, bolum: 0, kavramlar: ["u14-molarite"] },
    { baslik: "Sigma ve pi bağları", neden: "1 soru (4). Bağ sayma, hibritleşmenin de ilk adımıdır.", hafta: 7, bolum: 1, kavramlar: ["u7-sigma-pi", "u7-hibritlesme"] },
    { baslik: "Kuantum sayıları", neden: "1 soru (3) ve 2024 vizesinde iki soru.", hafta: 4, bolum: 2, kavramlar: ["u4-kuantum-sayilari"] },
  ],
};
