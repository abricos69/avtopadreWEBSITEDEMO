import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/home/ServiceCard";
import { SERVICE_CATEGORIES } from "@/content/services";

/** Секція з чотирма категоріями послуг. */
export function ServicesGrid() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Послуги"
          title="Усе для вашого авто в одному місці"
          description="Від точної діагностики до складного ремонту — обслуговуємо автомобілі будь-яких марок."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.07}>
              <ServiceCard category={category} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
