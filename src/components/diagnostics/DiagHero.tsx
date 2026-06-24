import { CalendarCheck, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { DIAG_INTRO } from "@/content/diagnostics";
import { EXTERNAL } from "@/lib/routes";

/** Перший екран сторінки діагностики. */
export function DiagHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 size-96 rounded-full bg-brand-2/20 blur-3xl" />
        <div className="absolute inset-0 bg-linear-to-b from-brand-soft/50 to-transparent" />
      </div>
      <Container className="flex flex-col gap-6">
        <Breadcrumbs current="Діагностика" />
        <Badge>Діагностика авто</Badge>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl">
          Точна діагностика — основа якісного ремонту
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">{DIAG_INTRO}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/#booking" size="lg">
            <CalendarCheck className="size-5" aria-hidden />
            Записатись на діагностику
          </Button>
          <Button href={EXTERNAL.TELEGRAM} external size="lg" variant="secondary">
            <Send className="size-5" aria-hidden />
            Запис у Telegram
          </Button>
        </div>
      </Container>
    </section>
  );
}
