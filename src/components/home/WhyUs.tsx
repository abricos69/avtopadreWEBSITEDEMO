import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { WhyUsFeature } from "@/components/home/WhyUsFeature";
import { AdvantageCard } from "@/components/home/AdvantageCard";
import { ADVANTAGES } from "@/content/services";

const [FEATURED, ...REST] = ADVANTAGES;

/** Секція переваг сервісу у вигляді bento-сітки. */
export function WhyUs() {
  return (
    <section className="bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Чому ми"
          title="Сервіс, якому довіряють"
          description="Сучасне обладнання, досвідчена команда та чесний підхід до кожного клієнта."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="lg:row-span-2">
            <WhyUsFeature item={FEATURED} />
          </Reveal>
          {REST.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i + 1) * 0.08}
              className={i === REST.length - 1 ? "lg:col-span-2" : undefined}
            >
              <AdvantageCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
