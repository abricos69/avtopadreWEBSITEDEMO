import { Construction, Phone, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SITE } from "@/content/site";
import { EXTERNAL } from "@/lib/routes";

interface Props {
  title: string;
  description: string;
}

/** Заглушка для розділів, що ще в розробці (демо-версія сайту). */
export function StubPage({ title, description }: Props) {
  return (
    <section className="relative overflow-hidden pt-28 pb-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-brand-soft/50 to-transparent" />
      <Container className="flex flex-col items-center gap-6 text-center">
        <Breadcrumbs current={title} />
        <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand">
          <Construction className="size-8" aria-hidden />
        </span>
        <Badge>Розділ у розробці</Badge>
        <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        <p className="text-base text-ink-soft">
          Ця сторінка зараз наповнюється. А щоб записатись на послугу вже зараз —
          зателефонуйте або напишіть нам.
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href={SITE.phones[0].tel} size="lg">
            <Phone className="size-5" aria-hidden />
            {SITE.phones[0].label}
          </Button>
          <Button href={EXTERNAL.TELEGRAM} external size="lg" variant="secondary">
            <Send className="size-5" aria-hidden />
            Написати в Telegram
          </Button>
        </div>
      </Container>
    </section>
  );
}
