import { ROUTES } from "@/lib/routes";

export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

/** Головна навігація — структура збережена з оригінального сайту. */
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Діагностика",
    href: ROUTES.DIAGNOSTICS,
    children: [
      { label: "Діагностика двигуна", href: ROUTES.DIAGNOSTICS },
      { label: "Діагностика ходової", href: ROUTES.DIAGNOSTICS },
      { label: "Комплексна діагностика", href: ROUTES.DIAGNOSTICS },
    ],
  },
  {
    label: "Технічне обслуговування",
    href: ROUTES.MAINTENANCE,
    children: [
      { label: "Заміна мастила та фільтрів", href: ROUTES.MAINTENANCE },
      { label: "Заміна рідин (ОЖ, гальмівна, ГУР)", href: ROUTES.MAINTENANCE },
      { label: "Заміна ременя ГРМ і свічок", href: ROUTES.MAINTENANCE },
      { label: "Розвал-сходження", href: ROUTES.MAINTENANCE },
      { label: "Гальмівні диски та колодки", href: ROUTES.MAINTENANCE },
      { label: "Чистка форсунок і каталізаторів", href: ROUTES.MAINTENANCE },
    ],
  },
  {
    label: "Ремонт",
    href: ROUTES.REPAIR,
    children: [
      { label: "Ремонт двигуна", href: ROUTES.REPAIR },
      { label: "Ремонт ходової частини", href: ROUTES.REPAIR },
      { label: "Ремонт гальмівної системи", href: ROUTES.REPAIR },
      { label: "Ремонт вихлопної системи", href: ROUTES.REPAIR },
    ],
  },
  {
    label: "Інші послуги",
    href: ROUTES.SERVICES,
    children: [
      { label: "Мийка", href: ROUTES.SERVICES },
      { label: "Стіл замовлень запчастин", href: ROUTES.SERVICES },
    ],
  },
  { label: "Контакти", href: ROUTES.CONTACTS },
];
