import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MIN_PEOPLE, maxPeople, tours, type Tour } from "~/data/tours";
export interface TourConfig {
  variantId: string;
  people: number;
}

interface DayApi {
  getConfig: (tour: Tour) => TourConfig;
  setVariant: (tour: Tour, variantId: string) => void;
  setPeople: (tour: Tour, people: number) => void;
  dayIds: string[];
  inDay: (id: string) => boolean;
  toggleDay: (id: string) => void;
  removeFromDay: (id: string) => void;
  moveInDay: (id: string, dir: -1 | 1) => void;
  clearDay: () => void;
}

const Ctx = createContext<DayApi | null>(null);

const STORAGE_KEY = "dtour:day:v1";

interface Saved {
  configs: Record<string, TourConfig>;
  dayIds: string[];
}

function sanitize(raw: unknown): Saved {
  const out: Saved = { configs: {}, dayIds: [] };
  if (!raw || typeof raw !== "object") return out;
  const { configs, dayIds } = raw as Partial<Saved>;

  for (const tour of tours) {
    const c = configs?.[tour.id];
    if (!c) continue;
    const variantId = tour.variants.some((v) => v.id === c.variantId) ? c.variantId : tour.variants[0].id;
    const people = Math.max(MIN_PEOPLE, Math.min(maxPeople(tour), Math.round(Number(c.people)) || MIN_PEOPLE));
    out.configs[tour.id] = { variantId, people };
  }
  if (Array.isArray(dayIds)) {
    out.dayIds = dayIds.filter((id, i) => tours.some((t) => t.id === id) && dayIds.indexOf(id) === i);
  }
  return out;
}

export function DayProvider({ children }: { children: ReactNode }) {
  const [configs, setConfigs] = useState<Record<string, TourConfig>>({});
  const [dayIds, setDayIds] = useState<string[]>([]);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const s = sanitize(JSON.parse(saved));
        setConfigs(s.configs);
        setDayIds(s.dayIds);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ configs, dayIds }));
    } catch {}
  }, [configs, dayIds, loaded]);

  const api = useMemo<DayApi>(() => {
    const base = (tour: Tour): TourConfig => ({ variantId: tour.variants[0].id, people: MIN_PEOPLE });
    const patch = (tour: Tour, p: Partial<TourConfig>) =>
      setConfigs((all) => ({ ...all, [tour.id]: { ...(all[tour.id] ?? base(tour)), ...p } }));

    return {
      getConfig: (tour) => configs[tour.id] ?? base(tour),
      setVariant: (tour, variantId) => patch(tour, { variantId }),
      setPeople: (tour, people) => patch(tour, { people: Math.max(MIN_PEOPLE, Math.min(maxPeople(tour), people)) }),
      dayIds,
      inDay: (id) => dayIds.includes(id),
      toggleDay: (id) => setDayIds((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id])),
      removeFromDay: (id) => setDayIds((d) => d.filter((x) => x !== id)),
      moveInDay: (id, dir) =>
        setDayIds((d) => {
          const i = d.indexOf(id);
          const j = i + dir;
          if (i < 0 || j < 0 || j >= d.length) return d;
          const copy = [...d];
          [copy[i], copy[j]] = [copy[j], copy[i]];
          return copy;
        }),
      clearDay: () => setDayIds([]),
    };
  }, [configs, dayIds]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useDay() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDay need call inside <DayProvider>");
  return v;
}
