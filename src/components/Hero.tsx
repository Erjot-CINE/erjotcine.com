import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import heroBackground from "@/assets/hero-bg.jpg";

const Hero = () => {
  const { t } = useTranslation();
  
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <p className="text-2xl md:text-3xl font-semibold text-primary mb-2">{t("hero.name")}</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">{t("hero.title")}</span>
              <br />
              {t("hero.subtitle")}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="glow-effect animate-glow-pulse" onClick={scrollToProjects}>
                {t("hero.viewProjects")}
              </Button>
              <Button variant="outline" size="lg">
                <a href="#contact">{t("hero.contactMe")}</a>
              </Button>
            </div>
          </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <ArrowDown className="w-8 h-8 text-primary" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-primary/30 rounded-lg rotate-45 animate-float" />
      <div className="absolute bottom-20 right-10 w-16 h-16 border-2 border-secondary/30 rounded-lg rotate-12 animate-float" style={{ animationDelay: "1s" }} />
    </section>
  );
};

export default Hero;
