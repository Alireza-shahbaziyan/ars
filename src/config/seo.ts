import type { Metadata } from "next";
import { localeUrl, siteConfig } from "@/config/site";
import { getUiStrings } from "@/data/translations";
import type { Locale } from "@/types/portfolio";

/**
 * Centralized per-locale page metadata: canonical URLs, hreflang
 * alternates, Open Graph and Twitter cards — all on the production domain.
 */
export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getUiStrings(locale);
  const canonical = localeUrl(locale);
  const ogLocale = locale === "fa" ? "fa_IR" : "en_US";
  const alternateLocale = locale === "fa" ? ["en_US"] : ["fa_IR"];

  return {
    metadataBase: new URL(siteConfig.url),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: { ...siteConfig.hreflang },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale,
      url: canonical,
      siteName: siteConfig.name,
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: siteConfig.portrait.src,
          width: siteConfig.portrait.width,
          height: siteConfig.portrait.height,
          alt: meta.portraitAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [siteConfig.portrait.src],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
