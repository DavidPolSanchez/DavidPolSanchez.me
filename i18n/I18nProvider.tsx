"use client";
import React from "react";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

type I18n = {
  lang: Locale;
  dict: Dictionary;
  // Prefixes an internal path with the current locale: "/about" -> "/es/about".
  href: (path: string) => string;
};

const I18nContext = React.createContext<I18n | null>(null);

export const I18nProvider = ({
  lang,
  dict,
  children,
}: {
  lang: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) => {
  const value = React.useMemo<I18n>(
    () => ({
      lang,
      dict,
      href: (path) => `/${lang}${path === "/" ? "" : path}`,
    }),
    [lang, dict]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = React.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
};
