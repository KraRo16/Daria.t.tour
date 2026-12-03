import { useState } from "react";
import { cities, themes, tours, type City, type Theme, type Tour } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import { TourCard } from "./TourCard";
import { useDay } from "~/state/day";
import { TourDialog } from "./TourDialog";
import { DayPanel } from "./DayPanel";
import { OrderDialog, type OrderRequest } from "./OrderDialog";
import s from "./TourList.module.css";

export function TourList({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const [city, setCity] = useState<City | "all">("all");
  const [theme, setTheme] = useState<Theme | null>(null);
  const [open, setOpen] = useState<Tour | null>(null);
  const [order, setOrder] = useState<OrderRequest | null>(null);
  const { inDay, dayIds } = useDay();

  const visible = tours.filter(
    (x) => (city === "all" || x.city === city) && (theme === null || x.themes.includes(theme)),
  );

  return (
    <section id="tour" className={s.section}>
      <div className={s.layout}>
        <div>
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
                <TourCard key={x.id} tour={x} lang={lang} index={i} inDay={inDay(x.id)} onOpen={setOpen} />
              ))}
            </div>
          ) : (
            <p className={s.empty}>{t("filter.empty")}</p>
          )}
        </div>

        <DayPanel lang={lang} onOpen={setOpen} onOrder={() => setOrder({ ids: dayIds, day: true, key: Date.now() })} />
      </div>

      <TourDialog
        tour={open}
        lang={lang}
        onClose={() => setOpen(null)}
        onOrder={(tour) => setOrder({ ids: [tour.id], day: false, key: Date.now() })}
      />
      <OrderDialog order={order} lang={lang} onClose={() => setOrder(null)} />
    </section>
  );
}
