import type { Lang } from "~/i18n/ui";
import type { DayPlan } from "~/lib/day";

// Адрес PHP-скрипта на том же сайте (public/api/order.php)
const ENDPOINT = `${import.meta.env.BASE_URL}api/order.php`;

export interface OrderPayload {
  name: string;
  phone: string;
  email: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  lang: Lang; // язык сайта, на котором заказывал клиент
  day: boolean; // заказ дня или одного тура
  consent: boolean; // отметка «прочитал политику конфиденциальности»
  plan: DayPlan;
}

export async function submitOrder(p: OrderPayload) {
  const body = {
    name: p.name.trim(),
    phone: p.phone.trim(),
    email: p.email.trim(),
    date: p.date,
    time: p.time,
    lang: p.lang,
    day: p.day,
    consent: p.consent,
    botcheck: "",
    items: p.plan.items.map((it) => ({
      id: it.tour.id,
      name: it.tour.name,
      variant: it.tour.variants.find((v) => v.id === it.variantId)?.label?.it ?? "",
      people: it.people,
      hours: it.hours,
      price: it.price,
    })),
  };

  let res: Response | undefined;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch (err) {
    if (!import.meta.env.DEV) throw err;
  }

  // В dev-режиме и на GitHub Pages PHP не выполняется: в dev отправка имитируется
  const isJson = res?.headers.get("content-type")?.includes("json") ?? false;
  if (import.meta.env.DEV && (!res || !isJson)) {
    console.info("[order] PHP-скрипт недоступен в dev, отправка имитируется\n", body);
    await new Promise((r) => setTimeout(r, 900));
    return;
  }

  if (!res) throw new Error("network");
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.ok) throw new Error(json?.error ?? `HTTP ${res.status}`);
}
