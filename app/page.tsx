import Hero from "@/app/Components/Hero";
import Technology from "@/app/Components/Home/Technology";
import Services from "@/app/Components/Home/Services";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      <Hero />
      <Technology />
      <Services />
    </main>
  );
}
