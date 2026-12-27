import { siteConfig } from "@/config/site";
import type { ContactContent, ContactLabels, Locale } from "@/types/portfolio";
import { ContactRow } from "@/components/shared/ContactRow";
import { SectionShell } from "@/components/shared/SectionShell";

interface ContactSectionProps {
  content: ContactContent;
  kicker: string;
  labels: ContactLabels;
  locale: Locale;
}

/** Large typographic closing composition with functional contact links. */
export function ContactSection({ content, kicker, labels, locale }: ContactSectionProps) {
  const { contact } = siteConfig;

  return (
    <SectionShell id="contact" labelledBy="contact-title">
      <p className="label text-muted">{kicker}</p>
      <h2 id="contact-title" className="display display-cta mt-6 max-w-5xl">
        {content.heading}
      </h2>
      <p className="body-lg mt-8 max-w-2xl text-muted">{content.intro}</p>

      <div className="mt-14">
        <ContactRow label={labels.email} value={contact.email} href={`mailto:${contact.email}`} />
        <ContactRow
          label={labels.phone}
          value={contact.phone}
          href={`tel:${contact.phoneHref}`}
          ltrValue
        />
        <ContactRow
          label={labels.github}
          value={contact.githubHandle}
          href={contact.github}
          external
        />
        <ContactRow label={labels.location} value={contact.location[locale]} />
      </div>
    </SectionShell>
  );
}
