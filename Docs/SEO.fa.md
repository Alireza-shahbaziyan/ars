# سئو (SEO)

این سند پیاده‌سازی سئوی فنی سایت را شرح می‌دهد. **دامنه تولید در همه بخش‌ها
دقیقاً `https://alirezashahbaziyan.ir` است** و هیچ نشانی localhost یا placeholder
در خروجی تولید وجود ندارد.

## پیکربندی مرکزی

`src/config/site.ts` تنها منبع حقیقت برای موارد زیر است:

- نام سایت و دامنه تولید (`url`)
- زبان پیش‌فرض (`fa`) و زبان‌های پشتیبانی‌شده (`fa`, `en`)
- نگاشت زبان به مسیر (`/` برای فارسی، `/en` برای انگلیسی)
- نگاشت `hreflang` (شامل `x-default`)
- اطلاعات تماس و شبکه‌های اجتماعی (فقط اطلاعات واقعی و تأییدشده)

سازنده متادیتا در `src/config/seo.ts` است و هر دو صفحه با `buildMetadata(locale)`
از همین پیکربندی استفاده می‌کنند.

## متادیتا (Metadata API)

برای هر زبان، متادیتای مستقل و یکتا ساخته می‌شود:

| ویژگی | فارسی (`/`) | انگلیسی (`/en`) |
| --- | --- | --- |
| `title` | علیرضا شهبازیان — مهندس نرم‌افزار و یکپارچه‌سازی هوش مصنوعی | Alireza Shahbaziyan — Software Engineer & AI Integration |
| `description` | توصیف فارسی یکتا | توصیف انگلیسی یکتا |
| `canonical` | `https://alirezashahbaziyan.ir/` | `https://alirezashahbaziyan.ir/en` |
| Open Graph | `locale: fa_IR` | `locale: en_US` |
| Twitter | `summary_large_image` | `summary_large_image` |
| robots | `index, follow` | `index, follow` |

`metadataBase` روی `https://alirezashahbaziyan.ir` تنظیم شده است.

### نشانی‌های canonical و زبان‌های جایگزین

خروجی واقعی هر دو صفحه شامل این لینک‌ها است:

```html
<link rel="canonical" href="https://alirezashahbaziyan.ir/" />        <!-- صفحه fa -->
<link rel="alternate" hrefLang="fa-IR" href="https://alirezashahbaziyan.ir/" />
<link rel="alternate" hrefLang="en" href="https://alirezashahbaziyan.ir/en" />
<link rel="alternate" hrefLang="x-default" href="https://alirezashahbaziyan.ir/" />
```

- `fa-IR` → نسخه فارسی، `en` → نسخه انگلیسی، `x-default` → نسخه فارسی.
- نسخه `head` ممکن است اسلش انتهایی ریشه را نرمال‌سازی کند (رفتار مستند
  Next.js در ترکیب URLها). این دو حالت از نظر موتور جستجو یک URL واحدند.

## نقشه سایت (`app/sitemap.ts`)

- خروجی: `https://alirezashahbaziyan.ir/sitemap.xml`
- شامل هر دو مسیر با URL مطلق: `https://alirezashahbaziyan.ir/` و
  `https://alirezashahbaziyan.ir/en` (بدون URL تکراری).
- هر ورودی شامل `xhtml:link rel="alternate"` با `hreflang` است
  (`fa-IR`، `en`، `x-default`).
- چون `cacheComponents` فعال است، تابع با `"use cache"` و `cacheLife("weeks")`
  هم در زمان بیلد پیش‌رندر می‌شود و هم هفتگی تازه می‌شود.

## ربات‌ها (`app/robots.ts`)

خروجی: `https://alirezashahbaziyan.ir/robots.txt`

```txt
User-Agent: *
Allow: /

Sitemap: https://alirezashahbaziyan.ir/sitemap.xml
```

دسترسی همه خزنده‌ها به صفحات عمومی آزاد است و چیزی بلاک نشده است.

## داده‌های ساخت‌یافته (JSON-LD)

کامپوننت `src/components/shared/StructuredData.tsx` دو اسکریپت
`application/ld+json` در هر دو صفحه قرار می‌دهد:

1. **Person** — با `@id: https://alirezashahbaziyan.ir/#person` شامل نام،
   `jobTitle`، نشانی سایت، تصویر، ایمیل، تلفن، شهر (Ahvaz / IR)،
   `sameAs` (گیت‌هاب) و `knowsLanguage` (`fa-IR`, `en`).
2. **WebSite** — با `@id: https://alirezashahbaziyan.ir/#website` شامل نام، URL،
   `inLanguage` و ارجاع `publisher` به Person.

همه مقادیر از اطلاعات واقعی و تأییدشده `site.ts` ساخته می‌شوند؛ هیچ ادعای
ساختگی (جوایز، آمار، مقاله و...) در داده‌های ساخت‌یافته وجود ندارد.

## سئوی فنی

- **HTML معنایی**: `header`، `nav`، `main`، `section`، `footer` و سلسله‌مراتب
  درست عنوان‌ها: دقیقاً **یک `h1`** در هر صفحه (نام کامل) و `h2` برای بخش‌ها،
  `h3` برای زیرمجموعه‌ها.
- **متن جایگزین تصویر**: پرتره هیرو `alt` توصیفی و ترجمه‌شده دارد
  («پرتره علیرضا شهبازیان، مهندس نرم‌افزار» / «Portrait of Alireza Shahbaziyan,
  software engineer»).
- **بهینه‌سازی تصویر**: `next/image` با `priority` برای پرتره هیرو (LCP)،
  `srcSet` تولیدشده توسط Next و ابعاد صریح `width/height` (بدون CLS).
- **زبان و جهت**: `<html lang="fa" dir="rtl">` و `<html lang="en" dir="ltr">`.
- **لینک‌های قابل خزیدن**: لینک‌های ناوبری، ایمیل (`mailto:`)، تلفن (`tel:`) و
  گیت‌هاب همگی لینک واقعی `<a>` هستند.
- **بدون پارامتر کوئری** در URLهای canonical و نقشه سایت.
- **بدون صفحه تکراری ایندکس‌پذیر**: هر زبان فقط یک مسیر دارد
  (`/` و `/en`)؛ نسخه `/fa` وجود ندارد.

## تصویر اجتماعی (OG / Twitter)

از تصویر پرتره (`https://alirezashahbaziyan.ir/images/me.png`، مربع ۱۲۵۴×۱۲۵۴)
به‌عنوان تصویر Open Graph و Twitter استفاده می‌شود؛ بدون نیاز به تولید تصویر
جدید و بدون خطر نمایش نادرست نویسه‌ها در تصاویر تولیدی.
