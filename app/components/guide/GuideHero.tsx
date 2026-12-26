import { useId } from "react";
import { Link } from "react-router";
import daria from "~/assets/daria.jpg";
import { getT, type Lang } from "~/i18n/ui";
import s from "./GuideHero.module.css";

export function GuideHero({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const pathId = useId().replace(/:/g, "");
  const ring = `${t("hero.title")} · ${t("hero.title")} · `;

  return (
    <section className={s.hero}>
      <div>
        <div className="eyebrow">{t("guide.eyebrow")}</div>
        <h1 className={s.title}>{t("guide.h1")}</h1>
        <div className={s.badges}>
          <span>{t("guide.badge1")}</span>
          <span>{t("guide.badge2")}</span>
          <span>IT · EN · UK</span>
        </div>
        <p className={s.text}>{t("guide.p1")}</p>
        <p className={s.text}>{t("guide.p2")}</p>
        <p className={s.closing}>{t("guide.p3")}</p>
        <Link className="btn" to={`/${lang}/tour`}>
          {t("about.cta")}
        </Link>
      </div>

      <div className={s.photo}>
        <div className={s.arch}>
          <img src={daria} alt={t("about.photoAlt")} width={570} height={615} />
        </div>
        {/* <svg className={s.ring} viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="58" fill="#f4b315" />
          <defs>
            <path id={pathId} d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0" />
          </defs>
          <text>
            <textPath href={`#${pathId}`} textLength="255" lengthAdjust="spacingAndGlyphs">
              {ring}
            </textPath>
          </text>
        </svg> */}
      </div>
    </section>
  );
}