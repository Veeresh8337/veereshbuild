import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustIndicators from "../components/TrustIndicators";
import ServicesSection from "../components/ServicesSection";
import FeaturedCaseStudies from "../components/FeaturedCaseStudies";
import ProcessSection from "../components/ProcessSection";
import WhyVeereshBuild from "../components/WhyVeereshBuild";
import FounderSection from "../components/FounderSection";
import AwardsSection from "../components/AwardsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex-1 w-full bg-black">
        <Hero />
        <TrustIndicators />
        <ServicesSection />
        <FeaturedCaseStudies />
        <ProcessSection />
        <WhyVeereshBuild />
        <FounderSection />
        <AwardsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
