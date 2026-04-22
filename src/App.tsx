import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import PartnersSection from "./components/PartnersSection";
import EdgeSection from "./components/EdgeSection";
import DomainSection from "./components/DomainSection";
import CourseSection from "./components/CourseSection";
import SkillSection from "./components/SkillSection";
import CATSection from "./components/CATSection";
import HowItWorksSection from "./components/HowItWorksSection";
import FAQSection from "./components/FAQSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <PartnersSection />
        <EdgeSection />
        <DomainSection />
        <CourseSection />
        <SkillSection />
        <CATSection />
        <HowItWorksSection />
        <FAQSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
