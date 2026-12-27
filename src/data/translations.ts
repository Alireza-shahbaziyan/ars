import type { Locale, UiStrings } from "@/types/portfolio";

/**
 * Central UI translation dictionary: navigation, accessibility labels,
 * section kickers, column headers, footer and metadata strings.
 */
export const uiStrings: Record<Locale, UiStrings> = {
  en: {
    skipToContent: "Skip to content",
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      work: "Selected Work",
      contact: "Contact",
    },
    navAria: "Main navigation",
    monogramAria: "Alireza Shahbaziyan — home",
    language: {
      label: "Language",
      fa: "فارسی",
      en: "English",
    },
    sectionKickers: {
      expertise: "Expertise",
      experience: "Experience",
      work: "Selected Work",
      about: "About",
      skills: "Education & Skills",
      contact: "Contact",
    },
    experienceColumns: {
      company: "Company",
      period: "Period",
      position: "Position",
      contributions: "Contributions",
    },
    contactLabels: {
      email: "Email",
      phone: "Phone",
      github: "GitHub",
      location: "Location",
    },
    projectCta: "Visit Live Website",
    footer: {
      tagline: "Software Engineer — AI Integration",
      rights: "All rights reserved.",
      top: "Back to top",
    },
    meta: {
      title: "Alireza Shahbaziyan — Software Engineer & AI Integration",
      description:
        "Portfolio of Alireza Shahbaziyan, a software engineer specializing in full-stack development, software architecture and AI integration. Selected work, professional experience and contact.",
      portraitAlt: "Portrait of Alireza Shahbaziyan",
      jobTitle: "Software Engineer — AI Integration",
    },
  },
  fa: {
    skipToContent: "پرش به محتوای اصلی",
    nav: {
      home: "خانه",
      about: "درباره من",
      experience: "سوابق",
      work: "پروژه‌ها",
      contact: "تماس",
    },
    navAria: "ناوبری اصلی",
    monogramAria: "علیرضا شهبازیان — صفحه اصلی",
    language: {
      label: "زبان",
      fa: "فارسی",
      en: "English",
    },
    sectionKickers: {
      expertise: "حوزه‌های تخصص",
      experience: "سوابق حرفه‌ای",
      work: "پروژه‌های منتخب",
      about: "درباره من",
      skills: "تحصیلات و مهارت‌ها",
      contact: "تماس",
    },
    experienceColumns: {
      company: "شرکت",
      period: "دوره",
      position: "سمت",
      contributions: "مشارکت‌ها",
    },
    contactLabels: {
      email: "ایمیل",
      phone: "تلفن",
      github: "گیت‌هاب",
      location: "موقعیت",
    },
    projectCta: "مشاهده وب‌سایت",
    footer: {
      tagline: "مهندس نرم‌افزار — یکپارچه‌سازی هوش مصنوعی",
      rights: "تمامی حقوق محفوظ است.",
      top: "بازگشت به بالا",
    },
    meta: {
      title: "علیرضا شهبازیان — مهندس نرم‌افزار و یکپارچه‌سازی هوش مصنوعی",
      description:
        "پورتفولیوی علیرضا شهبازیان، مهندس نرم‌افزار متخصص در توسعه فول‌استک، معماری نرم‌افزار و یکپارچه‌سازی هوش مصنوعی؛ شامل پروژه‌های منتخب، سوابق حرفه‌ای و اطلاعات تماس.",
      portraitAlt: "پرتره علیرضا شهبازیان",
      jobTitle: "مهندس نرم‌افزار — یکپارچه‌سازی هوش مصنوعی",
    },
  },
};

/** Convenience accessor for a locale's UI strings. */
export function getUiStrings(locale: Locale): UiStrings {
  return uiStrings[locale];
}
