import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { BrandsMarquee } from "@/components/home/BrandsMarquee";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { BookingSection } from "@/components/home/BookingSection";
import { ContactMap } from "@/components/home/ContactMap";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <BrandsMarquee />
      <ProcessSteps />
      <BookingSection />
      <ContactMap />
    </>
  );
}
