import type { MetaDescriptor } from "react-router";
import { languages, type Lang } from "~/i18n/ui";

const SITE = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "").replace(/\/$/, "");
const LOCALE: Record<Lang, string> = { it: "it_IT", en: "en_GB", uk: "uk_UA" };

interface Page {
  lang: Lang;
  path: "" | "/tour" | "/about" | "/privacy";
  title: string;
  description: string;
}

export function pageMeta({ lang, path, title, description }: Page): MetaDescriptor[] {
  const url = (l: string) => `${SITE}/${l}${path}`;
  const tags: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Daria Romanenko Tour" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:locale", content: LOCALE[lang] },
    { name: "twitter:card", content: "summary" },
  ];

  if (SITE) {
    tags.push(
      { tagName: "link", rel: "canonical", href: url(lang) },
      { property: "og:url", content: url(lang) },
      ...(Object.keys(languages) as Lang[]).map(
        (l): MetaDescriptor => ({ tagName: "link", rel: "alternate", hrefLang: l, href: url(l) }),
      ),
      { tagName: "link", rel: "alternate", hrefLang: "x-default", href: url("en") },
    );
  }
  return tags;
}
