import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import designDecadesCover from "@/assets/madonna-magazine.png";

const CaseStudies = () => {
  const projects = [
    {
      title: "Design through the decades",
      description: "Exploring the evolution of design principles and methodologies across different eras, creating a comprehensive visual journey through design history.",
      tags: ["UX Research", "UI Design", "Editorial Design"],
      image: designDecadesCover,
      year: "2025",
      link: "/case-studies/design-through-decades",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="mb-16 animate-in">
            <h1 className="mb-4">Case Studies</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A selection of projects showcasing my approach to solving design challenges 
              through research, iteration, and user-centered thinking.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Link to={project.link} key={index}>
                <Card 
                  className="overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">{project.title}</CardTitle>
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                    </div>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
