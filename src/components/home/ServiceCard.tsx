import Link from "next/link";
import { Stethoscope, Wrench, Cog, Sparkles, ArrowRight, Check } from "lucide-react";
import type { ServiceCategory } from "@/content/services";

const ICONS = {
  stethoscope: Stethoscope,
  wrench: Wrench,
  cog: Cog,
  sparkles: Sparkles,
} as const;

/** Картка категорії послуг із переліком та посиланням. */
export function ServiceCard({ category }: { category: ServiceCategory }) {
  const Icon = ICONS[category.icon];
  return (
    <Link
      href={category.href}
      className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-ink/5"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-ink">{category.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{category.description}</p>
      <ul className="mt-5 flex flex-1 flex-col gap-2">
        {category.items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
        Детальніше
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
