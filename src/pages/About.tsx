import { PRATIK, SITE_ADI } from "../lib/pratik";
import { catiAdresi } from "../../icerik/index";
import { Markdown } from "../components/Markdown";
import { REPO_URL } from "../lib/api";
import { tabanaEkle } from "../lib/router";
import { BAGIMSIZLIK_BASLIK, BAGIMSIZLIK_METNI } from "../lib/bagimsizlik";

const GELISTIRICI_URL = "https://github.com/selcukdinc";

export function About() {
  return (
    <div className="about">
      <h1 className="sayfa-h1">{SITE_ADI}</h1>
      <p>{PRATIK.aciklama} Açık kaynaklı, ücretsiz bir pratik sitesidir ve <a href={catiAdresi}>Pratikler</a> çatısı altındaki diğer sitelerle aynı hesabı kullanır.</p>
      <h2>Kaynak</h2>
      <Markdown text={PRATIK.kaynakAciklamasi} />
      {PRATIK.surumler && (
        <>
          <h2>Sürümler</h2>
          <p>Bu pratik <strong>{PRATIK.surumler.tarih}</strong> tarihinde şu sürümler esas alınarak hazırlandı:</p>
          <ul>
            {PRATIK.surumler.araclar.map((a) => (
              <li key={a.ad}>
                <strong>{a.ad} {a.surum}</strong>{a.not && <>: {a.not}</>}
              </li>
            ))}
          </ul>
          {PRATIK.surumler.not && <p>{PRATIK.surumler.not}</p>}
        </>
      )}
      <h2>Bağımsızlık</h2>
      <p>
        <strong>{BAGIMSIZLIK_BASLIK}</strong> {BAGIMSIZLIK_METNI}
      </p>
      {PRATIK.bagimsizlikNotu && <p>{PRATIK.bagimsizlikNotu}</p>}
      <h2>Gizlilik</h2>
      <ul>
        <li>Reklam yok, analitik ya da takip çerezi yok.</li>
        <li>İlk cevabını gönderdiğinde ilerlemeni tutmak için tek bir oturum çerezi yazılır.</li>
        <li>Tema ve karma test ayarların yalnızca bu tarayıcıda saklanır.</li>
      </ul>
      <p>
        Ayrıntılar <a href={tabanaEkle("/gizlilik")}>gizlilik metninde</a>.
      </p>
      <h2>Geliştirici</h2>
      <div className="kunye">
        {/* Fotoğraf sitenin kendisinden gelir; GitHub'a istek gitmez */}
        <img src="/gelistirici.jpg" alt="" width={72} height={72} className="kunye-foto" />
        <div>
          <strong className="kunye-ad">Selçuk Dinç</strong>
          <ul className="kunye-baglantilar">
            <li><a href={GELISTIRICI_URL} target="_blank" rel="noreferrer">GitHub profili</a></li>
            <li><a href={REPO_URL} target="_blank" rel="noreferrer">Projenin deposu</a> (GPL-3.0)</li>
          </ul>
        </div>
      </div>

      <h2>Proje</h2>
      <p>
        Kaynak kodu açık. Bir hata ya da yanlış soru gördüysen{" "}
        <a href={`${REPO_URL}/issues/new`} target="_blank" rel="noreferrer">GitHub'da bildirebilirsin</a>. Projeyi beğendiysen
        depoya <a href={REPO_URL} target="_blank" rel="noreferrer">yıldız verebilirsin</a>.
      </p>
    </div>
  );
}
