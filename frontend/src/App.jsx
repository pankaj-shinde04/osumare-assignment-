import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import DigitalMasterySection from "./components/DigitalMasterySection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import LandscapeSection from "./components/LandscapeSection.jsx";
import ConversionSection from "./components/ConversionSection.jsx";
import ConversionFeaturesSection from "./components/ConversionFeaturesSection.jsx";
import ExpertiseActionSection from "./components/ExpertiseActionSection.jsx";
import PeaceOfMindSection from "./components/PeaceOfMindSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen bg-white text-[#000C1A]">
      <Navbar />
      <main>
        <HeroSection />
        <DigitalMasterySection />
        <ServicesSection />
        <LandscapeSection />
        <ConversionSection />
        <ConversionFeaturesSection />
        <ExpertiseActionSection />
        <PeaceOfMindSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
