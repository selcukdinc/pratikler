// Final çalışma konu anlatımları için öğretici SVG çizimler. Tema sınıfları src/styles.css (g-*).
import type { Gorsel } from "../../../../src/gorseller/tip";

export const FINAL_CIZIMLERI: Gorsel[] = [
  {
    kod: "G-H7-12",
    baslik: "Sigma (σ) ve pi (π) bağlarının orbital örtüşmesi",
    aciklama: "Solda iki orbitalin uç uca örtüşmesiyle oluşan sigma (σ) bağı gösterilir; elektron yoğunluğu doğrudan iki çekirdeği birleştiren bağ ekseni üzerindedir. Sağda iki p orbitalinin yan yana örtüşmesiyle oluşan pi (π) bağı gösterilir; elektron yoğunluğu bağ ekseninin üstünde ve altında iki ayrı bulut oluşturur.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol kart: Sigma bağı -->
  <rect x="14" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="162" y="42" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="16">Sigma (σ) bağı</text>
  <text x="162" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Uç uca örtüşme</text>

  <!-- Bağ ekseni -->
  <line x1="34" y1="164" x2="290" y2="164" class="g-kesik"/>

  <!-- Dış küçük loblar -->
  <path d="M 110 164 C 98 148, 62 148, 56 164 C 62 180, 98 180, 110 164 Z" class="g-bolge-a"/>
  <path d="M 110 164 C 98 148, 62 148, 56 164 C 62 180, 98 180, 110 164 Z" class="g-cizgi"/>
  <path d="M 214 164 C 226 148, 262 148, 268 164 C 262 180, 226 180, 214 164 Z" class="g-bolge-a"/>
  <path d="M 214 164 C 226 148, 262 148, 268 164 C 262 180, 226 180, 214 164 Z" class="g-cizgi"/>

  <!-- İç örtüşen loblar -->
  <path d="M 110 164 C 122 134, 174 134, 180 164 C 174 194, 122 194, 110 164 Z" class="g-dolgu-a"/>
  <path d="M 110 164 C 122 134, 174 134, 180 164 C 174 194, 122 194, 110 164 Z" class="g-seri-a"/>
  <path d="M 214 164 C 202 134, 150 134, 144 164 C 150 194, 202 194, 214 164 Z" class="g-dolgu-a"/>
  <path d="M 214 164 C 202 134, 150 134, 144 164 C 150 194, 202 194, 214 164 Z" class="g-seri-a"/>

  <!-- Örtüşme lensi -->
  <path d="M 162 142 C 176 148, 176 180, 162 186 C 148 180, 148 148, 162 142 Z" class="g-uyari"/>
  <text x="162" y="169" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">σ</text>

  <!-- Çekirdekler -->
  <circle cx="110" cy="164" r="6" class="g-uc"/>
  <circle cx="214" cy="164" r="6" class="g-uc"/>
  <text x="110" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">çekirdek</text>
  <text x="214" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">çekirdek</text>

  <!-- Üst ok ve etiket -->
  <text x="162" y="102" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Yoğun örtüşme (σ)</text>
  <line x1="162" y1="110" x2="162" y2="134" class="g-seri-a"/>
  <polygon points="157,131 167,131 162,139" class="g-renk-a"/>

  <!-- Alt özet -->
  <text x="162" y="232" text-anchor="middle" class="g-metin g-soluk" font-size="13">Bağ ekseni üzerinde</text>
  <rect x="28" y="252" width="268" height="40" rx="10" class="g-prog"/>
  <text x="162" y="277" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">İki çekirdeğin tam arasında</text>

  <!-- Sağ kart: Pi bağı -->
  <rect x="330" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="478" y="42" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="16">Pi (π) bağı</text>
  <text x="478" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Yan yana örtüşme (iki p orbitali)</text>

  <!-- Bağ ekseni -->
  <line x1="348" y1="164" x2="554" y2="164" class="g-kesik"/>

  <!-- Sol p orbitali -->
  <path d="M 436 164 C 410 144, 412 96, 436 96 C 460 96, 462 144, 436 164 Z" class="g-dolgu-b"/>
  <path d="M 436 164 C 410 144, 412 96, 436 96 C 460 96, 462 144, 436 164 Z" class="g-seri-b"/>
  <path d="M 436 164 C 410 184, 412 232, 436 232 C 460 232, 462 184, 436 164 Z" class="g-dolgu-b"/>
  <path d="M 436 164 C 410 184, 412 232, 436 232 C 460 232, 462 184, 436 164 Z" class="g-seri-b"/>

  <!-- Sağ p orbitali -->
  <path d="M 520 164 C 494 144, 496 96, 520 96 C 544 96, 546 144, 520 164 Z" class="g-dolgu-b"/>
  <path d="M 520 164 C 494 144, 496 96, 520 96 C 544 96, 546 144, 520 164 Z" class="g-seri-b"/>
  <path d="M 520 164 C 494 184, 496 232, 520 232 C 544 232, 546 184, 520 164 Z" class="g-dolgu-b"/>
  <path d="M 520 164 C 494 184, 496 232, 520 232 C 544 232, 546 184, 520 164 Z" class="g-seri-b"/>

  <!-- Üst ve alt yan yana örtüşme köprüleri -->
  <rect x="446" y="108" width="64" height="26" rx="13" class="g-uyari"/>
  <text x="478" y="126" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14.5">π</text>
  <rect x="446" y="194" width="64" height="26" rx="13" class="g-uyari"/>
  <text x="478" y="212" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14.5">π</text>

  <!-- Çekirdekler -->
  <circle cx="436" cy="164" r="6" class="g-uc"/>
  <circle cx="520" cy="164" r="6" class="g-uc"/>

  <!-- Yan etiketler -->
  <text x="374" y="126" text-anchor="middle" class="g-metin g-soluk" font-size="13">Üst lob</text>
  <text x="374" y="212" text-anchor="middle" class="g-metin g-soluk" font-size="13">Alt lob</text>
  <text x="584" y="156" text-anchor="middle" class="g-metin g-soluk" font-size="13">Bağ</text>
  <text x="584" y="172" text-anchor="middle" class="g-metin g-soluk" font-size="13">ekseni</text>

  <!-- Alt özet -->
  <rect x="344" y="252" width="268" height="40" rx="10" class="g-hata"/>
  <text x="478" y="277" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Bağ ekseninin üstünde ve altında</text>
</g>`,
  },
  {
    kod: "G-H7-13",
    baslik: "Elektron bölgesi sayma ve hibritleşme (CO₂, BH₃, NH₃, H₂O)",
    aciklama: "Dört molekülde merkez atom etrafındaki elektron bölgeleri numaralanarak sayılır. CO₂ molekülünde her çift bağ tek bölge sayılır (toplam 2 bölge, sp). BH₃ molekülünde 3 tekli bağ bulunur (3 bölge, sp²). NH₃ molekülünde 3 bağ ve 1 ortaklanmamış elektron çifti vardır (4 bölge, sp³). H₂O molekülünde 2 bağ ve 2 ortaklanmamış elektron çifti bulunur (4 bölge, sp³).",
    en: 640,
    boy: 350,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="28" text-anchor="middle" class="g-metin g-kalin" font-size="16">Elektron Bölgesi Sayma ve Hibritleşme</text>
  <text x="320" y="48" text-anchor="middle" class="g-metin g-soluk" font-size="13">Çift bağ = 1 bölge · Ortaklanmamış elektron çifti = 1 bölge</text>

  <!-- Kart 1: CO2 -->
  <rect x="12" y="62" width="148" height="276" rx="14" class="g-yonga" stroke="none"/>
  <text x="86" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="16">CO₂</text>

  <!-- Bölge vurguları -->
  <rect x="45" y="160" width="30" height="24" rx="8" class="g-dolgu-a"/>
  <rect x="45" y="160" width="30" height="24" rx="8" class="g-seri-a" style="stroke-width:1.5"/>
  <rect x="97" y="160" width="30" height="24" rx="8" class="g-dolgu-a"/>
  <rect x="97" y="160" width="30" height="24" rx="8" class="g-seri-a" style="stroke-width:1.5"/>

  <!-- Lewis CO2 -->
  <line x1="47" y1="168" x2="73" y2="168" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="47" y1="176" x2="73" y2="176" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="99" y1="168" x2="125" y2="168" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="99" y1="176" x2="125" y2="176" class="g-cizgi" style="stroke-width:2.2"/>
  <text x="86" y="178" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">C</text>
  <text x="33" y="178" text-anchor="middle" class="g-metin g-kalin" font-size="14">O</text>
  <text x="139" y="178" text-anchor="middle" class="g-metin g-kalin" font-size="14">O</text>
  <!-- O elektron çiftleri -->
  <circle cx="29" cy="156" r="2.2" class="g-uc"/>
  <circle cx="37" cy="156" r="2.2" class="g-uc"/>
  <circle cx="29" cy="190" r="2.2" class="g-uc"/>
  <circle cx="37" cy="190" r="2.2" class="g-uc"/>
  <circle cx="135" cy="156" r="2.2" class="g-uc"/>
  <circle cx="143" cy="156" r="2.2" class="g-uc"/>
  <circle cx="135" cy="190" r="2.2" class="g-uc"/>
  <circle cx="143" cy="190" r="2.2" class="g-uc"/>

  <!-- Bölge numaraları -->
  <circle cx="60" cy="134" r="11" class="g-prog"/>
  <text x="60" y="139" text-anchor="middle" class="g-metin g-kalin" font-size="13">1</text>
  <circle cx="112" cy="134" r="11" class="g-prog"/>
  <text x="112" y="139" text-anchor="middle" class="g-metin g-kalin" font-size="13">2</text>
  <text x="86" y="222" text-anchor="middle" class="g-metin g-renk-a" font-size="13">Çift bağ = 1 bölge</text>

  <text x="86" y="268" text-anchor="middle" class="g-metin g-soluk" font-size="13">2 bağ · 0 çift</text>
  <text x="86" y="290" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Toplam: 2 bölge</text>
  <rect x="36" y="302" width="100" height="28" rx="8" class="g-prog"/>
  <text x="86" y="321" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">sp</text>

  <!-- Kart 2: BH3 -->
  <rect x="168" y="62" width="148" height="276" rx="14" class="g-yonga" stroke="none"/>
  <text x="242" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="16">BH₃</text>

  <!-- Lewis BH3 -->
  <line x1="242" y1="162" x2="242" y2="136" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="230" y1="184" x2="206" y2="204" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="254" y1="184" x2="278" y2="204" class="g-cizgi" style="stroke-width:2.4"/>
  <text x="242" y="182" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="15">B</text>
  <text x="242" y="128" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <text x="196" y="218" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <text x="288" y="218" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>

  <!-- Bölge numaraları -->
  <circle cx="265" cy="146" r="11" class="g-io"/>
  <text x="265" y="151" text-anchor="middle" class="g-metin g-kalin" font-size="13">1</text>
  <circle cx="204" cy="176" r="11" class="g-io"/>
  <text x="204" y="181" text-anchor="middle" class="g-metin g-kalin" font-size="13">2</text>
  <circle cx="280" cy="176" r="11" class="g-io"/>
  <text x="280" y="181" text-anchor="middle" class="g-metin g-kalin" font-size="13">3</text>

  <text x="242" y="268" text-anchor="middle" class="g-metin g-soluk" font-size="13">3 bağ · 0 çift</text>
  <text x="242" y="290" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Toplam: 3 bölge</text>
  <rect x="192" y="302" width="100" height="28" rx="8" class="g-io"/>
  <text x="242" y="321" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14.5">sp²</text>

  <!-- Kart 3: NH3 -->
  <rect x="324" y="62" width="148" height="276" rx="14" class="g-yonga" stroke="none"/>
  <text x="398" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="16">NH₃</text>

  <ellipse cx="398" cy="146" rx="16" ry="10" class="g-uyari"/>
  <circle cx="392" cy="146" r="2.8" class="g-uc"/>
  <circle cx="404" cy="146" r="2.8" class="g-uc"/>
  <line x1="388" y1="184" x2="364" y2="200" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="408" y1="184" x2="432" y2="200" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="398" y1="190" x2="398" y2="220" class="g-cizgi" style="stroke-width:2.4"/>
  <text x="398" y="183" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">N</text>
  <text x="354" y="212" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <text x="442" y="212" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <text x="398" y="238" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <circle cx="398" cy="122" r="11" class="g-uyari"/>
  <text x="398" y="127" text-anchor="middle" class="g-metin g-kalin" font-size="13">1</text>
  <circle cx="364" cy="178" r="11" class="g-prog"/>
  <text x="364" y="183" text-anchor="middle" class="g-metin g-kalin" font-size="13">2</text>
  <circle cx="432" cy="178" r="11" class="g-prog"/>
  <text x="432" y="183" text-anchor="middle" class="g-metin g-kalin" font-size="13">3</text>
  <circle cx="416" cy="216" r="11" class="g-prog"/>
  <text x="416" y="221" text-anchor="middle" class="g-metin g-kalin" font-size="13">4</text>

  <text x="398" y="268" text-anchor="middle" class="g-metin g-soluk" font-size="13">3 bağ · 1 çift</text>
  <text x="398" y="290" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Toplam: 4 bölge</text>
  <rect x="348" y="302" width="100" height="28" rx="8" class="g-uyari"/>
  <text x="398" y="321" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">sp³</text>

  <!-- Kart 4: H2O -->
  <rect x="480" y="62" width="148" height="276" rx="14" class="g-yonga" stroke="none"/>
  <text x="554" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="16">H₂O</text>

  <ellipse cx="532" cy="150" rx="16" ry="10" class="g-uyari"/>
  <circle cx="526" cy="150" r="2.8" class="g-uc"/>
  <circle cx="538" cy="150" r="2.8" class="g-uc"/>
  <ellipse cx="576" cy="150" rx="16" ry="10" class="g-uyari"/>
  <circle cx="570" cy="150" r="2.8" class="g-uc"/>
  <circle cx="582" cy="150" r="2.8" class="g-uc"/>
  <line x1="546" y1="186" x2="526" y2="208" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="562" y1="186" x2="582" y2="208" class="g-cizgi" style="stroke-width:2.4"/>
  <text x="554" y="183" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">O</text>
  <text x="518" y="224" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <text x="590" y="224" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  <circle cx="532" cy="126" r="11" class="g-uyari"/>
  <text x="532" y="131" text-anchor="middle" class="g-metin g-kalin" font-size="13">1</text>
  <circle cx="576" cy="126" r="11" class="g-uyari"/>
  <text x="576" y="131" text-anchor="middle" class="g-metin g-kalin" font-size="13">2</text>
  <circle cx="520" cy="190" r="11" class="g-prog"/>
  <text x="520" y="195" text-anchor="middle" class="g-metin g-kalin" font-size="13">3</text>
  <circle cx="588" cy="190" r="11" class="g-prog"/>
  <text x="588" y="195" text-anchor="middle" class="g-metin g-kalin" font-size="13">4</text>

  <text x="554" y="268" text-anchor="middle" class="g-metin g-soluk" font-size="13">2 bağ · 2 çift</text>
  <text x="554" y="290" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Toplam: 4 bölge</text>
  <rect x="504" y="302" width="100" height="28" rx="8" class="g-uyari"/>
  <text x="554" y="321" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">sp³</text>
</g>`,
  },
  {
    kod: "G-H7-14",
    baslik: "Beş temel molekül şekli galerisi (VSEPR)",
    aciklama: "Beş temel molekül geometrisi iki satır halinde gösterilir. Üst satırda: doğrusal (CO₂, 180°, 0 ortaklanmamış çift), düzlem üçgen (BH₃, 120°, 0 ortaklanmamış çift) ve üç boyutlu kama-kesik bağ gösterimli dörtyüzlü (CH₄, 109,5°, 0 ortaklanmamış çift). Alt satırda: üç boyutlu kama-kesik gösterimli üçgen piramit (NH₃, 107°, 1 ortaklanmamış çift) ve açısal (H₂O, 104,5°, 2 ortaklanmamış çift).",
    en: 640,
    boy: 430,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="26" text-anchor="middle" class="g-metin g-kalin" font-size="16">VSEPR: Beş Temel Molekül Şekli</text>

  <!-- ÜST SATIR (3 kart) -->
  <!-- Kart 1: Doğrusal (CO2) -->
  <rect x="14" y="40" width="196" height="182" rx="14" class="g-yonga" stroke="none"/>
  <text x="112" y="63" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Doğrusal</text>

  <path d="M 88 114 A 24 24 0 0 1 136 114" class="g-seri-a" style="stroke-width:1.6"/>
  <text x="112" y="82" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">180°</text>

  <line x1="60" y1="119" x2="97" y2="119" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="60" y1="125" x2="97" y2="125" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="127" y1="119" x2="164" y2="119" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="127" y1="125" x2="164" y2="125" class="g-cizgi" style="stroke-width:2.2"/>
  <circle cx="112" cy="122" r="15" class="g-prog"/>
  <text x="112" y="127" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">C</text>
  <circle cx="46" cy="122" r="14" class="g-hata"/>
  <text x="46" y="127" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">O</text>
  <circle cx="178" cy="122" r="14" class="g-hata"/>
  <text x="178" y="127" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">O</text>

  <text x="112" y="188" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">CO₂ · 180°</text>
  <text x="112" y="208" text-anchor="middle" class="g-metin g-soluk" font-size="13">0 ortaklanmamış çift</text>

  <!-- Kart 2: Düzlem üçgen (BH3) -->
  <rect x="222" y="40" width="196" height="182" rx="14" class="g-yonga" stroke="none"/>
  <text x="320" y="63" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Düzlem üçgen</text>

  <path d="M 320 100 A 24 24 0 0 1 341 136" class="g-seri-a" style="stroke-width:1.6"/>
  <text x="366" y="108" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">120°</text>

  <line x1="320" y1="109" x2="320" y2="96" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="307" y1="132" x2="289" y2="143" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="333" y1="132" x2="351" y2="143" class="g-cizgi" style="stroke-width:2.5"/>
  <circle cx="320" cy="124" r="15" class="g-prog"/>
  <text x="320" y="129" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">B</text>
  <circle cx="320" cy="84" r="12" class="g-kutu"/>
  <text x="320" y="89" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="278" cy="150" r="12" class="g-kutu"/>
  <text x="278" y="155" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="362" cy="150" r="12" class="g-kutu"/>
  <text x="362" y="155" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <text x="320" y="188" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">BH₃ · 120°</text>
  <text x="320" y="208" text-anchor="middle" class="g-metin g-soluk" font-size="13">0 ortaklanmamış çift</text>

  <!-- Kart 3: Dörtyüzlü (CH4) -->
  <rect x="430" y="40" width="196" height="182" rx="14" class="g-yonga" stroke="none"/>
  <text x="528" y="63" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Dörtyüzlü</text>

  <path d="M 522 100 A 24 24 0 0 0 505 129" class="g-seri-a" style="stroke-width:1.6"/>
  <text x="480" y="102" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">109,5°</text>

  <!-- Düzlemdeki iki bağ -->
  <line x1="528" y1="107" x2="528" y2="94" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="514" y1="129" x2="493" y2="140" class="g-cizgi" style="stroke-width:2.5"/>
  <!-- Öne gelen bağ (dolu kama) -->
  <polygon points="539,131 559,143 551,153" class="g-uc"/>
  <!-- Arkaya giden bağ (kesik taralı çizgiler) -->
  <line x1="544" y1="117" x2="545" y2="122" class="g-cizgi" style="stroke-width:2"/>
  <line x1="550" y1="115" x2="552" y2="122" class="g-cizgi" style="stroke-width:2"/>
  <line x1="556" y1="113" x2="558" y2="122" class="g-cizgi" style="stroke-width:2"/>
  <line x1="561" y1="111" x2="564" y2="122" class="g-cizgi" style="stroke-width:2"/>

  <circle cx="528" cy="122" r="15" class="g-prog"/>
  <text x="528" y="127" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">C</text>
  <circle cx="528" cy="82" r="12" class="g-kutu"/>
  <text x="528" y="87" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="482" cy="146" r="12" class="g-kutu"/>
  <text x="482" y="151" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="566" cy="154" r="12" class="g-kutu"/>
  <text x="566" y="159" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="576" cy="114" r="12" class="g-kutu"/>
  <text x="576" y="119" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <text x="528" y="188" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">CH₄ · 109,5°</text>
  <text x="528" y="208" text-anchor="middle" class="g-metin g-soluk" font-size="13">0 ortaklanmamış çift</text>

  <!-- ALT SATIR (2 kart, ortalanmış) -->
  <!-- Kart 4: Üçgen piramit (NH3) -->
  <rect x="52" y="234" width="260" height="184" rx="14" class="g-yonga" stroke="none"/>
  <text x="182" y="257" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Üçgen piramit</text>

  <!-- Ortaklanmamış çift -->
  <path d="M 182 301 C 162 292, 164 268, 182 268 C 200 268, 202 292, 182 301 Z" class="g-uyari"/>
  <circle cx="177" cy="282" r="2.8" class="g-uc"/>
  <circle cx="187" cy="282" r="2.8" class="g-uc"/>

  <!-- Düzlemdeki sol bağ -->
  <line x1="168" y1="323" x2="143" y2="338" class="g-cizgi" style="stroke-width:2.5"/>
  <!-- Öne gelen bağ (dolu kama) -->
  <polygon points="185,330 197,341 187,345" class="g-uc"/>
  <!-- Arkaya giden bağ (kesik taralı çizgiler) -->
  <line x1="200" y1="320" x2="198" y2="325" class="g-cizgi" style="stroke-width:2"/>
  <line x1="206" y1="322" x2="204" y2="328" class="g-cizgi" style="stroke-width:2"/>
  <line x1="212" y1="324" x2="209" y2="332" class="g-cizgi" style="stroke-width:2"/>
  <line x1="218" y1="326" x2="214" y2="335" class="g-cizgi" style="stroke-width:2"/>

  <circle cx="182" cy="316" r="15" class="g-io"/>
  <text x="182" y="321" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">N</text>
  <circle cx="132" cy="344" r="12" class="g-kutu"/>
  <text x="132" y="349" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="196" cy="354" r="12" class="g-kutu"/>
  <text x="196" y="359" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="232" cy="336" r="12" class="g-kutu"/>
  <text x="232" y="341" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <text x="116" y="308" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">107°</text>
  <!-- 3B kama/kesik küçük gösterge -->
  <polygon points="248,292 260,289 260,295" class="g-uc"/>
  <text x="266" y="296" text-anchor="start" class="g-metin g-soluk" font-size="13">öne</text>
  <line x1="250" y1="308" x2="250" y2="314" class="g-cizgi" style="stroke-width:1.8"/>
  <line x1="255" y1="307" x2="255" y2="315" class="g-cizgi" style="stroke-width:1.8"/>
  <line x1="260" y1="306" x2="260" y2="316" class="g-cizgi" style="stroke-width:1.8"/>
  <text x="266" y="315" text-anchor="start" class="g-metin g-soluk" font-size="13">arkaya</text>

  <text x="182" y="384" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">NH₃ · 107°</text>
  <text x="182" y="404" text-anchor="middle" class="g-metin g-soluk" font-size="13">1 ortaklanmamış çift</text>

  <!-- Kart 5: Açısal (H2O) -->
  <rect x="328" y="234" width="260" height="184" rx="14" class="g-yonga" stroke="none"/>
  <text x="458" y="257" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Açısal</text>

  <!-- İki ortaklanmamış çift -->
  <path d="M 448 304 C 424 294, 428 270, 444 274 C 454 276, 454 294, 448 304 Z" class="g-uyari"/>
  <circle cx="438" cy="284" r="2.5" class="g-uc"/>
  <circle cx="445" cy="289" r="2.5" class="g-uc"/>
  <path d="M 468 304 C 492 294, 488 270, 472 274 C 462 276, 462 294, 468 304 Z" class="g-uyari"/>
  <circle cx="478" cy="284" r="2.5" class="g-uc"/>
  <circle cx="471" cy="289" r="2.5" class="g-uc"/>

  <line x1="446" y1="325" x2="424" y2="341" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="470" y1="325" x2="492" y2="341" class="g-cizgi" style="stroke-width:2.5"/>
  <path d="M 440 332 A 22 22 0 0 0 476 332" class="g-seri-b" style="stroke-width:1.6"/>
  <text x="458" y="360" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">104,5°</text>

  <circle cx="458" cy="316" r="15" class="g-hata"/>
  <text x="458" y="321" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">O</text>
  <circle cx="414" cy="348" r="12" class="g-kutu"/>
  <text x="414" y="353" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="502" cy="348" r="12" class="g-kutu"/>
  <text x="502" y="353" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <text x="458" y="384" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H₂O · 104,5°</text>
  <text x="458" y="404" text-anchor="middle" class="g-metin g-soluk" font-size="13">2 ortaklanmamış çift</text>
</g>`,
  },
  {
    kod: "G-H8-11",
    baslik: "Etkileşim türünü bulma karar ağacı",
    aciklama: "Bir maddedeki baskın etkileşimi belirlemek için üç adımlı karar ağacı: Önce madde iyonlardan mı oluşuyor sorulur; evetse iyonik bağ (örnek NaCl). Hayırsa hidrojen atomunun F, O veya N'ye doğrudan bağlı olup olmadığına bakılır; evetse hidrojen bağı (örnek NH₃, HF, H₂O). Hayırsa molekülün polar olup olmadığı sorulur; evetse dipol-dipol etkileşimi (örnek CO, NO), hayırsa yalnızca London kuvveti (örnek CO₂, N₂, F₂).",
    en: 640,
    boy: 410,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="26" text-anchor="middle" class="g-metin g-kalin" font-size="16">Etkileşim Türünü Bulma Karar Ağacı</text>

  <!-- Soru 1 -->
  <rect x="24" y="46" width="262" height="56" rx="12" class="g-kutu"/>
  <text x="155" y="70" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">1. İyonlardan mı oluşuyor?</text>
  <text x="155" y="90" text-anchor="middle" class="g-metin g-soluk" font-size="13">(katyon + anyon)</text>

  <!-- Evet 1 -->
  <line x1="286" y1="74" x2="358" y2="74" class="g-seri-c"/>
  <polygon points="356,69 366,74 356,79" class="g-renk-c"/>
  <text x="324" y="65" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">Evet</text>

  <!-- Sonuç 1 -->
  <rect x="366" y="46" width="252" height="56" rx="12" class="g-hata"/>
  <text x="492" y="70" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14.5">İyonik bağ</text>
  <text x="492" y="90" text-anchor="middle" class="g-metin" font-size="13">Örnek: NaCl</text>

  <!-- Hayır 1 -->
  <line x1="155" y1="102" x2="155" y2="134" class="g-seri-b"/>
  <polygon points="150,132 160,132 155,142" class="g-renk-b"/>
  <text x="166" y="126" text-anchor="start" class="g-metin g-kalin g-renk-b" font-size="13">Hayır</text>

  <!-- Soru 2 -->
  <rect x="24" y="142" width="262" height="56" rx="12" class="g-kutu"/>
  <text x="155" y="166" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">2. H, F / O / N'ye</text>
  <text x="155" y="186" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">doğrudan bağlı mı?</text>

  <!-- Evet 2 -->
  <line x1="286" y1="170" x2="358" y2="170" class="g-seri-c"/>
  <polygon points="356,165 366,170 356,175" class="g-renk-c"/>
  <text x="324" y="161" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">Evet</text>

  <!-- Sonuç 2 -->
  <rect x="366" y="142" width="252" height="56" rx="12" class="g-prog"/>
  <text x="492" y="166" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">Hidrojen bağı</text>
  <text x="492" y="186" text-anchor="middle" class="g-metin" font-size="13">Örnek: NH₃, HF, H₂O</text>

  <!-- Hayır 2 -->
  <line x1="155" y1="198" x2="155" y2="230" class="g-seri-b"/>
  <polygon points="150,228 160,228 155,238" class="g-renk-b"/>
  <text x="166" y="222" text-anchor="start" class="g-metin g-kalin g-renk-b" font-size="13">Hayır</text>

  <!-- Soru 3 -->
  <rect x="24" y="238" width="262" height="56" rx="12" class="g-kutu"/>
  <text x="155" y="262" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">3. Molekül polar mı?</text>
  <text x="155" y="282" text-anchor="middle" class="g-metin g-soluk" font-size="13">(kalıcı dipolü var mı?)</text>

  <!-- Evet 3 -->
  <line x1="286" y1="266" x2="358" y2="266" class="g-seri-c"/>
  <polygon points="356,261 366,266 356,271" class="g-renk-c"/>
  <text x="324" y="257" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">Evet</text>

  <!-- Sonuç 3 -->
  <rect x="366" y="238" width="252" height="56" rx="12" class="g-uyari"/>
  <text x="492" y="262" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">Dipol–dipol etkileşimi</text>
  <text x="492" y="282" text-anchor="middle" class="g-metin" font-size="13">Örnek: CO, NO</text>

  <!-- Hayır 3 -> Sonuç 4 -->
  <path d="M 155 294 L 155 362 L 358 362" class="g-seri-b"/>
  <polygon points="356,357 366,362 356,367" class="g-renk-b"/>
  <text x="256" y="352" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">Hayır (apolar)</text>

  <!-- Sonuç 4 -->
  <rect x="366" y="334" width="252" height="56" rx="12" class="g-io"/>
  <text x="492" y="358" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14.5">Yalnız London kuvveti</text>
  <text x="492" y="378" text-anchor="middle" class="g-metin" font-size="13">Örnek: CO₂, N₂, F₂</text>
</g>`,
  },
  {
    kod: "G-H8-12",
    baslik: "Hidrojen bağı: Su molekülleri ve kurmayan CH₄ örneği",
    aciklama: "Solda iki su molekülü arasındaki hidrojen bağı gösterilir: Birinci su molekülündeki kısmi pozitif (δ⁺) hidrojen atomu, komşu su molekülündeki kısmi negatif (δ⁻) oksijenin ortaklanmamış elektron çiftine kesik çizgiyle çekilir. Molekül içi kovalent bağ ile moleküller arası hidrojen bağı ayrı ayrı etiketlenir. Sağda ise CH₄ molekülü yer alır; hidrojen F, O veya N'ye bağlı olmadığı ve ortaklanmamış elektron çifti bulunmadığı için hidrojen bağı kurmaz.",
    en: 640,
    boy: 350,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol kart: H2O ... H2O -->
  <rect x="12" y="12" width="412" height="326" rx="16" class="g-yonga" stroke="none"/>
  <text x="218" y="38" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">Su molekülleri: Hidrojen bağı kurar</text>
  <text x="218" y="58" text-anchor="middle" class="g-metin g-soluk" font-size="13">H (δ⁺), komşu O'nun (δ⁻) ortaklanmamış çiftine çekilir</text>

  <!-- Hidrojen bağı etiketi (üstte) -->
  <text x="224" y="94" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">Moleküller arası</text>
  <text x="224" y="111" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">hidrojen bağı</text>
  <line x1="224" y1="118" x2="224" y2="160" class="g-seri-a"/>
  <polygon points="219,157 229,157 224,166" class="g-renk-a"/>

  <!-- Sol H2O molekülü -->
  <line x1="85" y1="187" x2="65" y2="204" class="g-cizgi" style="stroke-width:3"/>
  <line x1="120" y1="174" x2="150" y2="174" class="g-cizgi" style="stroke-width:3"/>
  <circle cx="100" cy="174" r="20" class="g-hata"/>
  <text x="100" y="180" text-anchor="middle" class="g-metin g-kalin" font-size="15">O</text>
  <text x="100" y="144" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">δ⁻</text>

  <circle cx="54" cy="214" r="14" class="g-kutu"/>
  <text x="54" y="219" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H</text>

  <circle cx="164" cy="174" r="14" class="g-kutu"/>
  <text x="164" y="179" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H</text>
  <text x="164" y="150" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">δ⁺</text>

  <!-- Kesik çizgili hidrojen bağı -->
  <line x1="180" y1="174" x2="266" y2="174" class="g-seri-a" style="stroke-dasharray:7 5;stroke-width:3"/>

  <!-- Sağ H2O molekülü -->
  <!-- Ortaklanmamış elektron çifti balonu -->
  <ellipse cx="282" cy="174" rx="12" ry="16" class="g-uyari"/>
  <circle cx="282" cy="168" r="2.8" class="g-uc"/>
  <circle cx="282" cy="180" r="2.8" class="g-uc"/>

  <line x1="331" y1="163" x2="356" y2="146" class="g-cizgi" style="stroke-width:3"/>
  <line x1="331" y1="185" x2="356" y2="202" class="g-cizgi" style="stroke-width:3"/>
  <circle cx="314" cy="174" r="20" class="g-hata"/>
  <text x="314" y="180" text-anchor="middle" class="g-metin g-kalin" font-size="15">O</text>
  <text x="314" y="144" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">δ⁻</text>

  <circle cx="368" cy="138" r="14" class="g-kutu"/>
  <text x="368" y="143" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H</text>
  <circle cx="368" cy="210" r="14" class="g-kutu"/>
  <text x="368" y="215" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H</text>

  <!-- Alt etiketler -->
  <line x1="134" y1="248" x2="134" y2="188" class="g-cizgi" style="stroke-width:2"/>
  <polygon points="129,191 139,191 134,182" class="g-uc"/>
  <text x="134" y="266" text-anchor="middle" class="g-metin g-kalin" font-size="13">Molekül içi</text>
  <text x="134" y="283" text-anchor="middle" class="g-metin g-soluk" font-size="13">kovalent bağ (güçlü)</text>

  <line x1="286" y1="248" x2="282" y2="198" class="g-seri-d" style="stroke-width:2"/>
  <polygon points="277,201 287,200 282,192" class="g-renk-d"/>
  <text x="308" y="266" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">Ortaklanmamış</text>
  <text x="308" y="283" text-anchor="middle" class="g-metin g-soluk" font-size="13">elektron çifti</text>

  <text x="218" y="322" text-anchor="middle" class="g-metin g-soluk" font-size="13">Kovalent bağ molekül içi, hidrojen bağı moleküller arasıdır</text>

  <!-- Sağ kart: CH4 (kurmaz) -->
  <rect x="436" y="12" width="192" height="326" rx="16" class="g-yonga" stroke="none"/>
  <text x="532" y="38" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">CH₄: Kurmaz</text>
  <text x="532" y="58" text-anchor="middle" class="g-metin g-soluk" font-size="13">Hidrojen bağı yok</text>

  <line x1="532" y1="139" x2="532" y2="119" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="532" y1="173" x2="532" y2="193" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="515" y1="156" x2="495" y2="156" class="g-cizgi" style="stroke-width:2.5"/>
  <line x1="549" y1="156" x2="569" y2="156" class="g-cizgi" style="stroke-width:2.5"/>

  <circle cx="532" cy="156" r="17" class="g-sabit"/>
  <text x="532" y="161" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">C</text>
  <circle cx="532" cy="106" r="13" class="g-kutu"/>
  <text x="532" y="111" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="532" cy="206" r="13" class="g-kutu"/>
  <text x="532" y="211" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="482" cy="156" r="13" class="g-kutu"/>
  <text x="482" y="161" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="582" cy="156" r="13" class="g-kutu"/>
  <text x="582" y="161" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <rect x="448" y="236" width="168" height="86" rx="10" class="g-hata"/>
  <text x="532" y="258" text-anchor="middle" class="g-metin" font-size="13">• C–H (F, O, N yok)</text>
  <text x="532" y="279" text-anchor="middle" class="g-metin" font-size="13">• Ortaklanmamış çift yok</text>
  <text x="532" y="305" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">→ Yalnız London</text>
</g>`,
  },
  {
    kod: "G-H11-12",
    baslik: "Brønsted–Lowry: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",
    aciklama: "NH₃ ile H₂O arasındaki proton aktarımı gösterilir. H₂O bir proton (H⁺) vererek asit gibi davranır ve eşlenik bazı OH⁻ iyonuna dönüşür. NH₃ bu protonu alarak baz gibi davranır ve eşlenik asidi NH₄⁺ iyonuna dönüşür. Üstte H₂O/OH⁻ eşlenik çifti, altta NH₃/NH₄⁺ eşlenik çifti ayrı ayrı bağlarla gösterilir.",
    en: 640,
    boy: 330,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="26" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">Proton (H⁺) Aktarımı ve Eşlenik Asit–Baz Çiftleri</text>

  <!-- Proton aktarım oku: H2O -> NH3 -->
  <path d="M 216 132 C 216 82, 88 82, 88 124" class="g-seri-d" style="stroke-width:2.8"/>
  <polygon points="82,122 94,122 88,133" class="g-renk-d"/>
  <rect x="104" y="54" width="96" height="28" rx="14" class="g-uyari"/>
  <text x="152" y="73" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">H⁺ geçer</text>

  <!-- Üstte Eşlenik çift: H2O / OH- -->
  <path d="M 256 132 L 256 88 L 562 88 L 562 132" class="g-seri-b" style="stroke-width:2.4"/>
  <circle cx="256" cy="132" r="3.5" class="g-renk-b"/>
  <circle cx="562" cy="132" r="3.5" class="g-renk-b"/>
  <rect x="314" y="73" width="194" height="28" rx="10" class="g-hata"/>
  <text x="411" y="92" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">Eşlenik çift: H₂O / OH⁻</text>

  <!-- Ana tepkime kutuları -->
  <rect x="30" y="134" width="116" height="68" rx="14" class="g-prog"/>
  <text x="88" y="164" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="17">NH₃</text>
  <text x="88" y="188" text-anchor="middle" class="g-metin" font-size="13">Baz (H⁺ alır)</text>

  <text x="162" y="174" text-anchor="middle" class="g-metin g-kalin" font-size="17">+</text>

  <rect x="178" y="134" width="116" height="68" rx="14" class="g-hata"/>
  <text x="236" y="164" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="17">H₂O</text>
  <text x="236" y="188" text-anchor="middle" class="g-metin" font-size="13">Asit (H⁺ verir)</text>

  <!-- Denge oku -->
  <line x1="304" y1="163" x2="342" y2="163" class="g-cizgi" style="stroke-width:2.2"/>
  <polygon points="338,158 346,163 338,168" class="g-uc"/>
  <line x1="308" y1="175" x2="346" y2="175" class="g-cizgi" style="stroke-width:2.2"/>
  <polygon points="312,170 304,175 312,180" class="g-uc"/>

  <rect x="356" y="134" width="116" height="68" rx="14" class="g-prog"/>
  <text x="414" y="164" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="17">NH₄⁺</text>
  <text x="414" y="188" text-anchor="middle" class="g-metin" font-size="13">Eşlenik asit</text>

  <text x="488" y="174" text-anchor="middle" class="g-metin g-kalin" font-size="17">+</text>

  <rect x="504" y="134" width="116" height="68" rx="14" class="g-hata"/>
  <text x="562" y="164" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="17">OH⁻</text>
  <text x="562" y="188" text-anchor="middle" class="g-metin" font-size="13">Eşlenik baz</text>

  <!-- Altta Eşlenik çift: NH3 / NH4+ -->
  <path d="M 88 206 L 88 256 L 414 256 L 414 206" class="g-seri-a" style="stroke-width:2.4"/>
  <circle cx="88" cy="206" r="3.5" class="g-renk-a"/>
  <circle cx="414" cy="206" r="3.5" class="g-renk-a"/>
  <rect x="154" y="241" width="194" height="28" rx="10" class="g-prog"/>
  <text x="251" y="260" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">Eşlenik çift: NH₃ / NH₄⁺</text>

  <!-- Alt özet -->
  <text x="320" y="308" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Bir eşlenik çift, birbirinden yalnızca bir H⁺ (proton) kadar farklıdır.</text>
</g>`,
  },
  {
    kod: "G-H11-13",
    baslik: "Lewis asit–baz tepkimesi: NH₃ + BF₃ → H₃N→BF₃",
    aciklama: "Solda Lewis bazı olan NH₃ molekülündeki azotun ortaklanmamış elektron çifti, kavisli bir okla Lewis asidi olan BF₃ molekülündeki bor atomunun kesikli boş orbitaline aktarılır. Sağda iki elektronun da azottan geldiği koordine kovalent bağla oluşmuş H₃N→BF₃ katılma ürünü gösterilir.",
    en: 640,
    boy: 340,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="28" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">Lewis Asit–Baz Tepkimesi: Elektron Çifti Paylaşımı</text>

  <!-- Sol kart: Tepkenler -->
  <rect x="14" y="46" width="364" height="278" rx="16" class="g-yonga" stroke="none"/>

  <!-- NH3 üst etiketi -->
  <rect x="30" y="60" width="136" height="44" rx="10" class="g-prog"/>
  <text x="98" y="79" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">NH₃ · Lewis bazı</text>
  <text x="98" y="97" text-anchor="middle" class="g-metin" font-size="13">Çifti veren</text>

  <!-- BF3 üst etiketi -->
  <rect x="224" y="60" width="136" height="44" rx="10" class="g-hata"/>
  <text x="292" y="79" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">BF₃ · Lewis asidi</text>
  <text x="292" y="97" text-anchor="middle" class="g-metin" font-size="13">Çifti alan</text>

  <!-- NH3 yapısı -->
  <line x1="106" y1="166" x2="106" y2="145" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="88" y1="184" x2="67" y2="184" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="106" y1="202" x2="106" y2="223" class="g-cizgi" style="stroke-width:2.4"/>
  <circle cx="106" cy="184" r="18" class="g-prog"/>
  <text x="106" y="190" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">N</text>
  <circle cx="106" cy="132" r="13" class="g-kutu"/>
  <text x="106" y="137" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="54" cy="184" r="13" class="g-kutu"/>
  <text x="54" y="189" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="106" cy="236" r="13" class="g-kutu"/>
  <text x="106" y="241" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <!-- Ortaklanmamış elektron çifti -->
  <ellipse cx="140" cy="184" rx="12" ry="18" class="g-uyari"/>
  <circle cx="140" cy="178" r="3.2" class="g-uc"/>
  <circle cx="140" cy="190" r="3.2" class="g-uc"/>

  <!-- Elektron çifti aktarım oku -->
  <path d="M 154 176 Q 194 146 228 176" class="g-seri-d" style="stroke-width:2.8"/>
  <polygon points="222,179 233,181 229,170" class="g-renk-d"/>
  <text x="192" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">e⁻ çifti</text>

  <!-- BF3 boş orbitali -->
  <rect x="234" y="164" width="34" height="40" rx="10" class="g-dolgu-b"/>
  <rect x="234" y="164" width="34" height="40" rx="10" class="g-cerceve" style="stroke-width:2"/>

  <!-- BF3 yapısı -->
  <line x1="292" y1="166" x2="292" y2="145" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="310" y1="184" x2="331" y2="184" class="g-cizgi" style="stroke-width:2.4"/>
  <line x1="292" y1="202" x2="292" y2="223" class="g-cizgi" style="stroke-width:2.4"/>
  <circle cx="292" cy="184" r="18" class="g-hata"/>
  <text x="292" y="190" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">B</text>
  <circle cx="292" cy="132" r="13" class="g-sabit"/>
  <text x="292" y="137" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>
  <circle cx="344" cy="184" r="13" class="g-sabit"/>
  <text x="344" y="189" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>
  <circle cx="292" cy="236" r="13" class="g-sabit"/>
  <text x="292" y="241" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>

  <!-- Alt yönlendirici etiketler -->
  <line x1="136" y1="278" x2="140" y2="210" class="g-seri-d" style="stroke-width:1.8"/>
  <polygon points="135,213 145,213 140,204" class="g-renk-d"/>
  <text x="106" y="298" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">Ortaklanmamış e⁻ çifti</text>

  <line x1="256" y1="278" x2="251" y2="212" class="g-seri-b" style="stroke-width:1.8"/>
  <polygon points="246,215 256,215 251,206" class="g-renk-b"/>
  <text x="284" y="298" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">Boş orbital (6 e⁻)</text>

  <!-- Tepkime oku -->
  <line x1="382" y1="184" x2="406" y2="184" class="g-cizgi" style="stroke-width:2.8"/>
  <polygon points="404,178 415,184 404,190" class="g-uc"/>

  <!-- Sağ kart: Katılma ürünü -->
  <rect x="418" y="46" width="208" height="278" rx="16" class="g-yonga" stroke="none"/>

  <rect x="436" y="60" width="172" height="44" rx="10" class="g-io"/>
  <text x="522" y="79" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">Katılma ürünü</text>
  <text x="522" y="97" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">H₃N → BF₃</text>

  <!-- Ürün bağı ve atomlar -->
  <line x1="486" y1="167" x2="486" y2="146" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="469" y1="184" x2="452" y2="184" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="486" y1="201" x2="486" y2="222" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="558" y1="167" x2="558" y2="146" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="575" y1="184" x2="592" y2="184" class="g-cizgi" style="stroke-width:2.2"/>
  <line x1="558" y1="201" x2="558" y2="222" class="g-cizgi" style="stroke-width:2.2"/>

  <!-- Koordine kovalent bağ oku (N -> B) -->
  <line x1="503" y1="184" x2="534" y2="184" class="g-seri-d" style="stroke-width:3"/>
  <polygon points="532,178 542,184 532,190" class="g-renk-d"/>

  <circle cx="486" cy="184" r="17" class="g-prog"/>
  <text x="486" y="190" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">N</text>
  <circle cx="486" cy="134" r="12" class="g-kutu"/>
  <text x="486" y="139" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="440" cy="184" r="12" class="g-kutu"/>
  <text x="440" y="189" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>
  <circle cx="486" cy="234" r="12" class="g-kutu"/>
  <text x="486" y="239" text-anchor="middle" class="g-metin g-kalin" font-size="13">H</text>

  <circle cx="558" cy="184" r="17" class="g-hata"/>
  <text x="558" y="190" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14.5">B</text>
  <circle cx="558" cy="134" r="12" class="g-sabit"/>
  <text x="558" y="139" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>
  <circle cx="604" cy="184" r="12" class="g-sabit"/>
  <text x="604" y="189" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>
  <circle cx="558" cy="234" r="12" class="g-sabit"/>
  <text x="558" y="239" text-anchor="middle" class="g-metin g-kalin" font-size="13">F</text>

  <text x="522" y="282" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13">Koordine kovalent bağ</text>
  <text x="522" y="302" text-anchor="middle" class="g-metin g-soluk" font-size="13">(iki elektron da N'den)</text>
</g>`,
  },
  {
    kod: "G-H14-11",
    baslik: "Seyreltme: tanecik sayısı aynı, hacim artar, derişim düşer",
    aciklama: "Soldaki kapta 100 mL hacimde 12 çözünen tanecik sıkışık durur; derişim 6 M ve mol sayısı 0,6 moldür. Ortadaki ok 200 mL su eklendiğini gösterir. Sağdaki kapta hacim 3 katına çıkarak 300 mL olur, ancak tanecik sayısı hâlâ 12 ve mol sayısı 0,6 moldür; tanecikler geniş hacme yayıldığı için derişim üçte birine inerek 2 M olur. Altta M₁·V₁ = M₂·V₂ bağıntısı verilir.",
    en: 640,
    boy: 365,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol kart: Önce -->
  <rect x="14" y="14" width="236" height="278" rx="14" class="g-yonga" stroke="none"/>
  <text x="132" y="38" text-anchor="middle" class="g-metin g-kalin" font-size="16">Önce (Derişik)</text>
  <text x="132" y="57" text-anchor="middle" class="g-metin g-soluk" font-size="13">12 tanecik · dar hacim</text>

  <!-- Sol beher (hacim: 100 mL, yükseklik 44 px) -->
  <rect x="64" y="176" width="136" height="44" rx="4" class="g-dolgu-a"/>
  <line x1="64" y1="176" x2="200" y2="176" class="g-seri-a" style="stroke-width:2"/>
  <path d="M 60 80 L 64 84 L 64 220 Q 64 224 68 224 L 196 224 Q 200 224 200 220 L 200 84 L 204 80" class="g-cizgi" style="stroke-width:2.4"/>
  <!-- Ölçek çizgileri -->
  <line x1="64" y1="176" x2="72" y2="176" class="g-cizgi" style="stroke-width:1.4"/>
  <line x1="64" y1="132" x2="72" y2="132" class="g-cizgi" style="stroke-width:1.4"/>
  <line x1="64" y1="88" x2="72" y2="88" class="g-cizgi" style="stroke-width:1.4"/>
  <text x="56" y="180" text-anchor="end" class="g-metin g-kalin g-renk-a" font-size="13">100</text>
  <text x="56" y="93" text-anchor="end" class="g-metin g-soluk" font-size="13">300</text>

  <!-- 12 çözünen tanecik (sıkışık) -->
  <circle cx="80" cy="189" r="4.5" class="g-renk-b"/>
  <circle cx="101" cy="187" r="4.5" class="g-renk-b"/>
  <circle cx="122" cy="191" r="4.5" class="g-renk-b"/>
  <circle cx="143" cy="187" r="4.5" class="g-renk-b"/>
  <circle cx="164" cy="190" r="4.5" class="g-renk-b"/>
  <circle cx="185" cy="188" r="4.5" class="g-renk-b"/>
  <circle cx="88" cy="209" r="4.5" class="g-renk-b"/>
  <circle cx="109" cy="206" r="4.5" class="g-renk-b"/>
  <circle cx="130" cy="211" r="4.5" class="g-renk-b"/>
  <circle cx="151" cy="207" r="4.5" class="g-renk-b"/>
  <circle cx="172" cy="210" r="4.5" class="g-renk-b"/>
  <circle cx="190" cy="208" r="4.5" class="g-renk-b"/>

  <text x="132" y="250" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="15">6 M · 100 mL</text>
  <text x="132" y="272" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">n = 6 × 0,1 = 0,6 mol</text>

  <!-- Orta ok: su ekleme -->
  <text x="320" y="132" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">+ 200 mL su</text>
  <path d="M 264 152 L 370 152 M 359 144 L 372 152 L 359 160" class="g-seri-a" style="stroke-width:2.8"/>
  <text x="320" y="180" text-anchor="middle" class="g-metin g-kalin" font-size="13">Hacim × 3</text>
  <text x="320" y="200" text-anchor="middle" class="g-metin g-soluk" font-size="13">n değişmez</text>

  <!-- Sağ kart: Sonra -->
  <rect x="390" y="14" width="236" height="278" rx="14" class="g-yonga" stroke="none"/>
  <text x="508" y="38" text-anchor="middle" class="g-metin g-kalin" font-size="16">Sonra (Seyreltik)</text>
  <text x="508" y="57" text-anchor="middle" class="g-metin g-soluk" font-size="13">Yine 12 tanecik · 3 kat hacim</text>

  <!-- Sağ beher (hacim: 300 mL, yükseklik 132 px) -->
  <rect x="440" y="88" width="136" height="132" rx="4" class="g-dolgu-a"/>
  <line x1="440" y1="88" x2="576" y2="88" class="g-seri-a" style="stroke-width:2"/>
  <path d="M 436 80 L 440 84 L 440 220 Q 440 224 444 224 L 572 224 Q 576 224 576 220 L 576 84 L 580 80" class="g-cizgi" style="stroke-width:2.4"/>
  <!-- Ölçek çizgileri -->
  <line x1="440" y1="176" x2="448" y2="176" class="g-cizgi" style="stroke-width:1.4"/>
  <line x1="440" y1="132" x2="448" y2="132" class="g-cizgi" style="stroke-width:1.4"/>
  <line x1="440" y1="88" x2="448" y2="88" class="g-cizgi" style="stroke-width:1.4"/>
  <text x="432" y="180" text-anchor="end" class="g-metin g-soluk" font-size="13">100</text>
  <text x="432" y="93" text-anchor="end" class="g-metin g-kalin g-renk-a" font-size="13">300</text>

  <!-- Aynı 12 tanecik (geniş hacme yayılmış) -->
  <circle cx="462" cy="108" r="4.5" class="g-renk-b"/>
  <circle cx="508" cy="104" r="4.5" class="g-renk-b"/>
  <circle cx="552" cy="112" r="4.5" class="g-renk-b"/>
  <circle cx="480" cy="136" r="4.5" class="g-renk-b"/>
  <circle cx="534" cy="138" r="4.5" class="g-renk-b"/>
  <circle cx="458" cy="162" r="4.5" class="g-renk-b"/>
  <circle cx="504" cy="164" r="4.5" class="g-renk-b"/>
  <circle cx="556" cy="166" r="4.5" class="g-renk-b"/>
  <circle cx="476" cy="190" r="4.5" class="g-renk-b"/>
  <circle cx="526" cy="192" r="4.5" class="g-renk-b"/>
  <circle cx="458" cy="210" r="4.5" class="g-renk-b"/>
  <circle cx="552" cy="208" r="4.5" class="g-renk-b"/>

  <text x="508" y="250" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="15">2 M · 300 mL</text>
  <text x="508" y="272" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">n = 2 × 0,3 = 0,6 mol</text>

  <!-- Alt kural bandı -->
  <rect x="14" y="304" width="612" height="46" rx="10" class="g-dolu"/>
  <text x="320" y="332" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">M₁ · V₁ = M₂ · V₂  →  6 × 100 = 2 × 300  (Hacim 3 katı, derişim 1/3)</text>
</g>`,
  },
  {
    kod: "G-H14-12",
    baslik: "Molarite hesap köprüsü: gram ⇄ mol ⇄ M ve V",
    aciklama: "Üstte üç kutudan oluşan hesap köprüsü yer alır: solda kütle m (gram), ortada mol sayısı n (mol), sağda molarite M ve hacim V (L). Kütleden mole giderken mol kütlesine bölünür, molden kütleye giderken mol kütlesiyle çarpılır. Molden molariteye giderken litre cinsinden hacme bölünür, molarite ve hacimden mole giderken M ile V çarpılır. Altta 2,5 M ve 4 L NaOH çözeltisinin önce 10 mol, sonra 40 g/mol ile çarpılarak 400 g NaOH bulunduğu gösterilir.",
    en: 640,
    boy: 355,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Üst başlık -->
  <text x="320" y="30" text-anchor="middle" class="g-metin g-kalin" font-size="16">Kütle, Mol ve Molarite Hesap Köprüsü</text>

  <!-- Sol kutu: m (gram) -->
  <rect x="18" y="64" width="154" height="84" rx="12" class="g-kutu" style="stroke-width:2"/>
  <text x="95" y="96" text-anchor="middle" class="g-metin g-kalin" font-size="17">m (gram)</text>
  <text x="95" y="120" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Çözünen kütlesi</text>

  <!-- Orta kutu: n (mol) -->
  <rect x="244" y="58" width="152" height="96" rx="12" class="g-prog" style="stroke-width:2.4"/>
  <text x="320" y="94" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="18">n (mol)</text>
  <text x="320" y="118" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Merkez köprü</text>
  <text x="320" y="138" text-anchor="middle" class="g-metin g-soluk" font-size="13">Her geçiş buradan</text>

  <!-- Sağ kutu: M ve V -->
  <rect x="468" y="64" width="154" height="84" rx="12" class="g-kutu" style="stroke-width:2"/>
  <text x="545" y="96" text-anchor="middle" class="g-metin g-kalin" font-size="17">M ve V</text>
  <text x="545" y="120" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">mol/L ve litre (L)</text>

  <!-- Sol <-> Orta oklar -->
  <!-- Üst ok: m -> n (÷ MA) -->
  <path d="M 178 88 L 236 88 M 227 81 L 238 88 L 227 95" class="g-seri-a" style="stroke-width:2.4"/>
  <text x="208" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">÷ Mₐ</text>
  <!-- Alt ok: n -> m (× MA) -->
  <path d="M 238 124 L 180 124 M 189 117 L 178 124 L 189 131" class="g-seri-c" style="stroke-width:2.4"/>
  <text x="208" y="150" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">× Mₐ</text>

  <!-- Orta <-> Sağ oklar -->
  <!-- Üst ok: n -> M (÷ V) -->
  <path d="M 402 88 L 460 88 M 451 81 L 462 88 L 451 95" class="g-seri-a" style="stroke-width:2.4"/>
  <text x="432" y="76" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">÷ V (L)</text>
  <!-- Alt ok: M,V -> n (× V) -->
  <path d="M 462 124 L 404 124 M 413 117 L 402 124 L 413 131" class="g-seri-c" style="stroke-width:2.4"/>
  <text x="432" y="150" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">M × V</text>

  <!-- Alt örnek paneli -->
  <rect x="18" y="182" width="604" height="156" rx="14" class="g-yonga" stroke="none"/>
  <text x="320" y="210" text-anchor="middle" class="g-metin g-kalin" font-size="15">Örnek: 2,5 M · 4 L NaOH çözeltisinde kaç gram NaOH var? (Mₐ = 40 g/mol)</text>

  <!-- Adım 1 -->
  <rect x="36" y="232" width="156" height="66" rx="10" class="g-kutu"/>
  <text x="114" y="258" text-anchor="middle" class="g-metin g-kalin" font-size="15">2,5 M · 4 L</text>
  <text x="114" y="280" text-anchor="middle" class="g-metin g-soluk" font-size="13">Verilen: M ve V</text>

  <!-- Ok 1 -->
  <path d="M 198 265 L 242 265 M 233 258 L 244 265 L 233 272" class="g-seri-c" style="stroke-width:2.4"/>
  <text x="220" y="252" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">M × V</text>

  <!-- Adım 2 -->
  <rect x="250" y="232" width="140" height="66" rx="10" class="g-prog"/>
  <text x="320" y="258" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">10 mol</text>
  <text x="320" y="280" text-anchor="middle" class="g-metin g-soluk" font-size="13">2,5 × 4 = 10</text>

  <!-- Ok 2 -->
  <path d="M 396 265 L 440 265 M 431 258 L 442 265 L 431 272" class="g-seri-c" style="stroke-width:2.4"/>
  <text x="418" y="252" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">× 40</text>

  <!-- Adım 3 -->
  <rect x="448" y="232" width="156" height="66" rx="10" class="g-uyari"/>
  <text x="526" y="258" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="16">400 g NaOH</text>
  <text x="526" y="280" text-anchor="middle" class="g-metin g-soluk" font-size="13">10 × 40 = 400 g</text>

  <text x="320" y="324" text-anchor="middle" class="g-metin g-soluk" font-size="13">Dikkat: Hacim mL verilmişse önce 1000'e bölüp litreye (L) çevir.</text>
</g>`,
  },
  {
    kod: "G-H4-10",
    baslik: "Kuantum sayıları: elektronun apartman adresi gibi 4 parçalı konumu",
    aciklama: "Dört kart kuantum sayılarını apartman adresine benzetir: n apartman katı (kabuk, 1-2-3...), ℓ daire türü (s, p, d alt kabuğu), mℓ oda (uzaydaki yön, -ℓ ile +ℓ arası), ms yatağın yönü (yukarı veya aşağı spin). Alt şeritte bir 2p elektronunun örnek adresi verilir: n = 2 (2. kat), ℓ = 1 (p dairesi), mℓ = 0 (orta oda), ms = +1/2 (yukarı spin).",
    en: 640,
    boy: 350,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <text x="320" y="28" text-anchor="middle" class="g-metin g-kalin" font-size="16">Kuantum Sayıları = Elektronun 4 Parçalı Adresi</text>

  <!-- Kart 1: n (Apartman katı) -->
  <rect x="14" y="44" width="146" height="196" rx="12" class="g-yonga" stroke="none"/>
  <text x="87" y="68" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="17">n</text>
  <text x="87" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Apartman katı</text>
  <!-- 3 katlı bina çizimi -->
  <rect x="51" y="102" width="72" height="26" rx="3" class="g-kutu"/>
  <text x="87" y="120" text-anchor="middle" class="g-metin g-soluk" font-size="13">3. kat</text>
  <rect x="51" y="130" width="72" height="26" rx="3" class="g-prog"/>
  <text x="87" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">2. kat</text>
  <rect x="51" y="158" width="72" height="26" rx="3" class="g-kutu"/>
  <text x="87" y="176" text-anchor="middle" class="g-metin g-soluk" font-size="13">1. kat</text>
  <text x="87" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">Enerji düzeyi</text>
  <text x="87" y="224" text-anchor="middle" class="g-metin g-soluk" font-size="13">1, 2, 3, …</text>

  <!-- Kart 2: l (Daire türü) -->
  <rect x="170" y="44" width="146" height="196" rx="12" class="g-yonga" stroke="none"/>
  <text x="243" y="68" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="17">ℓ</text>
  <text x="243" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Daire türü</text>
  <!-- s, p, d kutucukları -->
  <rect x="184" y="108" width="36" height="66" rx="6" class="g-kutu"/>
  <circle cx="202" cy="134" r="10" class="g-dolu"/>
  <text x="202" y="164" text-anchor="middle" class="g-metin g-soluk" font-size="13">s</text>

  <rect x="225" y="108" width="36" height="66" rx="6" class="g-prog"/>
  <ellipse cx="243" cy="122" rx="6.5" ry="9" class="g-dolu"/>
  <ellipse cx="243" cy="140" rx="6.5" ry="9" class="g-dolu"/>
  <text x="243" y="165" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13">p</text>

  <rect x="266" y="108" width="36" height="66" rx="6" class="g-kutu"/>
  <circle cx="279" cy="129" r="5" class="g-dolu"/>
  <circle cx="289" cy="129" r="5" class="g-dolu"/>
  <circle cx="279" cy="139" r="5" class="g-dolu"/>
  <circle cx="289" cy="139" r="5" class="g-dolu"/>
  <text x="284" y="164" text-anchor="middle" class="g-metin g-soluk" font-size="13">d</text>

  <text x="243" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">Orbital şekli</text>
  <text x="243" y="224" text-anchor="middle" class="g-metin g-soluk" font-size="13">0 (s), 1 (p), 2 (d)</text>

  <!-- Kart 3: ml (Oda) -->
  <rect x="326" y="44" width="146" height="196" rx="12" class="g-yonga" stroke="none"/>
  <text x="399" y="68" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="17">mℓ</text>
  <text x="399" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Oda (yön)</text>
  <!-- 3 oda -->
  <rect x="340" y="114" width="36" height="52" rx="6" class="g-kutu"/>
  <text x="358" y="146" text-anchor="middle" class="g-metin g-soluk" font-size="14">−1</text>
  <rect x="381" y="114" width="36" height="52" rx="6" class="g-prog"/>
  <text x="399" y="146" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">0</text>
  <rect x="422" y="114" width="36" height="52" rx="6" class="g-kutu"/>
  <text x="440" y="146" text-anchor="middle" class="g-metin g-soluk" font-size="14">+1</text>

  <text x="399" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">Uzaydaki yön</text>
  <text x="399" y="224" text-anchor="middle" class="g-metin g-soluk" font-size="13">−ℓ … 0 … +ℓ</text>

  <!-- Kart 4: ms (Yatağın yönü) -->
  <rect x="482" y="44" width="144" height="196" rx="12" class="g-yonga" stroke="none"/>
  <text x="554" y="68" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="17">mₛ</text>
  <text x="554" y="88" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">Yatağın yönü</text>
  <!-- Yukarı ve aşağı spin kutusu -->
  <rect x="504" y="110" width="46" height="58" rx="8" class="g-prog"/>
  <path d="M 527 156 L 527 122 M 520 130 L 527 120 L 534 130" class="g-seri-a" style="stroke-width:2.6"/>
  <rect x="558" y="110" width="46" height="58" rx="8" class="g-kutu"/>
  <path d="M 581 122 L 581 156 M 574 148 L 581 158 L 588 148" class="g-cizgi" style="stroke-width:2.4"/>

  <text x="554" y="206" text-anchor="middle" class="g-metin g-soluk" font-size="13">Elektron spini</text>
  <text x="554" y="224" text-anchor="middle" class="g-metin g-soluk" font-size="13">+½ (↑) veya −½ (↓)</text>

  <!-- Alt örnek şeridi: 2p elektronu -->
  <rect x="14" y="254" width="612" height="82" rx="12" class="g-dolu"/>
  <text x="320" y="278" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Örnek: Bir 2p elektronunun tam adresi</text>

  <rect x="30" y="290" width="124" height="34" rx="8" class="g-kutu"/>
  <text x="92" y="312" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">n = 2 (2. kat)</text>

  <rect x="174" y="290" width="136" height="34" rx="8" class="g-kutu"/>
  <text x="242" y="312" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13.5">ℓ = 1 (p dairesi)</text>

  <rect x="330" y="290" width="136" height="34" rx="8" class="g-kutu"/>
  <text x="398" y="312" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">mℓ = 0 (orta oda)</text>

  <rect x="486" y="290" width="124" height="34" rx="8" class="g-kutu"/>
  <text x="548" y="312" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">mₛ = +½ (↑)</text>
</g>`,
  },
  {
    kod: "G-H4-11",
    baslik: "s, p ve d orbitallerinin şekli, sayısı ve ℓ, mℓ değerleri",
    aciklama: "Üst solda s alt kabuğu tek bir küre olarak gösterilir (ℓ = 0, mℓ = 0, 1 orbital). Üst sağda p alt kabuğu x, y ve z eksenlerine dizilmiş üç halter biçimli orbitalden oluşur (ℓ = 1, mℓ = −1, 0, +1, 3 orbital). Altta d alt kabuğu dört tane dört yapraklı yonca ve bir tane halkalı halter olmak üzere beş orbital olarak gösterilir (ℓ = 2, mℓ = −2, −1, 0, +1, +2, 5 orbital).",
    en: 640,
    boy: 392,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Üst Sol: s orbitali (1 küre) -->
  <rect x="14" y="14" width="176" height="174" rx="14" class="g-yonga" stroke="none"/>
  <text x="102" y="38" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">s orbitali · 1 adet</text>
  <!-- Eksenler ve küre -->
  <line x1="102" y1="54" x2="102" y2="128" class="g-eksen"/>
  <line x1="60" y1="91" x2="144" y2="91" class="g-eksen"/>
  <circle cx="102" cy="91" r="28" class="g-prog" style="stroke-width:2"/>
  <text x="102" y="96" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">s</text>
  <text x="102" y="152" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">ℓ = 0</text>
  <text x="102" y="173" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = 0</text>

  <!-- Üst Sağ: p orbitalleri (3 halter: x, y, z) -->
  <rect x="202" y="14" width="424" height="174" rx="14" class="g-yonga" stroke="none"/>
  <text x="414" y="38" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">p orbitalleri · 3 halter (x, y, z)</text>

  <!-- px (yatay halter) -->
  <line x1="274" y1="58" x2="274" y2="124" class="g-eksen"/>
  <line x1="230" y1="91" x2="318" y2="91" class="g-eksen"/>
  <ellipse cx="255" cy="91" rx="18" ry="11" class="g-prog"/>
  <ellipse cx="293" cy="91" rx="18" ry="11" class="g-io"/>
  <text x="274" y="142" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">px</text>

  <!-- py (dikey halter) -->
  <line x1="414" y1="54" x2="414" y2="128" class="g-eksen"/>
  <line x1="378" y1="91" x2="450" y2="91" class="g-eksen"/>
  <ellipse cx="414" cy="72" rx="11" ry="18" class="g-prog"/>
  <ellipse cx="414" cy="110" rx="11" ry="18" class="g-io"/>
  <text x="414" y="142" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">py</text>

  <!-- pz (çapraz/derinlik halteri) -->
  <line x1="554" y1="56" x2="554" y2="126" class="g-eksen"/>
  <line x1="518" y1="91" x2="590" y2="91" class="g-eksen"/>
  <line x1="524" y1="115" x2="584" y2="67" class="g-eksen"/>
  <ellipse cx="539" cy="103" rx="17" ry="10" transform="rotate(-38 539 103)" class="g-prog"/>
  <ellipse cx="569" cy="79" rx="17" ry="10" transform="rotate(-38 569 79)" class="g-io"/>
  <text x="554" y="142" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">pz</text>

  <text x="414" y="173" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">ℓ = 1   ·   mℓ = −1,  0,  +1</text>

  <!-- Alt Kart: d orbitalleri (5 yonca / kutu) -->
  <rect x="14" y="200" width="612" height="178" rx="14" class="g-yonga" stroke="none"/>
  <text x="320" y="224" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">d orbitalleri · 5 adet (4 yonca + 1 halkalı halter)</text>

  <!-- d1: mℓ = -2 (çapraz yonca) -->
  <rect x="30" y="238" width="106" height="84" rx="10" class="g-kutu"/>
  <ellipse cx="70" cy="267" rx="12" ry="7" transform="rotate(45 70 267)" class="g-prog"/>
  <ellipse cx="96" cy="293" rx="12" ry="7" transform="rotate(45 96 293)" class="g-prog"/>
  <ellipse cx="96" cy="267" rx="12" ry="7" transform="rotate(-45 96 267)" class="g-io"/>
  <ellipse cx="70" cy="293" rx="12" ry="7" transform="rotate(-45 70 293)" class="g-io"/>
  <text x="83" y="344" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = −2</text>

  <!-- d2: mℓ = -1 (çapraz yonca) -->
  <rect x="148" y="238" width="106" height="84" rx="10" class="g-kutu"/>
  <ellipse cx="188" cy="267" rx="12" ry="7" transform="rotate(45 188 267)" class="g-prog"/>
  <ellipse cx="214" cy="293" rx="12" ry="7" transform="rotate(45 214 293)" class="g-prog"/>
  <ellipse cx="214" cy="267" rx="12" ry="7" transform="rotate(-45 214 267)" class="g-io"/>
  <ellipse cx="188" cy="293" rx="12" ry="7" transform="rotate(-45 188 293)" class="g-io"/>
  <text x="201" y="344" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = −1</text>

  <!-- d3: mℓ = 0 (halkalı halter dz²) -->
  <rect x="266" y="238" width="108" height="84" rx="10" class="g-kutu"/>
  <ellipse cx="320" cy="262" rx="9" ry="15" class="g-prog"/>
  <ellipse cx="320" cy="298" rx="9" ry="15" class="g-prog"/>
  <ellipse cx="320" cy="280" rx="22" ry="7" class="g-io"/>
  <text x="320" y="344" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = 0</text>

  <!-- d4: mℓ = +1 (çapraz yonca) -->
  <rect x="386" y="238" width="106" height="84" rx="10" class="g-kutu"/>
  <ellipse cx="426" cy="267" rx="12" ry="7" transform="rotate(45 426 267)" class="g-prog"/>
  <ellipse cx="452" cy="293" rx="12" ry="7" transform="rotate(45 452 293)" class="g-prog"/>
  <ellipse cx="452" cy="267" rx="12" ry="7" transform="rotate(-45 452 267)" class="g-io"/>
  <ellipse cx="426" cy="293" rx="12" ry="7" transform="rotate(-45 426 293)" class="g-io"/>
  <text x="439" y="344" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = +1</text>

  <!-- d5: mℓ = +2 (eksen üstü yonca dx²-y²) -->
  <rect x="504" y="238" width="106" height="84" rx="10" class="g-kutu"/>
  <ellipse cx="557" cy="261" rx="7" ry="13" class="g-prog"/>
  <ellipse cx="557" cy="299" rx="7" ry="13" class="g-prog"/>
  <ellipse cx="538" cy="280" rx="13" ry="7" class="g-io"/>
  <ellipse cx="576" cy="280" rx="13" ry="7" class="g-io"/>
  <text x="557" y="344" text-anchor="middle" class="g-metin g-soluk" font-size="13">mℓ = +2</text>

  <text x="320" y="368" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">ℓ = 2   ·   Toplam 2ℓ + 1 = 5 orbital (en çok 10 elektron)</text>
</g>`,
  },
  {
    kod: "G-H18-12",
    baslik: "Aromatiklik: benzende kesintisiz π bulutu ve CH₂ köşesinde kesilen halka",
    aciklama: "Solda benzen halkasının düzlemindeki altı karbon atomunun her birinden yukarı ve aşağı uzanan p orbitalleri birleşerek halkanın üstünde ve altında kesintisiz bir π elektron bulutu (6 π elektronu) oluşturur; bu yüzden benzen aromatiktir. Sağda bir köşesi CH₂ (sp³) olan halkada o köşede p orbitali bulunmadığı için π bulutu kesilir ve halka aromatik olmaz.",
    en: 640,
    boy: 365,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol kart: Benzen (Aromatik) -->
  <rect x="14" y="14" width="298" height="337" rx="14" class="g-yonga" stroke="none"/>
  <text x="163" y="40" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="16">Aromatik · Benzen (C₆H₆)</text>
  <text x="163" y="60" text-anchor="middle" class="g-metin g-soluk" font-size="13">6 p orbitali kesintisiz birleşir</text>

  <!-- Alt kesintisiz π bulutu (arka) -->
  <ellipse cx="163" cy="212" rx="76" ry="22" class="g-dolgu-a"/>
  <ellipse cx="163" cy="212" rx="76" ry="22" class="g-seri-a" style="stroke-width:2.2"/>

  <!-- 6 p orbitalinin alt lobları -->
  <ellipse cx="100" cy="186" rx="8" ry="18" class="g-dolu"/>
  <ellipse cx="132" cy="168" rx="8" ry="17" class="g-dolu"/>
  <ellipse cx="194" cy="168" rx="8" ry="17" class="g-dolu"/>
  <ellipse cx="226" cy="186" rx="8" ry="18" class="g-dolu"/>
  <ellipse cx="194" cy="204" rx="8" ry="18" class="g-dolu"/>
  <ellipse cx="132" cy="204" rx="8" ry="18" class="g-dolu"/>

  <!-- Yatık benzen halkası (σ iskelet düzlemi) -->
  <polygon points="100,170 132,152 194,152 226,170 194,188 132,188" class="g-kutu" style="stroke-width:2.6"/>

  <!-- 6 p orbitalinin üst lobları -->
  <ellipse cx="100" cy="152" rx="8" ry="18" class="g-prog"/>
  <ellipse cx="132" cy="134" rx="8" ry="17" class="g-prog"/>
  <ellipse cx="194" cy="134" rx="8" ry="17" class="g-prog"/>
  <ellipse cx="226" cy="152" rx="8" ry="18" class="g-prog"/>
  <ellipse cx="194" cy="170" rx="8" ry="18" class="g-prog"/>
  <ellipse cx="132" cy="170" rx="8" ry="18" class="g-prog"/>

  <!-- Üst kesintisiz π bulutu -->
  <ellipse cx="163" cy="128" rx="76" ry="22" class="g-dolgu-a"/>
  <ellipse cx="163" cy="128" rx="76" ry="22" class="g-seri-a" style="stroke-width:2.2"/>

  <!-- Karbon noktaları -->
  <circle cx="100" cy="170" r="3.5" class="g-uc"/>
  <circle cx="132" cy="152" r="3.5" class="g-uc"/>
  <circle cx="194" cy="152" r="3.5" class="g-uc"/>
  <circle cx="226" cy="170" r="3.5" class="g-uc"/>
  <circle cx="194" cy="188" r="3.5" class="g-uc"/>
  <circle cx="132" cy="188" r="3.5" class="g-uc"/>

  <text x="163" y="96" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Kesintisiz π bulutu (üst ve alt)</text>
  <rect x="34" y="256" width="258" height="78" rx="10" class="g-kutu"/>
  <text x="163" y="280" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="14">4 şartın tamamı sağlanır</text>
  <text x="163" y="302" text-anchor="middle" class="g-metin g-soluk" font-size="13">Halkalı · Düzlem · Tüm C sp²</text>
  <text x="163" y="322" text-anchor="middle" class="g-metin g-soluk" font-size="13">6 π e⁻ = 4n + 2 (n = 1)</text>

  <!-- Sağ kart: CH2 köşesiyle kesilen halka (Aromatik değil) -->
  <rect x="328" y="14" width="298" height="337" rx="14" class="g-yonga" stroke="none"/>
  <text x="477" y="40" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="16">Aromatik değil · CH₂ köşeli</text>
  <text x="477" y="60" text-anchor="middle" class="g-metin g-soluk" font-size="13">Bir köşe sp³ olunca bulut kesilir</text>

  <!-- 4 sp2 karbonun alt p lobları -->
  <ellipse cx="414" cy="186" rx="8" ry="18" class="g-dolu"/>
  <ellipse cx="446" cy="168" rx="8" ry="17" class="g-dolu"/>
  <ellipse cx="508" cy="168" rx="8" ry="17" class="g-dolu"/>
  <ellipse cx="446" cy="204" rx="8" ry="18" class="g-dolu"/>

  <!-- Kesik alt yay -->
  <path d="M 410 206 Q 446 226 514 196" class="g-seri-a" style="stroke-width:2.2"/>

  <!-- Yatık 5'li halka (siklopentadien: 4 sp2 + sağda 1 CH2) -->
  <polygon points="414,170 446,152 508,152 544,170 446,188" class="g-kutu" style="stroke-width:2.6"/>

  <!-- 4 sp2 karbonun üst p lobları -->
  <ellipse cx="414" cy="152" rx="8" ry="18" class="g-prog"/>
  <ellipse cx="446" cy="134" rx="8" ry="17" class="g-prog"/>
  <ellipse cx="508" cy="134" rx="8" ry="17" class="g-prog"/>
  <ellipse cx="446" cy="170" rx="8" ry="18" class="g-prog"/>

  <!-- Kesik üst yay (CH2 köşesinde bitiyor) -->
  <path d="M 410 134 Q 446 112 512 122" class="g-seri-a" style="stroke-width:2.2"/>

  <!-- CH2 (sp3) köşesi: p orbitali yok, kırmızı/uyarı vurgulu -->
  <circle cx="544" cy="170" r="18" class="g-hata" style="stroke-width:2.2"/>
  <text x="544" y="175" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">CH₂</text>
  <!-- Çarpı / kesinti işareti -->
  <path d="M 536 122 L 552 138 M 552 122 L 536 138" class="g-seri-b" style="stroke-width:2.8"/>
  <text x="544" y="108" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13">p yok!</text>

  <!-- Diğer 4 karbon noktası -->
  <circle cx="414" cy="170" r="3.5" class="g-uc"/>
  <circle cx="446" cy="152" r="3.5" class="g-uc"/>
  <circle cx="508" cy="152" r="3.5" class="g-uc"/>
  <circle cx="446" cy="188" r="3.5" class="g-uc"/>

  <rect x="348" y="256" width="258" height="78" rx="10" class="g-kutu"/>
  <text x="477" y="280" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14">π bulutu halkayı dolanamaz</text>
  <text x="477" y="302" text-anchor="middle" class="g-metin g-soluk" font-size="13">CH₂ karbonu sp³ hibritleşmiştir</text>
  <text x="477" y="322" text-anchor="middle" class="g-metin g-soluk" font-size="13">Siklopentadien · Aromatik değil</text>
</g>`,
  },
  {
    kod: "G-H17-12",
    baslik: "Kompleks bileşiğin anatomisi: K₄[Fe(CN)₆]",
    aciklama: "K₄[Fe(CN)₆] kompleksinin yapısı gösterilir. Ortadaki köşeli parantez iç küreyi ([Fe(CN)₆]⁴⁻) sınırlar: merkezde Fe²⁺ iyonu, çevresinde elektron çiftini metale uzatan altı tek dişli CN⁻ ligandı bulunur; dolayısıyla koordinasyon sayısı 6'dır. Parantezin dışında karşı iyon olarak dört K⁺ iyonu dış küreyi oluşturur. Altta toplam yükün sıfır olmasından Fe'nin +2 yüklü olduğu hesaplanır: 4(+1) + x + 6(−1) = 0, x = +2.",
    en: 640,
    boy: 390,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Üst başlık -->
  <text x="320" y="30" text-anchor="middle" class="g-metin g-kalin" font-size="17">K₄[Fe(CN)₆] — Kompleksin Anatomisi</text>

  <!-- Sol dış küre: 2 K+ -->
  <rect x="14" y="66" width="114" height="206" rx="12" class="g-yonga" stroke="none"/>
  <text x="71" y="90" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14">Dış küre</text>
  <text x="71" y="109" text-anchor="middle" class="g-metin g-soluk" font-size="13">Karşı iyonlar</text>
  <circle cx="71" cy="152" r="22" class="g-uyari"/>
  <text x="71" y="157" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">K⁺</text>
  <circle cx="71" cy="218" r="22" class="g-uyari"/>
  <text x="71" y="223" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">K⁺</text>
  <text x="71" y="260" text-anchor="middle" class="g-metin g-soluk" font-size="13">Toplam 4 K⁺</text>

  <!-- Sağ dış küre: 2 K+ -->
  <rect x="512" y="66" width="114" height="206" rx="12" class="g-yonga" stroke="none"/>
  <text x="569" y="90" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14">Dış küre</text>
  <text x="569" y="109" text-anchor="middle" class="g-metin g-soluk" font-size="13">Karşı iyonlar</text>
  <circle cx="569" cy="152" r="22" class="g-uyari"/>
  <text x="569" y="157" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">K⁺</text>
  <circle cx="569" cy="218" r="22" class="g-uyari"/>
  <text x="569" y="223" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">K⁺</text>
  <text x="569" y="260" text-anchor="middle" class="g-metin g-soluk" font-size="13">Suda ayrılır</text>

  <!-- Orta iç küre alanı ve köşeli parantezler -->
  <rect x="148" y="66" width="344" height="206" rx="12" class="g-dolgu-a"/>
  <!-- Sol köşeli parantez [ -->
  <path d="M 164 66 L 146 66 L 146 272 L 164 272" class="g-cizgi" style="stroke-width:3.2"/>
  <!-- Sağ köşeli parantez ] -->
  <path d="M 476 66 L 494 66 L 494 272 L 476 272" class="g-cizgi" style="stroke-width:3.2"/>
  <text x="498" y="62" text-anchor="start" class="g-metin g-kalin g-renk-a" font-size="14">4−</text>

  <text x="320" y="57" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14">İç küre (kompleks iyon): [Fe(CN)₆]⁴⁻</text>

  <!-- 6 liganddan merkeze koordine kovalent bağ okları -->
  <line x1="320" y1="118" x2="320" y2="140" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="320,145 315,137 325,137" class="g-renk-a"/>
  <line x1="320" y1="226" x2="320" y2="204" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="320,199 315,207 325,207" class="g-renk-a"/>
  <line x1="242" y1="139" x2="290" y2="159" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="295,161 286,162 289,154" class="g-renk-a"/>
  <line x1="242" y1="205" x2="290" y2="185" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="295,183 289,190 286,182" class="g-renk-a"/>
  <line x1="398" y1="139" x2="350" y2="159" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="345,161 351,154 354,162" class="g-renk-a"/>
  <line x1="398" y1="205" x2="350" y2="185" class="g-seri-a" style="stroke-width:2.2"/>
  <polygon points="345,183 354,182 351,190" class="g-renk-a"/>

  <!-- Merkez metal: Fe2+ -->
  <circle cx="320" cy="172" r="28" class="g-prog" style="stroke-width:2.6"/>
  <text x="320" y="177" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="16">Fe²⁺</text>

  <!-- 6 CN- ligandı -->
  <rect x="292" y="82" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="320" y="104" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <rect x="292" y="228" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="320" y="250" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <rect x="184" y="114" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="212" y="136" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <rect x="184" y="196" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="212" y="218" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <rect x="400" y="114" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="428" y="136" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <rect x="400" y="196" width="56" height="34" rx="10" class="g-kutu"/>
  <text x="428" y="218" text-anchor="middle" class="g-metin g-kalin" font-size="14">CN⁻</text>

  <!-- Etiketler: Ligand ve Koordinasyon sayısı -->
  <text x="212" y="96" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">6 Ligand (CN⁻)</text>
  <text x="428" y="96" text-anchor="middle" class="g-metin g-kalin g-renk-c" font-size="13">Koord. sayısı = 6</text>

  <!-- Alt yük hesabı bandı -->
  <rect x="14" y="290" width="612" height="86" rx="12" class="g-dolu"/>
  <text x="320" y="316" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Yük hesabı:  4(+1)  +  x  +  6(−1)  =  0   →   x = +2  (Fe²⁺)</text>
  <text x="320" y="340" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İç küre yükü:  (+2) + 6(−1) = −4   ·   Tek dişli 6 ligand → Koordinasyon sayısı 6</text>
  <text x="320" y="362" text-anchor="middle" class="g-metin g-soluk" font-size="13">Merkez metal: Fe²⁺   ·   Ligandlar: CN⁻   ·   Karşı iyonlar: 4 K⁺</text>
</g>`,
  },
];
