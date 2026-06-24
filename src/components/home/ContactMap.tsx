import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Секція з картою проїзду до сервісу. */
export function ContactMap() {
  return (
    <section className="pb-4">
      <Container>
        <SectionHeading
          eyebrow="Як нас знайти"
          title="Ми на вул. Тепловозна, 22 у Києві"
          description="Зручний заїзд та парковка біля сервісу. Чекаємо на ваш візит."
        />
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          <iframe
            title="Карта проїзду до AVTOPADRE"
            src="https://www.google.com/maps?q=вул.+Тепловозна,+22,+Київ&output=embed"
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
