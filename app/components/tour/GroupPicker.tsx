import { getT, type Lang } from "~/i18n/ui";
import s from "./GroupPicker.module.css";

interface Props {
  lang: Lang;
  people: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}

export function GroupPicker({ lang, people, min, max, onChange }: Props) {
  const t = getT(lang);
  const pct = max > min ? ((people - min) / (max - min)) * 100 : 100;

  return (
    <div className={s.group}>
      <div className={s.stepper}>
        <button type="button" onClick={() => onChange(people - 1)} disabled={people <= min} aria-label={t("dlg.minus")}>
          −
        </button>
        <output aria-live="polite">{people}</output>
        <button type="button" onClick={() => onChange(people + 1)} disabled={people >= max} aria-label={t("dlg.plus")}>
          +
        </button>
      </div>
      <div className={s.info}>
        {t("dlg.people")} · {t("card.from")} {min} {t("dlg.to")} {max}
        <div className={s.bar}>
          <i style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
