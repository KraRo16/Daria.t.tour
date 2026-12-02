import { PAUSE_H, TRAIN_H, getVariant, priceFor, tours, type City, type Tour } from "~/data/tours";
import type { TourConfig } from "~/state/day";

export const LONG_DAY_H = 9; // после этого панель предлагает разделить день

export interface DayItem {
  tour: Tour;
  variantId: string;
  people: number;
  hours: number;
  price: number;
}

export type DayRow =
  | { kind: "tour"; item: DayItem; pos: number }
  | { kind: "gap"; hours: number; train: boolean; from: City; to: City };

export interface DayPlan {
  rows: DayRow[];
  items: DayItem[];
  hours: number; // туры + переезды + паузы
  price: number;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function buildDay(ids: string[], getConfig: (t: Tour) => TourConfig): DayPlan {
  const items: DayItem[] = [];
  for (const id of ids) {
    const tour = tours.find((x) => x.id === id);
    if (!tour) continue;
    const cfg = getConfig(tour);
    const v = getVariant(tour, cfg.variantId);
    items.push({
      tour,
      variantId: v.id,
      people: cfg.people,
      hours: v.durationH,
      price: priceFor(tour, v.id, cfg.people),
    });
  }

  const rows: DayRow[] = [];
  let hours = 0;
  items.forEach((item, i) => {
    const prev = items[i - 1];
    if (prev) {
      const train = prev.tour.city !== item.tour.city;
      const gap = train ? TRAIN_H : PAUSE_H;
      rows.push({ kind: "gap", hours: gap, train, from: prev.tour.city, to: item.tour.city });
      hours += gap;
    }
    rows.push({ kind: "tour", item, pos: i });
    hours += item.hours;
  });

  return { rows, items, hours: round1(hours), price: items.reduce((sum, x) => sum + x.price, 0) };
}
