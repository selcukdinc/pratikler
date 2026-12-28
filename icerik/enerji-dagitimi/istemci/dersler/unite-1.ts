import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  baslik: "Şebeke Yapıları",
  ozet: "Dağıtım şebekelerinde radyal (dal-budak), ring ve gözlü şebeke yapıları ile arıza ve gerilim davranışları.",
  bolumler: [
    {
      baslik: "Radyal ve dal-budak şebeke",
      metin: md(`
**Neden önemli?** Dağıtım hattının geometrisi, arıza anında kimin elektriksiz kalacağını ve kesitin nasıl seçileceğini belirler.

**Temel kavramlar.** Elektriği trafodan tüketicilere ulaştıran hatların bütününe **dağıtım şebekesi** denir. Tüketicilerin tek kaynaktan, tek yoldan beslendiği ve hatların kaynaktan dışa doğru açıldığı yapı **radyal şebeke**dir. **Dal-budak şebeke** bunun dallanmış biçimidir: tek trafodan çıkan ana hat bir ağacın gövdesi gibi ilerler; ondan kollar, kollardan daha ince dallar ayrılır ve dallar birbirine bağlanmaz.

**Neden ucuz ama kırılgan?** Her tüketiciye yalnızca tek bir yol gittiği için hat uzunluğu azdır, koruma düzeni basittir ve hesabı kolaydır. Buna karşılık ana hattın herhangi bir noktasında kopma ya da arıza olursa, o noktadan sonraki bütün tüketicilerin başka kaynağı olmadığı için tamamı enerjisiz kalır.

**Gerilim ve kesit davranışı.** Tek taraftan beslenen, omik yük çeken bir hatta her parça üzerinden akım geçtikçe gerilim düşer; bu yüzden gerilim kaynaktan uzaklaştıkça azalır ve en düşük değer hattın sonundadır. Trafoya yakın hat parçası gerisindeki tüm tüketicilerin akımını taşırken en uçtaki parça yalnızca son tüketicinin akımını taşır. Bu nedenle kesit, trafodan uzaklaştıkça küçültülebilir. Köy ve küçük yerleşimlerde, kesintiye duyarlı olmayan yüklerde tercih edilir.

> **Çözümlü örnek:** Bir köyü besleyen dal-budak şebekede trafodan 150 m sonra ana hat kopuyor. Trafoya 80 m ve 250 m uzaktaki iki evin durumu ne olur?
>
> - 80 m'deki ev kopma noktasından önce olduğu için enerjili kalır.
> - 250 m'deki eve giden tek yol kesildiği için enerjisiz kalır.

**Sınavda birlikte sorulan diğer üç terim** (sonraki ünitelerde ayrıntılandırılacak):

- **Eşit yayılı yük:** Hat boyunca her metrede aynı akımın çekildiği kabul edilen yük (ör. sokak aydınlatması); metre başına akım $J$ (A/m) ile verilir.
- **Masif iletken:** Tek telden yapılmış iletken; küçük kesitlerde kullanılır, bükülmesi zordur.
- **Nihayet direği:** Hattın başında ve sonunda bulunan, iletkenlerin tek taraflı çekme kuvvetinin tamamını taşıyan direk.

> **Sık hata:** Dal-budak şebekede dalların uçlarının birbirine bağlı olduğunu sanmak. Dallar birleşirse yapı artık dal-budak değil, ring ya da gözlü şebekeye döner.
`),
      dene: ["ed-t1-ariza", "ed-t1-kesit-dal"],
    },
    {
      baslik: "Ring ve gözlü şebeke",
      metin: md(`
**Neden önemli?** Şehir merkezlerinde ve kritik tesislerde tek arızayla tüm mahallenin kararması kabul edilemez; bunun çözümü kapalı yapılardır.

**Ring (halka) şebeke**, hattın kaynaktan çıkıp tüketicileri dolaştıktan sonra yeniden kaynağa dönerek kapalı bir halka oluşturduğu şebekedir. **Gözlü şebeke** ise hatların birçok düğümde birbirine bağlandığı ve birden çok kaynaktan beslendiği ağ yapısıdır.

**Neden daha güvenilir?** Ring şebekede her tüketiciye iki yönden yol vardır. Halkanın bir noktasında arıza olduğunda arızalı parça ayırıcılarla devreden çıkarılır; diğer tüketiciler öbür yönden beslenmeye devam eder. Gözlü şebekede birçok kaynak ve yol paralel çalıştığı için süreklilik açısından en güvenilir yapıdır.

**Bedeli nedir?** Paralel yollar arttıkça arıza noktasına birden çok koldan akım akar; bu nedenle gözlü şebekede kısa devre akımı ve kuruluş maliyeti en yüksektir. Ring şebekede de koruma düzeni dal-budak şebekeye göre daha karmaşık ve pahalıdır.

| Özellik | Dal-budak (radyal) | Ring (halka) | Gözlü (ağ) |
| --- | --- | --- | --- |
| Besleme yolu | Tek yön | İki yön | Çok yön |
| Arızada süreklilik | Düşük | Yüksek | En yüksek |
| Kuruluş maliyeti | En düşük | Orta | En yüksek |
| Kısa devre akımı | En düşük | Orta | En yüksek |

**Hesap kolaylığı.** Tek bir trafodan beslenen ring hat, besleme barasından kesilip açıldığında iki ucu da aynı baraya bağlı olduğu için **uçları eşit gerilimli, iki taraftan beslenen bir hat** gibi hesaplanır (5. ünite).

> **Çözümlü örnek:** Bir sanayi bölgesinde arıza hâlinde enerji kesintisi istenmiyor ama bütçe gözlü şebekeye yetmiyor. Hangi yapı seçilir?
>
> - **Ring şebeke:** Dal-budak gibi tek arızada tüm hattı kesmez, gözlü şebeke kadar yüksek kısa devre akımı ve maliyet de getirmez.

> **Sık hata:** Ring şebekenin her zaman daha az iletken gerektirdiğini düşünmek. Halkanın tamamlanması ve arıza durumunda tüm yükü tek yönden taşıyabilmesi için genellikle daha fazla iletken ve daha büyük kesit gerekir.
`),
      dene: ["ed-t1-ring", "ed-t1-ring-iki-taraf"],
    },
  ],
  test: ["ed-c-dal-budak", "ed-c-terimler", "ed-t1-son-gerilim", "ed-t1-gozlu"],
};
