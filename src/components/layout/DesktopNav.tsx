import Link from "next/link";
import { NAV_ITEMS } from "@/content/nav";

/** Десктопна навігація — прямі посилання на сторінки розділів. */
export function DesktopNav() {
  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Головна навігація">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
