export const locales = ["en", "es", "ca"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Cookie set by the language switcher so "/" keeps the visitor's choice.
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ca: "Català",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
