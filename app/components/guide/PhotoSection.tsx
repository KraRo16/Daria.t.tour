import type { GuidePhoto } from "~/data/guide";
import { useReveal } from "~/hooks/useReveal";
import { getT, type Lang } from "~/i18n/ui";
import { PhotoStack } from "./PhotoStack";
import s from "./PhotoSection.module.css";

interface Props {
  lang: Lang;
  kind: "tours" | "show";
  photos: GuidePhoto[];
  reverse?: boolean; // стопка слева, текст справа
  soft?: boolean; // тонированный фон секции
}

export function PhotoSection({ lang, kind, photos, reverse = false, soft = false }: Props) {
  const t = getT(lang);
  const copy = useReveal<HTMLDivElement>();
  const stack = useReveal<HTMLDivElement>();

  return (
    <section className={`${s.section} ${soft ? s.soft : ""} ${reverse ? s.reverse : ""}`}>
      <div className={s.grid}>
        <div ref={copy.ref} className={`${s.copy} reveal ${copy.hidden ? "reveal-hide" : ""}`}>
          <div className="eyebrow">{t(`guide.${kind}.eyebrow` as const)}</div>
          <h2 className={s.title}>{t(`guide.${kind}.title` as const)}</h2>
          <p className={s.text}>{t(`guide.${kind}.text` as const)}</p>
          <p className={s.hint}>{t("guide.hint")}</p>
        </div>
        <div ref={stack.ref} className={`reveal ${stack.hidden ? "reveal-hide" : ""}`}>
          <PhotoStack photos={photos} lang={lang} label={t(`guide.${kind}.title` as const)} />
        </div>
      </div>
    </section>
  );
}