import type { Lang } from "~/i18n/ui";

type L10n = Record<Lang, string>;

export interface GuidePhoto {
  file: string;
  caption?: L10n;
}

const files = import.meta.glob<string>("../assets/guide/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  byName[path.split("/").pop()!.replace(/\.\w+$/, "")] = url;
}
export const guidePhotoUrl = (file: string): string | undefined => byName[file];

export const tourPhotos: GuidePhoto[] = ["tour-1", "tour-2", "tour-3", "tour-4"].map((file) => ({ file }));
export const exhibitPhotos: GuidePhoto[] = ["mostra-1", "mostra-2", "mostra-3", "mostra-4", "mostra-5", "mostra-6", "mostra-7", "mostra-8", "mostra-9"].map((file) => ({ file }));