import type { IconType } from "react-icons";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { cn } from "@/lib/cn";

interface Social {
  label: string;
  icon: IconType;
}

/** Соцмережі сервісу. href додамо, коли зʼявляться сторінки. */
const SOCIALS: Social[] = [
  { label: "Facebook", icon: SiFacebook },
  { label: "Instagram", icon: SiInstagram },
];

interface Props {
  className?: string;
}

/** Іконки соцмереж. Поки що неактивні (заглушка для демо). */
export function SocialLinks({ className }: Props) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {SOCIALS.map(({ label, icon: Icon }) => (
        <span
          key={label}
          role="link"
          aria-disabled="true"
          aria-label={label}
          title={`${label} — незабаром`}
          className="grid size-10 cursor-not-allowed place-items-center rounded-full border border-border text-ink-soft transition-colors hover:border-brand hover:text-brand"
        >
          <Icon className="size-5" aria-hidden />
        </span>
      ))}
    </div>
  );
}
