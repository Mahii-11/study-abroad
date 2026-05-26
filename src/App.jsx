import ContactUs from "./components/ContactUs";
import EduvisorsSection from "./components/EduvisorsSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LearningPrograms from "./components/LearningPrograms";
import Navbar from "./components/Navbar";
import PartnerSection from "./components/PartnerSection";
import ServicesSection from "./components/ServicesSection";
import StatsSection from "./components/StatsSection";
import StudyAbroadSection from "./components/StudyAbroadSection";
import Team from "./components/Team";
import WhyChooseSection from "./WhyChooseSection";

export default function App() {
  return (
    <div>
       <Navbar />
       <Hero />
       <StatsSection />
       <LearningPrograms />
       <StudyAbroadSection />
       <EduvisorsSection />
       <WhyChooseSection />
       <ServicesSection />
       <Team />
       <ContactUs />
       <PartnerSection />
       <Footer />

    
    </div>
  )
}
