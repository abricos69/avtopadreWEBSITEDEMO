import type { Metadata } from "next";
import { StubPage } from "@/components/common/StubPage";

export const metadata: Metadata = {
  title: "Інші послуги",
  description:
    "Мийка автомобіля та стіл замовлень оригінальних запчастин у сервісі AVTOPADRE, Київ.",
};

export default function ServicesPage() {
  return (
    <StubPage
      title="Інші послуги"
      description="Мийка автомобіля та власний стіл замовлень запчастин — підберемо й замовимо потрібні деталі."
    />
  );
}
