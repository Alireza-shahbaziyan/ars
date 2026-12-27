import type { Locale, LocaleRoute } from "@/types/portfolio";

/**
 * Central site configuration — single source of truth for identity,
 * production URLs, contact details and supported languages.
 */
export const siteConfig = {
  name: "Alireza Shahbaziyan",
  /** Official production domain. Used for canonical URLs, sitemap and robots. */
  url: "https://alirezashahbaziyan.ir",
  defaultLocale: "fa" as Locale,
  locales: ["fa", "en"] as const satisfies readonly Locale[],
  /** Alternate-language declarations (`hreflang`) for every locale. */
  hreflang: {
    "fa-IR": "https://alirezashahbaziyan.ir/",
    en: "https://alirezashahbaziyan.ir/en",
    "x-default": "https://alirezashahbaziyan.ir/",
  },
  contact: {
    email: "alishahbazi2001@proton.me",
    phone: "+98 939-262-2300",
    phoneHref: "+989392622300",
    location: { fa: "اهواز، ایران", en: "Ahvaz, ST 6, Iran" },
    github: "https://github.com/Alireza-shahbaziyan",
    githubHandle: "Alireza-shahbaziyan",
  },
  social: {
    github: "https://github.com/Alireza-shahbaziyan",
  },
  portrait: {
    src: "/images/me.png",
    width: 1254,
    height: 1254,
  },
  /**
   * Copyright year shown in the footer. Kept as a constant so the
   * prerendered output stays deterministic (Cache Components).
   */
  copyrightYear: 2026,
} as const;

/** Language → route mapping. Persian is the default route (`/`). */
export const localeRoutes: Record<Locale, LocaleRoute> = {
  fa: "/",
  en: "/en",
};

/** Absolute URL for a locale's page (canonical identity URL). */
export function localeUrl(locale: Locale): string {
  return `${siteConfig.url}${localeRoutes[locale]}`;
}
