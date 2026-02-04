import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  category: string;
}

const Projects = () => {
  const { t } = useTranslation();
  
  const projects: Project[] = [
    {
      id: 1,
      title: t("projects.items.ecommerce.title"),
      description: t("projects.items.ecommerce.description"),
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      technologies: ["React", "Node.js", "MongoDB"],
      category: "Web",
     // github: "https://github.com",
     // demo: "https://demo.com",
    },
    {
      id: 2,
      title: t("projects.items.javafx.title"),
      description: t("projects.items.javafx.description"),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      technologies: ["Java", "JavaFX", "MySQL"],
      category: "Desktop",
      //github: "https://github.com",
    },
    {
      id: 3,
      title: t("projects.items.api.title"),
      description: t("projects.items.api.description"),
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      technologies: ["Java EE", "PostgreSQL", "JWT"],
      category: "Backend",
      //github: "https://github.com",
    },
    {
      id: 4,
      title: t("projects.items.wordpress.title"),
      description: t("projects.items.wordpress.description"),
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop",
      technologies: ["WordPress", "PHP", "JavaScript"],
      category: "CMS",
      //demo: "https://demo.com",
    },
    {
      id: 5,
      title: t("projects.items.dashboard.title"),
      description: t("projects.items.dashboard.description"),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      technologies: ["Python", "Django", "Chart.js"],
      category: "Web",
      //github: "https://github.com",
    },
    {
      id: 6,
      title: t("projects.items.server.title"),
      description: t("projects.items.server.description"),
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
      technologies: ["Python", "Bash", "Docker"],
      category: "DevOps",
      //github: "https://github.com",
    },
    {
      id: 7,
      title: t("projects.items.mobileEcommerce.title"),
      description: t("projects.items.mobileEcommerce.description"),
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      technologies: ["React Native", "Firebase", "Stripe"],
      category: "Mobile",
      //github: "https://github.com",
      //demo: "https://demo.com",
    },
    {
      id: 8,
      title: t("projects.items.fitness.title"),
      description: t("projects.items.fitness.description"),
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      technologies: ["Flutter", "Dart", "HealthKit"],
      category: "Mobile",
      //github: "https://github.com",
    },
    {
      id: 9,
      title: t("projects.items.chat.title"),
      description: t("projects.items.chat.description"),
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=600&fit=crop",
      technologies: ["React Native", "WebRTC", "Socket.io"],
      category: "Mobile",
      //github: "https://github.com",
      //demo: "https://demo.com",
    },
  ];

  const categories = [
    t("projects.all"),
    t("projects.web"),
    t("projects.mobile"),
    t("projects.desktop"),
    t("projects.backend"),
    t("projects.cms"),
    t("projects.devops"),
  ];
  const [selectedCategory, setSelectedCategory] = useState(t("projects.all"));

  const filteredProjects = selectedCategory === t("projects.all")
    ? projects 
    : projects.filter(p => {
        const categoryMap: Record<string, string> = {
          [t("projects.web")]: "Web",
          [t("projects.mobile")]: "Mobile",
          [t("projects.desktop")]: "Desktop",
          [t("projects.backend")]: "Backend",
          [t("projects.cms")]: "CMS",
          [t("projects.devops")]: "DevOps",
        };
        return p.category === categoryMap[selectedCategory];
      });

  return (
    <section id="projects" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("projects.title")} <span className="text-gradient">{t("projects.subtitle")}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t("projects.description")}
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "glow-effect" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="glass-effect hover-lift group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex gap-2">
                {project.github && (
                  <Button size="sm" variant="outline" className="flex-1">
                    <Github className="w-4 h-4 mr-2" />
                    {t("projects.code")}
                  </Button>
                )}
                {project.demo && (
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {t("projects.demo")}
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
