import Navbar from "../Components/Navbar";
import ServicesHero from "../Components/service/ServicesHero";
import ServicesSection from "../Components/service/ServicesSection";
import ServiceCTA from "../Components/service/ServiceCTA";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navbar />

      <ServicesHero />

      <ServicesSection />

      <ServiceCTA />
    </main>
  );
}
