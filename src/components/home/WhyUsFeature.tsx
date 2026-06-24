import { Boxes } from "lucide-react";
import { CountUp } from "@/components/common/CountUp";
import type { Advantage } from "@/content/services";

interface Props {
  item: Advantage;
}

/** Велика акцентна картка bento-сітки «Чому ми» з ключовими цифрами. */
export function WhyUsFeature({ item }: Props) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-strong p-7 text-white sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-12 size-52 rounded-full bg-white/10 blur-2xl" />
      <Boxes
        className="pointer-events-none absolute -bottom-6 -right-4 size-44 text-white/10"
        aria-hidden
      />

      <div className="relative">
        <span className="grid size-14 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm">
          <Boxes className="size-7" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold leading-tight">{item.title}</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-white/85">{item.description}</p>
      </div>

      <dl className="relative mt-8 flex gap-10">
        <div>
          <dt className="font-display text-4xl font-bold">
            <CountUp value="10" />
          </dt>
          <dd className="mt-1 text-sm text-white/75">боксів</dd>
        </div>
        <div>
          <dt className="font-display text-4xl font-bold">
            <CountUp value="7" />
          </dt>
          <dd className="mt-1 text-sm text-white/75">підйомників</dd>
        </div>
      </dl>
    </div>
  );
}
