// Benzetmeli çizimler (Antigravity ile üretildi, bilimsel içeriği denetlendi). Tema sınıfları src/styles.css (g-*).
import type { Gorsel } from "../../../../src/gorseller/tip";

export const CIZIMLER: Gorsel[] = [
  {
    kod: "G-S4-10",
    baslik: "Elektrot yüklemesi: su borusu benzetmesi",
    aciklama: "Üst sahnede giriş direnci Rin küçük olduğu için borudaki işaret suyunun çoğu yan delikten sızıp gider ve ölçüm kabına çok azı ulaşır. Alt sahnede Rin büyük olduğu için yan kaçak kapanır ve işaretin neredeyse tamamı ölçüm kabına ulaşır.",
    en: 640,
    boy: 340,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Üst sahne: Rin küçük (sızıntı büyük) -->
  <rect x="14" y="12" width="612" height="150" rx="16" class="g-yonga" stroke="none"/>
  <text x="32" y="38" class="g-metin g-kalin g-renk-b" font-size="15">Rin küçük → işaret sızıp gider</text>

  <!-- Kaynak musluk (sol) -->
  <rect x="34" y="64" width="66" height="44" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <polyline points="44,88 54,88 60,74 66,98 72,84 78,88 90,88" class="g-seri-a" style="stroke-width:2.2"/>
  <text x="67" y="128" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İşaret</text>

  <!-- Ana su borusu -->
  <path d="M 100 76 L 442 76" class="g-cizgi" style="stroke-width:2.4"/>
  <path d="M 100 96 L 240 96 M 286 96 L 442 96" class="g-cizgi" style="stroke-width:2.4"/>
  <!-- Boru içi su akışı (solda gür, sağda ince) -->
  <path d="M 102 86 L 260 86" class="g-yol" style="stroke-width:11"/>
  <path d="M 264 89 L 442 89" class="g-yol" style="stroke-width:3.5"/>

  <!-- Geniş açık sızıntı ağzı (Rin küçük) -->
  <path d="M 240 96 L 240 116 M 286 96 L 286 116" class="g-cizgi" style="stroke-width:2.4"/>
  <path d="M 263 88 L 263 136" class="g-yol" style="stroke-width:14"/>
  <ellipse cx="263" cy="144" rx="44" ry="9" class="g-bolge-a"/>
  <ellipse cx="263" cy="144" rx="34" ry="6" class="g-renk-a" opacity="0.65"/>
  <text x="366" y="128" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">Geniş kaçak</text>

  <!-- Ölçüm kabı (sağ, neredeyse boş ve üzgün) -->
  <path d="M 456 62 L 464 134 Q 466 142 474 142 L 542 142 Q 550 142 552 134 L 560 62" class="g-kutu" style="stroke-width:2.6"/>
  <!-- Azıcık su -->
  <path d="M 465 128 L 551 128 L 549 138 Q 547 140 540 140 L 476 140 Q 469 140 467 138 Z" class="g-renk-a" opacity="0.65"/>
  <!-- Düşen tek damla -->
  <path d="M 448 95 C 444 103 444 108 448 108 C 452 108 452 103 448 95 Z" class="g-renk-a"/>
  <!-- Üzgün yüz -->
  <circle cx="496" cy="96" r="2.6" class="g-uc"/>
  <circle cx="520" cy="96" r="2.6" class="g-uc"/>
  <path d="M 498 112 Q 508 104 518 112" class="g-cizgi" style="stroke-width:2.2"/>
  <text x="588" y="96" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14">Az</text>
  <text x="588" y="114" text-anchor="middle" class="g-metin g-soluk" font-size="13">ulaştı</text>

  <!-- Alt sahne: Rin büyük (neredeyse tümü ulaşır) -->
  <rect x="14" y="176" width="612" height="150" rx="16" class="g-yonga" stroke="none"/>
  <text x="32" y="202" class="g-metin g-kalin g-renk-c" font-size="15">Rin büyük → neredeyse hepsi ulaşır</text>

  <!-- Kaynak musluk (sol) -->
  <rect x="34" y="228" width="66" height="44" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <polyline points="44,252 54,252 60,238 66,262 72,248 78,252 90,252" class="g-seri-a" style="stroke-width:2.2"/>
  <text x="67" y="292" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İşaret</text>

  <!-- Ana su borusu -->
  <path d="M 100 240 L 442 240" class="g-cizgi" style="stroke-width:2.4"/>
  <path d="M 100 260 L 258 260 M 268 260 L 442 260" class="g-cizgi" style="stroke-width:2.4"/>
  <!-- Boru içi gür su akışı (baştan sona tam) -->
  <path d="M 102 250 L 444 250" class="g-yol" style="stroke-width:11"/>

  <!-- İğne deliği kadar dar kaçak + tıkalı vana (Rin büyük) -->
  <rect x="252" y="260" width="22" height="10" rx="3" class="g-io" style="stroke-width:2"/>
  <circle cx="263" cy="282" r="2.8" class="g-renk-a" opacity="0.6"/>
  <text x="366" y="292" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">Kaçak yok gibi</text>

  <!-- Ölçüm kabı (sağ, dolu ve mutlu) -->
  <path d="M 456 226 L 464 298 Q 466 306 474 306 L 542 306 Q 550 306 552 298 L 560 226" class="g-kutu" style="stroke-width:2.6"/>
  <!-- Dolu su -->
  <path d="M 461 250 Q 484 244 508 250 Q 532 256 555 250 L 550 298 Q 548 304 540 304 L 476 304 Q 468 304 466 298 Z" class="g-renk-a" opacity="0.34"/>
  <!-- Kaba dökülen gür akış (kabın üstünde görünür) -->
  <path d="M 442 250 Q 468 250 474 268" class="g-yol" style="stroke-width:8.5"/>
  <!-- Mutlu yüz -->
  <circle cx="496" cy="274" r="2.6" class="g-uc"/>
  <circle cx="520" cy="274" r="2.6" class="g-uc"/>
  <path d="M 496 286 Q 508 296 520 286" class="g-cizgi" style="stroke-width:2.2"/>
  <text x="588" y="260" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">Tam</text>
  <text x="588" y="278" text-anchor="middle" class="g-metin g-soluk" font-size="13">ulaştı</text>
</g>`,
  },
  {
    kod: "G-S4-11",
    baslik: "CMRR: ortak 50 Hz vızıltıyı silen iki kulaklı dinleyici",
    aciklama: "İki kulaklı fark dinleyici karakter, her iki yanından eşit gelen 50 Hz şebeke vızıltısını birbirinden çıkararak sıfırlar (50 Hz − 50 Hz = 0). Yalnızca iki kulak arasında fark oluşturan kalp işareti süzülüp temiz EKG olarak çıkışa ulaşır.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="12" width="612" height="296" rx="18" class="g-yonga" stroke="none"/>
  <text x="32" y="40" class="g-metin g-kalin g-renk-c" font-size="15.5">CMRR: Ortak 50 Hz vızıltı silinir, kalp farkı kalır</text>

  <!-- İptal rozeti (başın üstünde) -->
  <rect x="150" y="56" width="170" height="30" rx="15" class="g-uyari" style="stroke-width:2.2"/>
  <text x="235" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">50 Hz − 50 Hz = 0</text>

  <!-- Sol 50 Hz vızıltı arısı -->
  <ellipse cx="76" cy="100" rx="8" ry="11" class="g-kutu" style="stroke-width:1.8"/>
  <ellipse cx="90" cy="100" rx="8" ry="11" class="g-kutu" style="stroke-width:1.8"/>
  <ellipse cx="83" cy="118" rx="17" ry="11" class="g-uyari" style="stroke-width:2.2"/>
  <path d="M 77 108 L 77 128 M 85 108 L 85 128" class="g-cizgi" style="stroke-width:2.2"/>
  <circle cx="93" cy="116" r="2.2" class="g-uc"/>
  <path d="M 105 124 Q 124 120 132 134 Q 140 148 164 156" class="g-kesik" style="stroke-width:2.2"/>
  <text x="83" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">50 Hz</text>

  <!-- Sağ 50 Hz vızıltı arısı -->
  <ellipse cx="380" cy="100" rx="8" ry="11" class="g-kutu" style="stroke-width:1.8"/>
  <ellipse cx="394" cy="100" rx="8" ry="11" class="g-kutu" style="stroke-width:1.8"/>
  <ellipse cx="387" cy="118" rx="17" ry="11" class="g-uyari" style="stroke-width:2.2"/>
  <path d="M 385 108 L 385 128 M 393 108 L 393 128" class="g-cizgi" style="stroke-width:2.2"/>
  <circle cx="377" cy="116" r="2.2" class="g-uc"/>
  <path d="M 365 124 Q 346 120 338 134 Q 330 148 306 156" class="g-kesik" style="stroke-width:2.2"/>
  <text x="387" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">50 Hz</text>

  <!-- İki kulaklı fark dinleyici karakter -->
  <!-- Sol kulak (+) -->
  <ellipse cx="182" cy="182" rx="15" ry="22" class="g-kutu" style="stroke-width:2.4"/>
  <text x="181" y="187" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="15">+</text>
  <!-- Sağ kulak (−) -->
  <ellipse cx="288" cy="182" rx="15" ry="22" class="g-kutu" style="stroke-width:2.4"/>
  <text x="289" y="187" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">−</text>
  <!-- Kafa -->
  <circle cx="235" cy="182" r="46" class="g-dolu" style="stroke-width:2.6"/>
  <!-- Gülümseyen yüz -->
  <circle cx="220" cy="174" r="3" class="g-uc"/>
  <circle cx="250" cy="174" r="3" class="g-uc"/>
  <path d="M 222 192 Q 235 204 248 192" class="g-cizgi" style="stroke-width:2.4"/>
  <text x="235" y="252" text-anchor="middle" class="g-metin g-kalin" font-size="14">Fark dinleyici</text>
  <text x="235" y="272" text-anchor="middle" class="g-metin g-soluk" font-size="13">Eşit sesi siler</text>

  <!-- Fark işareti: şirin kalp (sol alt) -->
  <path d="M 83 256 C 64 244 54 230 54 219 C 54 209 63 203 72 203 C 78 203 81 207 83 211 C 85 207 88 203 94 203 C 103 203 112 209 112 219 C 112 230 102 244 83 256 Z" fill="#e05252" stroke="#9e2a2b" style="stroke-width:2.2"/>
  <circle cx="75" cy="222" r="2.2" fill="#ffffff"/>
  <circle cx="91" cy="222" r="2.2" fill="#ffffff"/>
  <path d="M 77 232 Q 83 238 89 232" fill="none" stroke="#ffffff" style="stroke-width:2"/>
  <text x="83" y="278" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Kalp sesi</text>
  <text x="83" y="296" text-anchor="middle" class="g-metin g-soluk" font-size="13">(fark işareti)</text>

  <!-- Kalpten sol kulağa temiz fark yolu -->
  <path d="M 116 226 L 130 226 L 136 212 L 143 236 L 149 218 L 156 218 L 166 200" class="g-seri-c" style="stroke-width:2.6"/>

  <!-- Çıkışa giden ok -->
  <path d="M 304 204 Q 368 214 432 208" class="g-seri-c" style="stroke-width:2.8"/>
  <path d="M 424 201 L 436 208 L 424 215" class="g-seri-c" style="stroke-width:2.8"/>
  <text x="370" y="236" text-anchor="middle" class="g-metin g-soluk" font-size="13">Sadece fark</text>

  <!-- Temiz çıkış ekranı (sağ) -->
  <text x="526" y="142" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14.5">Temiz çıkış!</text>
  <rect x="444" y="156" width="164" height="114" rx="16" class="g-kutu" style="stroke-width:2.4"/>
  <polyline points="458,214 482,214 490,204 496,214 504,214 510,224 518,176 526,232 534,214 548,214 558,200 568,214 594,214" class="g-seri-c" style="stroke-width:2.8"/>
  <!-- Parıltı yıldızı -->
  <path d="M 580 172 L 580 184 M 574 178 L 586 178" class="g-seri-c" style="stroke-width:2"/>
  <text x="526" y="256" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">Tertemiz EKG</text>
</g>`,
  },
  {
    kod: "G-S4-12",
    baslik: "Aliasing: az kare çeken kamera hızlı tekeri yavaş sanır",
    aciklama: "Çok hızlı saat yönünde dönen tekerleği saniyede az kare çekerek izleyen kamera, işaretli teli her karede biraz geride yakalar. Film şeridinde tekerlek gerçektekinin aksine yavaş ve ters dönüyormuş gibi görünür.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="12" width="612" height="296" rx="18" class="g-yonga" stroke="none"/>
  <text x="32" y="40" class="g-metin g-kalin g-renk-b" font-size="15.5">Gerçekte hızlı → Az karede yavaş (hatta ters) sanır</text>

  <!-- Hızlı dönen tekerlek (sol) -->
  <!-- Hız yayları (saat yönünde) -->
  <path d="M 76 116 A 72 72 0 0 1 178 118" class="g-seri-b" style="stroke-width:2.4"/>
  <path d="M 174 108 L 181 120 L 168 120" class="g-seri-b" style="stroke-width:2.4"/>
  <path d="M 180 232 A 72 72 0 0 1 78 232" class="g-kesik" style="stroke-width:2"/>
  <!-- Dış lastik ve jant -->
  <circle cx="128" cy="176" r="54" class="g-kutu" style="stroke-width:3.2"/>
  <circle cx="128" cy="176" r="44" class="g-cizgi" style="stroke-width:1.6"/>
  <!-- Jant telleri -->
  <path d="M 128 132 L 128 220 M 84 176 L 172 176 M 97 145 L 159 207 M 159 145 L 97 207" class="g-cizgi" style="stroke-width:1.8" opacity="0.55"/>
  <!-- İşaretli takip teli -->
  <path d="M 128 176 L 159 145" stroke="#e05252" style="stroke-width:4"/>
  <circle cx="159" cy="145" r="5.5" fill="#e05252"/>
  <circle cx="128" cy="176" r="8" class="g-dolu" style="stroke-width:2.2"/>
  <text x="128" y="266" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14">Çok hızlı dönüyor</text>
  <text x="128" y="286" text-anchor="middle" class="g-metin g-soluk" font-size="13">Gerçek: hızlı ↻</text>

  <!-- Bakış konisi -->
  <path d="M 224 166 L 188 138 M 224 198 L 188 222" class="g-kesik" style="stroke-width:1.8"/>

  <!-- Az kare çeken şirin kamera karakteri (orta) -->
  <rect x="266" y="132" width="44" height="18" rx="6" class="g-dolu" style="stroke-width:2.2"/>
  <rect x="318" y="138" width="14" height="10" rx="3" class="g-uyari" style="stroke-width:2"/>
  <rect x="224" y="162" width="22" height="40" rx="5" class="g-kutu" style="stroke-width:2.4"/>
  <rect x="244" y="146" width="98" height="74" rx="16" class="g-dolu" style="stroke-width:2.6"/>
  <!-- Uykulu/şaşkın yüz -->
  <path d="M 270 175 L 284 175" class="g-cizgi" style="stroke-width:2.4"/>
  <circle cx="277" cy="180" r="2.6" class="g-uc"/>
  <path d="M 302 175 L 316 175" class="g-cizgi" style="stroke-width:2.4"/>
  <circle cx="309" cy="180" r="2.6" class="g-uc"/>
  <path d="M 284 200 Q 293 195 302 200" class="g-cizgi" style="stroke-width:2.2"/>
  <text x="293" y="252" text-anchor="middle" class="g-metin g-kalin" font-size="14">Yavaş kamera</text>
  <text x="293" y="272" text-anchor="middle" class="g-metin g-soluk" font-size="13">(az kare / sn)</text>

  <!-- Düşünce balonu noktaları -->
  <circle cx="356" cy="144" r="4.5" class="g-kutu" style="stroke-width:2"/>
  <circle cx="370" cy="130" r="7" class="g-kutu" style="stroke-width:2"/>

  <!-- Kameranın gördüğü film şeridi (sağ) -->
  <rect x="386" y="64" width="224" height="196" rx="18" class="g-kutu" style="stroke-width:2.4"/>
  <!-- Film şeridi delikleri -->
  <rect x="404" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="434" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="464" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="494" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="524" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="554" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="582" y="72" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="404" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="434" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="464" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="494" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="524" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="554" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>
  <rect x="582" y="245" width="14" height="7" rx="2" class="g-yonga" stroke="none"/>

  <text x="498" y="104" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Kameranın gördüğü kareler</text>

  <!-- Kare 1 (tel saat 12 yönünde) -->
  <circle cx="428" cy="150" r="24" class="g-dolu" style="stroke-width:2"/>
  <path d="M 428 150 L 428 128" stroke="#e05252" style="stroke-width:3.4"/>
  <circle cx="428" cy="128" r="3.8" fill="#e05252"/>
  <circle cx="428" cy="150" r="3.5" class="g-uc"/>
  <text x="428" y="194" text-anchor="middle" class="g-metin g-soluk" font-size="13">Kare 1</text>

  <!-- Kare 2 (tel saat 11 yönünde — geriye kaymış!) -->
  <circle cx="498" cy="150" r="24" class="g-dolu" style="stroke-width:2"/>
  <path d="M 498 150 L 487 131" stroke="#e05252" style="stroke-width:3.4"/>
  <circle cx="487" cy="131" r="3.8" fill="#e05252"/>
  <circle cx="498" cy="150" r="3.5" class="g-uc"/>
  <text x="498" y="194" text-anchor="middle" class="g-metin g-soluk" font-size="13">Kare 2</text>

  <!-- Kare 3 (tel saat 10 yönünde — ters dönüyor sanır!) -->
  <circle cx="568" cy="150" r="24" class="g-dolu" style="stroke-width:2"/>
  <path d="M 568 150 L 549 139" stroke="#e05252" style="stroke-width:3.4"/>
  <circle cx="549" cy="139" r="3.8" fill="#e05252"/>
  <circle cx="568" cy="150" r="3.5" class="g-uc"/>
  <text x="568" y="194" text-anchor="middle" class="g-metin g-soluk" font-size="13">Kare 3</text>

  <text x="498" y="228" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">Yavaş ve ters ↺</text>
  <text x="498" y="288" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">Buna aliasing (örtüşme) denir</text>
</g>`,
  },
  {
    kod: "G-S4-13",
    baslik: "Doyum: 100 mV ofset asansörü kazançla tavana çarpar",
    aciklama: "Solda kazanç yokken (G = 1) 100 mV ofset asansörünün üstündeki 1 mV EKG rahatça sığar. Sağda kazanç G = 1000 yapıldığında ofset 100 V'a fırlamak ister, besleme tavanına (+5 V) çarpıp EKG'yi ezerek düzleştirir (doyum).",
    en: 640,
    boy: 340,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol panel: Kazanç öncesi (G = 1) -->
  <rect x="14" y="12" width="290" height="316" rx="18" class="g-yonga" stroke="none"/>
  <text x="32" y="38" class="g-metin g-kalin g-renk-c" font-size="15">Kazanç öncesi (G = 1)</text>

  <!-- Tavan çizgisi (+5 V) -->
  <path d="M 34 86 L 284 86" class="g-kesik" style="stroke-width:2.4"/>
  <text x="284" y="76" text-anchor="end" class="g-metin g-soluk" font-size="13">Tavan (+5 V)</text>
  <!-- Asansör rayları ve zemin -->
  <path d="M 94 86 L 94 276 M 214 86 L 214 276" class="g-kesik" style="stroke-width:1.6" opacity="0.5"/>
  <path d="M 34 276 L 284 276" class="g-cizgi" style="stroke-width:2.4"/>

  <!-- 100 mV Ofset asansörü (aşağıda rahat) -->
  <rect x="104" y="214" width="100" height="60" rx="10" class="g-uyari" style="stroke-width:2.4"/>
  <text x="154" y="241" text-anchor="middle" class="g-metin g-kalin" font-size="14">100 mV</text>
  <text x="154" y="260" text-anchor="middle" class="g-metin g-soluk" font-size="13">ofset</text>

  <!-- 1 mV şirin EKG karakteri (asansörün üstünde mutlu) -->
  <text x="154" y="152" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">1 mV EKG</text>
  <rect x="120" y="164" width="68" height="46" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <polyline points="128,180 140,180 146,170 152,188 158,176 164,180 180,180" class="g-seri-c" style="stroke-width:2.2"/>
  <circle cx="144" cy="194" r="2.3" class="g-uc"/>
  <circle cx="164" cy="194" r="2.3" class="g-uc"/>
  <path d="M 146 202 Q 154 208 162 202" class="g-cizgi" style="stroke-width:2"/>

  <text x="159" y="308" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">Rahatça sığıyor</text>

  <!-- Paneller arası geçiş oku -->
  <path d="M 308 172 L 328 172" class="g-cizgi" style="stroke-width:2.8"/>
  <path d="M 322 165 L 331 172 L 322 179" class="g-cizgi" style="stroke-width:2.8"/>

  <!-- Sağ panel: G = 1000 olunca DOYUM! -->
  <rect x="336" y="12" width="290" height="316" rx="18" class="g-yonga" stroke="none"/>
  <text x="354" y="38" class="g-metin g-kalin g-renk-b" font-size="15">G = 1000 olunca: DOYUM!</text>

  <!-- Sert besleme tavanı (+5 V) -->
  <text x="481" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">Besleme tavanı (+5 V)</text>
  <path d="M 354 88 L 608 88" class="g-seri-b" style="stroke-width:4"/>
  <!-- Zemin -->
  <path d="M 354 276 L 608 276" class="g-cizgi" style="stroke-width:2.4"/>

  <!-- Tavana yapışıp düzleşmiş 1 mV EKG karakteri -->
  <rect x="404" y="92" width="104" height="22" rx="8" class="g-dolu" style="stroke-width:2.4"/>
  <!-- Sersemlemiş yüz (x x) -->
  <path d="M 436 99 L 442 105 M 442 99 L 436 105 M 470 99 L 476 105 M 476 99 L 470 105" class="g-cizgi" style="stroke-width:2"/>
  <path d="M 450 108 L 462 108" class="g-cizgi" style="stroke-width:2"/>

  <!-- Dev 100 V ofset asansörü (yukarı fırlamış) -->
  <rect x="400" y="116" width="112" height="158" rx="10" class="g-hata" style="stroke-width:2.6"/>
  <path d="M 432 152 L 432 132 M 426 138 L 432 132 L 438 138" class="g-seri-b" style="stroke-width:2.4"/>
  <path d="M 480 152 L 480 132 M 474 138 L 480 132 L 486 138" class="g-seri-b" style="stroke-width:2.4"/>
  <text x="456" y="194" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="17">100 V!</text>
  <text x="456" y="216" text-anchor="middle" class="g-metin g-soluk" font-size="13">100 mV × 1000</text>
  <text x="456" y="236" text-anchor="middle" class="g-metin g-soluk" font-size="13">ofset fırladı</text>

  <!-- Çarpma efekti ve kırpılmış dalga (sağ) -->
  <path d="M 516 98 L 530 92 M 518 106 L 534 108 M 514 114 L 526 122" class="g-seri-b" style="stroke-width:2.4"/>
  <text x="568" y="124" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="16">GÜM!</text>

  <!-- Kırpılmış düz dalga ikonu -->
  <path d="M 532 162 L 604 162" class="g-kesik" style="stroke-width:1.6"/>
  <polyline points="534,196 546,196 554,162 582,162 590,196 602,196" class="g-seri-b" style="stroke-width:2.8"/>
  <text x="568" y="218" text-anchor="middle" class="g-metin g-soluk" font-size="13">Kırpıldı</text>

  <text x="481" y="308" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14">Tavana çarpıp düzleşir</text>
</g>`,
  },
  {
    kod: "G-S5-10",
    baslik: "Kalbin iletim sistemi: 5 etaplı bayrak yarışı",
    aciklama: "Elektriksel uyarı kalpte sırayla 5 istasyondan geçer: SA düğüm yarışı başlatır, AV düğüm kronometreyle kısa bir bekleme yaptırır, His demeti ortadan aşağı iner, sağ ve sol dallar iki kola ayrılır ve Purkinje lifleri uyarıyı karıncık duvarlarına yayar.",
    en: 640,
    boy: 360,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="12" width="612" height="336" rx="18" class="g-yonga" stroke="none"/>
  <text x="32" y="40" class="g-metin g-kalin g-renk-a" font-size="15.5">Kalbin iletim sistemi: 5 etaplı bayrak yarışı</text>

  <!-- Şirin kalp silüeti (orta) -->
  <path d="M 290 322 C 216 278 172 220 172 154 C 172 108 206 80 242 80 C 266 80 282 94 290 110 C 298 94 314 80 338 80 C 374 80 408 108 408 154 C 408 220 364 278 290 322 Z" fill="#e05252" fill-opacity="0.16" stroke="#e05252" style="stroke-width:3"/>

  <!-- İletim yolu (bayrak yarışı parkuru) -->
  <!-- 1 -> 2 (SA -> AV) -->
  <path d="M 224 126 Q 254 146 280 172" class="g-yol" style="stroke-width:4.5"/>
  <!-- 2 -> 3 (AV -> His) -->
  <path d="M 284 184 L 290 236" class="g-yol" style="stroke-width:5"/>
  <!-- 3 -> 4 (Sağ ve sol dallar) -->
  <path d="M 290 236 Q 266 266 238 274" class="g-yol" style="stroke-width:4"/>
  <path d="M 290 236 Q 314 266 342 274" class="g-yol" style="stroke-width:4"/>
  <!-- 4 -> 5 (Purkinje lifleri: karıncık duvarlarına yayılış) -->
  <path d="M 238 274 Q 204 256 196 218" class="g-seri-a" style="stroke-width:3.2"/>
  <path d="M 218 262 L 204 252 M 204 240 L 188 232" class="g-seri-a" style="stroke-width:2.4"/>
  <path d="M 342 274 Q 376 256 384 218" class="g-seri-a" style="stroke-width:3.2"/>
  <path d="M 362 262 L 376 252 M 376 240 L 392 232" class="g-seri-a" style="stroke-width:2.4"/>

  <!-- İstasyon 1: SA düğüm (başlatıcı koşucu) -->
  <circle cx="222" cy="126" r="13" class="g-uyari" style="stroke-width:2.4"/>
  <text x="222" y="131" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">1</text>
  <!-- Minik bayrak/meşale kıvılcımı -->
  <path d="M 238 108 L 246 100 M 242 114 L 252 112" class="g-seri-b" style="stroke-width:2"/>

  <!-- İstasyon 2: AV düğüm + kronometre -->
  <circle cx="282" cy="174" r="13" class="g-prog" style="stroke-width:2.4"/>
  <text x="282" y="179" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">2</text>
  <!-- Minik kronometre -->
  <circle cx="312" cy="166" r="11" class="g-kutu" style="stroke-width:2"/>
  <path d="M 309 152 L 315 152 M 312 152 L 312 155" class="g-cizgi" style="stroke-width:2"/>
  <path d="M 312 166 L 312 160 M 312 166 L 317 168" class="g-seri-b" style="stroke-width:2"/>

  <!-- İstasyon 3: His demeti -->
  <circle cx="290" cy="218" r="13" class="g-dolu" style="stroke-width:2.4"/>
  <text x="290" y="223" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">3</text>

  <!-- İstasyon 4: Sağ & sol dallar -->
  <circle cx="262" cy="264" r="13" class="g-dolu" style="stroke-width:2.4"/>
  <text x="262" y="269" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">4</text>

  <!-- İstasyon 5: Purkinje lifleri -->
  <circle cx="372" cy="236" r="13" class="g-dolu" style="stroke-width:2.4"/>
  <text x="372" y="241" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">5</text>

  <!-- Açıklama etiketleri ve işaret çizgileri (çakışmasız) -->
  <!-- 1. SA düğüm (sol üst) -->
  <path d="M 152 114 L 206 124" class="g-kesik" style="stroke-width:1.8"/>
  <text x="28" y="108" class="g-metin g-kalin g-renk-b" font-size="14.5">1. SA düğüm</text>
  <text x="28" y="128" class="g-metin g-soluk" font-size="13">Başlatıcı (start!)</text>

  <!-- 2. AV düğüm (sağ üst) -->
  <path d="M 418 114 L 326 160" class="g-kesik" style="stroke-width:1.8"/>
  <text x="426" y="108" class="g-metin g-kalin g-renk-d" font-size="14.5">2. AV düğüm</text>
  <text x="426" y="128" class="g-metin g-soluk" font-size="13">Kronometre: bekletir</text>

  <!-- 3. His demeti (sol orta) -->
  <path d="M 158 206 L 274 216" class="g-kesik" style="stroke-width:1.8"/>
  <text x="28" y="198" class="g-metin g-kalin g-renk-a" font-size="14.5">3. His demeti</text>
  <text x="28" y="218" class="g-metin g-soluk" font-size="13">Ortadan aşağı koşu</text>

  <!-- 4. Sağ ve sol dallar (sol alt) -->
  <path d="M 164 294 L 248 270" class="g-kesik" style="stroke-width:1.8"/>
  <text x="28" y="288" class="g-metin g-kalin g-renk-c" font-size="14.5">4. Sağ &amp; sol dallar</text>
  <text x="28" y="308" class="g-metin g-soluk" font-size="13">İki kola ayrılır</text>

  <!-- 5. Purkinje lifleri (sağ alt) -->
  <path d="M 418 242 L 388 238" class="g-kesik" style="stroke-width:1.8"/>
  <text x="426" y="236" class="g-metin g-kalin g-renk-a" font-size="14.5">5. Purkinje lifleri</text>
  <text x="426" y="256" class="g-metin g-soluk" font-size="13">Karıncık duvarlarına</text>
  <text x="426" y="274" class="g-metin g-soluk" font-size="13">yayılan son koşucular</text>
</g>`,
  },
  {
    kod: "G-S5-11",
    baslik: "Einthoven üçgeni: kalbe 3 açıdan bakan kameralar",
    aciklama: "Anatomik bakışta hastanın sağ kolu (RA) solda, sol kolu (LA) sağda, sol bacağı (LL) altta yer alır. Ortada poz veren kalbe üç kamera farklı açılardan bakar: DI (0°, RA → LA), DII (+60°, RA → LL) ve DIII (+120°, LA → LL).",
    en: 640,
    boy: 360,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="12" width="612" height="336" rx="18" class="g-yonga" stroke="none"/>
  <text x="32" y="38" class="g-metin g-kalin g-renk-a" font-size="15.5">Einthoven üçgeni: kalbe 3 açıdan bakan kameralar</text>

  <!-- Üçgen kenarları (DI, DII, DIII) -->
  <!-- DI: RA -> LA (0°) -->
  <path d="M 204 96 L 292 96 M 348 96 L 434 96" class="g-seri-a" style="stroke-width:2.8"/>
  <path d="M 426 90 L 436 96 L 426 102" class="g-seri-a" style="stroke-width:2.8"/>
  <!-- DII: RA -> LL (+60°) -->
  <path d="M 186 122 L 222 178 M 252 222 L 298 292" class="g-seri-c" style="stroke-width:2.8"/>
  <path d="M 289 289 L 300 294 L 299 282" class="g-seri-c" style="stroke-width:2.8"/>
  <!-- DIII: LA -> LL (+120°) -->
  <path d="M 454 122 L 418 178 M 388 222 L 342 292" class="g-seri-b" style="stroke-width:2.8"/>
  <path d="M 341 282 L 340 294 L 351 289" class="g-seri-b" style="stroke-width:2.8"/>

  <!-- Kameralardan kalbe bakış çizgileri -->
  <path d="M 320 112 L 320 138" class="g-kesik" style="stroke-width:1.8"/>
  <path d="M 256 198 L 274 190" class="g-kesik" style="stroke-width:1.8"/>
  <path d="M 384 198 L 366 190" class="g-kesik" style="stroke-width:1.8"/>

  <!-- Ortada gülümseyerek poz veren kalp -->
  <path d="M 320 228 C 288 208 274 186 274 169 C 274 153 288 144 302 144 C 311 144 317 150 320 156 C 323 150 329 144 338 144 C 352 144 366 153 366 169 C 366 186 352 208 320 228 Z" fill="#e05252" stroke="#9e2a2b" style="stroke-width:2.4"/>
  <circle cx="306" cy="176" r="4" fill="#ffffff"/>
  <circle cx="306" cy="176" r="1.8" fill="#2b1b1b"/>
  <circle cx="334" cy="176" r="4" fill="#ffffff"/>
  <circle cx="334" cy="176" r="1.8" fill="#2b1b1b"/>
  <path d="M 308 192 Q 320 202 332 192" fill="none" stroke="#ffffff" style="stroke-width:2.4"/>

  <!-- Köşe elektrotları: RA (izleyicinin SOLU), LA (SAĞI), LL (ALTTA) -->
  <!-- RA -->
  <rect x="142" y="78" width="58" height="36" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <text x="171" y="101" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">RA</text>
  <text x="132" y="96" text-anchor="end" class="g-metin g-kalin" font-size="13.5">Sağ kol</text>
  <text x="132" y="114" text-anchor="end" class="g-metin g-soluk" font-size="13">(−)</text>

  <!-- LA -->
  <rect x="440" y="78" width="58" height="36" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <text x="469" y="101" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">LA</text>
  <text x="508" y="96" text-anchor="start" class="g-metin g-kalin" font-size="13.5">Sol kol</text>
  <text x="508" y="114" text-anchor="start" class="g-metin g-soluk" font-size="13">(DI + / DIII −)</text>

  <!-- LL -->
  <rect x="291" y="298" width="58" height="36" rx="12" class="g-dolu" style="stroke-width:2.4"/>
  <text x="320" y="321" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">LL</text>
  <text x="360" y="321" text-anchor="start" class="g-metin g-kalin" font-size="13.5">Sol bacak (+)</text>

  <!-- Kamera 1: DI (0°) -->
  <text x="320" y="68" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">DI (0°) · RA → LA</text>
  <rect x="298" y="80" width="44" height="30" rx="8" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="320" cy="95" r="8" class="g-dolu" style="stroke-width:2"/>
  <circle cx="320" cy="95" r="3" class="g-uc"/>

  <!-- Kamera 2: DII (+60°) -->
  <rect x="212" y="184" width="44" height="30" rx="8" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="234" cy="199" r="8" class="g-dolu" style="stroke-width:2"/>
  <circle cx="234" cy="199" r="3" class="g-uc"/>
  <text x="198" y="196" text-anchor="end" class="g-metin g-kalin g-renk-c" font-size="14.5">DII (+60°)</text>
  <text x="198" y="216" text-anchor="end" class="g-metin g-soluk" font-size="13">RA → LL</text>

  <!-- Kamera 3: DIII (+120°) -->
  <rect x="384" y="184" width="44" height="30" rx="8" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="406" cy="199" r="8" class="g-dolu" style="stroke-width:2"/>
  <circle cx="406" cy="199" r="3" class="g-uc"/>
  <text x="442" y="196" text-anchor="start" class="g-metin g-kalin g-renk-b" font-size="14.5">DIII (+120°)</text>
  <text x="442" y="216" text-anchor="start" class="g-metin g-soluk" font-size="13">LA → LL</text>

  <!-- Anatomik hatırlatma (sol alt) -->
  <text x="32" y="324" class="g-metin g-soluk" font-size="13">Anatomik bakış: RA solda, LA sağda</text>
</g>`,
  },
];
