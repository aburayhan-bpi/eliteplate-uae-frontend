"use client";

import Cookies from "js-cookie";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_LOCALE,
  isRTL,
  toHtmlLang,
  type Locale,
} from "@/lib/i18n/config";
import {
  messages,
  type MessageKey,
  type MessageNamespace,
} from "@/lib/i18n/messages";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: <N extends MessageNamespace>(ns: N, key: MessageKey<N>) => string;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

type LanguageProviderProps = {
  initialLocale: Locale;
  children: ReactNode;
};

export const LanguageProvider = ({
  initialLocale,
  children,
}: LanguageProviderProps) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const dir: "ltr" | "rtl" = isRTL(locale) ? "rtl" : "ltr";

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    Cookies.set("locale", next, { expires: 365 });

    if (typeof document !== "undefined") {
      document.documentElement.lang = toHtmlLang(next);
      document.documentElement.dir = isRTL(next) ? "rtl" : "ltr";
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = toHtmlLang(locale);
      document.documentElement.dir = dir;
    }
  }, [locale, dir]);

  const t = useCallback<LanguageContextValue["t"]>(
    (ns, key) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const nsMessages = (messages as any)[ns];
      const entry = nsMessages?.[key as string];
      if (!entry) return "";
      return entry[locale] ?? entry[DEFAULT_LOCALE] ?? "";
    },
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, dir }),
    [locale, setLocale, t, dir]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
};
