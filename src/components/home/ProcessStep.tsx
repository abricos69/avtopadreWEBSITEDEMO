import { ClipboardList, Search, Handshake, Wrench, ShieldCheck } from "lucide-react";
import type { ProcessStep as Step } from "@/content/services";

const ICONS = {
  clipboard: ClipboardList,
  search: Search,
  handshake: Handshake,
  wrench: Wrench,
  shield: ShieldCheck,
} as const;

interface Props {
  step: Step;
  index: number;
}

/** Один вузол таймлайну процесу: іконка-кружок, номер, заголовок, опис. */
export function ProcessStep({ step, index }: Props) {
  const Icon = ICONS[step.icon];
  return (
    <div className="group relative flex flex-col items-center text-center">
      <div className="relative z-10 grid size-16 place-items-center rounded-2xl border border-border bg-surface text-brand shadow-sm transition-[transform,border-color,color,background-color] duration-300 group-hover:-translate-y-1.5 group-hover:border-transparent group-hover:bg-linear-to-br group-hover:from-brand-2 group-hover:to-brand group-hover:text-white">
        <Icon className="size-7" aria-hidden />
        <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-white ring-4 ring-surface-2">
          {index + 1}
        </span>
      </div>
      <h3 className="mt-6 font-display text-base font-bold text-ink">{step.title}</h3>
      <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">
        {step.description}
      </p>
    </div>
  );
}
