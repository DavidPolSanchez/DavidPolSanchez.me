"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

type Props = { className?: string; onSelect?: () => void };

// Same page in another language: swap the first path segment.
const swapLocale = (pathname: string, locale: Locale) => {
  const [, , ...rest] = pathname.split("/");
  return `/${locale}${rest.length ? `/${rest.join("/")}` : ""}`;
};

// Remembered by proxy.ts when the visitor comes back through "/".
const saveLocale = (locale: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
};

const LanguageSwitcher = ({ className = "", onSelect }: Props) => {
  const { lang, dict } = useI18n();
  const pathname = usePathname();

  const remember = (locale: Locale) => {
    saveLocale(locale);
    onSelect?.();
  };

  return (
    <nav aria-label={dict.nav.language} className={`flex items-center gap-1 ${className}`}>
      {locales.map((locale) => {
        const active = locale === lang;
        return (
          <Link
            key={locale}
            href={swapLocale(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            title={localeNames[locale]}
            aria-current={active ? "true" : undefined}
            onClick={() => remember(locale)}
            className={`px-2.5 py-1 rounded-md text-sm font-semibold uppercase transition-colors ${
              active ? "bg-green-700 text-white" : "text-white/70 hover:text-green-300"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </nav>
  );
};

export default LanguageSwitcher;
