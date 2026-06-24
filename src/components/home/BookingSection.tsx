import { Phone, Clock, MapPin, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { BookingForm } from "@/components/home/BookingForm";
import { SITE } from "@/content/site";
import { EXTERNAL } from "@/lib/routes";

/** Секція запису: інформація зліва, форма у картці справа. */
export function BookingSection() {
  return (
    <section id="booking" className="scroll-mt-24 py-20 sm:py-24">
      <Container className="grid items-start gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Badge>Запис на сервіс</Badge>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Залиште заявку — підберемо зручний час
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            Залиште свої контакти, і наш майстер зателефонує, щоб уточнити деталі та
            записати вас на діагностику чи ремонт.
          </p>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-ink-soft">
              <Phone className="size-5 shrink-0 text-brand" aria-hidden />
              <span>
                {SITE.phones.map((p) => p.label).join(" · ")}
              </span>
            </li>
            <li className="flex items-center gap-3 text-ink-soft">
              <MapPin className="size-5 shrink-0 text-brand" aria-hidden />
              {SITE.address}
            </li>
            <li className="flex items-center gap-3 text-ink-soft">
              <Clock className="size-5 shrink-0 text-brand" aria-hidden />
              <span>
                {SITE.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}
              </span>
            </li>
          </ul>
          <a
            href={EXTERNAL.TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-soft px-4 py-2.5 text-sm font-semibold text-brand-strong transition-colors hover:bg-brand hover:text-white"
          >
            <Send className="size-4" aria-hidden />
            Або напишіть нам у Telegram
          </a>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-ink/5 sm:p-8">
          <BookingForm />
        </div>
      </Container>
    </section>
  );
}
