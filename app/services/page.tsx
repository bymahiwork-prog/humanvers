import Navbar from "../Components/Navbar";
import ServicesHero from "../Components/service/ServicesHero";
import ServicesSection from "../Components/service/ServicesSection";
import ServiceCTA from "../Components/service/ServiceCTA";
import Footer from "../Components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <ServicesHero />

      {/* Services Grid */}
      <ServicesSection />

      {/* CTA Banner */}
      <ServiceCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}
