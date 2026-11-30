import type { Metadata } from "next";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import Hero from "@/app/Components/homepage/Hero";
import TickerAndClients from "@/app/Components/homepage/TickerAndClients";
import ServicesIndex from "@/app/Components/homepage/ServicesIndex";
import Industries from "@/app/Components/homepage/Industries";
import WorkProof from "@/app/Components/homepage/WorkProof";
import { Founder, Process } from "@/app/Components/homepage/ProcessFounder";
import { Faq, FinalCta, Testimonials } from "@/app/Components/homepage/QuotesFaqCta";

export const metadata: Metadata = {
  title: { absolute: "Humanverse | AI Digital Marketing Agency in Delhi" },
  description:
    "AI-powered digital marketing agency in Delhi for restaurants, real estate and D2C brands. Social media, SEO, GEO, ads and AI video. Free audit.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <TickerAndClients />
        <ServicesIndex />
        <Industries />
        <WorkProof />
        <Process />
        <Founder />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
