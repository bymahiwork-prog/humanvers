import Navbar from "./Navbar";
import HeroContent from "./HeroContent";
import HeroSphere from "./HeroSphere";
import FloatingCards from "./FloatingCards";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAFAFA]">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-2 lg:px-10">

        {/* Left */}
        <HeroContent />

        {/* Right */}
        <div className="relative flex items-center justify-center">

          <FloatingCards />

          <HeroSphere />

        </div>

      </div>

    </section>
  );
}
