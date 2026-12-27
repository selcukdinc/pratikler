import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { href, tabanaEkle } from "../lib/router";
import { Avatar } from "../components/Avatar";
import { AvatarSecici } from "../components/AvatarSecici";
import { uye, useOturum } from "../lib/oturum";
import type { Profil as ProfilVerisi } from "../../shared/api";
import { Iskelet } from "../components/Iskelet";

const tarih = (ms: number) => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

export function Profil({ ad }: { ad: string }) {
  const [p, setP] = useState<ProfilVerisi | null>(null);
  const [yok, setYok] = useState(false);
  const [secici, setSecici] = useState(false);
  const { me } = useOturum();

  useEffect(() => {
    setP(null);
    setYok(false);
    api.profil(ad).then((r) => {
      setP(r);
    }, () => setYok(true));
  }, [ad]);

  if (yok) return <p className="empty">Böyle bir kullanıcı bulunamadı.</p>;
  if (!p) return <Iskelet satir={5} />;
  if (p.gizli) {
    return (
      <div className="profil">
        <header className="profil-ust" data-tur="profil-ust">
          <Avatar id={null} size={64} title="Gizli profil" />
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

      <h2 data-tur="profil-konular">Konular</h2>
      <ul className="konu-cubuklari">
        {p.konular.map((k) => {
          const pct = k.total ? Math.round((k.correct / k.total) * 100) : 0;
          return (
            <li key={k.topicId}>
              <a href={href({ page: "sorular", topic: k.topicId })}>
                H{k.week} · {k.title}
              </a>
              <div className="bar" role="img" aria-label={`%${pct}`}>
                <div style={{ width: `${pct}%` }} />
              </div>
              <span className="konu-sayi">
                {k.correct} / {k.total}
              </span>
            </li>
          );
        })}
      </ul>

      <h2>Son çözülen sorular</h2>
      {p.son.length === 0 ? (
        <p className="empty">Henüz doğru çözülmüş soru yok.</p>
      ) : (
        <ul className="son-liste">
          {p.son.map((s) => (
            <li key={s.questionId}>
              <span className="tag">Ü{s.week} · {s.topicTitle}</span>
              <span className="son-metin">{s.prompt}</span>
              <time className="hint" dateTime={new Date(s.at).toISOString()}>{tarih(s.at)}</time>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
}
