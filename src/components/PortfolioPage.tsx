import { getPortfolioContent } from "@/data/portfolio";
import { getUiStrings } from "@/data/translations";
import type { Locale } from "@/types/portfolio";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/shared/StructuredData";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

interface PortfolioPageProps {
  locale: Locale;
}

/** Full single-page portfolio, rendered for one locale. */
export function PortfolioPage({ locale }: PortfolioPageProps) {
  const content = getPortfolioContent(locale);
  const ui = getUiStrings(locale);

  return (
    <>
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-ink
                                 focus:px-4 focus:py-2 focus:text-paper"
      >
        {ui.skipToContent}
      </a>
      <div aria-hidden className="page-rules" />

      <Navbar locale={locale} ui={ui} />
      <main id="main" className="relative">
        <HeroSection hero={content.hero} />
        <ExpertiseSection content={content.expertise} kicker={ui.sectionKickers.expertise} />
        <ExperienceSection
          content={content.experience}
          kicker={ui.sectionKickers.experience}
          columns={ui.experienceColumns}
        />
        <ProjectsSection
          content={content.projects}
          kicker={ui.sectionKickers.work}
          ctaLabel={ui.projectCta}
        />
        <AboutSection content={content.about} kicker={ui.sectionKickers.about} />
        <SkillsSection
          education={content.education}
          skills={content.skills}
          kicker={ui.sectionKickers.skills}
        />
        <ContactSection
          content={content.contact}
          kicker={ui.sectionKickers.contact}
          labels={ui.contactLabels}
          locale={locale}
        />
      </main>
      <Footer locale={locale} ui={ui} />

      <StructuredData locale={locale} />
    </>
  );
}
