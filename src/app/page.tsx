import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import ProblemSection from "@/components/sections/ProblemSection";
import TheFlow from "@/components/sections/TheFlow";
import CandidateSection from "@/components/sections/CandidateSection";
import OpportunitiesSection from "@/components/sections/OpportunitiesSection";
import RecruiterSection from "@/components/sections/RecruiterSection";
import IntelligenceSection from "@/components/sections/IntelligenceSection";
import ProcessSection from "@/components/sections/ProcessSection";
import HumanMachineSection from "@/components/sections/HumanMachineSection";
import ProductExperience from "@/components/sections/ProductExperience";
import TrustSection from "@/components/sections/TrustSection";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main id="main-content">
      <Navbar />
      <Hero />
      <ProblemSection />
      <TheFlow />
      <CandidateSection />
      <OpportunitiesSection />
      <RecruiterSection />
      <IntelligenceSection />
      <ProcessSection />
      <HumanMachineSection />
      <ProductExperience />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
