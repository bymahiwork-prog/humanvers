import Hero from "@/components/Hero";
import Technology from "@/components/Home/Technology";
import Services from "@/components/Home/Services";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      {/* Hero Section */}
      <Hero />

      {/* Section 2 */}
      <Technology />

      {/* Section 3 */}
      <Services />
    </main>
  );
}
