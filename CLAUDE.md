@AGENTS.md

# AVTOPADRE — редизайн сайту СТО (Київ)

## Що це
Редизайн сайту діючого автосервісу **avtopadre.com.ua** (вул. Тепловозна, 22, Київ)
під стандарти 2026 року: швидше, красивіше, преміальніше. Зберігаємо тексти,
категорії та контакти оригіналу, але повністю оновлюємо вигляд і код.

## Поточний етап: ДЕМО ⚠️
Зараз робимо **демо для замовника**, а не весь сайт. Повністю проробляємо лише:
- **Головна** (`/`)
- **Діагностика** (`/diagnostika`)

Решта розділів (`/to`, `/remont`, `/poslugy`, `/kontakty`) — **заглушки**
(`StubPage`) в єдиному стилі. Якщо замовник схвалить демо — добиватимемо до
повного сайту (кожну заглушку замінюємо на повноцінну сторінку).

## Ключові рішення (узгоджено із замовником/власником)
- **Тільки світла тема.** Тёмну тему НЕ робимо, попри загальні правила.
- **Мова інтерфейсу — тільки українська.** Рос. тексти оригіналу (діагностика)
  перекладені на UA.
- **Палітра:** осучаснений оранжевий бренд-акцент (`--brand: #ea6a0c`) +
  графітовий текст, тепло-білий фон. Токени — у `src/app/globals.css`.
- **Форма запису — демо без бекенду:** валідація + тост-підтвердження, нічого
  не відправляє (`BookingForm` → `useToast`).

## Стек
- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (токени через `@theme` у `globals.css`)
- **motion** (наступник framer-motion, імпорт `motion/react`) — анімації
- **lucide-react** — іконки
- **clsx + tailwind-merge** → утиліта `cn()` (`@/lib/cn.ts`)

## Структура та конвенції (див. web-dev-rules.md)
- Аліас `@/*` → `src/*`. Без відносних шляхів `../../`.
- Маршрути — константи `ROUTES` у `@/lib/routes.ts` (не хардкодити шляхи).
  Зовнішні посилання (tel:, Telegram, email) — `EXTERNAL` там само.
- Тексти UI — у `src/content/*` (`site`, `nav`, `services`, `brands`,
  `diagnostics`), не хардкод по розмітці.
- Один компонент — один файл, ≤ ~150 рядків. Іменовані експорти
  (виняток — `page.tsx`/`layout.tsx` Next.js).
- Анімації — лише `transform`/`opacity`. Reveal-on-scroll через
  `@/components/common/Reveal`.
- Зображення — `next/image` з обов'язковим `alt`.

## Карта компонентів
- `components/layout/` — Header, DesktopNav, MobileMenu, Footer, Logo, Container
- `components/ui/` — Button, Badge, SectionHeading, ToastProvider (+ `useToast`)
- `components/home/` — Hero, ServicesGrid/ServiceCard, WhyUs, BrandsMarquee
  (+ MarqueeRow, BrandLogo), ProcessSteps, BookingSection/BookingForm, ContactMap
- `components/diagnostics/` — DiagHero, DiagTypes, SymptomsList, PricingTable, DiagCTA
- `components/common/` — Reveal, Breadcrumbs, StubPage

## Логотипи марок
Оригінальні PNG у `CarLogos/`. Робочі копії (lowercase) — у `public/brands/`.
Дані для рендеру — `src/content/brands.ts`. Нюанси: `vovlo.png` = Volvo;
`dacia2.png` — дубль (не використовується). Стрічка логотипів — `BrandsMarquee`.

## Реальні дані (зберігати дослівно)
- Тел: (073) 023 03 00 · (097) 023 03 00 · info@avtopadre.com.ua
- Адреса: вул. Тепловозна, 22, Київ · Telegram-бот: t.me/padre_sto_bot
- Час роботи: Пн–Сб 9:00–20:00 · Нд 9:00–18:00
- Слоган: «Вирішимо будь-які проблеми, які виникли з вашим автомобілем»
- Ціни діагностики: двигун 350 грн · комп'ютерна 300 грн · компресія від 100 грн
- Переваги: 10 боксів, 7 підйомників, майстри 10+ років, гарантія, стіл замовлень

## Команди
- `npm run dev` — дев-сервер (http://localhost:3000)
- `npm run build` — продакшн-збірка (має проходити чисто)
- `npm run lint` — ESLint
