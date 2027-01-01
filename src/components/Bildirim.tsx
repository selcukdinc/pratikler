// Geçici bildirim şeridi (Toast / Snackbar), isteğe bağlı "Geri al" (Undo) eylemiyle.
// role="status" + aria-live="polite" ile ekran okuyuculara kesintisiz duyurulur.

import { useEffect } from "react";

export interface BildirimMesaji {
  id: number;
  metin: string;
  ton?: "bilgi" | "ok" | "hata";
  eylem?: { etiket: string; onClick: () => void };
}

interface Props {
  mesaj: BildirimMesaji | null;
  onKapat: () => void;
  sureMs?: number;
}

export function Bildirim({ mesaj, onKapat, sureMs = 5000 }: Props) {
  useEffect(() => {
    if (!mesaj) return;
    const t = setTimeout(onKapat, mesaj.eylem ? Math.max(sureMs, 6500) : sureMs);
    return () => clearTimeout(t);
  }, [mesaj, onKapat, sureMs]);

  return (
    <div className="bildirim-kap" aria-live="polite" aria-atomic="true">
      {mesaj && (
        <div className={`bildirim-kart bildirim-${mesaj.ton ?? "bilgi"}`} role="status">
          <span className="bildirim-metin">{mesaj.metin}</span>
          {mesaj.eylem && (
            <button
              type="button"
              className="bildirim-eylem"
              onClick={() => {
                mesaj.eylem?.onClick();
                onKapat();
              }}
            >
              {mesaj.eylem.etiket}
            </button>
          )}
          <button
            type="button"
            className="bildirim-kapat"
            onClick={onKapat}
            aria-label="Bildirimi kapat"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
