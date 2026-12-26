import { useState } from "react";
import { guidePhotoUrl, type GuidePhoto } from "~/data/guide";
import { getT, type Lang } from "~/i18n/ui";
import s from "./PhotoStack.module.css";

const PLACEHOLDERS = [
  "linear-gradient(160deg,#ffd27a,#e58a2e 55%,#7a3b22)",
  "linear-gradient(160deg,#9ec9e8,#ffe9a8)",
  "linear-gradient(160deg,#f2a65a,#b5532f 55%,#4a2418)",
  "linear-gradient(160deg,#ffe066,#f08a1c 50%,#b83a2a)",
];

interface Props {
  photos: GuidePhoto[];
  lang: Lang;
  label: string;
}

export function PhotoStack({ photos, lang, label }: Props) {
  const t = getT(lang);
  const n = photos.length;
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);

  return (
    <div className={s.stack} role="group" aria-label={label}>
      {photos.map((p, i) => {
        const pos = order.indexOf(i);
        const url = guidePhotoUrl(p.file);
        const caption = p.caption?.[lang];
        return (
          <button
            key={p.file}
            type="button"
            className={s.card}
            style={{
              zIndex: n - pos,
              opacity: pos > 3 ? 0 : 1,
              transform: `translate(${pos * 16}px, ${pos * 10}px) rotate(${pos ? (pos % 2 ? 4 : -4) : 0}deg)`,
            }}
            tabIndex={pos === 0 ? 0 : -1}
            aria-hidden={pos !== 0}
            aria-label={pos === 0 ? t("guide.next") : undefined}
            onClick={next}
          >
            <span className={s.pic} style={url ? undefined : { background: PLACEHOLDERS[i % PLACEHOLDERS.length] }}>
              {url ? <img src={url} alt={caption ?? label} loading="lazy" /> : <small>{t("guide.soon")}</small>}
            </span>
            <span className={s.cap}>{caption ?? `${i + 1} / ${n}`}</span>
          </button>
        );
      })}
    </div>
  );
}