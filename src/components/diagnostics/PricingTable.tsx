import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { DIAG_PRICES } from "@/content/diagnostics";

/** Секція з цінами на діагностику. */
export function PricingTable() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Вартість"
          title="Ціни на діагностику"
          description="Прозорі ціни без прихованих платежів. Точну вартість підтвердимо до початку робіт."
        />
        <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          <ul className="divide-y divide-border">
            {DIAG_PRICES.map((row, i) => (
              <Reveal as="li" key={row.service} delay={i * 0.06}>
                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <span className="text-ink-soft">{row.service}</span>
                  <span className="font-display text-lg font-bold text-brand">
                    {row.price}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Вартість діагностики враховується у фінальній сумі ремонту в нашому сервісі.
        </p>
      </Container>
    </section>
  );
}
