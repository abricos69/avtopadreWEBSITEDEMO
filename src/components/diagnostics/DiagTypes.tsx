import { Cpu, CarFront, ScanLine } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { DIAG_TYPES, type DiagType } from "@/content/diagnostics";

const ICONS = {
  engine: Cpu,
  carFront: CarFront,
  scanLine: ScanLine,
} as const;

function TypeCard({ type }: { type: DiagType }) {
  const Icon = ICONS[type.icon];
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
      <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-ink">{type.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{type.description}</p>
    </div>
  );
}

/** Секція з типами діагностики. */
export function DiagTypes() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Види діагностики"
          title="Що ми перевіряємо"
          description="Сучасне обладнання дозволяє знайти причину несправності швидко й точно."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {DIAG_TYPES.map((type, i) => (
            <Reveal key={type.title} delay={i * 0.07}>
              <TypeCard type={type} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
