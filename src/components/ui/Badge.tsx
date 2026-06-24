import { cn } from "@/lib/cn";

interface Props {
  children: React.ReactNode;
  className?: string;
}

/** Невеликий «pill»-бейдж для надзаголовків секцій. */
export function Badge({ children, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-strong",
        className,
      )}
    >
      {children}
    </span>
  );
}
