import { CaseStudies } from "@/components/case-studies";
import { CtaSection } from "@/components/cta-section";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SocialProof } from "@/components/social-proof";
import { Testimonials } from "@/components/testimonials";
import { WhyUs } from "@/components/why-us";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <Services />
        <Process />
        <CaseStudies />
        <WhyUs />
        <Testimonials />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
