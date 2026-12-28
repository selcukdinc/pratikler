// Kimya ünitelerinin ders sayfaları. Her ünite kısa anlatımlar, Sanal Lab
// deneylerine bağlantılar ve soru havuzundan seçilmiş bir konu sonu testi içerir.
// Üniteler vize (1-9) ve final (10-18) olarak iki döneme ayrılır.
//
// İçeriği henüz yazılmamış ünitelerin bolumler listesi boştur; listede
// "Hazırlanıyor" diye görünürler. Bir ünite yazılınca kendi dosyasına
// (ör. unite-5.ts) taşınır ve buradaki iskeletin yerini alır.

import type { Ders, Donem } from "../../../../src/dersler/tipler";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_7 } from "./unite-7";
import { UNITE_8 } from "./unite-8";
import { UNITE_11 } from "./unite-11";
import { UNITE_14 } from "./unite-14";
import { UNITE_17 } from "./unite-17";
import { UNITE_18 } from "./unite-18";

const iskelet = (hafta: number, donem: Donem, baslik: string, ozet: string): Ders => ({
  hafta, donem, baslik, ozet, bolumler: [], test: [],
});

export const DERSLER: Ders[] = [
  UNITE_1,
  UNITE_2,
  UNITE_3,
  UNITE_4,
  iskelet(5, "vize", "Periyodik tablo ve periyodik özellikler", "Periyot ve grup; atom yarıçapı, iyonlaşma enerjisi, elektron ilgisi ve elektronegatiflik."),
  iskelet(6, "vize", "Mol kavramı ve kimyasal bileşikler", "Mol, Avogadro sayısı, mol kütlesi; basit ve molekül formülü; bileşiklerin adlandırılması."),
  UNITE_7,
  UNITE_8,
  iskelet(9, "vize", "Metaller, yarı iletkenler ve korozyon", "Metal ve ametallerin özellikleri; n ve p tipi yarı iletkenler; korozyon türleri ve korunma."),
  iskelet(10, "final", "Kimyasal tepkimeler ve stokiyometri", "Denklem denkleştirme, sınırlayıcı bileşen, verim ve gaz hacimleriyle hesaplar."),
  UNITE_11,
  iskelet(12, "final", "Gazlar", "Basınç, gaz kanunları, ideal gaz denklemi, kısmi basınç ve difüzyon."),
  iskelet(13, "final", "Termokimya", "Isı, iş, entalpi; kalorimetri; Hess yasası ve standart oluşum entalpileri."),
  UNITE_14,
  iskelet(15, "final", "Kimyasal kinetik", "Tepkime hızı, hız denklemi, tepkime derecesi ve aktivasyon enerjisi."),
  iskelet(16, "final", "Elektrokimya", "Galvanik hücre, standart elektrot potansiyeli, Nernst denklemi ve elektroliz."),
  UNITE_17,
  UNITE_18,
];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  1: { "u1-madde-sinif": 0, "u1-karisim-ozellik": 0, "u1-fiziksel-kimyasal": 1, "u1-ayirma-yontemi": 2, "u1-kristallendirme": 3 },
  2: { "u2-birim-donusum": 0, "u2-anlamli-rakam": 0, "u2-sicaklik-olcegi": 1, "u2-yogunluk": 2, "u2-kimya-kanunlari": 3 },
  3: { "u3-dalton-modeli": 0, "u3-rutherford-modeli": 1, "u3-atom-tanecikleri": 2, "u3-bohr-modeli": 3 },
  4: { "u4-foton-enerjisi": 0, "u4-de-broglie": 1, "u4-kuantum-sayilari": 2, "u4-dizilim-kurallari": 3 },
  7: { "u7-bag-turu": 0, "u7-kovalent-bag-kosul": 0, "u7-sigma-pi": 1, "u7-hibritlesme": 2, "u7-vsepr": 3 },
  8: { "u8-etkilesim-turu": 0, "u8-hidrojen-bagi": 1, "u8-birim-hucre": 2 },
  11: { "u11-asit-baz-tanim": 0, "u11-sert-yumusak": 1 },
  14: { "u14-molarite": 0 },
  17: { "u17-yapi": 0, "u17-adlandirma": 1, "u17-geometri": 2 },
  18: { "u18-hidrokarbon": 0, "u18-adlandirma": 1, "u18-fonksiyonel": 2, "u18-aromatik": 3 },
};
