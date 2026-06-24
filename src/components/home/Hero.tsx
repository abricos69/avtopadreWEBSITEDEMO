import { Send, CalendarCheck, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/common/Reveal";
import { CountUp } from "@/components/common/CountUp";
import { SITE, STATS } from "@/content/site";
import { EXTERNAL } from "@/lib/routes";

/** Перший екран: слоган, заклики до дії та ключові показники. */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 size-96 rounded-full bg-brand-2/25 blur-3xl" />
        <div className="absolute top-20 -left-24 size-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute inset-0 bg-linear-to-b from-brand-soft/60 to-transparent" />
      </div>

      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <Badge>
            <ShieldCheck className="size-3.5" aria-hidden />
            {SITE.address}
          </Badge>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            {SITE.slogan}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Сучасний автосервіс у Києві: діагностика, технічне обслуговування та ремонт
            будь-якої складності. Працюємо швидко, прозоро та з гарантією.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#booking" size="lg">
              <CalendarCheck className="size-5" aria-hidden />
              Записатись на сервіс
            </Button>
            <Button href={EXTERNAL.TELEGRAM} external size="lg" variant="secondary">
              <Send className="size-5" aria-hidden />
              Записатись у Telegram
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 w-full">
          <dl className="grid grid-cols-2 gap-4 rounded-3xl border border-border bg-surface/70 p-6 backdrop-blur-sm sm:grid-cols-4 sm:gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <dt className="font-display text-3xl font-bold text-brand sm:text-4xl">
                  <CountUp value={stat.value} />
                </dt>
                <dd className="mt-1 text-sm text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
