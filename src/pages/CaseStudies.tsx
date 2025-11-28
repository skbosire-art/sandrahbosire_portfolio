import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CaseStudies = () => {
  const projects = [
    {
      title: "E-commerce Redesign",
      description: "Reimagining the shopping experience for a leading retail brand",
      tags: ["UX Research", "UI Design", "Prototyping"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      year: "2023",
    },
    {
      title: "Healthcare App",
      description: "Designing a patient-centered mobile health application",
      tags: ["User Research", "Mobile Design", "Accessibility"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
      year: "2023",
    },
    {
      title: "Financial Dashboard",
      description: "Creating an intuitive interface for complex financial data",
      tags: ["Data Visualization", "Dashboard Design", "Testing"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      year: "2022",
    },
    {
      title: "Educational Platform",
      description: "Building an engaging learning experience for students",
      tags: ["Research", "Interaction Design", "Design System"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
      year: "2022",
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
              <Card 
                key={index}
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
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
