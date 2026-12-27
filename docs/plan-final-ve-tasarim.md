# Final hazırlık ve tasarım yenileme planı (27 Aralık 2026)

Şef: ana Claude oturumu (birleştirme, migration ve yayın yalnızca burada). En fazla 3 eşzamanlı agency ajanı (Opus 5.6, orta efor, ponytail full). AGY - Destekci: Gemini sohbetlerinin dökümü ve özeti, görsellerin yazıya dökülmesi, tekrar denetimi.

Kurallar: aynı bilgi sitede iki kez yazılmaz (varsa bağlantı verilir); kişisel bilgi depoya girmez; her faz ayrı PR'dır ve denetimlerden geçmeden yayımlanmaz.

| Faz | İş | Ajan | Bitiş ölçütü |
|---|---|---|---|
| 1a | VLSI pratiği (öncelik: FSM, vize konuları, FIFO) | Embedded Firmware Engineer | Bütün Verilog kodları iverilog ile derlendi |
| 1b | Yapay Sinir Ağları pratiği | AI Engineer | Sayısal cevaplar betikle doğrulandı |
| 1c | Biyomedikal eksik denetimi ve final | Technical Writer | Slayt kapsama tablosu |
| 1d | Final çalışma sayfası (`/final`) | Şef | Sözleşme testi (`src/lib/icerik.test.ts`) |
| 1e | Gemini sohbet dökümü, özet, çıkmış soru dökümü | AGY | Döküm ve özet dosyaları |
| 2 | İçerik incelemesi ve tekrar denetimi | Code Reviewer, AGY | Açık önemli bulgu yok |
| 3 | Her ekranın puanlanması (10 üzerinden, ölçütlü) | Visual Storyteller | Puan tablosu, sorun listesi |
| 4 | Tasarım yenileme: açılış ekranı ve hoş geldin yazısı, sayı animasyonu, kart yığını, duyuru şeridi, sayfa yolu, geçişler | UI Designer | Bütün ekranlar en az 9 |
| 5 | QA ve teknik inceleme: işlev, erişilebilirlik, hız, güvenlik | Reality Checker, Section 508 Accessibility Specialist, Code Reviewer | Açık önemli bulgu yok |
| 6 | Yayın ve canlı kontrol | Şef | Canlıda hatasız |

Tasarım ilkeleri: yeni bağımlılık yok (CSS ve küçük bileşenler); `prefers-reduced-motion` açıkken hareket durur; animasyon soru çözmeyi bekletmez; açılış ekranı oturumda bir kez görünür ve atlanabilir.
