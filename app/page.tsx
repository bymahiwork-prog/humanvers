import type { Metadata } from "next";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FramedHero, FramedProof } from "@/app/Components/homepage/Framed";
import TickerAndClients from "@/app/Components/homepage/TickerAndClients";
import ServicesIndex from "@/app/Components/homepage/ServicesIndex";
import Industries from "@/app/Components/homepage/Industries";
import { Process } from "@/app/Components/homepage/ProcessFounder";
import { Faq, FinalCta } from "@/app/Components/homepage/QuotesFaqCta";

export const metadata: Metadata = {
  title: { absolute: "Humanverse | AI-Powered Digital Marketing Agency" },
  description:
    "AI-powered digital marketing agency for restaurants, hospitality and product brands worldwide. Social media, SEO, GEO, ads and AI video. Free audit.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <FramedHero />
        <TickerAndClients />
        <FramedProof />
        <ServicesIndex />
        <Industries />
        <Process />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
