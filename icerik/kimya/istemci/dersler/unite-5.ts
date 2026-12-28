import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  donem: "vize",
  baslik: "Periyodik tablo ve periyodik özellikler",
  ozet: "Elektron diziliminden periyot ve grup bulma; iyonlaşma enerjisi, elektron ilgisi ve elektronegatiflik.",
  bolumler: [
    {
      baslik: "Periyot ve grup bulma",
      metin: md(`
**Neden önemli?** Atom numarasını bilen biri, tabloya bakmadan elementin yerini ve kaç bağ yapacağını söyleyebilir.

- **Periyot:** tablodaki yatay satır.
- **Grup:** dikey sütun. Aynı gruptakiler benzer davranır, çünkü en dış katmanlarında aynı sayıda elektron vardır.
- **Değerlik elektronu:** en dış katmandaki elektron; bağı bunlar kurar.

**Kural.** Elektron dizilimini yaz (4. ünite), sonra bak:

1. En büyük baş kuantum sayısı **n** → periyot.
2. Dizilim s ya da p ile bitiyorsa element **A grubundadır**. En dış katmandaki s ve p elektronlarının toplamı → grup numarası.
3. Dizilim d ile bitiyorsa element **B grubundadır** (geçiş metali).

> **Çözümlü örnek:** Atom numarası 16 olan element nerededir?
>
> 1. 1s² 2s² 2p⁶ **3s² 3p⁴**
> 2. En büyük n = 3 → 3. periyot
> 3. 2 + 4 = 6 değerlik elektronu → 6A grubu (kükürt)

> **Sık hata:** Dolu 3d'yi değerlik elektronu saymak. …4s² 3d¹⁰ 4p³ diziliminde en dış katman 4'tür: 2 + 3 = 5 → 5A. 3d¹⁰ içeride kalır.

**Özel adlar:** 1A alkali metaller, 2A toprak alkali metaller, 7A halojenler (F, Cl, Br, I), 8A soy gazlar (He, Ne, Ar, Kr). Soy gazların dış katmanı doludur, bu yüzden bağ yapmaya isteksizdirler. Tablonun solu ve ortası **metal**, sağ üstü **ametaldir**.
`),
    },
    {
      baslik: "Periyodik özellikler",
      metin: md(`
**Neden önemli?** Sınav tanımı verip adını sorar. Üç kavram birbirine çok benzer; ayıran sözcüğü yakala.

| Kavram | Ne ölçer? | Ayıran sözcük |
|---|---|---|
| **İyonlaşma enerjisi** | Gaz hâlindeki atomdan bir elektron **koparmak** için gereken enerji | koparmak |
| **Elektron ilgisi** | Gaz hâlindeki atom bir elektron **aldığında** gerçekleşen enerji değişimi | almak |
| **Elektronegatiflik** | Bağdaki atomun **bağ elektronlarını** kendine çekme yeteneği | bağ |

**Tabloda nasıl değişir?**

- **Sağa gidildikçe** çekirdeğin yükü artar, elektronlar aynı katmanda kalır: çekim güçlenir, atom **küçülür**.
- **Aşağı inildikçe** yeni katman eklenir: dış elektronlar uzaklaşır, çekim zayıflar, atom **büyür**.

Çekim güçlüyse elektron koparmak zor, bağ elektronunu çekmek kolaydır. Bu yüzden iyonlaşma enerjisi ve elektronegatiflik genel olarak **sağa ve yukarı** artar.

En elektronegatif element **flordur** (Pauling ölçeğinde yaklaşık 4,0), ardından oksijen gelir. En düşük değerler sol alttadır (Cs). Soy gazlar pek bağ yapmadığı için bu sıralamaya katılmaz.

**Bağla ilgili iki terim daha:** **Dipol moment**, bir molekülde artı ve eksi uçların ne kadar ayrıldığını ölçer. **Dielektrik sabiti**, bir ortamın yükler arasındaki çekimi ne kadar zayıflattığını anlatır. İkisi de tek bir atomun özelliği değildir.

> **Sık hata:** Elektron ilgisi ile elektronegatifliği karıştırmak. İlgi **yalnız** duran atom içindir, elektronegatiflik **bağ yapmış** atom için.
`),
      dene: ["km-t25-03d"],
    },
  ],
  test: ["km-vd-09"],
};
