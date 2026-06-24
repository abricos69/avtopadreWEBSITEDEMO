import { ROUTES } from "@/lib/routes";

export interface ServiceCategory {
  /** Ключ іконки lucide-react, мапиться у ServiceCard. */
  icon: "stethoscope" | "wrench" | "cog" | "sparkles";
  title: string;
  description: string;
  items: string[];
  href: string;
}

/** Чотири категорії послуг — збережені з оригінального меню. */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    icon: "stethoscope",
    title: "Діагностика",
    description: "Точно визначаємо причину несправності перед будь-яким ремонтом.",
    items: ["Діагностика двигуна", "Діагностика ходової", "Комплексна діагностика"],
    href: ROUTES.DIAGNOSTICS,
  },
  {
    icon: "wrench",
    title: "Технічне обслуговування",
    description: "Планове ТО, заміна рідин, фільтрів і витратних матеріалів.",
    items: [
      "Заміна мастила та фільтрів",
      "Заміна ременя ГРМ і свічок",
      "Розвал-сходження",
      "Гальмівні диски та колодки",
    ],
    href: ROUTES.MAINTENANCE,
  },
  {
    icon: "cog",
    title: "Ремонт",
    description: "Відновлюємо вузли та агрегати з гарантією на виконані роботи.",
    items: [
      "Ремонт двигуна",
      "Ремонт ходової частини",
      "Ремонт гальмівної системи",
      "Ремонт вихлопної системи",
    ],
    href: ROUTES.REPAIR,
  },
  {
    icon: "sparkles",
    title: "Інші послуги",
    description: "Мийка та власний стіл замовлень оригінальних запчастин.",
    items: ["Мийка автомобіля", "Стіл замовлень запчастин"],
    href: ROUTES.SERVICES,
  },
];

export interface Advantage {
  icon: "boxes" | "userCheck" | "shieldCheck" | "package";
  title: string;
  description: string;
}

/** Переваги сервісу для блоку «Чому ми». */
export const ADVANTAGES: Advantage[] = [
  {
    icon: "boxes",
    title: "Сучасне обладнання",
    description: "10 боксів і 7 підйомників з новітнім обладнанням для будь-яких робіт.",
  },
  {
    icon: "userCheck",
    title: "Досвідчені майстри",
    description: "Команда професіоналів із досвідом понад 10 років.",
  },
  {
    icon: "shieldCheck",
    title: "Гарантія на роботи",
    description: "Надаємо офіційну гарантію на всі виконані роботи.",
  },
  {
    icon: "package",
    title: "Стіл замовлень запчастин",
    description: "Підберемо та замовимо потрібні запчастини за вигідною ціною.",
  },
];

export interface ProcessStep {
  icon: "clipboard" | "search" | "handshake" | "wrench" | "shield";
  title: string;
  description: string;
}

/** Етапи роботи з клієнтом. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: "clipboard",
    title: "Заявка",
    description: "Залишаєте заявку або телефонуєте — підбираємо зручний час.",
  },
  {
    icon: "search",
    title: "Діагностика",
    description: "Визначаємо точну причину несправності на обладнанні.",
  },
  {
    icon: "handshake",
    title: "Погодження",
    description: "Озвучуємо обсяг робіт і вартість до початку ремонту.",
  },
  {
    icon: "wrench",
    title: "Ремонт",
    description: "Виконуємо роботи якісно та в узгоджений строк.",
  },
  {
    icon: "shield",
    title: "Гарантія",
    description: "Видаємо авто та надаємо гарантію на виконані роботи.",
  },
];
