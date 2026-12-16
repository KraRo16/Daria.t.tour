import { useEffect, useState } from "react";
import { stopLabel, type Tour, type Variant } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import s from "./RouteGallery.module.css";

// ЗАГЛУШКА: пока у остановок нет своих фото, показываем разные фрагменты главного снимка тура
const CROPS = [
  { scale: 1, origin: "50% 50%" },
  { scale: 1.9, origin: "12% 18%" },
  { scale: 1.9, origin: "88% 82%" },
  { scale: 1.7, origin: "50% 98%" },
  { scale: 2.1, origin: "80% 20%" },
  { scale: 1.8, origin: "20% 85%" },
  { scale: 1.5, origin: "50% 5%" },
  { scale: 2.3, origin: "45% 55%" },
];
const DWELL = 3200; // пауза на остановке, мс
const AFTER_MANUAL = 8000; // пауза после ручного переключения

interface Props {
  tour: Tour;
  variant: Variant;
  lang: Lang;
}

// Два слоя картинок для плавного кроссфейда: front — какой слой сейчас виден
interface Gal {
  cur: number;
  front: 0 | 1;
  slots: [number, number]; // индекс остановки в каждом слое
}

export function RouteGallery({ tour, variant, lang }: Props) {
  const t = getT(lang);
  const n = variant.stops.length;
  const [g, setG] = useState<Gal>({ cur: 0, front: 0, slots: [0, 0] });
  const [delay, setDelay] = useState(DWELL);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const goTo = (i: number, manual = false) => {
    const next = ((i % n) + n) % n;
    setG((p) => {
      const front = p.front === 0 ? 1 : 0;
      const slots: [number, number] = [...p.slots];
      slots[front] = next;
      return { cur: next, front, slots };
    });
    setDelay(manual ? AFTER_MANUAL : DWELL);
  };

  // автопереход к следующей остановке
  useEffect(() => {
    if (reduce || paused || hover || n < 2) return;
    const id = window.setTimeout(() => goTo(g.cur + 1), delay);
    return () => window.clearTimeout(id);
  }, [g.cur, delay, paused, hover, reduce, n]);

  // стрелки клавиатуры (кроме полей ввода)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") goTo(g.cur + 1, true);
      if (e.key === "ArrowLeft") goTo(g.cur - 1, true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [g.cur]);

  // подгружаем следующие фото заранее, чтобы смена остановки не мигала
  useEffect(() => {
    const imgs = variant.stopImages;
    if (!imgs) return;
    for (const k of [1, 2]) {
      const url = imgs[(g.cur + k) % n];
      if (url) new Image().src = url;
    }
  }, [g.cur, n, variant]);

  const pos = (i: number) => `${n > 1 ? (i / (n - 1)) * 100 : 50}%`;

  return (
    <div className={s.gallery}>
      <div className={s.viewport} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        {[0, 1].map((k) => {
          const idx = g.slots[k];
          const own = variant.stopImages?.[idx];
          const crop = own ? CROPS[0] : CROPS[idx % CROPS.length];
          const visible = g.front === k;
          return (
            <img
              key={k}
              className={visible ? s.on : undefined}
              src={own ?? tour.image}
              alt={visible ? `${tour.name}: ${stopLabel(variant.stops[idx], lang)}` : ""}
              aria-hidden={!visible}
              style={{ transform: `scale(${crop.scale})`, transformOrigin: crop.origin }}
            />
          );
        })}
        <span className={s.count}>
          {g.cur + 1} / {n}
        </span>
        {n > 1 && (
          <button
            type="button"
            className={s.pp}
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t("dlg.play") : t("dlg.pause")}
          >
            {paused ? "▶" : "❚❚"}
          </button>
        )}
      </div>

      <div className={s.route}>
        <div className="eyebrow">{t(`city.${tour.city}` as const)}</div>
        <h3 className={s.name}>{tour.name}</h3>

        <div className={s.line}>
          {variant.stops.map((stop, i) => (
            <button
              key={i}
              type="button"
              className={`${s.stop} ${i === g.cur ? s.here : ""} ${i < g.cur ? s.past : ""}`}
              style={{ left: pos(i) }}
              onClick={() => goTo(i, true)}
              title={stopLabel(stop, lang)}
              aria-label={stopLabel(stop, lang)}
            />
          ))}
          <i className={s.runner} style={{ left: pos(g.cur) }} />
        </div>

        <div className={s.caption}>
          <b>
            {t("dlg.stop")} {g.cur + 1} / {n}
          </b>
          <span>{stopLabel(variant.stops[g.cur], lang)}</span>
        </div>
      </div>
    </div>
  );
}
