"use client";

import { formatUaPhone, getLocalDigits } from "@/lib/phone";

interface Props {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
}

/** Поле телефону з українською маскою «+38 (0XX) XXX-XX-XX». */
export function PhoneInput({ value, onValueChange, className, ...rest }: Props) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Backspace видаляє останню цифру, «перестрибуючи» роздільники.
    const input = e.currentTarget;
    if (e.key !== "Backspace" || input.selectionStart !== input.selectionEnd) return;
    e.preventDefault();
    onValueChange(formatUaPhone(getLocalDigits(input.value).slice(0, -1)));
  }

  return (
    <input
      type="tel"
      inputMode="tel"
      placeholder="+38 (0XX) XXX-XX-XX"
      value={value}
      onChange={(e) => onValueChange(formatUaPhone(e.target.value))}
      onKeyDown={handleKeyDown}
      onFocus={(e) => {
        const input = e.currentTarget;
        requestAnimationFrame(() => {
          const end = input.value.length;
          input.setSelectionRange(end, end);
        });
      }}
      className={className}
      {...rest}
    />
  );
}
