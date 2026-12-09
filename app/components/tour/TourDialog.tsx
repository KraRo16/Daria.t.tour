import { useEffect, useRef, useState } from "react";
import { LANGUAGES_OFFERED } from "~/data/site";
import {
  getVariant,
  hoursLabel,
  maxPeople,
  MIN_PEOPLE,
  moneyPerPerson,
  priceFor,
  pricingLines,
  type Tour,
} from "~/data/tours";
import { rich } from "~/lib/rich";
import { getT, type Lang } from "~/i18n/ui";
import { useDay } from "~/state/day";
import { GroupPicker } from "./GroupPicker";
import { RouteGallery } from "./RouteGallery";
import s from "./TourDialog.module.css";

interface Props {
  tour: Tour | null;
  lang: Lang;
  onClose: () => void;
  onOrder?: (tour: Tour) => void; // подключим на шаге 7
}

export function TourDialog({ tour, lang, onClose, onOrder }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (tour && !d.open) d.showModal();
    if (!tour && d.open) d.close();
  }, [tour]);

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label={tour?.name}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // клик по затемнённому фону
      }}
    >
      {tour && <DialogBody key={tour.id} tour={tour} lang={lang} onClose={onClose} onOrder={onOrder} />}
    </dialog>
  );
}

function DialogBody({ tour, lang, onClose, onOrder }: Omit<Props, "tour"> & { tour: Tour }) {
  const t = getT(lang);
  const { getConfig, setVariant, setPeople, inDay, toggleDay } = useDay();
  const cfg = getConfig(tour);
  const variant = getVariant(tour, cfg.variantId);
  const price = priceFor(tour, variant.id, cfg.people);
  const added = inDay(tour.id);
  const { ticket, audioguide } = variant.extras;

  return (
    <>
      <div className={s.media}>
        <RouteGallery key={variant.id} tour={tour} variant={variant} lang={lang} />
      </div>

      <div className={s.info}>
        <button type="button" className={s.close} onClick={onClose} aria-label={t("tour.close")}>
          ×
        </button>

        <div className="eyebrow">{t(`city.${tour.city}` as const)}</div>
        <h3 className={s.title}>{tour.name}</h3>
        <p className={s.text}>{tour.subtitle[lang]}</p>
        <Details key={variant.id} text={variant.details[lang]} lang={lang} />

        {tour.variants.length > 1 && (
          <>
            <div className={s.label}>{t("dlg.type")}</div>
            <div className={s.variants} role="group" aria-label={t("dlg.type")}>
              {tour.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={v.id === variant.id}
                  onClick={() => setVariant(tour, v.id)}
                >
                  {v.label?.[lang]}
                </button>
              ))}
            </div>
          </>
        )}

        <dl className={s.facts}>
          <dt>{t("tour.duration")}</dt>
          <dd>{hoursLabel(variant.durationH, lang)}</dd>
          <dt>{t("tour.meet")}</dt>
          <dd>{tour.meetingPoint}</dd>
          <dt>{t("tour.langs")}</dt>
          <dd>{LANGUAGES_OFFERED}</dd>
        </dl>

        <div className={s.label}>{t("dlg.group")}</div>
        <GroupPicker
          lang={lang}
          people={cfg.people}
          min={MIN_PEOPLE}
          max={maxPeople(tour)}
          onChange={(n) => setPeople(tour, n)}
        />
        <ul className={s.rules}>
          {pricingLines(tour, variant, lang).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className={s.extras}>
          <div className={s.label}>{t("tour.extrasTitle")}</div>
          <ul>
            {ticket && (
              <li>
                {t(`extra.${ticket}` as const)}: {t("extra.buyApart")}.
              </li>
            )}
            {audioguide !== undefined && (
              <li>
                {t("extra.audioguide")}: {moneyPerPerson(audioguide, lang)} {t("extra.perPerson")} (
                {t("extra.payOnSite")}).
              </li>
            )}
          </ul>
        </div>

        <div className={s.bar}>
          <div className={s.price}>
            <b key={price}>€{price}</b>
            <small>
              {moneyPerPerson(price / cfg.people, lang)} {t("extra.perPerson")}
            </small>
          </div>
          <button type="button" className={`btn ${s.primary}`} onClick={() => onOrder?.(tour)}>
            {t("dlg.order")}
          </button>
          <button type="button" className={`btn ${s.toggle}`} aria-pressed={added} onClick={() => toggleDay(tour.id)}>
            {added ? t("dlg.inDay") : t("dlg.addDay")}
          </button>
        </div>
      </div>
    </>
  );
}

function Details({ text, lang }: { text: string; lang: Lang }) {
  const t = getT(lang);
  const [open, setOpen] = useState(false);

  return (
    <div className={s.details}>
      <p className={`${s.text} ${open ? "" : s.clamp}`}>{rich(text)}</p>
      <button type="button" className={s.more} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? t("dlg.readLess") : t("dlg.readMore")}
      </button>
    </div>
  );
}