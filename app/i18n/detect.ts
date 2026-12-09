import { isLang, type Lang } from "./ui";

const KEY = "dtour:lang";

export function detectLang(languages: readonly string[]): Lang {
  for (const raw of languages) {
    const code = raw.toLowerCase().split("-")[0];
    if (code === "it") return "it";
    if (code === "uk" || code === "ru") return "uk";
    if (code === "en") return "en";
  }
  return "en";
}

export function savedLang(): Lang | null {
  try {
    const v = localStorage.getItem(KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {

  }
}
