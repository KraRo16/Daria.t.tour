import { useParams } from "react-router";
import type { Route } from "./+types/privacy";
import { LegalPage } from "~/components/legal/LegalPage";
import { defaultLang, getT, isLang } from "~/i18n/ui";
import { pageMeta } from "~/lib/seo";

export function meta({ params }: Route.MetaArgs) {
  const lang = isLang(params.lang) ? params.lang : defaultLang;
  const t = getT(lang);
  return pageMeta({
    lang,
    path: "/privacy",
    title: t("privacy.meta.title"),
    description: t("privacy.meta.description"),
  });
}

export default function PrivacyPage() {
  const { lang: raw } = useParams();
  const lang = isLang(raw) ? raw : defaultLang;
  return <LegalPage lang={lang} />;
}