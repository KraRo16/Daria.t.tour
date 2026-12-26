import { Link, NavLink, useLocation } from "react-router";
import { languages, getT, type Lang } from "~/i18n/ui";
import { saveLang } from "~/i18n/detect";
import logo from "~/assets/logo.png";
import s from "./Nav.module.css";

export function Nav({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const { pathname } = useLocation();
  const rest = pathname.replace(/^\/[^/]+/, ""); // "" на главной, "/tour" на странице туров
  return (
    <nav className={s.nav}>
      <Link className={s.logo} to={`/${lang}`}>
        <img src={logo} alt="" width={38} height={38} />
        Daria Romanenko Tour
      </Link>
      <ul className={s.links}>
        <li>
          <NavLink to={`/${lang}/about`} className={({ isActive }) => (isActive ? s.cur : undefined)}>
            {t("nav.about")}
          </NavLink>
        </li>
        <li>
          <NavLink to={`/${lang}/tour`} className={({ isActive }) => (isActive ? s.cur : undefined)}>
            {t("nav.tours")}
          </NavLink>
        </li>
        <li>
          <Link to={`/${lang}#contatti`}>{t("nav.contact")}</Link>
        </li>
      </ul>
      <div className={s.lang}>
        {(Object.keys(languages) as Lang[]).map((l) => (
          <Link
            key={l}
            to={`/${l}${rest}`}
            onClick={() => saveLang(l)}
            reloadDocument
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            className={l === lang ? `${s.btn} ${s.on}` : s.btn}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
    </nav>
  );
}
