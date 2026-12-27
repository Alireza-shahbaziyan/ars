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
- مقیاس تایپ با کلاس‌های معنایی تعریف شده است:
  `display-hero`، `display-title`، `display-cta`، `display-name`، `display-sub`،
  `body-lg`، `label`. اندازه‌ها با `clamp()` واکنش‌گرا هستند؛ در JSX اندازه فونت
  دلخواه ننویسید.
- پالت رنگ ثابت و محدود است: پس‌زمینه `#03203D`، سطوح فرعی/کارت‌ها/المان‌های
  انتخابی `#639CC5`، عناوین اصلی (H1، H2) و برخی حاشیه‌ها و لهجه‌ها `#EB2F33`
  و متن‌ها سفید. توکن‌ها در بلوک `@theme` تعریف شده‌اند
  (`--color-paper`، `--color-ink`، `--color-surface`، `--color-on-surface`،
  `--color-accent`، `--color-muted`، `--color-faint`، `--color-rule`).
  رنگ جدید به‌صورت دلخواه اضافه نکنید؛ گرادیان، سایه سنگین، کارت گرد و
  glassmorphism ممنوع است.
- شبکه صفحه: کلاس `container-page` (عرض `min(100% - 2.5rem, 92rem)`) و
  جداکننده‌های `border-rule`. خطوط عمودی تمام‌قد با `.page-rules` رسم می‌شوند.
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
