import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/lib/routes";
import { SITE } from "@/content/site";
import { cn } from "@/lib/cn";

interface Props {
  className?: string;
}

/** Логотип сервісу (бренд-зображення Padre). */
export function Logo({ className }: Props) {
  return (
    <Link
      href={ROUTES.HOME}
      className={cn("group flex items-center", className)}
      aria-label={`${SITE.name} — на головну`}
    >
      <Image
        src="/padre-logo.png"
        alt={`${SITE.name} — автосервіс у Києві`}
        width={211}
        height={66}
        priority
        className="h-9 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </Link>
  );
}
