import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_10: Ders = {
  hafta: 10,
  donem: "final",
  baslik: "Elman ve Hopfield Ağları",
  ozet: "Tam ve kısmi geri dönüşümlü ağlar, Elman ağının içerik elemanları ve iki adımlık hesabı, Hopfield ağının ağırlıkları ve bozuk örüntüyü düzeltmesi.",
  bolumler: [
    {
      baslik: "Tam ve kısmi geri dönüşüm",
      metin: md(`
**Neden önemli?** 2020 finalinin 2. sorusu (20 puan) "kısmi geri dönüşümlü ağlara örnek verin ve nasıl çalıştığını anlatın" idi.

İleri beslemeli ağda çıktı yalnızca ileri gider. **Geri dönüşümlü** ağda elemanların çıktısı geriye de gönderilir ve yeniden girdi olur. İki türü vardır:

| | Tam geri dönüşümlü | Kısmi geri dönüşümlü |
|---|---|---|
| Yapı | her yönde bağlantı | temelde ileri beslemeli + **içerik elemanları** |
| İleri bağlar | eğitilebilir | eğitilebilir |
| Geri bağlar | eğitilebilir | **eğitilemez**, sabit |

> **Dikkat:** Sunumda kısmi ağlar için "ileri bağlantılar iletilebilir" yazar; anlamı **eğitilebilir** olduğudur.

> **Sık hata:** Geri dönüşüm ile geri yayılımı karıştırmak. Geri dönüşüm **çıktının** ağa dönmesidir ve ağ çalışırken de vardır. Geri yayılım **hatanın** dağıtılmasıdır, yalnızca eğitimde yapılır.
`),
      dene: ["ys-u10-kismi", "ys-u10-geri-yayilim-fark"],
    },
    {
      baslik: "Elman ağının yapısı",
      metin: md(`
**Neden önemli?** Elman ağı kısmi geri dönüşümlü ağın standart örneğidir. Şekli çizip dört eleman türünü yazmak cevabın yarısıdır.

[[G-H10-01]]

Dört tür işlem elemanı:

1. **Girdi elemanları**
2. **Ara katman elemanları**
3. **İçerik (context) elemanları:** ara katmanın **bir önceki** çıktısını saklar, sonraki adımda yeniden girdi yapar.
4. **Çıktı elemanları**

Ara katmandan içerik elemanlarına giden bağların ağırlığı **sabit 1**'dir. İçerik elemanlarından ara katmana gidenler ise öteki ağırlıklar gibi eğitilir.

> **Örnek: 2 girdi, 3 ara, 1 çıktı.** Her ara elemana bir içerik elemanı: 3. Eğitilen ağırlıklar $2 \\cdot 3 + 3 \\cdot 3 + 3 \\cdot 1 = 18$ (bias yoksa), sabit ağırlıklar 3.
`),
      dene: ["ys-u10-icerik-gorev", "ys-u10-elman-sayi"],
    },
    {
      baslik: "Elman ağı nasıl çalışır ve eğitilir?",
      metin: md(`
**Neden önemli?** İçerik elemanı ağa **bellek** kazandırır: aynı girdi, geçmişe göre farklı sonuç verebilir. Konuşma ve zaman serisi gibi sıralı veride işe yarar.

$$a(t) = \\sigma\\big(w_x \\, x(t) + w_i \\, a(t-1)\\big)$$

> **Örnek: tek ara eleman, $w_x = 0.5$, içerik ağırlığı $w_i = 0.4$, sigmoid, içerik başta 0.**
>
> $t = 1$, $x = 1$: $NET = 0.5$, $a \\approx 0.6225$. Bu değer içerik elemanına kopyalanır.
>
> $t = 2$, $x = 0$: $NET = 0.5 \\cdot 0 + 0.4 \\cdot 0.6225 \\approx 0.2490$, $a \\approx 0.5619$.
>
> Girdi 0 olduğu halde ara çıktı $0.5$ değildir: ağ bir önceki girdiyi hatırlıyor.

**Eğitim:** genelleştirilmiş delta kuralıyla, ÇKA'daki gibi. Geri besleme ağırlıkları sabit olduğu için hata dağıtılırken **dikkate alınmaz**; geriye ileri beslemeli bir ağ kalır.

> **Sık hata:** İçerik elemanına o anki ara çıktıyı yazmak. İçerik her zaman **bir önceki** adımın değeridir.
`),
      dene: ["ys-u10-elman-iki-adim", "ys-u10-elman-egitim"],
    },
    {
      baslik: "Hopfield ağının yapısı",
      metin: md(`
**Neden önemli?** Hopfield, tek katmanlı ve geri beslemeli olmasıyla ayırt edilir; kısa soruların çoğu bu iki özelliği yoklar.

**Hopfield ağı** 1982'de John Hopfield tarafından sunuldu. Örüntüleri (desenleri) **depolar** ve bozuk bir örüntü verilince depodakine döner.

[[G-H10-02]]

- **Tek katmanlıdır**; her eleman hem girdi hem çıktı elemanıdır.
- Her eleman öteki bütün elemanlara bağlıdır, **kendine bağlı değildir**.
- Bağlar çift yönlü ve **simetriktir**: $a_{ij} = a_{ji}$.
- Girişler ikili (0/1) ya da çift kutuplu (−1/+1) değerlerdir.

| | Kesikli | Sürekli |
|---|---|---|
| Aktivasyon | **işaret** (+1 / −1) | **sigmoid** (0 ile 1 arası) |
| Çalışma biçimi | aynı | aynı |

> **Sık hata:** Hopfield'i geri beslemeli diye çok katmanlı saymak. Geri besleme aynı katmanın **içindedir**.
`),
      dene: ["ys-d2-13", "ys-u10-hop-simetrik"],
    },
    {
      baslik: "Ağırlıklar ve çıktı hesabı",
      metin: md(`
**Neden önemli?** Hopfield'de epok yoktur; ağırlıklar örüntülerden **doğrudan** hesaplanır.

$$a_{ij} = \\sum_{p} P_{i,p}P_{j,p} \\;\\; (i \\ne j) \\qquad a_{ii} = 0$$

İki hücre örüntülerde aynı değerdeyse bağ pozitif, zıtsa negatif olur.

Bir hücrenin net girdisi, öteki hücrelerin önceki çıktılarından bulunur; $\\theta_i$ eşiktir ve başlangıçta çoğunlukla 0'dır:

$$g_i(t) = \\sum_{j \\ne i} a_{ij}\\,\\text{ç}_j(t-1) - \\theta_i$$

$g_i$ negatifse çıktı −1, pozitifse +1'dir.

> **Örnek: örüntü $P = (1, -1, 1)$.** $a_{12} = -1$, $a_{13} = 1$, $a_{23} = -1$.
>
> Üçüncü elemanı bozuk girdi: $(1, -1, -1)$. 3. hücre: $g_3 = 1 \\cdot 1 + (-1)(-1) = 2$, pozitif, çıktı +1.
>
> Ağ $(1, -1, 1)$'e döndü: bozuk eleman düzeldi.

> **Dikkat:** Birden çok örüntüde her çift için çarpımlar **toplanır**. Toplam 0 çıkabilir; iki hücre örüntülerin yarısında aynı, yarısında zıt demektir.
`),
      dene: ["ys-u10-hop-agirlik", "ys-u10-hop-duzeltme"],
    },
  ],
  test: ["ys-u10-tam", "ys-u10-elman-tur", "ys-u10-elman-sabit", "ys-d1-4", "ys-d1-13", "ys-u10-hop-aktivasyon", "ys-u10-hop-iki", "ys-f20-2"],
};
