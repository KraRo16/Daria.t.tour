import { redirect } from "react-router";
import { detectLang, savedLang } from "~/i18n/detect";

export function clientLoader() {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  return redirect(`/${savedLang() ?? detectLang(langs)}`);
}

export default function RootRedirect() {
  return null;
}
