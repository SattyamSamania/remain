import { FinalCta } from "@/components/landing/final-cta";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Insights } from "@/components/landing/insights";
import { Integrations } from "@/components/landing/integrations";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";
import { Testimonial } from "@/components/landing/testimonial";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Insights />
        <Features />
        <Testimonial />
        <Pricing />
        <Integrations />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
