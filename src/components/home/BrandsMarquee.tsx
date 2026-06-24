import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MarqueeRow } from "@/components/home/MarqueeRow";
import { BRANDS } from "@/content/brands";

const HALF = Math.ceil(BRANDS.length / 2);
const ROW_ONE = BRANDS.slice(0, HALF);
const ROW_TWO = BRANDS.slice(HALF);

/** Секція «Обслуговуємо всі марки» — стрічка логотипів. */
export function BrandsMarquee() {
  return (
    <section className="overflow-hidden py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Марки авто"
          title="Обслуговуємо всі марки автомобілів"
          description="Європейські, японські, корейські та американські авто — підбираємо рішення для кожної."
        />
      </Container>

      <div
        className="relative mt-12 flex flex-col gap-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <MarqueeRow brands={ROW_ONE} />
        <MarqueeRow brands={ROW_TWO} reverse />
      </div>
    </section>
  );
}
