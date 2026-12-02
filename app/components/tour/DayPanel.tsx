import { getVariant, hoursLabel, type Tour } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import { buildDay, LONG_DAY_H } from "~/lib/day";
import { useDay } from "~/state/day";
import s from "./DayPanel.module.css";

interface Props {
  lang: Lang;
  onOpen: (tour: Tour) => void;
  onOrder?: () => void; // подключим на шаге 7
}

const gapLabel = (h: number, lang: Lang) =>
  h >= 1 ? hoursLabel(h, lang) : `${Math.round(h * 60)} ${lang === "uk" ? "хв" : "min"}`;

export function DayPanel({ lang, onOpen, onOrder }: Props) {
  const t = getT(lang);
  const { dayIds, getConfig, moveInDay, removeFromDay, clearDay } = useDay();
  const day = buildDay(dayIds, getConfig);
  const count = day.items.length;

  return (
    <aside className={s.panel} aria-label={t("day.title")}>
      <h2 className={s.title}>{t("day.title")}</h2>
      <p className={s.sub}>{t("day.sub")}</p>

      {count === 0 ? (
        <div className={s.empty}>{t("day.empty")}</div>
      ) : (
        <ol className={s.timeline}>
          {day.rows.map((row, i) => {
            if (row.kind === "gap") {
              return (
                <li key={`gap-${i}`} className={s.row}>
                  <span className={s.time}>{gapLabel(row.hours, lang)}</span>
                  <div className={`${s.block} ${s.gap}`}>
                    {row.train
                      ? `${t("day.train")} ${t(`city.${row.from}` as const)} ⇄ ${t(`city.${row.to}` as const)}`
                      : t("day.pause")}
                  </div>
                </li>
              );
            }

            const { item } = row;
            const label = getVariant(item.tour, item.variantId).label?.[lang];
            return (
              <li key={item.tour.id} className={s.row}>
                <span className={s.time}>{hoursLabel(item.hours, lang)}</span>
                <div
                  className={s.block}
                  data-city={item.tour.city}
                  style={{ minHeight: Math.max(58, item.hours * 38) }}
                >
                  <div>
                    <button type="button" className={s.name} onClick={() => onOpen(item.tour)}>
                      {item.tour.name}
                    </button>
                    <small>
                      {t(`city.${item.tour.city}` as const)} · {label ? `${label} · ` : ""}
                      {item.people} {t("dlg.people")}
                    </small>
                  </div>
                  <div className={s.side}>
                    <em>€{item.price}</em>
                    <div className={s.actions}>
                      <button
                        type="button"
                        aria-label={t("day.up")}
                        disabled={row.pos === 0}
                        onClick={() => moveInDay(item.tour.id, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label={t("day.down")}
                        disabled={row.pos === count - 1}
                        onClick={() => moveInDay(item.tour.id, 1)}
                      >
                        ↓
                      </button>
                      <button type="button" aria-label={t("day.remove")} onClick={() => removeFromDay(item.tour.id)}>
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <div className={s.sum} aria-live="polite">
        <div>
          <b>{count}</b>
          <small>{t("day.tours")}</small>
        </div>
        <div>
          <b>{hoursLabel(day.hours, lang)}</b>
          <small>{t("day.duration")}</small>
        </div>
        <div>
          <b>€{day.price}</b>
          <small>{t("day.total")}</small>
        </div>
      </div>

      {day.hours > LONG_DAY_H && <p className={s.warn}>{t("day.long")}</p>}

      {count > 0 && (
        <>
          <button type="button" className={`btn ${s.order}`} onClick={onOrder}>
            {t("day.order")}
          </button>
          <button type="button" className={s.clear} onClick={clearDay}>
            {t("day.clear")}
          </button>
        </>
      )}
    </aside>
  );
}
