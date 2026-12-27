/**
 * Shared types for all portfolio content and UI translations.
 * Data lives in `src/data/`, presentation in `src/components/`.
 */

export type Locale = "fa" | "en";

export type Direction = "rtl" | "ltr";

/** Route path per locale. Persian is the default route. */
export type LocaleRoute = "/" | "/en";

/** BCP 47 language tag per locale. */
export type LangTag = "fa-IR" | "en";

/* ---------------------------- Content ----------------------------- */

export interface HeroContent {
  /** Full name, split for the layered hero composition. */
  nameFirst: string;
  nameLast: string;
  fullName: string;
  professionalTitle: string;
  headline: string;
  /** Small editorial captions placed around the hero composition. */
  microcopy: Array<{ label: string; value: string }>;
  portraitAlt: string;
}

export interface ExpertiseItem {
  index: string;
  title: string;
  description: string;
}

export interface ExpertiseContent {
  heading: string;
  description: string;
  items: ExpertiseItem[];
}

export interface ExperienceItem {
  company: string;
  period: string;
  position: string;
  contributions: string[];
}

export interface ExperienceContent {
  heading: string;
  description: string;
  items: ExperienceItem[];
}

export interface ProjectData {
  index: string;
  title: string;
  category: string;
  /** Description paragraphs (localized via `Record<Locale, …>`). */
  description: string[];
  /** Only technologies verified for the project; may be empty. */
  technologies: string[];
  /** Live website URL. */
  liveUrl: string;
}

export interface ProjectsContent {
  heading: string;
  description: string;
  items: ProjectData[];
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  pullQuote: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface EducationContent {
  heading: string;
  items: EducationItem[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface SkillsContent {
  heading: string;
  categories: SkillCategory[];
}

export interface ContactContent {
  heading: string;
  intro: string;
}

export interface PortfolioContent {
  hero: HeroContent;
  expertise: ExpertiseContent;
  experience: ExperienceContent;
  projects: ProjectsContent;
  about: AboutContent;
  education: EducationContent;
  skills: SkillsContent;
  contact: ContactContent;
}

/* ----------------------------- UI --------------------------------- */

export interface NavStrings {
  home: string;
  about: string;
  experience: string;
  work: string;
  contact: string;
}

export interface LanguageStrings {
  label: string;
  fa: string;
  en: string;
}

export interface SectionKickers {
  expertise: string;
  experience: string;
  work: string;
  about: string;
  skills: string;
  contact: string;
}

export interface ExperienceColumns {
  company: string;
  period: string;
  position: string;
  contributions: string;
}

export interface ContactLabels {
  email: string;
  phone: string;
  github: string;
  location: string;
}

export interface FooterStrings {
  tagline: string;
  rights: string;
  top: string;
}

export interface MetaStrings {
  title: string;
  description: string;
  portraitAlt: string;
  jobTitle: string;
}

export interface UiStrings {
  skipToContent: string;
  nav: NavStrings;
  navAria: string;
  monogramAria: string;
  language: LanguageStrings;
  sectionKickers: SectionKickers;
  experienceColumns: ExperienceColumns;
  contactLabels: ContactLabels;
  projectCta: string;
  footer: FooterStrings;
  meta: MetaStrings;
}
