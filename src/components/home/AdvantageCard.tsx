import { UserCheck, ShieldCheck, Package, type LucideIcon } from "lucide-react";
import type { Advantage } from "@/content/services";

const ICONS: Record<Advantage["icon"], LucideIcon> = {
  boxes: ShieldCheck,
  userCheck: UserCheck,
  shieldCheck: ShieldCheck,
  package: Package,
};

interface Props {
  item: Advantage;
}

/** Звичайна картка переваги з іконкою-водяним знаком та hover-ефектом. */
export function AdvantageCard({ item }: Props) {
  const Icon = ICONS[item.icon];
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-transform duration-300 hover:-translate-y-1 hover:border-brand/40 sm:p-8">
      <Icon
        className="pointer-events-none absolute -right-4 -top-4 size-28 text-brand/5 transition-transform duration-500 group-hover:scale-110"
        aria-hidden
      />
      <span className="relative grid size-12 place-items-center rounded-2xl bg-linear-to-br from-brand-2 to-brand text-white shadow-sm shadow-brand/25">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="relative mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
    </div>
  );
}
