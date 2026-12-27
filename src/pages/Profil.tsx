import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { href, tabanaEkle } from "../lib/router";
import { Avatar } from "../components/Avatar";
import { AvatarSecici } from "../components/AvatarSecici";
import { Takvim } from "../components/Takvim";
import { uye, useOturum } from "../lib/oturum";
import { PRATIK } from "../lib/pratik";
import { rozetler } from "../../shared/motivasyon";
import type { IlerlemeAyrintisi, Profil as ProfilVerisi } from "../../shared/api";
import { Iskelet } from "../components/Iskelet";

const tarih = (ms: number) => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

export function Profil({ ad }: { ad: string }) {
  const [p, setP] = useState<ProfilVerisi | null>(null);
  const [ayrinti, setAyrinti] = useState<IlerlemeAyrintisi | null>(null);
  const [yok, setYok] = useState(false);
  const [secici, setSecici] = useState(false);
  const { me } = useOturum();

  useEffect(() => {
    setP(null);
    setAyrinti(null);
    setYok(false);
    api.profil(ad).then((r) => {
      setP(r);
      if (!r.gizli && r.kendisi) {
        api.ilerlemeAyrintisi().then(setAyrinti, () => setAyrinti(null));
      }
    }, () => setYok(true));
  }, [ad]);

  if (yok) return <p className="empty">Böyle bir kullanıcı bulunamadı.</p>;
  if (!p) return <Iskelet satir={5} />;
  if (p.gizli) {
    return (
      <div className="profil">
        <header className="profil-ust" data-tur="profil-ust">
          <Avatar id={null} size={64} title="Gizli profil" harf={p.username} />
          <div>
            <h1 className="sayfa-h1">{p.username}</h1>
            <p className="hint">Bu profil gizli.</p>
          </div>
        </header>
      </div>
    );
  }

  const toplam = p.konular.reduce((s, k) => s + k.total, 0);
  const dogru = p.konular.reduce((s, k) => s + k.correct, 0);
  const bitenKonu = p.konular.filter((k) => k.total > 0 && k.correct >= k.total).length;
  const uniteSayisi = new Set(p.konular.map((k) => k.week)).size;

  return (
    <div className="profil">
      <header className="profil-ust" data-tur="profil-ust">
        {p.kendisi && uye(me) ? (
          <button type="button" className="avatar-dugme" onClick={() => setSecici(true)} title="Avatarını değiştir">
            <Avatar id={me.avatar} bg={me.avatarBg} size={72} harf={me.username} />
          </button>
        ) : (
          <Avatar id={p.avatar} bg={p.avatarBg} size={72} harf={p.username} />
        )}
        {secici && uye(me) && <AvatarSecici me={me} kapat={() => setSecici(false)} />}
        <div>
          <h1 className="sayfa-h1">{p.username}</h1>
          <p className="hint">{tarih(p.joinedAt)} tarihinde katıldı</p>
          {p.kendisi && (
            <p className="hint">
              {p.publicProfile ? "Profilin herkese açık." : "Profilin gizli, bu sayfayı sadece sen görüyorsun."}{" "}
              <a href={tabanaEkle("/ayarlar")}>Ayarlar</a>
            </p>
          )}
        </div>
        <div className="profil-ozet">
          <strong>{dogru}</strong>
          <span>/ {toplam} soru doğru</span>
        </div>
      </header>

      <section className="profil-ilerleme-bag" data-tur="profil-konular">
        <div>
          <h2>Konu ilerlemesi</h2>
          <p className="hint">
            {uniteSayisi} {PRATIK.uniteAdi} · {bitenKonu} / {p.konular.length} konu tamamlandı.
            {p.kendisi ? " Konu konu ayrıntı ve zayıf başlıklar İlerlemem sayfasında." : ""}
          </p>
        </div>
        <a className="il-dugme" href={href({ page: "ilerleme" })}>
          {p.kendisi ? "İlerlemem'e git" : "Kendi ilerlemem"}
        </a>
      </section>

      {ayrinti && (
        <>
          <section className="il-bolum" aria-labelledby="profil-etkinlik">
            <h2 id="profil-etkinlik">Etkinlik takvimi</h2>
            <Takvim takvim={ayrinti.takvim} />
          </section>

          <section className="il-bolum" aria-labelledby="profil-rozet">
            <h2 id="profil-rozet">Rozetler</h2>
            <p className="hint">Yalnızca sen görürsün; kimseyle karşılaştırılmaz.</p>
            <ul className="rozetler">
              {rozetler({ enUzunSeri: ayrinti.seri.enUzun, alevGunleri: ayrinti.alevGunleri, hedefGunleri: ayrinti.hedefGunleri, cozulen: dogru, toplam }).map((r) => {
                const kazanildi = r.ilerleme >= r.esik;
                return (
                  <li key={r.id} className={kazanildi ? "kazanildi" : undefined}>
                    <span className="rozet-ikon" aria-hidden="true">{r.ikon}</span>
                    <span>
                      <strong>{r.ad}</strong>
                      <span className="hint">{r.aciklama}</span>
                      <span className="hint">{kazanildi ? "Kazanıldı" : `${Math.min(r.ilerleme, r.esik)} / ${r.esik}`}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}

      <section className="il-bolum">
        <h2>Son çözülen sorular</h2>
        {p.son.length === 0 ? (
          <p className="empty">Henüz doğru çözülmüş soru yok.</p>
        ) : (
          <ul className="son-liste">
            {p.son.map((s) => (
              <li key={s.questionId}>
                <span className="tag">{PRATIK.uniteKisa}{s.week} · {s.topicTitle}</span>
                <span className="son-metin">{s.prompt}</span>
                <time className="hint" dateTime={new Date(s.at).toISOString()}>{tarih(s.at)}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
