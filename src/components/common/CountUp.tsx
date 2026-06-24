"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface Props {
  /** Напр. "10", "7", "10+", "100%". Число анімується, суфікс лишається. */
  value: string;
  className?: string;
  durationMs?: number;
}

/** Лічильник, що плавно набігає з нуля при появі у в'юпорті. */
export function CountUp({ value, className, durationMs = 1400 }: Props) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setCurrent(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, durationMs]);

  return (
    <span ref={ref} className={className}>
      {current}
      {suffix}
    </span>
  );
}
