export type Locale = "en-US" | "ar-AE";

export const LOCALES: Locale[] = ["en-US", "ar-AE"];

export const DEFAULT_LOCALE: Locale = "en-US";

export const isRTL = (locale: Locale) => locale === "ar-AE";

export const toHtmlLang = (locale: Locale) => (locale === "ar-AE" ? "ar" : "en");
