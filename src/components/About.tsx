import { Download, Code2, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();
  
  const highlights = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: t("about.highlights.experience.title"),
      description: t("about.highlights.experience.description"),
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: t("about.highlights.projects.title"),
      description: t("about.highlights.projects.description"),
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: t("about.highlights.learning.title"),
      description: t("about.highlights.learning.description"),
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("about.title")} <span className="text-gradient">{t("about.subtitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("about.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t("about.text1")}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              {t("about.text2")}
            </p>
            <Button size="lg" className="glow-effect" asChild>
              <a href="/cv-erjot-cine.pdf" download="CV-Erjot-CINE.pdf">
                <Download className="w-5 h-5 mr-2" />
                {t("about.downloadCV")}
              </a>
            </Button>
          </div>

          <div className="space-y-4">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="glass-effect hover-lift animate-slide-in-right"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
