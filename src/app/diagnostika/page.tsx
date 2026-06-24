import type { Metadata } from "next";
import { DiagHero } from "@/components/diagnostics/DiagHero";
import { DiagTypes } from "@/components/diagnostics/DiagTypes";
import { SymptomsList } from "@/components/diagnostics/SymptomsList";
import { PricingTable } from "@/components/diagnostics/PricingTable";
import { DiagCTA } from "@/components/diagnostics/DiagCTA";

export const metadata: Metadata = {
  title: "Діагностика авто",
  description:
    "Комп'ютерна діагностика двигуна та ходової в Києві на вул. Тепловозна, 22. Точно визначаємо причину несправності. Діагностика двигуна — 350 грн.",
};

export default function DiagnosticsPage() {
  return (
    <>
      <DiagHero />
      <DiagTypes />
      <SymptomsList />
      <PricingTable />
      <DiagCTA />
    </>
  );
}
