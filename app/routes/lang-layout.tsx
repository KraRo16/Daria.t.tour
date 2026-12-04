import { Outlet, useParams } from "react-router";
import { Nav } from "~/components/layout/Nav";
import { Footer } from "~/components/layout/Footer";
import { DayProvider } from "~/state/day";
import { defaultLang, getT, isLang } from "~/i18n/ui";

export default function LangLayout() {
  const { lang: raw } = useParams();
  const lang = isLang(raw) ? raw : defaultLang;
  const t = getT(lang);

  return (
    <DayProvider>
      <a className="skip" href="#main">
        {t("a11y.skip")}
      </a>
      <Nav lang={lang} />
      <main id="main">
        <Outlet />
      </main>
      <Footer lang={lang} />
    </DayProvider>
  );
}
