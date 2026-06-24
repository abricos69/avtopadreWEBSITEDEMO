import type { Metadata } from "next";
import { StubPage } from "@/components/common/StubPage";

export const metadata: Metadata = {
  title: "Технічне обслуговування",
  description:
    "Планове технічне обслуговування авто в Києві: заміна мастила, фільтрів, рідин, ременя ГРМ, розвал-сходження.",
};

export default function MaintenancePage() {
  return (
    <StubPage
      title="Технічне обслуговування"
      description="Заміна мастила, фільтрів і рідин, ремінь ГРМ, розвал-сходження та заміна гальмівних дисків і колодок."
    />
  );
}
