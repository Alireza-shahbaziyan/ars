# کامپوننت‌ها

این سند مسئولیت هر کامپوننت، روابط آن‌ها و قوانین حاکم بر کد را شرح می‌دهد.

## قانون ۱۰۰ خط (اجباری)

**هیچ کامپوننت React در این پروژه بیش از ۱۰۰ خط کد ندارد.**

این قانون با رعایت موارد زیر برآورده شده است:

1. محتوای متنی در فایل‌های داده (`src/data/`) نگهداری می‌شود، نه داخل JSX.
2. مارک‌آپ تکراری به کامپوننت‌های `shared/` منتقل شده است.
3. هر بخش از زیرکامپوننت‌های کوچک (مانند `HeroComposition`) استفاده می‌کند.
4. استایل‌های مشترک در `globals.css` و کلاس‌های Tailwind تعریف شده‌اند.

بزرگ‌ترین کامپوننت فعلی `LanguageSwitcher.tsx` با ۸۲ خط است.

## پوشه `components/layout`

| کامپوننت | نوع | مسئولیت |
| --- | --- | --- |
| `Navbar.tsx` | Server | ناوبری چسبان (Sticky): لینک بخش‌ها، مونوگرام «AS» در مرکز، انتخاب زبان |
| `LanguageSwitcher.tsx` | **Client** | منوی کشویی زبان؛ حفظ `hash` مسیر هنگام تعویض زبان |
| `Footer.tsx` | Server | نام بزرگ، لینک‌های ناوبری، ایمیل، گیت‌هاب، تلفن، کپی‌رایت |

## پوشه `components/sections`

هر بخش، یک `<section>` معنایی با `id` و `aria-labelledby` می‌سازد:

| کامپوننت | بخش صفحه | شناسه (`id`) |
| --- | --- | --- |
| `HeroSection.tsx` | هیرو | `home` |
| `ExpertiseSection.tsx` | حوزه‌های تخصص (۰۱–۰۴) | `expertise` |
| `ExperienceSection.tsx` | جدول سوابق حرفه‌ای | `experience` |
| `ProjectsSection.tsx` | پروژه‌های منتخب | `work` |
| `AboutSection.tsx` | درباره من + نقل‌قول بزرگ | `about` |
| `SkillsSection.tsx` | تحصیلات و مهارت‌ها | `skills` |
| `ContactSection.tsx` | فراخوان پایانی + اطلاعات تماس | `contact` |

زیرکامپوننت‌های تخصصی:

- `HeroComposition.tsx` — ترکیب لایه‌ای نام بزرگ و پرتره (شرح در ادامه).
- از `shared/` در بخش‌ها استفاده می‌شود؛ بخش‌ها هیچ محتوای hardcode ندارند.

## پوشه `components/shared`

| کامپوننت | مسئولیت |
| --- | --- |
| `SectionShell.tsx` | قاب مشترک بخش‌ها: جداکننده مویی، شبکه صفحه، ریتم فاصله‌گذاری |
| `SectionHeading.tsx` | سرعنوان ادیتوریال: kicker کوچک + عنوان نمایشی بزرگ + توضیح |
| `GridLine.tsx` | خط شبکه نازک (افقی یا عمودی) |
| `MicroLabel.tsx` | برچسب کوچک tracked بالای یک مقدار |
| `ExperienceRow.tsx` | یک ردیف جدول سوابق (شرکت، دوره، سمت، مشارکت‌ها) |
| `ProjectItem.tsx` | یک پروژه: ترکیب بصری + توضیح + فناوری‌ها |
| `ProjectVisual.tsx` | ترکیب بصری CSS برای پروژه (بدون عکس استوک) |
| `ContactRow.tsx` | یک ردیف تماس با لینک‌های کاربردی |
| `SkillList.tsx` | یک دسته مهارت به‌صورت متن فشرده |
| `SocialLink.tsx` | لینک خارجی با برچسب دسترس‌پذیر |
| `StructuredData.tsx` | داده‌های ساخت‌یافته JSON-LD (Person + WebSite) |

## روابط کامپوننت‌ها

```text
app/(fa)/page.tsx  ─┐
app/(en)/en/page.tsx ─┴─→ PortfolioPage.tsx
                            ├─→ Navbar ─→ LanguageSwitcher (client)
                            ├─→ HeroSection ─→ HeroComposition
                            ├─→ ExpertiseSection
                            ├─→ ExperienceSection ─→ ExperienceRow
                            ├─→ ProjectsSection ─→ ProjectItem ─→ ProjectVisual
                            ├─→ AboutSection
                            ├─→ SkillsSection ─→ SkillList
                            ├─→ ContactSection ─→ ContactRow
                            ├─→ Footer ─→ SocialLink
                            └─→ StructuredData
```

همه فلش‌ها «رندر روی سرور» هستند؛ تنها یال `LanguageSwitcher` به جزیره کلاینت
می‌رود.

## قابلیت استفاده مجدد (Conventions)

- کامپوننت‌های `shared/` هیچ وابستگی به زبان یا محتوای خاصی ندارند؛ فقط props
  تایپ‌شده می‌گیرند.
- انتقال متن به‌صورت prop صورت می‌گیرد (`kicker`، `columns`، `labels`) تا همان
  کامپوننت برای هر دو زبان قابل استفاده باشد.
- نام‌گذاری props با تایپ‌های `src/types/portfolio.d.ts` یکسان است.

## ترکیب لایه‌ای هیرو (`HeroComposition`)

- نام بزرگ در دو سطر (`nameFirst` / `nameLast`) با کلاس `blend-type`.
- پرتره (`public/images/me.png`) در مرکز، تک‌رنگ‌شده با فیلتر CSS کلاس `portrait`.
- کلاس `blend-type` از `mix-blend-mode: difference` با رنگ سفید استفاده می‌کند:
  متن روی کاغذ سفید **سیاه** دیده می‌شود و هنگام عبور از روی پرتره (مو، ریش،
  عینک) به **سفید** معکوس می‌شود. نتیجه: نام در همه حالات خوانا می‌ماند و تایپ
  و تصویر به‌صورت ارگانیک در هم تنیده می‌شوند.
- اولویت رندر: پرتره `z-10` و متن `z-20`؛ خطوط شبکه صفحه `z-index: -1`.

## تأیید رسمی: پوشه `ui/` وجود ندارد

طبق قرارداد پروژه، نام `ui/` برای استفاده آینده مالک پروژه رزرو شده است. در
این پروژه **هیچ پوشه‌ای با نام `ui/`** — در هیچ سطحی — ساخته نشده و هیچ
کامپوننت، استایل یا ابزاری داخل آن قرار نگرفته است. ساختار کامپوننت‌ها منحصراً
از سه پوشه `layout/`، `sections/` و `shared/` به‌همراه `PortfolioPage.tsx`
تشکیل شده است.
