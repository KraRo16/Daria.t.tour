import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { languages, getT, type Lang } from "~/i18n/ui";
import { saveLang } from "~/i18n/detect";
import logo from "~/assets/logo.png";
import s from "./Nav.module.css";

export function Nav({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const { pathname, hash } = useLocation();
  const rest = pathname.replace(/^\/[^/]+/, ""); // "" на главной, "/tour" на странице туров
  const [open, setOpen] = useState(false); // мобильное меню

  // меню закрывается при переходе на другую страницу или к якорю
  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <nav className={s.nav}>
      <Link className={s.logo} to={`/${lang}`}>
        <img src={logo} alt="" width={38} height={38} />
        Daria Romanenko Tour
      </Link>
      <button
        type="button"
        className={`${s.burger} ${open ? s.burgerOpen : ""}`}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? t("tour.close") : t("nav.menu")}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={s.bars} />
      </button>

      <div id="site-menu" className={`${s.menu} ${open ? s.open : ""}`}>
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
      </div>
    </nav>
  );
}
