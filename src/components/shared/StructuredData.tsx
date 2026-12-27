import { siteConfig } from "@/config/site";
import { getUiStrings } from "@/data/translations";
import type { Locale } from "@/types/portfolio";

interface StructuredDataProps {
  locale: Locale;
}

/**
 * JSON-LD structured data (Person + WebSite) built only from verified
 * information in the central site configuration.
 */
export function StructuredData({ locale }: StructuredDataProps) {
  const { name, url, contact, portrait } = siteConfig;
  const personId = `${url}/#person`;
  const websiteId = `${url}/#website`;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name,
    url,
    image: `${url}${portrait.src}`,
    jobTitle: getUiStrings(locale).meta.jobTitle,
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahvaz",
      addressCountry: "IR",
    },
    sameAs: [contact.github],
    knowsLanguage: ["fa-IR", "en"],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name,
    url,
    inLanguage: ["fa-IR", "en"],
    publisher: { "@id": personId },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
