import Navbar from "../Components/Navbar";
import WorkHero from "../Components/work/WorkHero";
import FeaturedProject from "../Components/work/FeaturedProject";
import StatsSection from "../Components/work/StatsSection";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navbar />

      <WorkHero />

      <FeaturedProject />

      <StatsSection />
    </main>
  );
}
