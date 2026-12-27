# پورتفولیوی شخصی علیرضا شهبازیان

وب‌سایت شخصی تک‌صفحه‌ای، دوزبانه (فارسی / انگلیسی) با طراحی مینیمال سوئیسی-ادیتوریال.
نسخه فارسی در مسیر `/` و نسخه انگلیسی در مسیر `/en` ارائه می‌شود.

**دامنه تولید:** `https://alirezashahbaziyan.ir`

## فناوری‌ها

| لایه | فناوری |
| --- | --- |
| فریم‌ورک | Next.js 16 (App Router, Turbopack) |
| رابط کاربری | React 19 |
| زبان | TypeScript (حالت سخت‌گیرانه / `strict`) |
| استایل | Tailwind CSS 4 + CSS سفارشی (`src/styles/globals.css`) |
| فونت | `next/font` — Inter (انگلیسی) و Kahroba (فارسی، فایل‌های محلی `src/assets/kahrobah/`) |
| رندر | Server Components به‌صورت پیش‌فرض؛ تنها `LanguageSwitcher` کلاینت است |
| پکیج‌منیجر | Bun |

## نصب

پیش‌نیاز: Node.js 20.9+ و Bun.

```bash
bun install
```

## دستورات توسعه

```bash
bun run dev        # سرور توسعه (http://localhost:3000)
bun run typecheck  # بررسی TypeScript بدون تولید خروجی
bun run lint       # اجرای ESLint روی کل پروژه
```

## بیلد تولید

```bash
bun run build      # بیلد بهینه تولید
bun run start      # اجرای بیلد تولید روی http://localhost:3000
```

همه مسیرها (`/`، `/en`، `/sitemap.xml`، `/robots.txt`) در زمان بیلد به‌صورت استاتیک
پیش‌رندر می‌شوند. نقشه سایت هفتگی بازاعتبارسنجی می‌شود (`use cache` + `cacheLife`).

## ساختار پروژه

```text
src/
  app/
    (fa)/
      layout.tsx           # ریشه‌لیوت فارسی: <html lang="fa" dir="rtl">
      page.tsx             # مسیر "/" — نسخه فارسی
    (en)/
      layout.tsx           # ریشه‌لیوت انگلیسی: <html lang="en" dir="ltr">
      en/
        page.tsx           # مسیر "/en" — نسخه انگلیسی
    sitemap.ts             # نقشه سایت با hreflang
    robots.ts              # robots.txt
    favicon.ico

  components/
    layout/                # Navbar, LanguageSwitcher, Footer
    sections/              # Hero, Expertise, Experience, Projects, About, Skills, Contact
    shared/                # کامپوننت‌های کوچک قابل استفاده مجدد
    PortfolioPage.tsx      # ترکیب نهایی صفحه برای هر زبان

  config/
    site.ts                # پیکربندی مرکزی سایت (دامنه، تماس، زبان‌ها)
    fonts.ts               # بارگذاری فونت‌ها با next/font
    navigation.ts          # لینک‌های بخش‌های صفحه
    seo.ts                 # سازنده متادیتای هر زبان

  data/
    portfolio.ts           # محتوای حرفه‌ای (دو زبان)
    translations.ts        # رشته‌های رابط کاربری (دو زبان)

  types/
    portfolio.d.ts         # تایپ‌های مشترک محتوا و ترجمه‌ها

  styles/
    globals.css            # توکن‌های طراحی، تایپوگرافی، شبکه

  assets/
    kahrobah/                  # خانواده فونت Kahroba (وزن‌های فارسی)

public/
  images/me.png            # تصویر برند (متادیتای OG و داده‌های ساخت‌یافته)

Docs/                      # مستندات فارسی (همین پوشه)
```

## مستندات

| سند | موضوع |
| --- | --- |
| [ARCHITECTURE.fa.md](./ARCHITECTURE.fa.md) | معماری برنامه و راهبرد رندر |
| [COMPONENTS.fa.md](./COMPONENTS.fa.md) | مسئولیت و روابط کامپوننت‌ها |
| [SEO.fa.md](./SEO.fa.md) | متادیتا، نقشه سایت، داده‌های ساخت‌یافته |
| [INTERNATIONALIZATION.fa.md](./INTERNATIONALIZATION.fa.md) | مسیریابی، RTL/LTR و ترجمه‌ها |
| [DEVELOPMENT.fa.md](./DEVELOPMENT.fa.md) | فرایند توسعه و قوانین کدنویسی |

## نکات مهم

- فایل تصویر `public/images/me.png` بدون تغییر نگه‌داشته می‌شود و برای متادیتای
  Open Graph و داده‌های ساخت‌یافته استفاده می‌شود.
- پالت رنگ تک‌رنگ: پس‌زمینه `#FFFFFF`، متن و عناوین `#1B1B19`، لهجه‌های
  مشکی قوی `#030303`، خطوط و حاشیه‌ها `#D1D1D0`، متن فرعی `#60605E`،
  سطوح فرعی `#F4F5F4`.
- هیچ پوشه‌ای با نام `ui/` در پروژه ساخته نشده است (این نام برای استفاده آینده رزرو است).
- هیچ کامپوننت React در پروژه بیش از ۱۰۰ خط کد ندارد.
