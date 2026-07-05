import Hero from "@/app/Components/Hero";
import Technology from "@/app/Components/Home/Technology";
import Services from "@/app/Components/Home/Services";
import WhyAI from "@/app/Components/Home/WhyAI";
import FeaturedWork from "@/app/Components/Home/FeaturedWork";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      {/* Hero */}
      <Hero />

      {/* Technology We Leverage */}
      <Technology />

      {/* Services */}
      <Services />

      {/* Why AI */}
      <WhyAI />

      {/* Featured Work */}
      <FeaturedWork />
    </main>
  );
}
