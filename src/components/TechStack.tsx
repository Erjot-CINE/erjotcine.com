import { Code, Database, Server, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

const TechStack = () => {
  const { t } = useTranslation();
  
  const skills = [
    {
      category: t("skills.frontend"),
      icon: <Code className="w-8 h-8" />,
      technologies: [
        "HTML5 / CSS3",
        "JavaScript (ES6+)",
        "React",
        "TypeScript",
        "Tailwind CSS",
      ],
    },
    {
      category: t("skills.backend"),
      icon: <Server className="w-8 h-8" />,
      technologies: [
        "Node.js",
        "Java EE",
        "Python",
        "PHP",
        "REST API",
      ],
    },
    {
      category: t("skills.databases"),
      icon: <Database className="w-8 h-8" />,
      technologies: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Git",
      ],
    },
    {
      category: t("skills.cms"),
      icon: <Wrench className="w-8 h-8" />,
      technologies: [
        "WordPress",
        "JavaFX",
        "Django",
        "Linux Server",
        "Apache/Nginx",
        "SSL/TLS",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("skills.title")} <span className="text-gradient">{t("skills.subtitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("skills.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={skill.category}
              className="glass-effect hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    {skill.icon}
                  </div>
                  <CardTitle className="text-lg">{skill.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {skill.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
