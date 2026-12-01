import { Outlet, useParams } from "react-router";
import { Nav } from "~/components/layout/Nav";
import { Footer } from "~/components/layout/Footer";
import { defaultLang, isLang } from "~/i18n/ui";

export default function LangLayout() {
  const { lang: raw } = useParams();
  const lang = isLang(raw) ? raw : defaultLang;

  return (
    <>
      <Nav lang={lang} />
      <main>
        <Outlet />
      </main>
      <Footer lang={lang} />
    </>
  );
}
