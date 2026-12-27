import type { Locale, PortfolioContent } from "@/types/portfolio";

/**
 * All professional portfolio content, per locale.
 * Presentation never hardcodes copy — components read from here.
 */
export const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    hero: {
      nameFirst: "Alireza",
      nameLast: "Shahbaziyan",
      fullName: "Alireza Shahbaziyan",
      professionalTitle: "Software Engineer | AI Integration",
      headline:
        "I'm Alireza. I build software, architect systems, and turn ideas into working products.",
      microcopy: [
        { label: "Location", value: "Ahvaz, Iran" },
        { label: "Discipline", value: "Full-Stack Development" },
        { label: "Focus", value: "Architecture & AI" },
      ],
      portraitAlt: "Portrait of Alireza Shahbaziyan, software engineer",
    },
    expertise: {
      heading: "Engineering at the Intersection of Technology, Architecture & AI.",
      description:
        "I design and build software systems end to end — from interface to infrastructure — with a strong focus on architecture, type safety and long-term maintainability.",
      items: [
        {
          index: "01",
          title: "Full-Stack Development",
          description:
            "Modern web applications built with React, Next.js and TypeScript on the frontend, and Node.js, NestJS, Go and RESTful services on the backend.",
        },
        {
          index: "02",
          title: "Software Architecture",
          description:
            "Modular, maintainable systems designed around separation of concerns, clean architecture and proven design patterns that scale with the product.",
        },
        {
          index: "03",
          title: "AI Integration",
          description:
            "LLM-powered features, AI-assisted development workflows and prompt engineering integrated into real production software.",
        },
        {
          index: "04",
          title: "Backend Engineering",
          description:
            "Reliable APIs, data-access layers and service integrations — authentication flows, proxy layers, real-time synchronization and production-ready data models.",
        },
      ],
    },
    experience: {
      heading: "A Track Record of Engineering Excellence",
      description:
        "Building production software for web platforms and product teams.",
      items: [
        {
          company: "SHORA-GC",
          period: "June 2025 – Present",
          position: "Software Engineer (Frontend & System Architecture)",
          contributions: [
            "Architected and developed scalable web applications using Next.js, React, TypeScript, and Tailwind CSS.",
            "Designed modular application architecture with separation of concerns and repository-based data access.",
            "Implemented responsive navigation and adaptive interfaces.",
            "Integrated authentication workflows, API proxy layers, and backend services.",
            "Designed data-access abstractions supporting migration from mock repositories to production services.",
            "Evaluated horizontal scalability, stateless deployment, CDN caching, and application performance.",
            "Designed real-time synchronization strategies using Server-Sent Events (SSE).",
            "Applied software engineering best practices, type safety, and maintainable component design.",
            "Analyzed production readiness, architectural bottlenecks, and technical debt.",
          ],
        },
        {
          company: "HEALFIA",
          period: "2022 – 2025",
          position: "Software Engineer",
          contributions: [
            "Developed and maintained modern web applications using React.js, Next.js, and TypeScript.",
            "Built reusable UI components and complex dashboard interfaces.",
            "Implemented form management, data validation, API integration, and state management.",
            "Applied Clean Code, SOLID principles, and modular architecture.",
            "Collaborated on production software projects.",
          ],
        },
      ],
    },
    projects: {
      heading: "Selected Work",
      description: "A focused selection of production work.",
      items: [
        {
          index: "01",
          title: "Adagio",
          subtitle: "E-commerce Platform",
          technologies: ["Next.js", "TypeScript", "Django", "PostgreSQL"],
          description:
            "Designed and developed a modern e-commerce platform focused on fashion and music-inspired clothing.",
          responsibilities: [
            "Frontend architecture using Next.js and TypeScript.",
            "Integration with Django REST APIs.",
            "SEO architecture and dynamic metadata.",
            "Product pages and structured data.",
          ],
          visualLabel: "E-commerce Platform",
        },
      ],
    },
    about: {
      heading: "About",
      paragraphs: [
        "I'm a software engineer with more than five years of software development experience, focused on scalable application architecture and full-stack products that hold up in production.",
        "My work spans modern frontend engineering, backend systems and the integration of AI-assisted development workflows — including LLM-based tooling and prompt engineering — into everyday software practice.",
        "I care about maintainable codebases, clear system boundaries and software that keeps working as it grows.",
      ],
      pullQuote: "Software that keeps working as it grows.",
    },
    education: {
      heading: "Education",
      items: [
        {
          institution: "Islamic Azad University, Isfahan, Iran",
          degree: "Associate Degree",
          field: "Computer Engineering",
          period: "October 2021 – June 2025",
        },
      ],
    },
    skills: {
      heading: "Technical Skills",
      categories: [
        {
          title: "Frontend Development",
          skills: [
            "React.js",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Vue.js",
            "Tailwind CSS",
            "Redux Toolkit",
          ],
        },
        {
          title: "Backend Development",
          skills: ["Node.js", "NestJS", "Go", "RESTful APIs"],
        },
        {
          title: "Software Architecture",
          skills: [
            "Clean Architecture",
            "Modular Architecture",
            "SOLID Principles",
            "Design Patterns",
            "MVC",
          ],
        },
        {
          title: "Databases & ORM",
          skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "TypeORM"],
        },
        {
          title: "AI & AI-Assisted Development",
          skills: [
            "AI Coding Agents",
            "LLM-based Development Workflows",
            "Prompt Engineering",
          ],
        },
        {
          title: "Tools & DevOps",
          skills: ["Git", "Linux", "Docker", "Podman", "Incus", "Bun"],
        },
      ],
    },
    contact: {
      heading: "Ready to Build Something Meaningful?",
      intro: "Whether you have a product to build or a system to untangle, I'd be glad to hear from you.",
    },
  },
  fa: {
    hero: {
      nameFirst: "علیرضا",
      nameLast: "شهبازیان",
      fullName: "علیرضا شهبازیان",
      professionalTitle: "مهندس نرم‌افزار | یکپارچه‌سازی هوش مصنوعی",
      headline:
        "من علیرضا هستم. نرم‌افزار می‌سازم، معماری سیستم‌ها را طراحی می‌کنم و ایده‌ها را به محصولاتی کارآمد تبدیل می‌کنم.",
      microcopy: [
        { label: "موقعیت", value: "اهواز، ایران" },
        { label: "حوزه کاری", value: "توسعه فول‌استک" },
        { label: "تمرکز", value: "معماری و هوش مصنوعی" },
      ],
      portraitAlt: "پرتره علیرضا شهبازیان، مهندس نرم‌افزار",
    },
    expertise: {
      heading: "مهندسی در تقاطع فناوری، معماری و هوش مصنوعی",
      description:
        "سیستم‌های نرم‌افزاری را از ابتدا تا انتها طراحی و پیاده‌سازی می‌کنم؛ از رابط کاربری تا زیرساخت، با تمرکز بر معماری، ایمنی نوع و نگه‌پذیری بلندمدت.",
      items: [
        {
          index: "۰۱",
          title: "توسعه فول‌استک",
          description:
            "ساخت وب‌اپلیکیشن‌های مدرن با React، Next.js و TypeScript در سمت کاربر و Node.js، NestJS، Go و سرویس‌های RESTful در سمت سرور.",
        },
        {
          index: "۰۲",
          title: "معماری نرم‌افزار",
          description:
            "طراحی سیستم‌های ماژولار و نگه‌پذیر بر پایه جداسازی مسئولیت‌ها، معماری تمیز و الگوهای طراحی معتبر که همراه با محصول مقیاس می‌گیرند.",
        },
        {
          index: "۰۳",
          title: "یکپارچه‌سازی هوش مصنوعی",
          description:
            "افزودن قابلیت‌های مبتنی بر مدل‌های زبانی، فرایندهای توسعه با کمک هوش مصنوعی و مهندسی پرامپت به نرم‌افزارهای واقعیِ تولید.",
        },
        {
          index: "۰۴",
          title: "مهندسی بک‌اند",
          description:
            "APIهای قابل‌اتکا، لایه‌های دسترسی به داده و یکپارچه‌سازی سرویس‌ها؛ از جریان‌های احراز هویت و لایه‌های پروکسی تا همگام‌سازی بلادرنگ و مدل‌های داده آماده تولید.",
        },
      ],
    },
    experience: {
      heading: "کارنامه‌ای از مهندسی دقیق و حرفه‌ای",
      description:
        "ساخت نرم‌افزارهای تولیدی برای پلتفرم‌های وب و تیم‌های محصول.",
      items: [
        {
          company: "SHORA-GC",
          period: "ژوئن ۲۰۲۵ – تاکنون",
          position: "مهندس نرم‌افزار (فرانت‌اند و معماری سیستم)",
          contributions: [
            "معماری و توسعه وب‌اپلیکیشن‌های مقیاس‌پذیر با Next.js، React، TypeScript و Tailwind CSS.",
            "طراحی معماری ماژولار برنامه با جداسازی مسئولیت‌ها و دسترسی به داده مبتنی بر الگوی Repository.",
            "پیاده‌سازی ناوبری واکنش‌گرا و رابط‌های کاربری سازگار با دستگاه‌های مختلف.",
            "یکپارچه‌سازی جریان‌های احراز هویت، لایه‌های پروکسی API و سرویس‌های بک‌اند.",
            "طراحی انتزاع‌های دسترسی به داده با پشتیبانی از مهاجرت از ریپازیتوری‌های نمونه به سرویس‌های واقعی.",
            "ارزیابی مقیاس‌پذیری افقی، استقرار بدون حالت، کش CDN و کارایی برنامه.",
            "طراحی راهبردهای همگام‌سازی بلادرنگ با استفاده از Server-Sent Events (SSE).",
            "به‌کارگیری بهترین شیوه‌های مهندسی نرم‌افزار، ایمنی نوع و طراحی کامپوننت‌های نگه‌پذیر.",
            "تحلیل آمادگی تولید، تنگناهای معماری و بدهی فنی.",
          ],
        },
        {
          company: "HEALFIA",
          period: "۲۰۲۲ – ۲۰۲۵",
          position: "مهندس نرم‌افزار",
          contributions: [
            "توسعه و نگهداری وب‌اپلیکیشن‌های مدرن با React.js، Next.js و TypeScript.",
            "ساخت کامپوننت‌های رابط کاربری قابل استفاده مجدد و رابط‌های داشبورد پیچیده.",
            "پیاده‌سازی مدیریت فرم‌ها، اعتبارسنجی داده‌ها، یکپارچه‌سازی API و مدیریت حالت.",
            "به‌کارگیری اصول Clean Code، SOLID و معماری ماژولار.",
            "همکاری در پروژه‌های نرم‌افزاری در محیط تولید.",
          ],
        },
      ],
    },
    projects: {
      heading: "پروژه‌های منتخب",
      description: "گزیده‌ای از پروژه‌های اجراشده.",
      items: [
        {
          index: "۰۱",
          title: "Adagio",
          subtitle: "پلتفرم تجارت الکترونیک",
          technologies: ["Next.js", "TypeScript", "Django", "PostgreSQL"],
          description:
            "طراحی و توسعه پلتفرم مدرن تجارت الکترونیک با تمرکز بر پوشاک الهام‌گرفته از مد و موسیقی.",
          responsibilities: [
            "معماری فرانت‌اند با Next.js و TypeScript.",
            "یکپارچه‌سازی با APIهای REST در Django.",
            "معماری SEO و متادیتای پویا.",
            "صفحات محصول و داده‌های ساخت‌یافته.",
          ],
          visualLabel: "پلتفرم تجارت الکترونیک",
        },
      ],
    },
    about: {
      heading: "درباره من",
      paragraphs: [
        "مهندس نرم‌افزار هستم با بیش از پنج سال تجربه توسعه نرم‌افزار؛ با تمرکز بر معماری برنامه‌های مقیاس‌پذیر و محصولات فول‌استک که در محیط تولید دوام می‌آورند.",
        "حوزه کاری‌ام از مهندسی فرانت‌اند مدرن و سیستم‌های بک‌اند تا یکپارچه‌سازی فرایندهای توسعه با کمک هوش مصنوعی، از جمله ابزارهای مبتنی بر مدل‌های زبانی و مهندسی پرامپت، در نرم‌افزارهای روزمره گسترش دارد.",
        "برایم کدبیس‌های نگه‌پذیر، مرزهای روشن میان اجزای سیستم و نرم‌افزاری که با رشد خود همچنان کار کند اهمیت دارد.",
      ],
      pullQuote: "نرم‌افزاری که با رشد خود همچنان کار می‌کند.",
    },
    education: {
      heading: "تحصیلات",
      items: [
        {
          institution: "دانشگاه آزاد اسلامی، اصفهان، ایران",
          degree: "کاردانی",
          field: "مهندسی کامپیوتر",
          period: "اکتبر ۲۰۲۱ – ژوئن ۲۰۲۵",
        },
      ],
    },
    skills: {
      heading: "مهارت‌های فنی",
      categories: [
        {
          title: "توسعه فرانت‌اند",
          skills: [
            "React.js",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Vue.js",
            "Tailwind CSS",
            "Redux Toolkit",
          ],
        },
        {
          title: "توسعه بک‌اند",
          skills: ["Node.js", "NestJS", "Go", "RESTful APIs"],
        },
        {
          title: "معماری نرم‌افزار",
          skills: [
            "Clean Architecture",
            "Modular Architecture",
            "SOLID Principles",
            "Design Patterns",
            "MVC",
          ],
        },
        {
          title: "پایگاه داده و ORM",
          skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "TypeORM"],
        },
        {
          title: "هوش مصنوعی و توسعه با کمک AI",
          skills: [
            "AI Coding Agents",
            "LLM-based Development Workflows",
            "Prompt Engineering",
          ],
        },
        {
          title: "ابزارها و دواپس",
          skills: ["Git", "Linux", "Docker", "Podman", "Incus", "Bun"],
        },
      ],
    },
    contact: {
      heading: "بیایید با هم چیزی ارزشمند بسازیم",
      intro:
        "چه محصولی برای ساختن داشته باشید و چه سیستمی برای سروسامان دادن، خوشحال می‌شوم از شما بشنوم.",
    },
  },
};

/** Convenience accessor for a locale's content. */
export function getPortfolioContent(locale: Locale): PortfolioContent {
  return portfolioContent[locale];
}
