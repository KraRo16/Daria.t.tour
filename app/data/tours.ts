import type { Lang } from "~/i18n/ui";
import cittaAlta from "~/assets/tours/citta-alta.jpg";
import accademiaCarrara from "~/assets/tours/accademia-carrara.jpg";
import gamec from "~/assets/tours/gamec.jpg";
import centroStorico from "~/assets/tours/centro-storico.jpg";
import pinacotecaBrera from "~/assets/tours/pinacoteca-di-brera.jpg";
import palazzoCitterio from "~/assets/tours/palazzo-citterio.jpg";

import cittaAltaSm from "~/assets/tours/citta-alta-sm.jpg";
import accademiaCarraraSm from "~/assets/tours/accademia-carrara-sm.jpg";
import gamecSm from "~/assets/tours/gamec-sm.jpg";
import centroStoricoSm from "~/assets/tours/centro-storico-sm.jpg";
import pinacotecaBreraSm from "~/assets/tours/pinacoteca-di-brera-sm.jpg";
import palazzoCitterioSm from "~/assets/tours/palazzo-citterio-sm.jpg";

export type City = "bergamo" | "milano";
export const cities: City[] = ["bergamo", "milano"];

export type Theme = "painting" | "architecture" | "contemporary" | "history";
export const themes: Theme[] = ["painting", "architecture", "contemporary", "history"];

type L10n = Record<Lang, string>;
export type Stop = string | L10n; // имя собственное (не переводится) или переводимое название

export interface Extras {
  ticket?: "museum" | "museumChurches" | "duomo";
  audioguide?: number; // € с человека
}

/** Вариант тура: у большинства туров он один; у Città Alta и Centro storico их два. */
export interface Variant {
  id: string; // "base", "basilica", "duomo"
  label?: L10n; // подпись кнопки-переключателя (обязательна, если вариантов больше одного)
  durationH: number;
  price: number; // € за минимальную группу (до 4 человек), см. groupSurcharge
  stops: Stop[]; // остановки маршрута по порядку
  stopImages?: (string | undefined)[]; // фото остановок по индексу; пока не заполнено
  extras: Extras;
}

interface TourSource {
  id: string; // slug, потом пригодится для страницы тура
  city: City;
  name: string; // имя собственное, не переводится
  themes: Theme[];
  maxGroup?: number; // не указан → на главной строка скрыта, на странице Tour берётся DEFAULT_MAX_PEOPLE
  gradient: string; // фон на время загрузки фото
  image: string;
  thumb: string;
  imagePosition: string; // какая часть кадра остаётся видимой при обрезке (object-position)
  subtitle: L10n;
  description: L10n;
  meetingPoint: string;
  durationNote?: L10n; // пометка к диапазону длительности («con Duomo»)
  variants: Variant[];
}

/** Tour = источник + поля, которые вычисляются из вариантов (их использует главная страница). */
export interface Tour extends TourSource {
  duration: { min: number; max?: number; note?: L10n };
  price: { min: number; max?: number };
  stops: Stop[]; // остановки самого полного (последнего) варианта
  extras: Extras;
}

const source: TourSource[] = [
  {
    id: "citta-alta",
    city: "bergamo",
    name: "Città Alta",
    themes: ["architecture", "history"],
    gradient: "linear-gradient(160deg,#ffd27a,#e58a2e 55%,#7a3b22)",
    image: cittaAlta,
    thumb: cittaAltaSm,
    imagePosition: "52% 50%",
    subtitle: {
      it: "Centro storico di Bergamo",
      en: "Bergamo’s old town",
      uk: "Історичний центр Бергамо",
    },
    description: {
      it: "Mura veneziane, vicoli e piazze: la città alta letta come un dipinto di luce e pietra.",
      en: "Venetian walls, lanes and squares: the upper town read as a painting of light and stone.",
      uk: "Венеційські мури, провулки й площі: верхнє місто як картина зі світла й каменю.",
    },
    meetingPoint: "Piazza Mercato delle Scarpe",
    // maxGroup клиент не указал
    durationNote: {
      it: "con la Basilica Santa Maria Maggiore",
      en: "including the Basilica of Santa Maria Maggiore",
      uk: "з базилікою Санта-Марія-Маджоре",
    },
    variants: [
      {
        id: "base",
        label: { it: "Solo Città Alta", en: "Città Alta only", uk: "Лише Città Alta" },
        durationH: 1.5,
        price: 150,
        stops: ["Piazza Vecchia", "Duomo · Cappella Colleoni", "Mura venete"],
        extras: { ticket: "museumChurches", audioguide: 2.5 },
      },
      {
        id: "basilica",
        label: { it: "Con la Basilica", en: "With the Basilica", uk: "З базилікою" },
        durationH: 2,
        price: 180,
        stops: ["Piazza Vecchia", "Duomo · Cappella Colleoni", "Basilica di Santa Maria Maggiore", "Mura venete"],
        extras: { ticket: "museumChurches", audioguide: 2.5 },
      },
    ],
  },
  {
    id: "accademia-carrara",
    city: "bergamo",
    name: "Accademia Carrara",
    themes: ["painting"],
    gradient: "linear-gradient(160deg,#f2a65a,#b5532f 55%,#4a2418)",
    image: accademiaCarrara,
    thumb: accademiaCarraraSm,
    imagePosition: "50% 25%",
    maxGroup: 25,
    subtitle: {
      it: "Dal Gotico all’Ottocento",
      en: "From Gothic to the 19th century",
      uk: "Від готики до XIX століття",
    },
    description: {
      it: "Dipinti preziosi dal Gotico all’Ottocento, un’immersione totale nella storia dell’arte.",
      en: "Precious paintings from the Gothic to the 19th century: a total immersion in the history of art.",
      uk: "Коштовні полотна від готики до XIX століття: повне занурення в історію мистецтва.",
    },
    meetingPoint: "Ingresso Accademia Carrara",
    variants: [
      {
        id: "base",
        durationH: 1.5,
        price: 150,
        stops: ["Mantegna", "Bellini", "Raffaello", "Botticelli", "Lotto"],
        extras: { ticket: "museum", audioguide: 1 },
      },
    ],
  },
  {
    id: "gamec",
    city: "bergamo",
    name: "GAMeC",
    themes: ["contemporary"],
    gradient: "linear-gradient(160deg,#ffe066,#f08a1c 50%,#b83a2a)",
    image: gamec,
    thumb: gamecSm,
    imagePosition: "50% 50%",
    maxGroup: 20,
    subtitle: {
      it: "Galleria d’Arte Moderna e Contemporanea",
      en: "Modern and Contemporary Art Gallery",
      uk: "Галерея сучасного мистецтва",
    },
    description: {
      it: "Le avanguardie del Novecento e Arte Contemporanea: capirle senza fatica!",
      en: "The 20th-century avant-gardes and contemporary art: understanding them without effort!",
      uk: "Авангарди XX століття та сучасне мистецтво: зрозуміти їх без зусиль!",
    },
    meetingPoint: "Ingresso GAMeC",
    variants: [
      {
        id: "base",
        durationH: 1,
        price: 150,
        stops: [
          "Balla",
          "Manzù",
          "Kandinsky",
          "De Chirico",
          "Morandi",
          "Mastrovito",
          "De Bruyckere",
          { it: "Mostre temporanee", en: "Temporary exhibitions", uk: "Тимчасові виставки" },
        ],
        extras: { ticket: "museum" },
      },
    ],
  },
  {
    id: "centro-storico",
    city: "milano",
    name: "Centro storico",
    themes: ["architecture", "history"],
    gradient: "linear-gradient(160deg,#ffe9a8,#e9b44c 55%,#7b5a2a)",
    image: centroStorico,
    thumb: centroStoricoSm,
    imagePosition: "50% 40%",
    maxGroup: 25,
    subtitle: {
      it: "Castello Sforzesco · Duomo",
      en: "Sforza Castle · Duomo",
      uk: "Замок Сфорцеско · Дуомо",
    },
    description: {
      it: "Dal Castello Sforzesco al Duomo, una passeggiata alla scoperta di Milano!",
      en: "From Sforza Castle to the Duomo, a walk to discover Milan!",
      uk: "Від замку Сфорцеско до Дуомо: прогулянка, щоб відкрити Мілан!",
    },
    meetingPoint: "Castello Sforzesco",
    durationNote: { it: "con Duomo", en: "including the Duomo", uk: "з Дуомо" },
    variants: [
      {
        id: "base",
        label: { it: "Senza Duomo", en: "Without the Duomo", uk: "Без Дуомо" },
        durationH: 2,
        price: 180,
        stops: [
          "Castello Sforzesco",
          "Via Dante",
          "Piazza Mercanti",
          "Piazza Duomo",
          "Galleria Vittorio Emanuele II",
          "Piazza della Scala",
        ],
        extras: { audioguide: 2.5 },
      },
      {
        id: "duomo",
        label: { it: "Con Duomo", en: "With the Duomo", uk: "З Дуомо" },
        durationH: 3,
        price: 240,
        stops: [
          "Castello Sforzesco",
          "Via Dante",
          "Piazza Mercanti",
          "Piazza Duomo",
          "Duomo",
          "Galleria Vittorio Emanuele II",
          "Piazza della Scala",
        ],
        extras: { ticket: "duomo", audioguide: 2.5 },
      },
    ],
  },
  {
    id: "pinacoteca-di-brera",
    city: "milano",
    name: "Pinacoteca di Brera",
    themes: ["painting"],
    gradient: "linear-gradient(160deg,#f7c873,#c56a3a 55%,#4d2a1c)",
    image: pinacotecaBrera,
    thumb: pinacotecaBreraSm,
    imagePosition: "50% 40%",
    maxGroup: 25,
    subtitle: {
      it: "Museo d’arte XII–XIX sec.",
      en: "Art museum, 12th–19th c.",
      uk: "Музей мистецтва XII–XIX ст.",
    },
    description: {
      it: "Un viaggio attraverso i capolavori di Brera per scoprire il legame tra i grandi artisti del passato!",
      en: "A journey through Brera’s masterpieces to discover the link between the great artists of the past!",
      uk: "Подорож шедеврами Брери, щоб відкрити зв’язок між великими митцями минулого!",
    },
    meetingPoint: "Ingresso Pinacoteca di Brera",
    variants: [
      {
        id: "base",
        durationH: 2,
        price: 180,
        stops: [
          "Bellini",
          "Mantegna",
          "Tintoretto",
          "Veronese",
          "Bramante",
          "Raffaello",
          "Piero della Francesca",
          "Caravaggio",
          "Canaletto",
          "Hayez",
        ],
        extras: { ticket: "museum", audioguide: 2 },
      },
    ],
  },
  {
    id: "palazzo-citterio",
    city: "milano",
    name: "Palazzo Citterio",
    themes: ["contemporary"],
    gradient: "linear-gradient(160deg,#ffd45c,#ee8f1e 45%,#8a3b4a)",
    image: palazzoCitterio,
    thumb: palazzoCitterioSm,
    imagePosition: "50% 35%",
    maxGroup: 20,
    subtitle: {
      it: "Museo d’arte del XX sec.",
      en: "20th-century art museum",
      uk: "Музей мистецтва XX ст.",
    },
    description: {
      it: "Le avanguardie del Novecento da assaporare in tutta tranquillità!",
      en: "The 20th-century avant-gardes, to be savoured in complete calm!",
      uk: "Авангарди XX століття, якими можна насолоджуватися без поспіху!",
    },
    meetingPoint: "Ingresso Palazzo Citterio",
    variants: [
      {
        id: "base",
        durationH: 1,
        price: 150,
        stops: ["Boccioni", "Morandi", "Modigliani", "Picasso", "Carrà", "Sironi", "De Chirico"],
        extras: { ticket: "museum", audioguide: 2 },
      },
    ],
  },
];

function derive(t: TourSource): Tour {
  const hours = t.variants.map((v) => v.durationH);
  const prices = t.variants.map((v) => v.price);
  const full = t.variants[t.variants.length - 1]; // последний вариант — самый полный
  const [dMin, dMax] = [Math.min(...hours), Math.max(...hours)];
  const [pMin, pMax] = [Math.min(...prices), Math.max(...prices)];
  return {
    ...t,
    duration: { min: dMin, max: dMax > dMin ? dMax : undefined, note: dMax > dMin ? t.durationNote : undefined },
    price: { min: pMin, max: pMax > pMin ? pMax : undefined },
    stops: full.stops,
    extras: full.extras,
  };
}

export const tours: Tour[] = source.map(derive);

export const toursByCity = (city: City) => tours.filter((t) => t.city === city);

/* ---------- правила для страницы Tour ---------- */

export const MIN_PEOPLE = 2;
export const DEFAULT_MAX_PEOPLE = 25; // ЗАГЛУШКА: для туров без maxGroup (Città Alta)
export const TRAIN_H = 1; // переезд Bergamo ⇄ Milano, часы
export const PAUSE_H = 0.5; // пауза между турами в одном городе, часы

// ЗАГЛУШКА: примерные тарифы; реальные придут от клиента. Надбавка к базовой цене варианта.
const SURCHARGE: { upTo: number; extra: number }[] = [
  { upTo: 4, extra: 0 },
  { upTo: 8, extra: 30 },
  { upTo: 12, extra: 60 },
  { upTo: 16, extra: 90 },
  { upTo: 20, extra: 120 },
  { upTo: 24, extra: 150 },
  { upTo: 99, extra: 180 },
];

export const maxPeople = (t: Tour) => t.maxGroup ?? DEFAULT_MAX_PEOPLE;

export function groupSurcharge(people: number) {
  return (SURCHARGE.find((r) => people <= r.upTo) ?? SURCHARGE[SURCHARGE.length - 1]).extra;
}

export function getVariant(t: Tour, variantId?: string) {
  return t.variants.find((v) => v.id === variantId) ?? t.variants[0];
}

/** Итоговая цена тура для группы (€). */
export const priceFor = (t: Tour, variantId: string | undefined, people: number) =>
  getVariant(t, variantId).price + groupSurcharge(people);

/** Цена «от» для карточки: самый дешёвый вариант, минимальная группа. */
export const fromPrice = (t: Tour) => Math.min(...t.variants.map((v) => v.price));

/* ---------- форматирование ---------- */

const num = (n: number, lang: Lang) => String(n).replace(".", lang === "en" ? "." : ",");

export function durationLabel(d: Tour["duration"], lang: Lang) {
  const range = d.max ? `${num(d.min, lang)} – ${num(d.max, lang)}` : num(d.min, lang);
  return `${range} ${lang === "uk" ? "год" : "h"}`;
}

/** Длительность одного варианта: «1,5 h». */
export const hoursLabel = (h: number, lang: Lang) => `${num(h, lang)} ${lang === "uk" ? "год" : "h"}`;

export const priceLabel = (p: Tour["price"]) => (p.max ? `€${p.min} – €${p.max}` : `€${p.min}`);

export const stopLabel = (s: Stop, lang: Lang) => (typeof s === "string" ? s : s[lang]);

export function moneyPerPerson(n: number, lang: Lang) {
  const v = n.toFixed(2);
  return lang === "en" ? `€${v}` : `${v.replace(".", ",")} €`;
}
