import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";

interface Props {
  current: string;
}

/** Хлібні крихти: Головна → поточна сторінка. */
export function Breadcrumbs({ current }: Props) {
  return (
    <nav aria-label="Навігаційний ланцюжок">
      <ol className="flex items-center gap-1.5 text-sm text-muted">
        <li>
          <Link href={ROUTES.HOME} className="transition-colors hover:text-brand">
            Головна
          </Link>
        </li>
        <ChevronRight className="size-4" aria-hidden />
        <li className="font-medium text-ink">{current}</li>
      </ol>
    </nav>
  );
}
