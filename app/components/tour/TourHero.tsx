import { useEffect, useRef, useState, type CSSProperties, type Ref } from "react";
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

function Bulb({ t, on, hot, innerRef }: { t: number; on: boolean; hot: boolean; innerRef: Ref<HTMLSpanElement> }) {
  return (
    <span
      ref={innerRef}
      className={`${s.bulb} ${on ? s.on : ""} ${hot ? s.hot : ""}`}
      style={{ left: `${t * 100}%`, top: `${(wireY(t) / H) * 100}%` }}
    >
      <svg viewBox="0 0 40 56" aria-hidden="true">
        <rect x="14" y="1" width="12" height="12" rx="2" fill="#4b3a22" />
        <path d="M14 5h12M14 9h12" stroke="#2c2112" />
        <path className={s.glass} d="M16 12H24V19A17 17 0 1 1 16 19Z" />
      </svg>
    </span>
  );
}

export function TourHero({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const [lit, setLit] = useState<boolean[]>(() => BULBS.map(() => false));
    const [hot, setHot] = useState<number | null>(null); // индекс полароида под курсором
    const [glowPos, setGlowPos] = useState({ x: 0, y: 0 }); // где светится, в пикселях внутри hero
    const heroRef = useRef<HTMLElement>(null);
    const bulbRefs = useRef<(HTMLSpanElement | null)[]>([]);

    // при наведении: считаем положение горящей лампочки внутри hero и зажигаем её
    const lightUp = (i: number) => {
      const bulb = bulbRefs.current[BULBS.findIndex((b) => b.pol === i)];
      if (heroRef.current && bulb) {
        const h = heroRef.current.getBoundingClientRect();
        const b = bulb.getBoundingClientRect();
        setGlowPos({ x: b.left + b.width / 2 - h.left, y: b.top + b.height * 0.65 - h.top });
      }
      setHot(i);
    };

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


  return (
    <section
      ref={heroRef}
      className={`${s.hero} ${hot !== null ? s.dim : ""}`}
      style={{ "--gx": `${glowPos.x}px`, "--gy": `${glowPos.y}px` } as CSSProperties}
    >
      <div className={s.copy}>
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

      <div className={s.garland} aria-hidden="true">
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
          <Bulb
            key={i}
            t={b.t}
            on={lit[i]}
            hot={hot !== null && b.pol === hot}
            innerRef={(el) => {
              bulbRefs.current[i] = el;
            }}
          />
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
              onMouseEnter={() => lightUp(i)}
              onMouseLeave={() => setHot(null)}
            >
              <span className={s.cl} />
              <span className={s.fr}>
                <img src={tour.thumb} alt="" />
              </span>
              <em className={s.cap}>{tour.name}</em>
            </div>
          );
        })}
      </div>
    </section>
  );
}
