import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { MIN_PEOPLE, maxPeople, type Tour } from "~/data/tours";

export interface TourConfig {
  variantId: string;
  people: number;
}

interface DayApi {
  getConfig: (tour: Tour) => TourConfig;
  setVariant: (tour: Tour, variantId: string) => void;
  setPeople: (tour: Tour, people: number) => void;
  dayIds: string[]; // id туров в «La tua giornata» по порядку
  inDay: (id: string) => boolean;
  toggleDay: (id: string) => void;
  removeFromDay: (id: string) => void; // пригодятся на шаге 6
  moveInDay: (id: string, dir: -1 | 1) => void;
  clearDay: () => void;
}

const Ctx = createContext<DayApi | null>(null);

export function DayProvider({ children }: { children: ReactNode }) {
  const [configs, setConfigs] = useState<Record<string, TourConfig>>({});
  const [dayIds, setDayIds] = useState<string[]>([]);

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
