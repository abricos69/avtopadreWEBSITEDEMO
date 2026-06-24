import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ProcessStep } from "@/components/home/ProcessStep";
import { PROCESS_STEPS } from "@/content/services";

/** Секція «Як ми працюємо» — таймлайн із п'яти кроків. */
export function ProcessSteps() {
  return (
    <section className="bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Як ми працюємо"
          title="Прозорий процес від заявки до гарантії"
          description="Жодних прихованих робіт — усі етапи погоджуємо з вами заздалегідь."
        />

        <div className="relative mt-16">
          {/* З'єднувальна лінія таймлайну (тільки десктоп) */}
          <div
            className="pointer-events-none absolute inset-x-8 top-8 hidden h-0.5 bg-linear-to-r from-transparent via-brand/40 to-transparent lg:block"
            aria-hidden
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08}>
                <ProcessStep step={step} index={i} />
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
