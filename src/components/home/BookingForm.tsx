"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { FIELD_CLASS } from "@/components/ui/field";
import { SERVICE_CATEGORIES } from "@/content/services";
import { isValidUaPhone, UA_PHONE_PREFIX } from "@/lib/phone";
import { cn } from "@/lib/cn";

const PHONE_INITIAL = `${UA_PHONE_PREFIX} `;

/** Форма запису на сервіс. Демо: без відправки, лише підтвердження тостом. */
export function BookingForm() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(PHONE_INITIAL);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Вкажіть, будь ласка, ваше ім'я");
      return;
    }
    if (!isValidUaPhone(phone)) {
      setError("Вкажіть коректний номер телефону");
      return;
    }
    setError(null);
    showToast("Дякуємо! Ми зв'яжемося з вами найближчим часом.");
    e.currentTarget.reset();
    setName("");
    setPhone(PHONE_INITIAL);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          aria-label="Ваше ім'я"
          placeholder="Ваше ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={FIELD_CLASS}
        />
        <PhoneInput
          aria-label="Номер телефону"
          value={phone}
          onValueChange={setPhone}
          className={FIELD_CLASS}
        />
      </div>
      <input aria-label="Марка та модель авто" placeholder="Марка та модель авто" className={FIELD_CLASS} />
      <select aria-label="Оберіть послугу" defaultValue="" className={cn(FIELD_CLASS, "cursor-pointer")}>
        <option value="" disabled>
          Оберіть послугу
        </option>
        {SERVICE_CATEGORIES.map((c) => (
          <option key={c.title} value={c.title}>
            {c.title}
          </option>
        ))}
      </select>
      <textarea
        aria-label="Коментар"
        placeholder="Коротко опишіть проблему (необов'язково)"
        rows={3}
        className={cn(FIELD_CLASS, "h-auto resize-none py-3")}
      />
      {error ? <p className="text-sm font-medium text-brand-strong">{error}</p> : null}
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-brand-strong active:scale-[0.98]"
      >
        <Send className="size-5" aria-hidden />
        Відправити заявку
      </button>
      <p className="text-center text-xs text-muted">
        Натискаючи кнопку, ви погоджуєтесь на обробку персональних даних.
      </p>
    </form>
  );
}
