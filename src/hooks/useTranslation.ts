"use client";

import { useLanguage } from "@/providers/LanguageProvider";

export const useTranslation = () => {
  const { t, locale, dir, setLocale } = useLanguage();
  return { t, locale, dir, setLocale };
};
