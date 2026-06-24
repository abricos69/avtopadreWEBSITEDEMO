import Image from "next/image";
import type { Brand } from "@/content/brands";

/** Плитка з логотипом марки: ч/б, кольоровий при наведенні. */
export function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <div
      className="group flex size-28 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface p-5 transition-transform duration-300 hover:scale-105 hover:border-brand/40"
      title={brand.name}
    >
      <Image
        src={`/brands/${brand.file}`}
        alt={`Логотип ${brand.name}`}
        width={88}
        height={88}
        className="h-auto max-h-16 w-auto object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </div>
  );
}
