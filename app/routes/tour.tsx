import { useParams } from "react-router";
import type { Route } from "./+types/tour";
import { defaultLang, getT, isLang } from "~/i18n/ui";
import { TourHero } from "~/components/tour/TourHero";
import { TourList } from "~/components/tour/TourList";
import { pageMeta } from "~/lib/seo";

export function meta({ params }: Route.MetaArgs) {
  const lang = isLang(params.lang) ? params.lang : defaultLang;
  const t = getT(lang);
    return pageMeta({
      lang,
      path: "/tour",
      title: t("tourpage.meta.title"),
      description: t("tourpage.meta.description"),
    });
}

export default function TourPage() {
  const { lang: raw } = useParams();
  const lang = isLang(raw) ? raw : defaultLang;

  return (
    <>
      <TourHero lang={lang} />
      <TourList lang={lang} />
    </>
  );
}
