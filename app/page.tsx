import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Portfolio from "@/components/Portfolio";
import TechStack from "@/components/TechStack";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import FloatingWidget from "@/components/FloatingWidget";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Features />
      <Portfolio />
      <TechStack />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <FloatingWidget />
    </>
  );
}
