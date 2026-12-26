import { useParams } from "react-router";
import type { Route } from "./+types/about";
import { GuideHero } from "~/components/guide/GuideHero";
import { PhotoSection } from "~/components/guide/PhotoSection";
import { Cta } from "~/components/sections/Cta";
import { exhibitPhotos, tourPhotos } from "~/data/guide";
import { defaultLang, getT, isLang } from "~/i18n/ui";
import { pageMeta } from "~/lib/seo";

export function meta({ params }: Route.MetaArgs) {
  const lang = isLang(params.lang) ? params.lang : defaultLang;
  const t = getT(lang);
  return pageMeta({ lang, path: "/about", title: t("about.meta.title"), description: t("about.meta.description") });
}

export default function AboutPage() {
  const { lang: raw } = useParams();
  const lang = isLang(raw) ? raw : defaultLang;

  return (
    <>
      <GuideHero lang={lang} />
      <PhotoSection lang={lang} kind="tours" photos={tourPhotos} soft />
      <PhotoSection lang={lang} kind="show" photos={exhibitPhotos} reverse />
      <Cta lang={lang} />
    </>
  );
}