import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { hoursLabel } from "~/data/tours";
import { getT, type Lang, type UiKey } from "~/i18n/ui";
import { buildDay } from "~/lib/day";
import { submitOrder } from "~/lib/order";
import { useDay } from "~/state/day";
import s from "./OrderDialog.module.css";
import { Link } from "react-router";

export interface OrderRequest {
  ids: string[]; // id туров (один тур или весь день)
  day: boolean;
  key: number; // меняется при каждом открытии, чтобы форма начиналась с чистого листа
}

interface Props {
  order: OrderRequest | null;
  lang: Lang;
  onClose: () => void;
}

const FIELDS = ["name", "phone", "email", "date", "time"] as const;
type Field = (typeof FIELDS)[number];
type Errors = Partial<Record<Field, UiKey>>;

const TIMES = Array.from({ length: 17 }, (_, i) => {
  const m = 9 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});

const todayISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export function OrderDialog({ order, lang, onClose }: Props) {
  const t = getT(lang);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (order && !d.open) d.showModal();
    if (!order && d.open) d.close();
  }, [order]);

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label={t("order.title")}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {order && <OrderBody key={order.key} order={order} lang={lang} onClose={onClose} />}
    </dialog>
  );
}

function OrderBody({ order, lang, onClose }: { order: OrderRequest; lang: Lang; onClose: () => void }) {
  const t = getT(lang);
  const uid = useId();
  const { getConfig } = useDay();
  const plan = buildDay(order.ids, getConfig);

  const [f, setF] = useState<Record<Field, string>>({ name: "", phone: "", email: "", date: "", time: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [bot, setBot] = useState(false); // honeypot: человек его не видит и не заполняет
  const [consent, setConsent] = useState(false);
  const [consentErr, setConsentErr] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const bind = (k: Field) => ({
    id: `${uid}-${k}`,
    name: k,
    value: f[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value })),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const validate = (): Errors => {
    const e: Errors = {};
    if (f.name.trim().split(/\s+/).filter(Boolean).length < 2) e.name = "order.errName";
    if (!/^\+?[0-9\s().-]{7,20}$/.test(f.phone.trim()) || f.phone.replace(/\D/g, "").length < 7)
      e.phone = "order.errPhone";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "order.errEmail";
    if (!f.date || f.date < todayISO()) e.date = "order.errDate";
    if (!f.time) e.time = "order.errTime";
    return e;
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const errs = validate();
    setErrors(errs);
    setConsentErr(!consent);
    const first = FIELDS.find((k) => errs[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!consent) {
      document.getElementById(`${uid}-consent`)?.focus();
      return;
    }
    if (bot) {
      setStatus("sent"); // бот: делаем вид, что всё хорошо, письмо не отправляем
      return;
    }
    setStatus("sending");
    try {
      await submitOrder({ ...f, lang, day: order.day, plan, consent });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={s.body}>
        <div className={s.done}>
          <i>✓</i>
          <h3>{t("order.sentTitle")}</h3>
          <p>{t("order.sentText")}</p>
          <button type="button" className="btn" onClick={onClose}>
            {t("tour.close")}
          </button>
        </div>
      </div>
    );
  }

  const field = (k: Field, label: string, input: React.ReactNode) => (
    <div className={`${s.field} ${k === "name" ? s.wide : ""}`}>
      <label htmlFor={`${uid}-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <span id={`${uid}-${k}-err`} className={s.err} role="alert">
          {t(errors[k]!)}
        </span>
      )}
    </div>
  );

  return (
    <div className={s.body}>
      <button type="button" className={s.close} onClick={onClose} aria-label={t("tour.close")}>
        ×
      </button>
      <h3 className={s.title}>{t("order.title")}</h3>

      <ul className={s.items}>
        {plan.items.map((it) => {
          const label = it.tour.variants.find((v) => v.id === it.variantId)?.label?.[lang];
          return (
            <li key={it.tour.id}>
              <div>
                <b>{it.tour.name}</b>
                <small>
                  {t(`city.${it.tour.city}` as const)} · {label ? `${label} · ` : ""}
                  {it.people} {t("dlg.people")} · {hoursLabel(it.hours, lang)}
                </small>
              </div>
              <b>€{it.price}</b>
            </li>
          );
        })}
        {order.day && plan.items.length > 1 && (
          <li className={s.muted}>
            <small>{t("order.duration")}</small>
            <small>{hoursLabel(plan.hours, lang)}</small>
          </li>
        )}
      </ul>

      <div className={s.total}>
        <span>{t("day.total")}</span>
        <b>€{plan.price}</b>
      </div>
      <p className={s.note}>{t("order.extrasNote")}</p>

      <form onSubmit={onSubmit} noValidate>
        <div className={s.fields}>
          {field("name", t("order.name"), <input {...bind("name")} autoComplete="name" />)}
          {field("phone", t("order.phone"), <input {...bind("phone")} type="tel" autoComplete="tel" />)}
          {field("email", t("order.email"), <input {...bind("email")} type="email" autoComplete="email" />)}
          {field(
            "date",
            order.day ? t("order.dateDay") : t("order.date"),
            <input {...bind("date")} type="date" min={todayISO()} />,
          )}
          {field(
            "time",
            order.day ? t("order.timeDay") : t("order.time"),
            <select {...bind("time")}>
              <option value="">{t("order.choose")}</option>
              {TIMES.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>,
          )}
        </div>

        <div className={s.consent}>
          <label>
            <input
              id={`${uid}-consent`}
              type="checkbox"
              checked={consent}
              aria-invalid={consentErr || undefined}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (e.target.checked) setConsentErr(false);
              }}
            />
            <span>
              {t("order.consentPre")}
              <Link to={`/${lang}/privacy`} target="_blank" rel="noopener">
                {t("order.consentLink")}
              </Link>
              {t("order.consentPost")}
            </span>
          </label>
          {consentErr && (
            <span className={s.err} role="alert">
              {t("order.errConsent")}
            </span>
          )}
        </div>

        <input
          type="checkbox"
          name="botcheck"
          className={s.hp}
          tabIndex={-1}
          autoComplete="off"
          checked={bot}
          onChange={(e) => setBot(e.target.checked)}
        />

        {status === "error" && (
          <p className={s.fail} role="alert">
            {t("order.errSend")}
          </p>
        )}

        <button type="submit" className={`btn ${s.submit}`} disabled={status === "sending"}>
          {status === "sending" ? t("order.sending") : t("order.submit")}
        </button>
        <p className={s.legal}>{t("order.legal")}</p>
      </form>
    </div>
  );
}
