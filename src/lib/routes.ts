/** Внутрішні маршрути сайту. Не хардкодити шляхи у компонентах. */
export const ROUTES = {
  HOME: "/",
  DIAGNOSTICS: "/diagnostika",
  MAINTENANCE: "/to",
  REPAIR: "/remont",
  SERVICES: "/poslugy",
  CONTACTS: "/kontakty",
} as const;

export type Route = (typeof ROUTES)[keyof typeof ROUTES];

/** Зовнішні посилання та контактні дані для дій (tel:, Telegram). */
export const EXTERNAL = {
  TELEGRAM: "https://t.me/padre_sto_bot",
  PHONE_PRIMARY_TEL: "tel:+380730230300",
  PHONE_SECONDARY_TEL: "tel:+380970230300",
  EMAIL_HREF: "mailto:info@avtopadre.com.ua",
  MAPS: "https://maps.google.com/?q=вул.+Тепловозна,+22,+Київ",
} as const;
