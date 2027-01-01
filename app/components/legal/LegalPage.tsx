import { LEGAL } from "~/data/site";
import { PRIVACY_UPDATED, privacyIntro, privacySections } from "~/data/privacy";
import { getT, type Lang } from "~/i18n/ui";
import s from "./LegalPage.module.css";

// {{name}}, {{address}}, … в текстах заменяются данными из LEGAL
const fill = (text: string) => text.replace(/\{\{(\w+)\}\}/g, (_, k: string) => LEGAL[k as keyof typeof LEGAL] ?? "");

export function LegalPage({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const note = t("privacy.langNote");

  return (
    <article className={s.page}>
      <div className="eyebrow">{t("footer.privacy")}</div>
      <h1 className={s.title}>{t("privacy.h1")}</h1>
      <p className={s.meta}>
        {t("privacy.updated")}: {PRIVACY_UPDATED[lang]}
      </p>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.lead}>{privacyIntro[lang]}</p>

      {privacySections.map((sec, i) => (
        <section key={i}>
          <h2>
            {i + 1}. {sec.title[lang]}
          </h2>
          {sec.blocks.map((b, j) =>
            "p" in b ? (
              <p key={j}>{fill(b.p[lang])}</p>
            ) : (
              <ul key={j}>
                {b.ul.map((li, k) => (
                  <li key={k}>{fill(li[lang])}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
    </article>
  );
}