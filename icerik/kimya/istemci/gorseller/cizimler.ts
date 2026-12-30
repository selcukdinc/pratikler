// Benzetmeli çizimler (Antigravity ile üretildi, bilimsel içeriği denetlendi). Tema sınıfları src/styles.css (g-*).
import type { Gorsel } from "../../../../src/gorseller/tip";

export const CIZIMLER: Gorsel[] = [
  {
    kod: "G-H7-10",
    baslik: "BH₃ düzlem üçgen, NH₃ üçgen piramit",
    aciklama: "Solda BH₃ molekülü üstünde ortaklanmamış elektron olmadığı için düz bir masa gibi yassı durur (120°). Sağda NH₃ molekülünün tepesindeki ortaklanmamış elektron çifti büyük bir balon gibi yer kaplayarak üç H atomunu aşağı iter ve üçgen piramit oluşturur (107°).",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol sahne: BH3 -->
  <rect x="14" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="162" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">BH₃</text>
  <text x="162" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Üstü boş, düz masa gibi</text>

  <!-- Yassı masa tablası (düzlem üçgen) -->
  <ellipse cx="162" cy="192" rx="118" ry="42" class="g-bolge-a"/>
  <ellipse cx="162" cy="188" rx="114" ry="38" class="g-dolu" style="stroke-width:2.4"/>

  <!-- Bağ çizgileri (aynı düzlemde 120 derece) -->
  <line x1="162" y1="170" x2="86" y2="168" class="g-cizgi" style="stroke-width:3"/>
  <line x1="162" y1="170" x2="238" y2="168" class="g-cizgi" style="stroke-width:3"/>
  <line x1="162" y1="170" x2="162" y2="216" class="g-cizgi" style="stroke-width:3"/>

  <!-- H atomları (yassı düzlemde rahat) -->
  <g>
    <circle cx="84" cy="168" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="78" cy="165" r="2.2" class="g-uc"/>
    <circle cx="90" cy="165" r="2.2" class="g-uc"/>
    <path d="M 79 173 Q 84 177 89 173" class="g-cizgi" style="stroke-width:2"/>
    <text x="84" y="142" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>
  <g>
    <circle cx="240" cy="168" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="234" cy="165" r="2.2" class="g-uc"/>
    <circle cx="246" cy="165" r="2.2" class="g-uc"/>
    <path d="M 235 173 Q 240 177 245 173" class="g-cizgi" style="stroke-width:2"/>
    <text x="240" y="142" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>
  <g>
    <circle cx="162" cy="222" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="156" cy="219" r="2.2" class="g-uc"/>
    <circle cx="168" cy="219" r="2.2" class="g-uc"/>
    <path d="M 157 227 Q 162 231 167 227" class="g-cizgi" style="stroke-width:2"/>
    <text x="162" y="258" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>

  <!-- B merkez karakteri (rahat ve gülümseyen) -->
  <circle cx="162" cy="170" r="23" class="g-prog" style="stroke-width:2.6"/>
  <circle cx="155" cy="166" r="2.5" class="g-uc"/>
  <circle cx="169" cy="166" r="2.5" class="g-uc"/>
  <path d="M 155 176 Q 162 183 169 176" class="g-cizgi" style="stroke-width:2.2"/>
  <text x="162" y="140" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">B</text>

  <!-- Düzlem vurgusu ve alt etiket -->
  <text x="162" y="286" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Düzlem üçgen · 120°</text>

  <!-- Sağ sahne: NH3 -->
  <rect x="330" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="478" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">NH₃</text>
  <text x="478" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Elektron balonu aşağı itiyor</text>

  <!-- Ortaklanmamış elektron çifti balonu (tepede iri) -->
  <path d="M 478 164 C 424 146, 422 80, 478 78 C 534 80, 532 146, 478 164 Z" class="g-uyari" style="stroke-width:2.6"/>
  <!-- İki elektron noktası (balonun içinde göz gibi parlayan çift) -->
  <circle cx="465" cy="112" r="7" class="g-renk-d"/>
  <circle cx="491" cy="112" r="7" class="g-renk-d"/>
  <!-- Aşağı itme vurgusu (kısa yaylar) -->
  <path d="M 426 150 Q 416 164 422 178" class="g-seri-d" style="stroke-width:2"/>
  <path d="M 530 150 Q 540 164 534 178" class="g-seri-d" style="stroke-width:2"/>
  <text x="556" y="102" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">e⁻ çifti</text>
  <text x="556" y="119" text-anchor="middle" class="g-metin g-soluk" font-size="13">yer kaplar</text>

  <!-- Piramit taban gölgesi -->
  <ellipse cx="478" cy="236" rx="94" ry="20" class="g-bolge-b"/>

  <!-- Aşağı itilmiş bağlar -->
  <line x1="478" y1="176" x2="404" y2="226" class="g-cizgi" style="stroke-width:3"/>
  <line x1="478" y1="176" x2="552" y2="226" class="g-cizgi" style="stroke-width:3"/>
  <line x1="478" y1="176" x2="478" y2="236" class="g-cizgi" style="stroke-width:3"/>

  <!-- N merkez karakteri (hafif ezilmiş/şaşkın) -->
  <circle cx="478" cy="176" r="24" class="g-io" style="stroke-width:2.6"/>
  <circle cx="470" cy="173" r="2.5" class="g-uc"/>
  <circle cx="486" cy="173" r="2.5" class="g-uc"/>
  <path d="M 472 184 Q 478 180 484 184" class="g-cizgi" style="stroke-width:2"/>
  <text x="444" y="174" text-anchor="end" class="g-metin g-kalin g-renk-d" font-size="15">N</text>

  <!-- Aşağı itilmiş H atomları -->
  <g>
    <circle cx="400" cy="228" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="394" cy="226" r="2.2" class="g-uc"/>
    <circle cx="406" cy="226" r="2.2" class="g-uc"/>
    <line x1="396" y1="234" x2="404" y2="234" class="g-cizgi" style="stroke-width:2"/>
    <text x="372" y="233" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>
  <g>
    <circle cx="556" cy="228" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="550" cy="226" r="2.2" class="g-uc"/>
    <circle cx="562" cy="226" r="2.2" class="g-uc"/>
    <line x1="552" y1="234" x2="560" y2="234" class="g-cizgi" style="stroke-width:2"/>
    <text x="584" y="233" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>
  <g>
    <circle cx="478" cy="238" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="472" cy="236" r="2.2" class="g-uc"/>
    <circle cx="484" cy="236" r="2.2" class="g-uc"/>
    <line x1="474" y1="244" x2="482" y2="244" class="g-cizgi" style="stroke-width:2"/>
    <text x="506" y="244" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>

  <text x="478" y="286" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Üçgen piramit · 107°</text>
</g>`,
  },
  {
    kod: "G-H7-11",
    baslik: "CO₂ halat çekmesi (apolar) ve H₂O açılı çekiş (polar)",
    aciklama: "Solda CO₂ molekülünde iki oksijen atomu ortadaki karbonu 180° zıt yönlerde eşit güçle çektiği için kuvvetler birbirini sıfırlar ve molekül apolar olur. Sağda H₂O molekülünde oksijen, iki hidrojenle 104,5° açı yaptığı için bağ dipolleri birbirini götürmez; net dipol oksijene doğru toplanır ve molekül polar olur.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol sahne: CO2 halat çekmesi -->
  <rect x="14" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="162" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">CO₂ · Apolar</text>
  <text x="162" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Eşit ve zıt çekiş (180°)</text>

  <!-- Zemin gölgesi -->
  <ellipse cx="162" cy="218" rx="124" ry="14" class="g-bolge-a"/>

  <!-- Çekiş yönü okları -->
  <path d="M 118 110 L 82 110 M 90 103 L 82 110 L 90 117" class="g-seri-d" fill="none" style="stroke-width:2.4"/>
  <path d="M 206 110 L 242 110 M 234 103 L 242 110 L 234 117" class="g-seri-d" fill="none" style="stroke-width:2.4"/>

  <!-- Gergin ikili halat (bağlar) -->
  <line x1="88" y1="168" x2="236" y2="168" class="g-cizgi" style="stroke-width:3"/>
  <line x1="88" y1="176" x2="236" y2="176" class="g-cizgi" style="stroke-width:3"/>

  <!-- Sol O karakteri (sola asılan) -->
  <g>
    <line x1="56" y1="194" x2="46" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <line x1="72" y1="194" x2="82" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <circle cx="64" cy="172" r="23" class="g-io" style="stroke-width:2.6"/>
    <line x1="55" y1="165" x2="62" y2="168" class="g-cizgi" style="stroke-width:2"/>
    <line x1="73" y1="165" x2="66" y2="168" class="g-cizgi" style="stroke-width:2"/>
    <circle cx="58" cy="171" r="2.2" class="g-uc"/>
    <circle cx="70" cy="171" r="2.2" class="g-uc"/>
    <path d="M 59 180 Q 64 177 69 180" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <!-- Halatı kavrayan el -->
    <circle cx="91" cy="172" r="5" class="g-kutu" style="stroke-width:2"/>
    <text x="64" y="138" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">O</text>
  </g>

  <!-- Sağ O karakteri (sağa asılan) -->
  <g>
    <line x1="252" y1="194" x2="242" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <line x1="268" y1="194" x2="278" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <circle cx="260" cy="172" r="23" class="g-io" style="stroke-width:2.6"/>
    <line x1="251" y1="165" x2="258" y2="168" class="g-cizgi" style="stroke-width:2"/>
    <line x1="269" y1="165" x2="262" y2="168" class="g-cizgi" style="stroke-width:2"/>
    <circle cx="254" cy="171" r="2.2" class="g-uc"/>
    <circle cx="266" cy="171" r="2.2" class="g-uc"/>
    <path d="M 255 180 Q 260 177 265 180" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <!-- Halatı kavrayan el -->
    <circle cx="233" cy="172" r="5" class="g-kutu" style="stroke-width:2"/>
    <text x="260" y="138" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15">O</text>
  </g>

  <!-- Ortadaki C karakteri (sakin, yerinden kıpırdamıyor) -->
  <g>
    <line x1="154" y1="195" x2="152" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <line x1="170" y1="195" x2="172" y2="216" class="g-cizgi" style="stroke-width:2.6"/>
    <circle cx="162" cy="172" r="24" class="g-prog" style="stroke-width:2.6"/>
    <path d="M 152 169 Q 155 165 158 169" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <path d="M 166 169 Q 169 165 172 169" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <path d="M 155 179 Q 162 185 169 179" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="162" y="138" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">C</text>
  </g>

  <text x="162" y="254" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Kuvvetler birbirini sıfırlar</text>
  <text x="162" y="286" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">Net dipol = 0 (Apolar)</text>

  <!-- Sağ sahne: H2O açılı çekiş -->
  <rect x="330" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="478" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">H₂O · Polar</text>
  <text x="478" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Açılı çekiş (104,5°), iptal olmaz</text>

  <!-- Net dipol oku (yukarı O yönünde) -->
  <path d="M 478 118 L 478 80 M 470 90 L 478 80 L 486 90" class="g-seri-d" fill="none" style="stroke-width:2.8"/>
  <text x="546" y="102" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">Net dipol</text>

  <!-- Açılı bağ halatları -->
  <line x1="478" y1="152" x2="404" y2="216" class="g-cizgi" style="stroke-width:3"/>
  <line x1="478" y1="152" x2="552" y2="216" class="g-cizgi" style="stroke-width:3"/>

  <!-- Bağ dipolü yön okları (H'den O'ya doğru) -->
  <path d="M 426 196 L 448 177 M 439 176 L 448 177 L 447 186" class="g-seri-d" fill="none" style="stroke-width:2.2"/>
  <path d="M 530 196 L 508 177 M 517 176 L 508 177 L 509 186" class="g-seri-d" fill="none" style="stroke-width:2.2"/>

  <!-- Açı yayı -->
  <path d="M 454 188 Q 478 202 502 188" class="g-kesik" fill="none" style="stroke-width:2"/>
  <text x="478" y="216" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">104,5°</text>

  <!-- O karakteri (iki H'yi kendine doğru çeken) -->
  <g>
    <circle cx="478" cy="150" r="25" class="g-io" style="stroke-width:2.6"/>
    <circle cx="470" cy="146" r="2.5" class="g-uc"/>
    <circle cx="486" cy="146" r="2.5" class="g-uc"/>
    <path d="M 471 156 Q 478 162 485 156" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="442" y="150" text-anchor="end" class="g-metin g-kalin g-renk-d" font-size="15">O (δ⁻)</text>
  </g>

  <!-- Sol H karakteri -->
  <g>
    <circle cx="402" cy="218" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="396" cy="215" r="2.2" class="g-uc"/>
    <circle cx="408" cy="215" r="2.2" class="g-uc"/>
    <circle cx="402" cy="224" r="2.4" class="g-cizgi" fill="none" style="stroke-width:1.8"/>
    <text x="366" y="223" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>

  <!-- Sağ H karakteri -->
  <g>
    <circle cx="554" cy="218" r="19" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="548" cy="215" r="2.2" class="g-uc"/>
    <circle cx="560" cy="215" r="2.2" class="g-uc"/>
    <circle cx="554" cy="224" r="2.4" class="g-cizgi" fill="none" style="stroke-width:1.8"/>
    <text x="590" y="223" text-anchor="middle" class="g-metin g-kalin" font-size="14">H</text>
  </g>

  <text x="478" y="254" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Çekişler yukarı toplanır</text>
  <text x="478" y="286" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">Net dipol ≠ 0 (Polar)</text>
</g>`,
  },
  {
    kod: "G-H8-10",
    baslik: "Moleküller arası etkileşimlerin gücü",
    aciklama: "Soldan sağa etkileşim gücü artar: F₂ moleküllerindeki London kuvveti parmak ucuyla utangaç bir dokunuş gibidir, CO moleküllerindeki dipol-dipol etkileşimi nazik bir el sıkışma gibidir, NH₃ moleküllerindeki hidrojen bağı ise sımsıkı bir sarılma gibidir.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Kart 1: London (F2) -->
  <rect x="16" y="14" width="192" height="258" rx="16" class="g-yonga" stroke="none"/>
  <text x="112" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="16">London</text>
  <text x="112" y="60" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">F₂ · Apolar</text>

  <!-- Utangaç parmak ucu dokunuşu -->
  <ellipse cx="112" cy="186" rx="74" ry="12" class="g-bolge-a"/>
  <!-- İki uzanan kol -->
  <path d="M 85 152 Q 98 148 109 152" class="g-cizgi" fill="none" style="stroke-width:2.4"/>
  <path d="M 139 152 Q 126 148 115 152" class="g-cizgi" fill="none" style="stroke-width:2.4"/>
  <!-- Temas kıvılcımı -->
  <circle cx="112" cy="152" r="3" class="g-renk-a"/>
  <path d="M 112 138 L 112 143 M 104 142 L 107 146 M 120 142 L 117 146" class="g-seri-a" fill="none" style="stroke-width:1.8"/>

  <!-- Sol F2 karakteri -->
  <circle cx="64" cy="150" r="22" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="58" cy="147" r="2.2" class="g-uc"/>
  <circle cx="68" cy="147" r="2.2" class="g-uc"/>
  <path d="M 60 156 Q 64 159 68 156" class="g-cizgi" fill="none" style="stroke-width:1.8"/>

  <!-- Sağ F2 karakteri -->
  <circle cx="160" cy="150" r="22" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="156" cy="147" r="2.2" class="g-uc"/>
  <circle cx="166" cy="147" r="2.2" class="g-uc"/>
  <path d="M 156 156 Q 160 159 164 156" class="g-cizgi" fill="none" style="stroke-width:1.8"/>

  <text x="112" y="216" text-anchor="middle" class="g-metin" font-size="13.5">Parmak ucuyla</text>
  <text x="112" y="235" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">utangaç dokunuş</text>
  <text x="112" y="259" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">En zayıf</text>

  <!-- Küçüktür işareti 1 -->
  <text x="216" y="156" text-anchor="middle" class="g-metin g-kalin g-soluk" font-size="18">&lt;</text>

  <!-- Kart 2: Dipol-Dipol (CO) -->
  <rect x="224" y="14" width="192" height="258" rx="16" class="g-yonga" stroke="none"/>
  <text x="320" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="16">Dipol–Dipol</text>
  <text x="320" y="60" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">CO · Polar</text>

  <!-- El sıkışma -->
  <ellipse cx="320" cy="186" rx="70" ry="12" class="g-bolge-a"/>
  <text x="278" y="114" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">δ⁺</text>
  <text x="362" y="114" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">δ⁻</text>

  <!-- Sıkışan kollar -->
  <path d="M 299 154 Q 310 162 320 156" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
  <path d="M 341 154 Q 330 162 320 156" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
  <ellipse cx="320" cy="157" rx="7" ry="5" class="g-uyari" style="stroke-width:2"/>

  <!-- Sol CO karakteri -->
  <circle cx="278" cy="150" r="23" class="g-prog" style="stroke-width:2.4"/>
  <circle cx="273" cy="146" r="2.3" class="g-uc"/>
  <circle cx="285" cy="146" r="2.3" class="g-uc"/>
  <path d="M 274 156 Q 279 161 285 156" class="g-cizgi" fill="none" style="stroke-width:2"/>

  <!-- Sağ CO karakteri -->
  <circle cx="362" cy="150" r="23" class="g-prog" style="stroke-width:2.4"/>
  <circle cx="355" cy="146" r="2.3" class="g-uc"/>
  <circle cx="367" cy="146" r="2.3" class="g-uc"/>
  <path d="M 355 156 Q 361 161 366 156" class="g-cizgi" fill="none" style="stroke-width:2"/>

  <text x="320" y="216" text-anchor="middle" class="g-metin" font-size="13.5">Nazik bir</text>
  <text x="320" y="235" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">el sıkışma</text>
  <text x="320" y="259" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="13.5">Orta güçte</text>

  <!-- Küçüktür işareti 2 -->
  <text x="424" y="156" text-anchor="middle" class="g-metin g-kalin g-soluk" font-size="18">&lt;</text>

  <!-- Kart 3: Hidrojen Bağı (NH3) -->
  <rect x="432" y="14" width="192" height="258" rx="16" class="g-yonga" stroke="none"/>
  <text x="528" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="16">Hidrojen Bağı</text>
  <text x="528" y="60" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">NH₃ · N–H···N</text>

  <!-- Sımsıkı sarılma -->
  <ellipse cx="528" cy="186" rx="64" ry="12" class="g-bolge-b"/>
  <!-- Üstte minik kalp -->
  <path d="M 528 112 C 522 104, 513 102, 513 94 C 513 88, 522 86, 528 93 C 534 86, 543 88, 543 94 C 543 102, 534 104, 528 112 Z" class="g-hata" style="stroke-width:2"/>

  <!-- Sol NH3 karakteri -->
  <circle cx="505" cy="152" r="24" class="g-uyari" style="stroke-width:2.5"/>
  <path d="M 496 147 Q 500 142 504 147" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <path d="M 508 147 Q 512 142 516 147" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <path d="M 501 157 Q 506 162 511 157" class="g-cizgi" fill="none" style="stroke-width:2"/>

  <!-- Sağ NH3 karakteri -->
  <circle cx="551" cy="152" r="24" class="g-io" style="stroke-width:2.5"/>
  <path d="M 540 147 Q 544 142 548 147" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <path d="M 552 147 Q 556 142 560 147" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <path d="M 545 157 Q 550 162 555 157" class="g-cizgi" fill="none" style="stroke-width:2"/>

  <!-- Birbirine dolanan kollar -->
  <path d="M 484 158 Q 518 176 558 160" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
  <path d="M 572 158 Q 538 176 498 160" class="g-cizgi" fill="none" style="stroke-width:2.8"/>

  <text x="528" y="216" text-anchor="middle" class="g-metin" font-size="13.5">Sımsıkı</text>
  <text x="528" y="235" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">sarılma</text>
  <text x="528" y="259" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">En güçlü</text>

  <!-- Alt güç sırası özeti -->
  <text x="320" y="300" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Etkileşim gücü soldan sağa artar →</text>
</g>`,
  },
  {
    kod: "G-H11-10",
    baslik: "Brønsted–Lowry asit ve bazı: proton pası",
    aciklama: "Soldaki asit karakteri (HA) elindeki H⁺ topunu fırlatarak proton verir ve geride A⁻ olarak kalır. Sağdaki baz karakteri (B) kollarını açarak H⁺ topunu yakalar ve HB⁺ olur.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="14" width="612" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="320" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">Brønsted–Lowry Asit ve Bazı</text>
  <text x="320" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Asit proton (H⁺) verir, baz proton (H⁺) alır</text>

  <!-- Zemin gölgeleri -->
  <ellipse cx="144" cy="236" rx="54" ry="11" class="g-bolge-b"/>
  <ellipse cx="496" cy="236" rx="54" ry="11" class="g-bolge-a"/>

  <!-- H+ uçuş yayı -->
  <path d="M 192 152 Q 320 78 442 150" class="g-kesik" fill="none" style="stroke-width:2.6"/>
  <path d="M 432 138 L 444 151 L 427 152" class="g-seri-d" fill="none" style="stroke-width:2.6"/>

  <!-- Havada uçan H+ topu -->
  <g>
    <path d="M 278 122 L 290 116 M 274 112 L 288 109" class="g-seri-c" fill="none" style="stroke-width:2"/>
    <circle cx="320" cy="112" r="24" class="g-uyari" style="stroke-width:2.6"/>
    <text x="320" y="118" text-anchor="middle" class="g-metin g-kalin" font-size="16">H⁺</text>
    <text x="320" y="158" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14">Proton pası</text>
  </g>

  <!-- Sol karakter: ASİT (fırlatan) -->
  <g>
    <text x="144" y="116" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="15.5">ASİT</text>
    <!-- Bacaklar -->
    <line x1="132" y1="208" x2="118" y2="234" class="g-cizgi" style="stroke-width:2.8"/>
    <line x1="156" y1="208" x2="174" y2="234" class="g-cizgi" style="stroke-width:2.8"/>
    <!-- Denge kolu ve fırlatan kol -->
    <path d="M 114 178 Q 96 184 88 172" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
    <path d="M 174 174 Q 190 162 198 144" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
    <!-- Gövde -->
    <circle cx="144" cy="178" r="32" class="g-io" style="stroke-width:2.6"/>
    <circle cx="137" cy="172" r="2.8" class="g-uc"/>
    <circle cx="155" cy="172" r="2.8" class="g-uc"/>
    <path d="M 138 186 Q 146 193 156 185" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="144" y="264" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">HA → A⁻</text>
    <text x="144" y="286" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Protonu fırlatır</text>
  </g>

  <!-- Sağ karakter: BAZ (yakalayan) -->
  <g>
    <text x="496" y="116" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15.5">BAZ</text>
    <!-- Bacaklar -->
    <line x1="484" y1="208" x2="472" y2="234" class="g-cizgi" style="stroke-width:2.8"/>
    <line x1="508" y1="208" x2="522" y2="234" class="g-cizgi" style="stroke-width:2.8"/>
    <!-- Yakalamaya açık iki kol -->
    <path d="M 466 172 Q 450 158 446 142" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
    <path d="M 470 186 Q 450 180 442 164" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
    <!-- Gövde -->
    <circle cx="496" cy="178" r="32" class="g-prog" style="stroke-width:2.6"/>
    <circle cx="485" cy="172" r="2.8" class="g-uc"/>
    <circle cx="503" cy="172" r="2.8" class="g-uc"/>
    <path d="M 484 185 Q 494 194 504 185" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="496" y="264" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">B → HB⁺</text>
    <text x="496" y="286" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Protonu yakalar</text>
  </g>
</g>`,
  },
  {
    kod: "G-H11-11",
    baslik: "Sert ve yumuşak asitler: bilyeden jöleye",
    aciklama: "2A grubunda yukarıdan aşağıya (Be²⁺'den Ba²⁺'ye) iyon çapı büyüdükçe elektron bulutu daha kolay şekil değiştirir. Be²⁺ küçük ve sert bir bilye gibiyken, Ba²⁺ büyüktür ve ötekilere göre daha yumuşak bir jöle gibidir; genel sınıflamada yine sert asit sayılır.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="14" width="612" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="320" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">Sert ve Yumuşak Asitler</text>
  <text x="320" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İyon büyüdükçe elektron bulutu kolayca ezilir (yumuşar)</text>

  <!-- Zemin çizgisi -->
  <line x1="40" y1="212" x2="600" y2="212" class="g-kesik" style="stroke-width:1.8"/>

  <!-- 1. Be2+ (küçük, parlak, sert bilye + gözlüklü sert yüz) -->
  <g>
    <text x="78" y="144" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="13.5">Sert bilye</text>
    <!-- Parıltı -->
    <path d="M 54 170 L 60 170 M 57 167 L 57 173" class="g-seri-a" fill="none" style="stroke-width:2"/>
    <circle cx="78" cy="194" r="17" class="g-prog" style="stroke-width:2.6"/>
    <!-- Gözlük -->
    <rect x="67" y="187" width="9" height="7" rx="2" class="g-kutu" style="stroke-width:1.8"/>
    <rect x="80" y="187" width="9" height="7" rx="2" class="g-kutu" style="stroke-width:1.8"/>
    <line x1="76" y1="190" x2="80" y2="190" class="g-cizgi" style="stroke-width:1.8"/>
    <line x1="73" y1="201" x2="83" y2="201" class="g-cizgi" style="stroke-width:2"/>
    <text x="78" y="236" text-anchor="middle" class="g-metin g-kalin" font-size="15">Be²⁺</text>
  </g>

  <!-- 2. Mg2+ -->
  <g>
    <circle cx="170" cy="189" r="22" class="g-prog" style="stroke-width:2.4"/>
    <path d="M 157 176 Q 162 172 168 173" class="g-cizgi" fill="none" style="stroke-width:1.8"/>
    <circle cx="163" cy="187" r="2.2" class="g-uc"/>
    <circle cx="177" cy="187" r="2.2" class="g-uc"/>
    <line x1="164" y1="197" x2="176" y2="197" class="g-cizgi" style="stroke-width:2"/>
    <text x="170" y="236" text-anchor="middle" class="g-metin g-kalin" font-size="15">Mg²⁺</text>
  </g>

  <!-- 3. Ca2+ -->
  <g>
    <circle cx="278" cy="183" r="28" class="g-dolu" style="stroke-width:2.4"/>
    <circle cx="269" cy="180" r="2.5" class="g-uc"/>
    <circle cx="287" cy="180" r="2.5" class="g-uc"/>
    <path d="M 271 192 Q 278 197 285 192" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="278" y="236" text-anchor="middle" class="g-metin g-kalin" font-size="15">Ca²⁺</text>
  </g>

  <!-- 4. Sr2+ (hafif yayvanlaşmış) -->
  <g>
    <path d="M 372 211 C 366 196, 370 156, 404 152 C 438 156, 442 196, 436 211 Z" class="g-uyari" style="stroke-width:2.5"/>
    <circle cx="394" cy="180" r="2.6" class="g-uc"/>
    <circle cx="414" cy="180" r="2.6" class="g-uc"/>
    <path d="M 396 193 Q 404 199 412 193" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <text x="404" y="236" text-anchor="middle" class="g-metin g-kalin" font-size="15">Sr²⁺</text>
  </g>

  <!-- 5. Ba2+ (iri, sallanan şirin jöle) -->
  <g>
    <text x="540" y="108" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">Daha yumuşak</text>
    <!-- Sallanma yayları -->
    <path d="M 484 156 Q 476 170 482 184" class="g-seri-d" fill="none" style="stroke-width:2"/>
    <path d="M 596 156 Q 604 170 598 184" class="g-seri-d" fill="none" style="stroke-width:2"/>
    <!-- Jöle gövdesi -->
    <path d="M 494 211 C 484 196, 492 162, 504 142 C 514 126, 566 126, 576 142 C 588 162, 596 196, 586 211 Z" class="g-io" style="stroke-width:2.6"/>
    <!-- Jöle parlama çizgisi -->
    <path d="M 514 144 Q 526 136 544 138" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <!-- Şirin yumuşak yüz -->
    <path d="M 522 170 Q 527 164 532 170" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <path d="M 548 170 Q 553 164 558 170" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
    <path d="M 530 184 Q 540 194 550 184" class="g-cizgi" fill="none" style="stroke-width:2.4"/>
    <text x="540" y="236" text-anchor="middle" class="g-metin g-kalin" font-size="15">Ba²⁺</text>
  </g>

  <!-- Alt yön oku -->
  <path d="M 62 264 L 578 264 M 566 256 L 578 264 L 566 272" class="g-seri-d" fill="none" style="stroke-width:2.6"/>
  <text x="320" y="292" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">Çap ve yumuşaklık artar →</text>
</g>`,
  },
  {
    kod: "G-H14-10",
    baslik: "Balonjoje ile çözelti hazırlamanın üç adımı",
    aciklama: "Molar çözelti hazırlarken önce katı madde terazide tartılır, sonra balonjojede az miktarda suda çözülür, son olarak hacim çizgisine (menisküs) kadar su eklenir. Doğrudan 4 L suyun üzerine katı eklemek yanlıştır çünkü toplam hacim 4 L'yi aşar.",
    en: 640,
    boy: 350,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Adım 1: Tart -->
  <rect x="14" y="14" width="192" height="222" rx="16" class="g-yonga" stroke="none"/>
  <circle cx="40" cy="40" r="14" class="g-prog" style="stroke-width:2.2"/>
  <text x="40" y="45" text-anchor="middle" class="g-metin g-kalin" font-size="14">1</text>
  <text x="64" y="45" text-anchor="start" class="g-metin g-kalin" font-size="16">Tart</text>

  <!-- Dijital terazi -->
  <rect x="52" y="144" width="116" height="42" rx="8" class="g-kutu" style="stroke-width:2.4"/>
  <rect x="74" y="154" width="72" height="22" rx="4" class="g-dolu" style="stroke-width:1.8"/>
  <text x="110" y="170" text-anchor="middle" class="g-metin g-kalin" font-size="13.5">5,0 g</text>
  <!-- Terazi kefesi ve katı tepeciği -->
  <line x1="110" y1="134" x2="110" y2="144" class="g-cizgi" style="stroke-width:3"/>
  <path d="M 70 128 Q 110 138 150 128" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
  <path d="M 84 129 Q 110 92 136 129 Z" class="g-uyari" style="stroke-width:2.4"/>
  <circle cx="104" cy="117" r="2" class="g-uc"/>
  <circle cx="116" cy="117" r="2" class="g-uc"/>
  <path d="M 106 123 Q 110 126 114 123" class="g-cizgi" fill="none" style="stroke-width:1.8"/>
  <text x="110" y="214" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Katıyı terazide tart</text>

  <!-- Adım oku 1->2 -->
  <path d="M 208 126 L 220 126 M 215 120 L 221 126 L 215 132" class="g-cizgi" fill="none" style="stroke-width:2.4"/>

  <!-- Adım 2: Az suda çöz -->
  <rect x="224" y="14" width="192" height="222" rx="16" class="g-yonga" stroke="none"/>
  <circle cx="250" cy="40" r="14" class="g-prog" style="stroke-width:2.2"/>
  <text x="250" y="45" text-anchor="middle" class="g-metin g-kalin" font-size="14">2</text>
  <text x="274" y="45" text-anchor="start" class="g-metin g-kalin" font-size="15.5">Az suda çöz</text>

  <!-- Balonjoje (az suyla çalkalanıyor) -->
  <!-- Çalkalama yayları -->
  <path d="M 274 146 Q 266 158 274 170" class="g-seri-a" fill="none" style="stroke-width:2"/>
  <path d="M 366 146 Q 374 158 366 170" class="g-seri-a" fill="none" style="stroke-width:2"/>
  <!-- Sıvı (dipte az su) -->
  <path d="M 290 162 Q 306 156 320 162 Q 334 168 350 162 C 354 178, 344 188, 320 188 C 296 188, 286 178, 290 162 Z" class="g-bolge-a"/>
  <!-- Balonjoje gövdesi -->
  <path d="M 310 74 L 310 122 C 284 134, 282 188, 320 188 C 358 188, 356 134, 330 122 L 330 74 Z" fill="none" class="g-cizgi" style="stroke-width:2.6"/>
  <line x1="306" y1="74" x2="334" y2="74" class="g-cizgi" style="stroke-width:2.8"/>
  <!-- Hacim çizgisi -->
  <line x1="307" y1="100" x2="333" y2="100" class="g-seri-d" style="stroke-width:2"/>
  <!-- Mutlu balonjoje yüzü -->
  <circle cx="313" cy="150" r="2.2" class="g-uc"/>
  <circle cx="327" cy="150" r="2.2" class="g-uc"/>
  <path d="M 315 158 Q 320 162 325 158" class="g-cizgi" fill="none" style="stroke-width:1.8"/>
  <text x="320" y="214" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Az suyla çalkala</text>

  <!-- Adım oku 2->3 -->
  <path d="M 418 126 L 430 126 M 425 120 L 431 126 L 425 132" class="g-cizgi" fill="none" style="stroke-width:2.4"/>

  <!-- Adım 3: Çizgiye tamamla -->
  <rect x="434" y="14" width="192" height="222" rx="16" class="g-yonga" stroke="none"/>
  <circle cx="460" cy="40" r="14" class="g-prog" style="stroke-width:2.2"/>
  <text x="460" y="45" text-anchor="middle" class="g-metin g-kalin" font-size="14">3</text>
  <text x="482" y="45" text-anchor="start" class="g-metin g-kalin" font-size="14.5">Çizgiye tamamla</text>

  <!-- Su damlası -->
  <path d="M 512 66 C 512 66, 518 75, 512 79 C 506 75, 512 66, 512 66 Z" class="g-prog" style="stroke-width:1.8"/>
  <!-- Dolu sıvı (menisküse kadar) -->
  <path d="M 502 104 Q 512 109 522 104 L 522 126 C 546 138, 548 188, 512 188 C 476 188, 478 138, 502 126 Z" class="g-bolge-a"/>
  <!-- Balonjoje gövdesi -->
  <path d="M 502 82 L 502 126 C 476 138, 474 188, 512 188 C 550 188, 548 138, 522 126 L 522 82 Z" fill="none" class="g-cizgi" style="stroke-width:2.6"/>
  <line x1="498" y1="82" x2="526" y2="82" class="g-cizgi" style="stroke-width:2.8"/>
  <!-- Menisküs çizgisi ve etiketi -->
  <line x1="498" y1="106" x2="532" y2="106" class="g-seri-d" style="stroke-width:2.4"/>
  <text x="574" y="111" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="13.5">Çizgi</text>
  <text x="530" y="214" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Menisküse kadar su</text>

  <!-- Alt Yanlış! uyarı kutusu -->
  <rect x="14" y="248" width="612" height="88" rx="16" class="g-hata" style="stroke-width:2.4"/>
  <!-- Üstü çarpılı küçük beher ikonu -->
  <g>
    <rect x="40" y="266" width="52" height="54" rx="6" class="g-kutu" style="stroke-width:2.2"/>
    <rect x="42" y="282" width="48" height="36" rx="4" class="g-bolge-a"/>
    <text x="66" y="305" text-anchor="middle" class="g-metin g-kalin" font-size="13">4 L</text>
    <!-- Üstüne dökülen katı noktaları -->
    <circle cx="60" cy="260" r="3" class="g-uyari"/>
    <circle cx="70" cy="257" r="3" class="g-uyari"/>
    <!-- Büyük çarpı -->
    <line x1="34" y1="260" x2="98" y2="324" class="g-seri-d" style="stroke-width:3.4"/>
    <line x1="98" y1="260" x2="34" y2="324" class="g-seri-d" style="stroke-width:3.4"/>
  </g>
  <text x="122" y="282" text-anchor="start" class="g-metin g-kalin g-renk-d" font-size="15.5">Yanlış! 4 L suyun üstüne katı ekleme</text>
  <text x="122" y="308" text-anchor="start" class="g-metin" font-size="13.5">Toplam hacim 4 L’yi aşar; son hacmi balonjoje çizgisi belirler.</text>
</g>`,
  },
  {
    kod: "G-H17-10",
    baslik: "Dişlilik: tek dişli ligandlar ve çift dişli yengeç (en)",
    aciklama: "Solda NH₃ ve Cl⁻ gibi tek dişli ligandlar merkez metal iyonunu (M) tek kıskaçla tek noktadan tutar. Sağda etilendiamin (en) iki kıskaçlı bir yengeç gibi metal iyonunu iki noktadan birden kavrayarak daha kararlı şelat halkası kurar.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sol sahne: Tek dişli ligandlar -->
  <rect x="14" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="162" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="16.5">Tek Dişli Ligandlar</text>
  <text x="162" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Metali tek yerden tutar</text>

  <!-- Merkez metal M -->
  <circle cx="162" cy="172" r="27" class="g-uyari" style="stroke-width:2.6"/>
  <circle cx="154" cy="168" r="2.5" class="g-uc"/>
  <circle cx="170" cy="168" r="2.5" class="g-uc"/>
  <path d="M 156 179 Q 162 184 168 179" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <text x="162" y="134" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">M</text>

  <!-- Sol tek kıskaçlı canlı: NH3 -->
  <g>
    <!-- Tek kol ve kıskaç -->
    <line x1="88" y1="172" x2="124" y2="172" class="g-cizgi" style="stroke-width:3"/>
    <path d="M 134 162 Q 120 172 134 182" class="g-cizgi" fill="none" style="stroke-width:3"/>
    <circle cx="66" cy="172" r="22" class="g-prog" style="stroke-width:2.4"/>
    <circle cx="60" cy="168" r="2.2" class="g-uc"/>
    <circle cx="72" cy="168" r="2.2" class="g-uc"/>
    <path d="M 61 178 Q 66 182 71 178" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <text x="66" y="218" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="15">NH₃</text>
  </g>

  <!-- Sağ tek kıskaçlı canlı: Cl- -->
  <g>
    <!-- Tek kol ve kıskaç -->
    <line x1="236" y1="172" x2="200" y2="172" class="g-cizgi" style="stroke-width:3"/>
    <path d="M 190 162 Q 204 172 190 182" class="g-cizgi" fill="none" style="stroke-width:3"/>
    <circle cx="258" cy="172" r="22" class="g-kutu" style="stroke-width:2.4"/>
    <circle cx="252" cy="168" r="2.2" class="g-uc"/>
    <circle cx="264" cy="168" r="2.2" class="g-uc"/>
    <path d="M 253 178 Q 258 182 263 178" class="g-cizgi" fill="none" style="stroke-width:2"/>
    <text x="258" y="218" text-anchor="middle" class="g-metin g-kalin" font-size="15">Cl⁻</text>
  </g>

  <text x="162" y="284" text-anchor="middle" class="g-metin g-kalin" font-size="14">1 kıskaç · 1 bağ</text>

  <!-- Sağ sahne: Çift dişli yengeç (en) -->
  <rect x="330" y="14" width="296" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="478" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="16.5">Çift Dişli Ligand (en)</text>
  <text x="478" y="62" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İki kıskaçla birden sıkıca kavrar</text>

  <!-- Yengeç kolları (iki yandan yukarı uzanan) -->
  <path d="M 442 208 Q 416 184 440 148" class="g-seri-d" fill="none" style="stroke-width:3.6"/>
  <path d="M 514 208 Q 540 184 516 148" class="g-seri-d" fill="none" style="stroke-width:3.6"/>
  <!-- Sol ve sağ yengeç kıskaçları -->
  <path d="M 448 134 Q 434 146 448 158" class="g-seri-d" fill="none" style="stroke-width:3.6"/>
  <path d="M 508 134 Q 522 146 508 158" class="g-seri-d" fill="none" style="stroke-width:3.6"/>

  <!-- Donor N etiketleri -->
  <text x="406" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">N</text>
  <text x="550" y="148" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">N</text>

  <!-- Kavranan metal M -->
  <circle cx="478" cy="144" r="25" class="g-uyari" style="stroke-width:2.6"/>
  <circle cx="470" cy="140" r="2.4" class="g-uc"/>
  <circle cx="486" cy="140" r="2.4" class="g-uc"/>
  <path d="M 472 150 Q 478 156 484 150" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <text x="478" y="108" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">M</text>

  <!-- Neşeli yengeç gövdesi -->
  <g>
    <!-- Yengeç bacakları -->
    <path d="M 436 218 L 418 226 M 438 228 L 422 238 M 520 218 L 538 226 M 518 228 L 534 238" class="g-seri-d" fill="none" style="stroke-width:2.4"/>
    <ellipse cx="478" cy="218" rx="44" ry="25" class="g-io" style="stroke-width:2.6"/>
    <circle cx="466" cy="213" r="2.8" class="g-uc"/>
    <circle cx="490" cy="213" r="2.8" class="g-uc"/>
    <path d="M 468 224 Q 478 232 488 224" class="g-cizgi" fill="none" style="stroke-width:2.2"/>
  </g>

  <text x="478" y="264" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">en (etilendiamin)</text>
  <text x="478" y="286" text-anchor="middle" class="g-metin g-kalin" font-size="14">2 kıskaç · Şelat etkisi</text>
</g>`,
  },
  {
    kod: "G-H17-11",
    baslik: "Üç kompleks geometrisi: kare düzlem, dörtyüzlü, oktahedral",
    aciklama: "Üç yaygın koordinasyon geometrisi: [Ni(CN)₄]²⁻ kare düzlem (4 CN⁻, dsp²), [Zn(NH₃)₄]²⁺ dörtyüzlü (4 NH₃, sp³) ve [Co(NH₃)₆]³⁺ oktahedral (6 NH₃, d²sp³).",
    en: 640,
    boy: 340,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- Sütun 1: Kare Düzlem [Ni(CN)4]2- -->
  <rect x="14" y="14" width="194" height="312" rx="16" class="g-yonga" stroke="none"/>
  <text x="111" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">Kare Düzlem</text>
  <text x="111" y="62" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">[Ni(CN)₄]²⁻</text>

  <!-- Kare düzlem tablası -->
  <polygon points="62,138 160,138 170,198 52,198" class="g-bolge-a"/>
  <polygon points="62,138 160,138 170,198 52,198" class="g-kesik" fill="none" style="stroke-width:1.8"/>

  <!-- 4 bağ -->
  <line x1="111" y1="168" x2="62" y2="138" class="g-cizgi" style="stroke-width:3"/>
  <line x1="111" y1="168" x2="160" y2="138" class="g-cizgi" style="stroke-width:3"/>
  <line x1="111" y1="168" x2="52" y2="198" class="g-cizgi" style="stroke-width:3"/>
  <line x1="111" y1="168" x2="170" y2="198" class="g-cizgi" style="stroke-width:3"/>

  <!-- 4 adet CN- ligand topu -->
  <circle cx="62" cy="138" r="15" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="160" cy="138" r="15" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="52" cy="198" r="15" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="170" cy="198" r="15" class="g-kutu" style="stroke-width:2.4"/>

  <!-- Merkez Ni topu -->
  <circle cx="111" cy="168" r="21" class="g-prog" style="stroke-width:2.6"/>
  <text x="111" y="173" text-anchor="middle" class="g-metin g-kalin" font-size="15">Ni</text>

  <text x="111" y="254" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">4 adet CN⁻</text>
  <text x="111" y="280" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">dsp²</text>
  <text x="111" y="304" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Düz kare · 90°</text>

  <!-- Sütun 2: Dörtyüzlü [Zn(NH3)4]2+ -->
  <rect x="223" y="14" width="194" height="312" rx="16" class="g-yonga" stroke="none"/>
  <text x="320" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">Dörtyüzlü</text>
  <text x="320" y="62" text-anchor="middle" class="g-metin g-kalin g-renk-b" font-size="14.5">[Zn(NH₃)₄]²⁺</text>

  <!-- Tetrahedral gölge ve kenarlar -->
  <polygon points="320,104 264,196 320,214 376,196" class="g-bolge-a"/>
  <path d="M 320 104 L 264 196 L 376 196 Z M 264 196 L 320 214 L 376 196" class="g-kesik" fill="none" style="stroke-width:1.6"/>

  <!-- 4 bağ -->
  <line x1="320" y1="166" x2="320" y2="104" class="g-cizgi" style="stroke-width:3"/>
  <line x1="320" y1="166" x2="264" y2="196" class="g-cizgi" style="stroke-width:3"/>
  <line x1="320" y1="166" x2="376" y2="196" class="g-cizgi" style="stroke-width:3"/>
  <line x1="320" y1="166" x2="320" y2="214" class="g-cizgi" style="stroke-width:3.6"/>

  <!-- 4 adet NH3 ligand topu -->
  <circle cx="320" cy="104" r="15" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="264" cy="196" r="15" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="376" cy="196" r="15" class="g-kutu" style="stroke-width:2.4"/>

  <!-- Merkez Zn topu -->
  <circle cx="320" cy="166" r="21" class="g-uyari" style="stroke-width:2.6"/>
  <text x="320" y="171" text-anchor="middle" class="g-metin g-kalin" font-size="15">Zn</text>

  <!-- Öndeki 4. NH3 topu -->
  <circle cx="320" cy="214" r="15" class="g-kutu" style="stroke-width:2.4"/>

  <text x="320" y="254" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">4 adet NH₃</text>
  <text x="320" y="280" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">sp³</text>
  <text x="320" y="304" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Üç ayak · 109,5°</text>

  <!-- Sütun 3: Oktahedral [Co(NH3)6]3+ -->
  <rect x="432" y="14" width="194" height="312" rx="16" class="g-yonga" stroke="none"/>
  <text x="529" y="40" text-anchor="middle" class="g-metin g-kalin" font-size="15.5">Oktahedral</text>
  <text x="529" y="62" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="14.5">[Co(NH₃)₆]³⁺</text>

  <!-- Ekvator düzlemi -->
  <polygon points="480,145 578,145 588,185 470,185" class="g-bolge-b"/>
  <polygon points="480,145 578,145 588,185 470,185" class="g-kesik" fill="none" style="stroke-width:1.6"/>

  <!-- Arka ekvator bağları ve topları (1, 2) -->
  <line x1="529" y1="163" x2="480" y2="145" class="g-cizgi" style="stroke-width:2.6"/>
  <line x1="529" y1="163" x2="578" y2="145" class="g-cizgi" style="stroke-width:2.6"/>
  <circle cx="480" cy="145" r="14" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="578" cy="145" r="14" class="g-kutu" style="stroke-width:2.2"/>

  <!-- Üst ve alt eksen bağları ve topları (3, 4) -->
  <line x1="529" y1="163" x2="529" y2="100" class="g-cizgi" style="stroke-width:3"/>
  <line x1="529" y1="163" x2="529" y2="226" class="g-cizgi" style="stroke-width:3"/>
  <circle cx="529" cy="100" r="14" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="529" cy="226" r="14" class="g-kutu" style="stroke-width:2.4"/>

  <!-- Ön ekvator bağları (5, 6) -->
  <line x1="529" y1="163" x2="470" y2="185" class="g-cizgi" style="stroke-width:3"/>
  <line x1="529" y1="163" x2="588" y2="185" class="g-cizgi" style="stroke-width:3"/>

  <!-- Merkez Co topu (bağ uçlarının üstünde temiz görünür) -->
  <circle cx="529" cy="163" r="20" class="g-io" style="stroke-width:2.6"/>
  <text x="529" y="168" text-anchor="middle" class="g-metin g-kalin" font-size="15">Co</text>

  <!-- Ön ekvator topları (5, 6) -->
  <circle cx="470" cy="185" r="14" class="g-kutu" style="stroke-width:2.4"/>
  <circle cx="588" cy="185" r="14" class="g-kutu" style="stroke-width:2.4"/>

  <text x="529" y="258" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">6 adet NH₃</text>
  <text x="529" y="282" text-anchor="middle" class="g-metin g-kalin" font-size="14.5">d²sp³</text>
  <text x="529" y="306" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Üst, alt + 4 yan · 90°</text>
</g>`,
  },
  {
    kod: "G-H18-10",
    baslik: "Hidrokarbon mahallesi: alkan, alken, alkin ve benzen",
    aciklama: "Dört hidrokarbon ailesi: alkanlar tek elle (tek bağ), alkenler iki elle (ikili bağ), alkinler üç yerden (üçlü bağ) tutuşur; benzende ise altı karbon el ele halka dansı yapar.",
    en: 640,
    boy: 360,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <!-- 1. Sol üst: Alkan -->
  <rect x="14" y="14" width="298" height="160" rx="16" class="g-yonga" stroke="none"/>
  <text x="30" y="40" text-anchor="start" class="g-metin g-kalin" font-size="16">Alkan</text>
  <text x="296" y="40" text-anchor="end" class="g-metin g-kalin g-renk-a" font-size="14.5">CₙH₂ₙ₊₂</text>

  <!-- Tek el tutuşan iki C -->
  <line x1="134" y1="100" x2="192" y2="100" class="g-cizgi" style="stroke-width:3.4"/>
  <circle cx="163" cy="100" r="5" class="g-kutu" style="stroke-width:2"/>
  <circle cx="112" cy="98" r="23" class="g-prog" style="stroke-width:2.5"/>
  <circle cx="106" cy="94" r="2.2" class="g-uc"/>
  <circle cx="118" cy="94" r="2.2" class="g-uc"/>
  <path d="M 107 104 Q 112 108 117 104" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <circle cx="214" cy="98" r="23" class="g-prog" style="stroke-width:2.5"/>
  <circle cx="208" cy="94" r="2.2" class="g-uc"/>
  <circle cx="220" cy="94" r="2.2" class="g-uc"/>
  <path d="M 209 104 Q 214 108 219 104" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <text x="72" y="103" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="254" y="103" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="163" y="156" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Tek bağ (C–C) · Tek elle tutuşur</text>

  <!-- 2. Sağ üst: Alken -->
  <rect x="328" y="14" width="298" height="160" rx="16" class="g-yonga" stroke="none"/>
  <text x="344" y="40" text-anchor="start" class="g-metin g-kalin" font-size="16">Alken</text>
  <text x="610" y="40" text-anchor="end" class="g-metin g-kalin g-renk-b" font-size="14.5">CₙH₂ₙ</text>

  <!-- İki elle tutuşan iki C -->
  <line x1="454" y1="91" x2="500" y2="91" class="g-cizgi" style="stroke-width:3.4"/>
  <line x1="454" y1="107" x2="500" y2="107" class="g-cizgi" style="stroke-width:3.4"/>
  <circle cx="432" cy="98" r="23" class="g-uyari" style="stroke-width:2.5"/>
  <circle cx="426" cy="94" r="2.2" class="g-uc"/>
  <circle cx="438" cy="94" r="2.2" class="g-uc"/>
  <path d="M 427 104 Q 432 108 437 104" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <circle cx="522" cy="98" r="23" class="g-uyari" style="stroke-width:2.5"/>
  <circle cx="516" cy="94" r="2.2" class="g-uc"/>
  <circle cx="528" cy="94" r="2.2" class="g-uc"/>
  <path d="M 517 104 Q 522 108 527 104" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <text x="392" y="103" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="562" y="103" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="477" y="156" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">İkili bağ (C=C) · İki elle tutuşur</text>

  <!-- 3. Sol alt: Alkin -->
  <rect x="14" y="186" width="298" height="160" rx="16" class="g-yonga" stroke="none"/>
  <text x="30" y="212" text-anchor="start" class="g-metin g-kalin" font-size="16">Alkin</text>
  <text x="296" y="212" text-anchor="end" class="g-metin g-kalin g-renk-d" font-size="14.5">CₙH₂ₙ₋₂</text>

  <!-- Üç yerden kenetlenen iki C -->
  <line x1="144" y1="257" x2="182" y2="257" class="g-cizgi" style="stroke-width:3.2"/>
  <line x1="144" y1="270" x2="182" y2="270" class="g-cizgi" style="stroke-width:3.2"/>
  <line x1="144" y1="283" x2="182" y2="283" class="g-cizgi" style="stroke-width:3.2"/>
  <circle cx="122" cy="270" r="23" class="g-io" style="stroke-width:2.5"/>
  <circle cx="116" cy="266" r="2.2" class="g-uc"/>
  <circle cx="128" cy="266" r="2.2" class="g-uc"/>
  <path d="M 117 276 Q 122 281 127 276" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <circle cx="204" cy="270" r="23" class="g-io" style="stroke-width:2.5"/>
  <circle cx="198" cy="266" r="2.2" class="g-uc"/>
  <circle cx="210" cy="266" r="2.2" class="g-uc"/>
  <path d="M 199 276 Q 204 281 209 276" class="g-cizgi" fill="none" style="stroke-width:2"/>
  <text x="82" y="275" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="244" y="275" text-anchor="middle" class="g-metin g-kalin" font-size="14">C</text>
  <text x="163" y="328" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Üçlü bağ (C≡C) · Üç yerden kenetlenir</text>

  <!-- 4. Sağ alt: Benzen -->
  <rect x="328" y="186" width="298" height="160" rx="16" class="g-yonga" stroke="none"/>
  <text x="344" y="212" text-anchor="start" class="g-metin g-kalin" font-size="16">Benzen</text>
  <text x="610" y="212" text-anchor="end" class="g-metin g-kalin g-renk-c" font-size="14.5">C₆H₆</text>

  <!-- Altı C el ele halka dansı -->
  <polygon points="477,230 508,248 508,284 477,302 446,284 446,248" class="g-bolge-a"/>
  <polygon points="477,230 508,248 508,284 477,302 446,284 446,248" class="g-cizgi" fill="none" style="stroke-width:2.8"/>
  <!-- Ortadaki rezonans halkası -->
  <circle cx="477" cy="266" r="18" class="g-seri-c" fill="none" style="stroke-width:2.4"/>
  <!-- 6 küçük şirin C karakteri -->
  <circle cx="477" cy="230" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="474" cy="229" r="1.4" class="g-uc"/>
  <circle cx="480" cy="229" r="1.4" class="g-uc"/>
  <circle cx="508" cy="248" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="505" cy="247" r="1.4" class="g-uc"/>
  <circle cx="511" cy="247" r="1.4" class="g-uc"/>
  <circle cx="508" cy="284" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="505" cy="283" r="1.4" class="g-uc"/>
  <circle cx="511" cy="283" r="1.4" class="g-uc"/>
  <circle cx="477" cy="302" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="474" cy="301" r="1.4" class="g-uc"/>
  <circle cx="480" cy="301" r="1.4" class="g-uc"/>
  <circle cx="446" cy="284" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="443" cy="283" r="1.4" class="g-uc"/>
  <circle cx="449" cy="283" r="1.4" class="g-uc"/>
  <circle cx="446" cy="248" r="10.5" class="g-kutu" style="stroke-width:2.2"/>
  <circle cx="443" cy="247" r="1.4" class="g-uc"/>
  <circle cx="449" cy="247" r="1.4" class="g-uc"/>

  <text x="477" y="332" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Halka dansı · Rezonans halkası</text>
</g>`,
  },
  {
    kod: "G-H18-11",
    baslik: "Esterler meyve kokar (R–COO–R′)",
    aciklama: "Elma, muz, çilek, armut ve üzüm gibi meyvelerin hoş kokuları ester (R–COO–R′) bileşiklerinden kaynaklanır.",
    en: 640,
    boy: 320,
    icerik: `<g stroke-linecap="round" stroke-linejoin="round">
  <rect x="14" y="14" width="612" height="292" rx="18" class="g-yonga" stroke="none"/>
  <text x="320" y="42" text-anchor="middle" class="g-metin g-kalin" font-size="17">Esterler Meyve Kokar</text>

  <!-- Sepetten yükselen kıvrımlı koku çizgileri -->
  <path d="M 134 124 Q 124 106 138 92 Q 150 78 140 66" class="g-seri-b" fill="none" style="stroke-width:2.4"/>
  <path d="M 188 118 Q 176 98 192 84 Q 206 72 196 58" class="g-seri-d" fill="none" style="stroke-width:2.4"/>
  <path d="M 244 124 Q 236 106 250 92 Q 262 80 254 66" class="g-seri-a" fill="none" style="stroke-width:2.4"/>
  <!-- Ester kutusuna süzülen koku yayı -->
  <path d="M 278 116 Q 314 104 342 122" class="g-kesik" fill="none" style="stroke-width:2.2"/>
  <circle cx="164" cy="78" r="3" class="g-renk-b"/>
  <circle cx="224" cy="72" r="3" class="g-renk-d"/>

  <!-- Sepet gölgesi -->
  <ellipse cx="190" cy="258" rx="92" ry="12" class="g-bolge-b"/>

  <!-- Meyveler (sepetin içine oturan) -->
  <!-- Mor üzüm salkımı (sol) -->
  <g>
    <circle cx="106" cy="176" r="11" fill="#8b5cf6" stroke="#4c1d95" style="stroke-width:2"/>
    <circle cx="122" cy="172" r="11" fill="#8b5cf6" stroke="#4c1d95" style="stroke-width:2"/>
    <circle cx="114" cy="160" r="11" fill="#9f7aea" stroke="#4c1d95" style="stroke-width:2"/>
  </g>

  <!-- Sarı muz (sol-orta) -->
  <path d="M 118 184 C 110 156, 126 128, 152 122 C 142 140, 144 162, 162 180 Z" fill="#f6c945" stroke="#8a6200" style="stroke-width:2.4"/>

  <!-- Yeşil armut (sağ arka) -->
  <g>
    <path d="M 250 132 C 258 132, 266 146, 270 162 C 276 178, 264 190, 248 190 C 232 190, 224 176, 232 160 C 238 148, 242 132, 250 132 Z" fill="#7ec850" stroke="#2d6a1f" style="stroke-width:2.4"/>
    <path d="M 250 132 L 254 120" stroke="#6b4226" fill="none" style="stroke-width:2.4"/>
    <path d="M 254 124 Q 266 118 268 128 Q 258 132 254 124 Z" fill="#4ea83b" stroke="#2d6a1f" style="stroke-width:1.8"/>
  </g>

  <!-- Kırmızı elma (ön-orta, şirin gülümseyen) -->
  <g>
    <path d="M 176 144 C 154 138, 142 158, 146 176 C 150 192, 166 196, 176 192 C 186 196, 202 192, 206 176 C 210 158, 198 138, 176 144 Z" fill="#e64949" stroke="#7c1d1d" style="stroke-width:2.4"/>
    <path d="M 176 144 L 178 130" stroke="#6b4226" fill="none" style="stroke-width:2.4"/>
    <path d="M 178 134 Q 190 126 194 136 Q 184 142 178 134 Z" fill="#4ea83b" stroke="#2d6a1f" style="stroke-width:1.8"/>
    <circle cx="168" cy="166" r="2.2" fill="#3a0d0d"/>
    <circle cx="184" cy="166" r="2.2" fill="#3a0d0d"/>
    <path d="M 170 174 Q 176 179 182 174" stroke="#3a0d0d" fill="none" style="stroke-width:2"/>
  </g>

  <!-- Pembe-kırmızı çilek (sağ ön) -->
  <g>
    <path d="M 224 152 C 240 152, 246 168, 236 184 C 230 192, 218 192, 212 184 C 202 168, 208 152, 224 152 Z" fill="#f04f6e" stroke="#881b35" style="stroke-width:2.4"/>
    <path d="M 214 154 L 224 146 L 234 154 L 224 156 Z" fill="#4ea83b" stroke="#2d6a1f" style="stroke-width:1.8"/>
    <circle cx="218" cy="166" r="1.4" fill="#ffe58f"/>
    <circle cx="230" cy="166" r="1.4" fill="#ffe58f"/>
    <circle cx="224" cy="176" r="1.4" fill="#ffe58f"/>
  </g>

  <!-- Örgülü meyve sepeti -->
  <g>
    <path d="M 98 192 L 282 192 L 264 252 Q 190 262 116 252 Z" fill="#d9a05b" stroke="#7c4a15" style="stroke-width:2.6"/>
    <!-- Örgü çizgileri -->
    <line x1="106" y1="212" x2="274" y2="212" stroke="#8f581c" style="stroke-width:2"/>
    <line x1="112" y1="232" x2="268" y2="232" stroke="#8f581c" style="stroke-width:2"/>
    <line x1="140" y1="192" x2="148" y2="254" stroke="#8f581c" style="stroke-width:2"/>
    <line x1="190" y1="192" x2="190" y2="257" stroke="#8f581c" style="stroke-width:2"/>
    <line x1="240" y1="192" x2="232" y2="254" stroke="#8f581c" style="stroke-width:2"/>
    <!-- Sepet ağzı -->
    <rect x="88" y="182" width="204" height="16" rx="8" fill="#e5b372" stroke="#7c4a15" style="stroke-width:2.6"/>
  </g>

  <!-- Sağda iri R-COO-R' etiketi kartı -->
  <rect x="352" y="84" width="248" height="114" rx="16" class="g-kutu" style="stroke-width:2.4"/>
  <text x="476" y="110" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Ester fonksiyonel grubu</text>
  <text x="476" y="152" text-anchor="middle" class="g-metin g-kalin g-renk-d" font-size="26">R–COO–R′</text>
  <text x="476" y="180" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Karboksilik asit + Alkol</text>

  <!-- Meyve örnekleri -->
  <text x="476" y="226" text-anchor="middle" class="g-metin g-kalin" font-size="14">Elma · Muz · Çilek · Armut</text>
  <text x="476" y="248" text-anchor="middle" class="g-metin g-soluk" font-size="13.5">Doğal aromalar ve parfümler</text>

  <!-- Alt esprili özet -->
  <text x="320" y="288" text-anchor="middle" class="g-metin g-kalin g-renk-a" font-size="14.5">Meyvelerin mis gibi kokusu esterlerden gelir!</text>
</g>`,
  },
];
