import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import FormationsPayantes from "@/components/FormationsPayantes";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <FormationsPayantes />
      <ContactModal />
      <Footer />
    </div>
  );
};

export default Index;
