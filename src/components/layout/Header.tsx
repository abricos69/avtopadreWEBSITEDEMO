"use client";

import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/content/site";
import { cn } from "@/lib/cn";

/** Липка шапка: прозора зверху, з фоном і тінню після скролу. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-80 transition-colors duration-300",
          scrolled
            ? "border-b border-border bg-surface/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <a
            href={SITE.phones[0].tel}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-brand md:flex"
          >
            <Phone className="size-4 text-brand" aria-hidden />
            {SITE.phones[0].label}
          </a>
          <Button href="/#booking" className="hidden sm:inline-flex">
            Записатись
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Відкрити меню"
            className="grid size-10 place-items-center rounded-full text-ink hover:bg-surface-2 lg:hidden"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
