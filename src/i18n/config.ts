export const LOCALES = ["en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = { en: "en_US" };
