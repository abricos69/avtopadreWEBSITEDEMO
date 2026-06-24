import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { NAV_ITEMS } from "@/content/nav";
import { SITE } from "@/content/site";
import { EXTERNAL } from "@/lib/routes";

/** Підвал сайту: бренд, навігація та контакти. */
export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">{SITE.slogan}</p>
          <a
            href={EXTERNAL.TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm font-semibold text-brand-strong transition-colors hover:bg-brand hover:text-white"
          >
            <Send className="size-4" aria-hidden />
            Telegram-бот запису
          </a>
          <SocialLinks className="mt-1" />
        </div>

        <nav aria-label="Навігація у підвалі">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink">Послуги</h3>
          <ul className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink">Контакти</h3>
          <ul className="flex flex-col gap-3 text-sm text-ink-soft">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              {SITE.address}
            </li>
            {SITE.phones.map((p) => (
              <li key={p.tel} className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-brand" aria-hidden />
                <a href={p.tel} className="transition-colors hover:text-brand">
                  {p.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-brand" aria-hidden />
              <a href={EXTERNAL.EMAIL_HREF} className="transition-colors hover:text-brand">
                {SITE.email}
              </a>
            </li>
            {SITE.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-brand" aria-hidden />
                <span>
                  {h.days}: {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE.name}. Усі права захищено.
          </span>
          <span>Автосервіс у Києві · вул. Тепловозна, 22</span>
        </Container>
      </div>
    </footer>
  );
}
