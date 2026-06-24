import type { Metadata } from "next";
import { StubPage } from "@/components/common/StubPage";

export const metadata: Metadata = {
  title: "Ремонт",
  description:
    "Ремонт двигуна, ходової частини, гальмівної та вихлопної систем у Києві з гарантією на роботи.",
};

export default function RepairPage() {
  return (
    <StubPage
      title="Ремонт"
      description="Ремонт двигуна, ходової частини, гальмівної та вихлопної систем з гарантією на виконані роботи."
    />
  );
}
