import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/common/Reveal";
import { DIAG_SYMPTOMS } from "@/content/diagnostics";

/** Секція «Коли потрібна діагностика» — перелік симптомів. */
export function SymptomsList() {
  return (
    <section className="bg-surface-2 py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Badge>Тривожні ознаки</Badge>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Коли потрібна діагностика
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            Якщо помітили хоча б одну з цих ознак — не відкладайте візит. Рання
            діагностика економить час і кошти на ремонті.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {DIAG_SYMPTOMS.map((symptom, i) => (
            <Reveal as="li" key={symptom} delay={i * 0.05}>
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <span className="text-ink-soft">{symptom}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
