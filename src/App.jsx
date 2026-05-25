import ContactUs from "./components/ContactUs";
import EduvisorsSection from "./components/EduvisorsSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LearningPrograms from "./components/LearningPrograms";
import Navbar from "./components/Navbar";
import ServicesSection from "./components/ServicesSection";
import StatsSection from "./components/StatsSection";
import StudyAbroadSection from "./components/StudyAbroadSection";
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
       <ContactUs />
       <Footer />

    
    </div>
  )
}
