import { useEffect, useState, type CSSProperties } from "react";
import { tours } from "~/data/tours";
import { getT, type Lang } from "~/i18n/ui";
import s from "./TourHero.module.css";

const W = 700;
const H = 470;
const wireY = (t: number) => 50 + 280 * t * (1 - t); // провисание провода в единицах viewBox

// Какие туры висят на гирлянде и где (t = позиция вдоль провода, 0…1)
const POLAROIDS = [
  { id: "citta-alta", t: 0.15 },
  { id: "accademia-carrara", t: 0.325 },
  { id: "centro-storico", t: 0.5 },
  { id: "pinacoteca-di-brera", t: 0.675 },
  { id: "palazzo-citterio", t: 0.85 },
];

// Лампочки: по одной над каждым полароидом + по одной у начала и конца провода
const BULBS = [{ t: 0.035, pol: -1 }, ...POLAROIDS.map((p, i) => ({ t: p.t + 0.055, pol: i })), { t: 0.965, pol: -1 }];

function shuffled(n: number) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Bulb({ t, on, hot }: { t: number; on: boolean; hot: boolean }) {
  return (
    <span
      className={`${s.bulb} ${on ? s.on : ""} ${hot ? s.hot : ""}`}
      style={{ left: `${t * 100}%`, top: `${(wireY(t) / H) * 100}%` }}
    >
      <svg viewBox="0 0 40 64" aria-hidden="true">
        <rect x="15" y="1" width="10" height="14" rx="2" fill="#4b3a22" />
        <path d="M15 6h10M15 9h10" stroke="#2c2112" />
        <path className={s.glass} d="M16 14C16 20 6 24 6 36C6 48 16 52 20 62C24 52 34 48 34 36C34 24 24 20 24 14Z" />
      </svg>
    </span>
  );
}

export function TourHero({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const [lit, setLit] = useState<boolean[]>(() => BULBS.map(() => false));
  const [hot, setHot] = useState<number | null>(null); // индекс полароида под курсором

  // Включение лампочек по очереди в случайном порядке, с коротким «морганием»
  useEffect(() => {
    const set = (i: number, v: boolean) => setLit((p) => p.map((x, k) => (k === i ? v : x)));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(BULBS.map(() => true));
      return;
    }
    const timers: number[] = [];
    shuffled(BULBS.length).forEach((bi, k) => {
      const at = 500 + k * 260;
      timers.push(window.setTimeout(() => set(bi, true), at));
      timers.push(window.setTimeout(() => set(bi, false), at + 70));
      timers.push(window.setTimeout(() => set(bi, true), at + 150));
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  // Положение «света» вокруг горящей лампочки (в процентах псевдоэлемента гирлянды)
  const hb = hot === null ? undefined : BULBS.find((b) => b.pol === hot);
  const glow = hb
    ? ({
        "--gx": `${(hb.t * 100 + 10) / 1.2}%`,
        "--gy": `${((wireY(hb.t) / H) * 100 + 25) / 1.5}%`,
      } as CSSProperties)
    : undefined;

  return (
    <section className={s.hero}>
      <div>
        <div className="eyebrow">{t("nav.tours")}</div>
        <h1 className={s.title}>
          {t("tourpage.h1a")} <em>{t("tourpage.h1b")}</em>
        </h1>
        <p className={s.sub}>{t("tourpage.sub")}</p>
        <div className={s.hint}>
          <span /> {t("tourpage.hint")}
        </div>
        <a className={`btn ${s.cta}`} href="#tour">
          {t("tourpage.cta")}
        </a>
      </div>

      <div className={`${s.garland} ${hot !== null ? s.dim : ""}`} style={glow} aria-hidden="true">
        <svg className={s.wire} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          <defs>
            <radialGradient id="bulb-glow" cx=".4" cy=".35" r=".7">
              <stop offset="0" stopColor="#fffbe0" />
              <stop offset=".55" stopColor="#ffd75e" />
              <stop offset="1" stopColor="#f4a712" />
            </radialGradient>
          </defs>
          <path d="M-10 50Q350 190 710 50" />
        </svg>

        {BULBS.map((b, i) => (
          <Bulb key={i} t={b.t} on={lit[i]} hot={hot !== null && b.pol === hot} />
        ))}

        {POLAROIDS.map((p, i) => {
          const tour = tours.find((x) => x.id === p.id);
          if (!tour) return null;
          const drop = 10 + (i % 2 ? 7 : 0); // чередуем длину подвеса, снимки не слипаются
          const style = {
            left: `${p.t * 100}%`,
            top: `calc(${(wireY(p.t) / H) * 100}% + ${drop}cqw)`,
            "--o": `${-drop}cqw`,
            "--a": `${i % 2 ? -2.4 : 2.4}deg`,
            "--b": `${i % 2 ? 2.2 : -2.2}deg`,
            animationDelay: `${-i * 1.1}s`,
          } as CSSProperties;
          return (
            <div
              key={p.id}
              className={`${s.pol} ${hot === i ? s.hv : ""}`}
              style={style}
              onMouseEnter={() => setHot(i)}
              onMouseLeave={() => setHot(null)}
            >
              <span className={s.cl} />
              <span className={s.fr}>
                <img src={tour.image} alt="" />
              </span>
              <em className={s.cap}>{tour.name}</em>
            </div>
          );
        })}
      </div>
    </section>
  );
}
