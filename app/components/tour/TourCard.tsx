import { durationLabel, fromPrice, type Tour } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import s from "./TourCard.module.css";

interface Props {
  tour: Tour;
  lang: Lang;
  index: number; // для поочерёдного появления
  inDay?: boolean; // тур добавлен в «La tua giornata» (подключим на шаге 6)
  onOpen: (tour: Tour) => void;
}

export function TourCard({ tour, lang, index, inDay = false, onOpen }: Props) {
  const t = getT(lang);

  return (
    <article className={`${s.card} ${inDay ? s.in : ""}`} style={{ animationDelay: `${index * 70}ms` }}>
      <div className={s.photo}>
        <img src={tour.thumb} alt="" loading="lazy" style={{ objectPosition: tour.imagePosition }} />
        <span className={s.badge} data-city={tour.city}>
          {t(`city.${tour.city}` as const)}
        </span>
        {inDay && <span className={s.check}>✓ {t("card.inDay")}</span>}
      </div>

      <div className={s.body}>
        <h3>
          <button type="button" className={s.open} onClick={() => onOpen(tour)}>
            {tour.name}
          </button>
        </h3>
        <p>{tour.subtitle[lang]}</p>
        <div className={s.meta}>
          <span>
            {durationLabel(tour.duration, lang)} · {t("card.from")} €{fromPrice(tour)}
          </span>
          <span className={s.go}>{t("tour.open")}</span>
        </div>
      </div>
    </article>
  );
}
