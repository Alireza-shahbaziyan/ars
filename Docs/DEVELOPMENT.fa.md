# فرایند توسعه

راهنمای روزانه کار روی پروژه: قوانین کدنویسی، قراردادها و دستورات اعتبارسنجی.

## چرخه کاری

```bash
bun run dev        # توسعه روی http://localhost:3000
bun run typecheck  # بررسی تایپ‌ها
bun run lint       # بررسی ESLint
bun run build      # بیلد تولید (شامل بررسی TypeScript)
bun run start      # اجرای بیلد تولید
```

پیش از تحویل کار، هر چهار بررسی `typecheck`، `lint`، `build` و بازبینی خروجی
مرورگر باید سبز باشند.

## قوانین TypeScript

- حالت `strict` فعال است (`tsconfig.json`)؛ استفاده از `any` مجاز نیست.
- برای props کامپوننت‌ها `interface` صریح بنویسید؛ از تایپ‌های
  `src/types/portfolio.d.ts` استفاده کنید.
- import تایپ‌ها با `import type` صورت می‌گیرد.
- alias مسیر: `@/*` → `src/*` (مثلاً `@/config/site`).

## قوانین React و Next.js

- **Server Components پیش‌فرض‌اند.** دایرکتیو `"use client"` فقط برای تعامل
  واقعی (فعلاً فقط `LanguageSwitcher`) استفاده شود و در کوچک‌ترین ممکن محدود
  بماند.
- **قانون ۱۰۰ خط**: هیچ کامپوننتی نباید از ۱۰۰ خط کد بیشتر شود. برای کوچک‌کردن:
  محتوا را به `src/data/`، مارک‌آپ تکراری را به `src/components/shared/` و
  استایل مشترک را به `globals.css` منتقل کنید.
- هیچ متن کاربری در JSX نوشته نشود؛ همه از `data/` و `config/` می‌آیند.
- از `next/image` برای تصاویر و از `next/link` برای لینک‌های مسیریابی استفاده
  کنید (لنگرهای داخل‌صفحه‌ای `#section` می‌توانند `<a>` معمولی باشند).
- مقادیر غیرقطعی (`new Date()`، `Math.random()`) نباید در مسیرهای
  پیش‌رندرشونده خوانده شوند (محدودیت `cacheComponents`). برای سال کپی‌رایت از
  `siteConfig.copyrightYear` استفاده کنید.

## قراردادهای استایل

- Tailwind CSS 4 با `@import "tailwindcss"` و توکن‌های `@theme` در
  `src/styles/globals.css` (`--color-ink`، `--color-paper`، `--color-rule`،
  `--color-muted`، `--color-faint`).
- **کلاس‌های منطقی** برای سازگاری با RTL: `ps-*` / `pe-*` / `start-*` /
  `end-*` / `border-s` / `text-start`. از `pl-*` / `left-*` / `text-left`
  پرهیز کنید مگر عمداً فیزیکی باشند (مثل `dir="ltr"` موارد خاص).
- فونت‌ها: انگلیسی از Inter (Google، با `next/font`) و فارسی از خانواده محلی
  Kahroba در `src/assets/kahrobah/` (با `next/font/local`، متغیر `--font-kahroba`)
  بارگذاری می‌شوند. از خانواده Kahroba فقط وزن‌های موردنیاز مقیاس تایپ
  (RG=۴۰۰، M=۵۰۰، SB=۶۰۰، B=۷۰۰، EB=۸۰۰) لود می‌شوند، نه همه ۱۹۲ فایل، تا
  حجم دانلود کم بماند. انتخاب فونت هر زبان در `globals.css` با سلکتور
  `html[lang="fa"]` انجام می‌شود؛ در JSX فونت دلخواه اعمال نکنید.
- مقیاس تایپ با کلاس‌های معنایی تعریف شده است:
  `display-hero`، `display-title`، `display-cta`، `display-name`، `display-sub`،
  `body-lg`، `label`. اندازه‌ها با `clamp()` واکنش‌گرا هستند؛ در JSX اندازه فونت
  دلخواه ننویسید.
- پالت رنگ تک‌رنگ و محدود است: پس‌زمینه `#FFFFFF`، متن و عناوین اصلی `#1B1B19`،
  لهجه‌های مشکی قوی `#030303`، خطوط شبکه و حاشیه‌ها `#D1D1D0`، متن فرعی
  `#60605E` و سطوح فرعی `#F4F5F4`. توکن‌ها در بلوک `@theme` تعریف شده‌اند
  (`--color-paper`، `--color-ink`، `--color-accent`، `--color-muted`،
  `--color-faint`، `--color-rule`، `--color-rule-strong`، `--color-surface`،
  `--color-on-surface`). رنگ جدید به‌صورت دلخواه اضافه نکنید؛ رنگ‌های شاد،
  گرادیان، سایه سنگین، کارت گرد و glassmorphism ممنوع است.
- شبکه صفحه: کلاس `container-page` (عرض `min(100% - 2.5rem, 92rem)`) و
  جداکننده‌های `border-rule`. خطوط عمودی تمام‌قد با `.page-rules` رسم می‌شوند.
- کارت‌ها و سطوح فرعی (`bg-surface`: پنل بصری پروژه‌ها، چیپ‌های فناوری، منوی
  زبان) باید در هر چهار ضلع padding یکنواخت و کافی داشته باشند؛ محتوا نباید به
  لبه کارت بچسبد.
- انیمیشن محدود به کلاس‌های `reveal` (ظاهرشدن ملایم) است و
  `prefers-reduced-motion` در `globals.css` محترم شمرده می‌شود.

## قراردادهای فایل

- نام کامپوننت‌ها PascalCase، فایل‌های داده و پیکربندی camelCase.
- هر فایل در `components/` فقط یک کامپوننت صادر می‌کند (به‌جز زیرکامپوننت‌های
  خصوصی همان فایل).
- فایل‌های `src/app/sitemap.ts` و `src/app/robots.ts` نباید جابه‌جا شوند؛
  Next.js آن‌ها را به‌صورت ویژه می‌شناسد.

## تست دستی پیش از انتشار

1. `/` فارسی و `dir="rtl"` باشد؛ `/en` انگلیسی و `dir="ltr"`.
2. انتخاب زبان، بخش جاری (hash) را حفظ کند.
3. لینک‌های ناوبری به بخش‌های درست بروند؛ لینک‌های تماس کار کنند
   (`mailto:`، `tel:`، گیت‌هاب).
4. در عرض‌های ۳۲۰، ۳۷۵، ۷۶۸، ۱۰۲۴ و ۱۴۴۰ پیکسل اسکرول افقی نداشته باشد.
5. `/sitemap.xml` و `/robots.txt` خروجی درست داشته باشند.
6. `view-source` صفحات شامل canonical، hreflang و JSON-LD باشد.

## استقرار

بیلد تولید استاتیک است؛ روی هر میزبان Node (یا خروجی standalone) قابل اجراست:

```bash
bun run build && bun run start
```

دامنه نهایی باید `https://alirezashahbaziyan.ir` باشد؛ این مقدار در
`src/config/site.ts` تنظیم شده و در متادیتا، نقشه سایت و داده‌های ساخت‌یافته
استفاده می‌شود.
