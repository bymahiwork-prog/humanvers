import Hero from "@/components/Hero";
import Technology from "@/components/Home/Technology";
import Services from "@/components/Home/Services";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      {/* Hero */}
      <Hero />

      {/* Technology We Leverage */}
      <Technology />

      {/* What We Do */}
      <Services />
    </main>
  );
}
