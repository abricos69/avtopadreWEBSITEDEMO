"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PhoneCall, X } from "lucide-react";
import { CallbackForm } from "@/components/callback/CallbackForm";

/** Плаваюча кнопка зворотного дзвінка з поповером (на всіх сторінках). */
export function CallbackWidget() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-70 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="dialog"
            aria-label="Замовлення зворотного дзвінка"
            className="w-[min(20rem,calc(100vw-3rem))] rounded-3xl border border-border bg-surface p-5 shadow-2xl shadow-ink/10"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Передзвонити вам?</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Залиште номер — зателефонуємо протягом кількох хвилин.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрити"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="mt-4">
              <CallbackForm onSuccess={() => setOpen(false)} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Замовити зворотний дзвінок"
        aria-expanded={open}
        className="relative grid size-14 place-items-center rounded-full bg-linear-to-br from-brand-2 to-brand text-white shadow-lg shadow-brand/30 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {!open ? (
          <span
            className="absolute inset-0 animate-ping rounded-full bg-brand/40"
            aria-hidden
          />
        ) : null}
        <PhoneCall className="relative size-6" aria-hidden />
      </button>
    </div>
  );
}
