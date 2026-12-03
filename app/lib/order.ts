import { hoursLabel } from "~/data/tours";
import type { Lang } from "~/i18n/ui";
import type { DayPlan } from "~/lib/day";

const ENDPOINT = "https://api.web3forms.com/submit";
const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export interface OrderPayload {
  name: string;
  phone: string;
  email: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  lang: Lang; // язык сайта, на котором заказывал клиент
  day: boolean; // заказ дня или одного тура
  plan: DayPlan;
}

// Письмо идёт Дарье, поэтому всегда по-итальянски, независимо от языка сайта
function buildMessage(p: OrderPayload) {
  const lines = p.plan.items.map((it, i) => {
    const label = it.tour.variants.find((v) => v.id === it.variantId)?.label?.it;
    return `${i + 1}. ${it.tour.name} — ${label ? `${label} — ` : ""}${it.people} persone — ${hoursLabel(it.hours, "it")} — €${it.price}`;
  });
  return [
    `Nuova richiesta dal sito (lingua del sito: ${p.lang})`,
    "",
    `Cliente: ${p.name}`,
    `Telefono: ${p.phone}`,
    `Email: ${p.email}`,
    `${p.day ? "Inizio" : "Data"}: ${p.date} alle ${p.time}`,
    "",
    p.day ? "Giornata richiesta:" : "Tour richiesto:",
    ...lines,
    "",
    `Totale: €${p.plan.price} (prezzi di esempio)`,
    ...(p.day && p.plan.items.length > 1 ? [`Durata totale con spostamenti: ${hoursLabel(p.plan.hours, "it")}`] : []),
  ].join("\n");
}

export async function submitOrder(p: OrderPayload) {
  const subject = p.day
    ? `Nuova richiesta: giornata (${p.plan.items.length} tour)`
    : `Nuova richiesta: ${p.plan.items[0]?.tour.name ?? "tour"}`;
  const message = buildMessage(p);

  if (!KEY) {
    if (import.meta.env.DEV) {
      console.info("[order] VITE_WEB3FORMS_KEY не задан, отправка имитируется\n", subject, "\n", message);
      await new Promise((r) => setTimeout(r, 900));
      return;
    }
    throw new Error("Form key is not configured");
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: KEY,
      subject,
      from_name: "Sito Daria Romanenko Tour",
      name: p.name,
      email: p.email,
      replyto: p.email,
      phone: p.phone,
      message,
    }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) throw new Error(json?.message ?? `HTTP ${res.status}`);
}
