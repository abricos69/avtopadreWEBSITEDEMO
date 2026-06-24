"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Phone, X } from "lucide-react";
import { NAV_ITEMS } from "@/content/nav";
import { SITE } from "@/content/site";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
}

/** Повноекранне мобільне меню зі сплошним фоном і блокуванням скролу сторінки. */
export function MobileMenu({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-90 flex flex-col bg-background lg:hidden"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-4">
            <span className="font-display font-bold text-ink">Меню</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрити меню"
              className="grid size-10 place-items-center rounded-full text-ink hover:bg-surface-2"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
            <nav className="flex flex-col gap-1" aria-label="Мобільна навігація">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="rounded-xl px-3 py-3 text-lg font-medium text-ink transition-colors hover:bg-brand-soft hover:text-brand-strong"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Button href={SITE.phones[0].tel} variant="secondary" size="lg">
                <Phone className="size-5" aria-hidden />
                {SITE.phones[0].label}
              </Button>
              <Link
                href="/#booking"
                onClick={onClose}
                className="inline-flex h-13 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
              >
                Записатись
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
