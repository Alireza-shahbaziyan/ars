import Link from "next/link";
import { localeRoutes } from "@/config/site";
import { sectionLinks } from "@/config/navigation";
import type { Locale, UiStrings } from "@/types/portfolio";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  locale: Locale;
  ui: UiStrings;
}

/** Minimal editorial navigation: understated links, centred monogram. */
export function Navbar({ locale, ui }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-[2px]">
      <div className="container-page">
        <div className="grid grid-cols-2 items-center gap-x-6 gap-y-3 py-3 md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label={ui.navAria} className="order-2 col-span-2 md:order-none md:col-span-1">
            <ul className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:justify-start">
              {sectionLinks.map(({ key, href }) => (
                <li key={key}>
                  <a href={href} className="label link-underline text-muted hover:text-ink">
                    {ui.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={localeRoutes[locale]}
            aria-label={ui.monogramAria}
            className="order-1 justify-self-start md:justify-self-center"
          >
            <span className="display text-xl font-extrabold tracking-[0.14em] text-accent">AS</span>
          </Link>

          <div className="order-1 justify-self-end md:order-none">
            <LanguageSwitcher locale={locale} strings={ui.language} />
          </div>
        </div>
      </div>
    </header>
  );
}
