import { siteConfig } from "@/config/site";
import { sectionLinks } from "@/config/navigation";
import { getPortfolioContent } from "@/data/portfolio";
import { SocialLink } from "@/components/shared/SocialLink";
import type { Locale, UiStrings } from "@/types/portfolio";

interface FooterProps {
  locale: Locale;
  ui: UiStrings;
}

/** Grid-based monochrome footer: oversized name, links and copyright. */
export function Footer({ locale, ui }: FooterProps) {
  const { hero } = getPortfolioContent(locale);
  const { contact } = siteConfig;

  return (
    <footer className="border-t border-rule">
      <div className="container-page pt-16 pb-8">
        <p className="display display-name">{hero.fullName}</p>

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label text-faint">{ui.footer.tagline}</p>
            <p className="mt-2 text-sm">{contact.location[locale]}</p>
          </div>

          <nav aria-label={ui.navAria} className="md:col-span-3">
            <ul className="space-y-2">
              {sectionLinks.map(({ key, href }) => (
                <li key={key}>
                  <a href={href} className="link-underline text-sm">
                    {ui.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2 md:col-span-3">
            <a href={`mailto:${contact.email}`} className="link-underline block text-sm">
              {contact.email}
            </a>
            <p className="text-sm">
              <SocialLink href={contact.github} label={ui.contactLabels.github}>
                {contact.githubHandle}
              </SocialLink>
            </p>
            <a href={`tel:${contact.phoneHref}`} className="link-underline block text-sm" dir="ltr">
              {contact.phone}
            </a>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
            <a href="#home" className="label link-underline">
              ↑ {ui.footer.top}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-6">
          <p className="label text-faint">
            © {siteConfig.copyrightYear} {hero.fullName}. {ui.footer.rights}
          </p>
          <p className="label text-faint">alirezashahbaziyan.ir</p>
        </div>
      </div>
    </footer>
  );
}
