import { SITE_ADI } from "../lib/pratik";
// KVKK aydınlatma metni taslağı. Site sahibi tarafından gözden geçirilmeli.

export function Gizlilik() {
  return (
    <div className="about">
      <h1 className="sayfa-h1">Gizlilik ve kişisel veriler</h1>
      <p className="hint">Son güncelleme: Kasım 2026</p>
      <div className="gizlilik-ozet">
        <p>
          Reklam yok, takip ya da analitik çerezi yok. İlerlemeni tutmak için yalnızca ilk cevabında tek bir zorunlu oturum çerezi yazılır; verilerin kimseyle paylaşılmaz ve satılmaz. Hesabını Ayarlar'dan sildiğinde tüm verilerin hemen ve kalıcı olarak kaldırılır.
        </p>
      </div>
      <p>
        {SITE_ADI}, Pratikler çatısı (*.selcukdinc.dev) altında sınavlara hazırlanmak için yapılmış, kâr amacı gütmeyen ve açık kaynaklı bir pratik
        sitesidir. Pratikler sitelerinin hepsi aynı hesap ve aynı veritabanını kullanır; bu metin hepsi için geçerlidir. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında hangi verileri neden
        işlediğimizi anlatır.
      </p>

      <h2>Veri sorumlusu</h2>
      <p>Site, selcukdinc.dev alan adının sahibi tarafından yayımlanır. İletişim için GitHub deposundaki sorun bildirme sayfası kullanılabilir.</p>

      <h2>Hangi verileri tutuyoruz?</h2>
      <ul>
        <li>
          <strong>Misafir olarak:</strong> İlk cevabını gönderdiğinde rastgele bir kimlik oluşturulur ve tarayıcına tek
          bir oturum çerezi yazılır. Hangi soruyu ne zaman, hangi cevapla denediğin bu kimlikle saklanır. Bir soruyu cevapladıktan sonra gösterilen doğru oranı ve şık dağılımı, herkesin ilk denemesinden hesaplanan anonim toplamlardır; kimin ne cevap verdiği görünmez. Aralıklı tekrar için yanlış yaptığın soruların hangi kutuda olduğu ve ne zaman yeniden sorulacağı da bu kimlikle saklanır; hesabını silince bunlar da silinir.
        </li>
        <li>
          <strong>Hesap açarsan:</strong> kullanıcı adın, e-posta adresin, parolanın geri çevrilemez özeti (parolanın
          kendisi saklanmaz), seçtiğin avatar, gizlilik ayarın ve favori derslerin.
        </li>
        <li>
          <strong>Soru önerirsen ya da yöneticiye yazarsan:</strong> önerdiğin sorunun metni, cevabı ve açıklaması;
          yazışmalarındaki mesajlar ve tarihleri. Bunları yalnızca sen ve site yöneticisi görür. Önerin yayımlanırsa ve
          izin verdiysen sorunun altında kullanıcı adın görünür.
        </li>
        <li>
          <strong>Güvenlik için:</strong> çok sayıda hatalı giriş ve doğrulama kodu isteğini sınırlamak amacıyla IP adresin, kısa
          süreli sayaçlarda tutulur ve süreleri dolunca silinir.
        </li>
      </ul>

      <h2>Ne için kullanıyoruz?</h2>
      <ul>
        <li>Cevaplarını kontrol etmek ve ilerlemeni göstermek için.</li>
        <li>E-postanı hesabını doğrulamak, parolanı unutursan sıfırlamak ve (Ayarlar'dan kapatabileceğin) yönetici cevap verdi bildirimi için. Bülten, reklam ya da başka bir amaçla e-posta gönderilmez.</li>
        <li>Profilini herkese açık yaparsan, kullanıcı adını, avatarını ve ilerlemeni diğer ziyaretçilere göstermek için.</li>
      </ul>

      <h2>Çerezler ve takip</h2>
      <p>
        Sitede reklam, analitik ya da üçüncü taraf takip çerezi yoktur. Oturum çerezi
        sitenin çalışması için zorunludur. Tema tercihin, bütün pratiklerde aynı görünsün diye "tema" adlı bir
        tercih çerezinde de durur (yalnızca seçtiğin temanın adı); karma test ayarların, site turunu
        görüp görmediğin, açılış ekranı ve duyuru tercihlerin yalnızca senin tarayıcında (localStorage) durur. Günlük tekrar sayın misafirken tarayıcında,
        giriş yapmışken hesabında tutulur.
      </p>

      <h2>Veriler nerede duruyor, kimlerle paylaşılıyor?</h2>
      <ul>
        <li>Veriler Cloudflare'in sunucularında (Workers ve D1 veritabanı) saklanır.</li>
        <li>E-postalar Resend aracılığıyla gönderilir; Resend'e yalnızca e-posta adresin ve e-postanın metni (kod ya da "cevap var" bildirimi) gider. Mesajlarının içeriği e-postaya konmaz.</li>
        <li>Bunların dışında hiçbir kişi ya da kurumla paylaşılmaz, satılmaz.</li>
      </ul>

      <h2>Ne kadar süre saklanıyor?</h2>
      <p>
        Hesabın açık kaldığı sürece. Hesabını Ayarlar sayfasından sildiğinde hesabın, tüm denemelerin, önerilerin,
        yazışmaların ve oturumların hemen ve kalıcı olarak silinir. Yayımlanmış bir önerinin sorusu havuzda kalır ama
        artık adınla ilişkilendirilmez. Misafir oturum çerezi 180 gün sonra geçersiz olur; o misafirin denemeleri
        sadece rastgele bir kimlikle durur ve artık kimseyle ilişkilendirilemez.
      </p>

      <h2>Hakların</h2>
      <p>
        KVKK'nın 11. maddesi uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini ya da silinmesini
        isteme ve işlemeye itiraz etme hakların vardır. Hesabını silmek için Ayarlar sayfasını, diğer talepler için
        GitHub deposundaki sorun bildirme sayfasını kullanabilirsin.
      </p>
    </div>
  );
}
