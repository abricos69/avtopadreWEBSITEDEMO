import { Phone, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/content/site";
import { EXTERNAL } from "@/lib/routes";

/** Завершальний заклик до дії на сторінці діагностики. */
export function DiagCTA() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-strong px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-white/10 blur-2xl" />
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Авто працює не так, як треба?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            Зв’яжіться з нами сьогодні — проведемо діагностику та повернемо вашому
            автомобілю впевнену роботу.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={SITE.phones[0].tel}
              size="lg"
              className="bg-white text-brand-strong hover:bg-white/90"
            >
              <Phone className="size-5" aria-hidden />
              {SITE.phones[0].label}
            </Button>
            <Button
              href={EXTERNAL.TELEGRAM}
              external
              size="lg"
              className="bg-brand-strong/40 text-white ring-1 ring-white/40 hover:bg-brand-strong/60"
            >
              <Send className="size-5" aria-hidden />
              Написати в Telegram
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
