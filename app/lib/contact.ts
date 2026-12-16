import { CONTACT } from "~/data/site";

const digits = CONTACT.phone.replace(/\D/g, "").replace(/^00/, "");

if (import.meta.env.DEV && !/^(\+|00)/.test(CONTACT.phone.trim())) {
  console.warn('[contact] In site.ts tel without code of country ("+39…"): link Telegram and WhatsApp doesnt work');
}

export const socialLinks = {
  telegram: `https://t.me/+${digits}`,
  whatsapp: `https://wa.me/${digits}`,
  instagram: `https://www.instagram.com/${CONTACT.instagram}/`,
};
