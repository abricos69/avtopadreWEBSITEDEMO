import type { Metadata } from "next";
import { StubPage } from "@/components/common/StubPage";

export const metadata: Metadata = {
  title: "Контакти",
  description:
    "Автосервіс AVTOPADRE: вул. Тепловозна, 22, Київ. Телефони (073) 023 03 00, (097) 023 03 00.",
};

export default function ContactsPage() {
  return (
    <StubPage
      title="Контакти"
      description="вул. Тепловозна, 22, Київ. Пн–Сб 9:00–20:00, Нд 9:00–18:00. Деталі контактів — у підвалі сайту."
    />
  );
}
