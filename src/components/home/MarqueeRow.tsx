import { BrandLogo } from "@/components/home/BrandLogo";
import type { Brand } from "@/content/brands";
import { cn } from "@/lib/cn";

interface Props {
  brands: Brand[];
  reverse?: boolean;
}

/** Один рядок безкінечної стрічки логотипів (дубльований для безшовності). */
export function MarqueeRow({ brands, reverse = false }: Props) {
  const track = [...brands, ...brands];
  return (
    <div className="flex w-max">
      <div
        className={cn(
          "animate-marquee flex items-center gap-4 py-3 pr-4",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {track.map((brand, i) => (
          <BrandLogo key={`${brand.file}-${i}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}
