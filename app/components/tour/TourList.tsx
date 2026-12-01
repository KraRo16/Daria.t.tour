import { useState } from "react";
import { cities, themes, tours, type City, type Theme, type Tour } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import { TourCard } from "./TourCard";
import s from "./TourList.module.css";

export function TourList({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const [city, setCity] = useState<City | "all">("all");
  const [theme, setTheme] = useState<Theme | null>(null);
  const [, setOpen] = useState<Tour | null>(null); // модалка тура подключится на шаге 5

  const visible = tours.filter(
    (x) => (city === "all" || x.city === city) && (theme === null || x.themes.includes(theme)),
  );

  return (
    <section id="tour" className={s.section}>
      <div className={s.filters}>
        <div className={s.seg} role="group" aria-label={t("nav.tours")}>
          {(["all", ...cities] as const).map((c) => (
            <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)}>
              {c === "all" ? t("filter.all") : t(`city.${c}` as const)}
            </button>
          ))}
        </div>

        <div className={s.chips}>
          {themes.map((th) => (
            <button
              key={th}
              type="button"
              className={s.chip}
              aria-pressed={theme === th}
              onClick={() => setTheme(theme === th ? null : th)}
            >
              {t(`theme.${th}` as const)}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className={s.cards}>
          {visible.map((x, i) => (
            <TourCard key={x.id} tour={x} lang={lang} index={i} onOpen={setOpen} />
          ))}
        </div>
      ) : (
        <p className={s.empty}>{t("filter.empty")}</p>
      )}
    </section>
  );
}
