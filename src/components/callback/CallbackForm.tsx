"use client";

import { useState } from "react";
import { PhoneCall } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { FIELD_CLASS } from "@/components/ui/field";
import { isValidUaPhone, UA_PHONE_PREFIX } from "@/lib/phone";

const PHONE_INITIAL = `${UA_PHONE_PREFIX} `;

interface Props {
  onSuccess?: () => void;
}

/** Міні-форма замовлення зворотного дзвінка. Демо: підтвердження тостом. */
export function CallbackForm({ onSuccess }: Props) {
  const { showToast } = useToast();
  const [phone, setPhone] = useState(PHONE_INITIAL);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidUaPhone(phone)) {
      setError("Вкажіть коректний номер телефону");
      return;
    }
    setError(null);
    showToast("Дякуємо! Передзвонимо вам найближчим часом.");
    setPhone(PHONE_INITIAL);
    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <PhoneInput
        aria-label="Ваш номер телефону"
        value={phone}
        onValueChange={setPhone}
        className={FIELD_CLASS}
      />
      {error ? <p className="text-xs font-medium text-brand-strong">{error}</p> : null}
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-brand-strong active:scale-[0.98]"
      >
        <PhoneCall className="size-5" aria-hidden />
        Передзвоніть мені
      </button>
    </form>
  );
}
