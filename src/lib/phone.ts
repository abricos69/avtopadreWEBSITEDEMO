/** Код країни України — завжди присутній у полі телефону. */
export const UA_PHONE_PREFIX = "+38";

/** Кількість цифр локального номера (0XX XXX XX XX). */
const LOCAL_DIGITS = 10;

/**
 * Повертає лише цифри локального номера (без коду країни «38»).
 * Коректно обробляє часткове введення/видалення коду країни,
 * щоб залишок «3» не потрапляв у локальну частину.
 */
export function getLocalDigits(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("38")) return digits.slice(2, 2 + LOCAL_DIGITS);
  // «» або «3» — це частина коду країни, локальної частини ще немає.
  if ("38".startsWith(digits)) return "";
  return digits.slice(0, LOCAL_DIGITS);
}

/** Групи локального номера після коду оператора та їх роздільники. */
const TAIL_GROUPS: [start: number, end: number, separator: string][] = [
  [3, 6, " "],
  [6, 8, "-"],
  [8, 10, "-"],
];

/**
 * Форматує введення у вигляд «+38 (0XX) XXX-XX-XX».
 */
export function formatUaPhone(input: string): string {
  const d = getLocalDigits(input);
  if (d.length === 0) return UA_PHONE_PREFIX;

  // Код оператора: «(0XX)» закривається дужкою лише коли введено всі 3 цифри.
  const operator = d.length >= 3 ? `(${d.slice(0, 3)})` : `(${d}`;

  const tail = TAIL_GROUPS.reduce((acc, [start, end, separator]) => {
    const group = d.slice(start, end);
    return group ? `${acc}${separator}${group}` : acc;
  }, "");

  return `${UA_PHONE_PREFIX} ${operator}${tail}`;
}

/** Чи введено повний коректний номер. */
export function isValidUaPhone(input: string): boolean {
  return getLocalDigits(input).length === LOCAL_DIGITS;
}
