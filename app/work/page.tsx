import Navbar from "../Components/Navbar";
import WorkHero from "../Components/work/WorkHero";
import FeaturedProject from "../Components/work/FeaturedProject";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navbar />

      <WorkHero />

      <FeaturedProject />

    </main>
  );
}
