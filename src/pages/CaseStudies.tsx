import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import designDecadesCover from "@/assets/madonna-magazine.png";

type Category = "Customer-Facing" | "Academic" | "Personal";

const CaseStudies = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | Category>("All");
  const [activeTag, setActiveTag] = useState<string>("All");

  const projects = [
    {
      title: "Design through the decades",
      description: "Exploring the evolution of design principles and methodologies across different eras, creating a comprehensive visual journey through design history.",
      tags: ["UX Research", "UI Design", "Editorial Design"],
      category: "Personal" as Category,
      image: designDecadesCover,
      year: "2025",
      link: "/case-studies/design-through-decades",
      comingSoon: false,
    },
    {
      title: "LaserCraft from flat to form",
      description: "Transforming 2D designs into 3D reality through laser cutting technology, bridging digital design with physical fabrication.",
      tags: ["Product Design", "Innovation", "Print", "Fabrication"],
      category: "Personal" as Category,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
      year: "2025",
      link: "/case-studies/lasercraft",
      comingSoon: true,
    },
    {
      title: "ShambaTech",
      description: "How might we utilize IoT and cloud services to instill confidence in farmers when monitoring their crops?",
      tags: ["IoT", "UX Research", "Product Design"],
      category: "Academic" as Category,
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
      year: "2023",
      link: "/case-studies/shambatech",
      comingSoon: false,
    },
    {
      title: "De Jure Website",
      description: "How might we develop a dedicated website for De Jure that establishes an independent online presence from the World Bank's main page to effectively communicate the organization's mission and achievements?",
      tags: ["Web Design", "Information Architecture", "Stakeholder Research"],
      category: "Customer-Facing" as Category,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
      year: "2023",
      link: "/case-studies/de-jure",
      comingSoon: false,
    },
    {
      title: "E-Masomo",
      description: "How might we address the issues concerning engagement of lecturers and instructors in the virtual classroom environment in order to enhance the interactive nature of online learning to mitigate the impact of the COVID-19 pandemic on students' educational experiences?",
      tags: ["EdTech", "User Research", "Interactive Design"],
      category: "Academic" as Category,
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
      year: "2022",
      link: "/case-studies/e-masomo",
      comingSoon: false,
    },
    {
      title: "Automated Water Pumping System",
      description: "How might we use IoT to automate home water pumping system in order to conserve water and electricity?",
      tags: ["IoT", "System Design", "Sustainability"],
      category: "Academic" as Category,
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop",
      year: "2022",
      link: "/case-studies/water-pumping",
      comingSoon: false,
    },
    {
      title: "SportX Athlete Brand Studio",
      description: "How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?",
      tags: ["UX Design", "Product Strategy", "AI/SaaS"],
      category: "Customer-Facing" as Category,
      image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop",
      year: "2026",
      link: "/case-studies/sportx",
      comingSoon: false,
    },
    {
      title: "Petroglyph Analyzer",
      description: "How might we lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?",
      tags: ["UX Design", "AI/ML", "Research Tool"],
      category: "Customer-Facing" as Category,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&h=400&fit=crop",
      year: "2026",
      link: "/case-studies/cda-petroglyph",
      comingSoon: false,
    },
    {
      title: "Development Process Navigator",
      description: "How might we lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?",
      tags: ["UX Design", "EdTech", "Product Spec"],
      category: "Customer-Facing" as Category,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      year: "2026",
      link: "/case-studies/dpn",
      comingSoon: false,
    },
  ];

  const categories: ("All" | Category)[] = ["All", "Customer-Facing", "Academic", "Personal"];
  const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesTag = activeTag === "All" || project.tags.includes(activeTag);
    return matchesCategory && matchesTag;
  });

  const filterButtonClass = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-smooth ${
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "bg-background text-foreground border-border hover:bg-muted"
    }`;

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="mb-16 animate-in">
            <h1 className="mb-4">Case Studies</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A selection of projects showcasing my approach to solving design challenges 
              through research, iteration, and user-centered thinking.
            </p>
          </div>

          <div className="mb-10 space-y-4 animate-in" aria-label="Filter case studies">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Project Type
              </h2>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by project type">
                {categories.map((category) => {
                  const count = category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                  return (
                    <Button
                      key={category}
                      variant="outline"
                      size="sm"
                      aria-pressed={activeCategory === category}
                      className={`${filterButtonClass(activeCategory === category)} border`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category} ({count})
                    </Button>
                  );
                })}
              </div>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Discipline
              </h2>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by discipline">
                {allTags.map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    aria-pressed={activeTag === tag}
                    className={`${filterButtonClass(activeTag === tag)} border`}
                    onClick={() => setActiveTag(tag)}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {filteredProjects.map((project, index) => (
              <Link to={project.link} key={index}>
                <Card 
                  className={`overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer h-full flex flex-col ${project.comingSoon ? 'opacity-70 grayscale-[30%] hover:opacity-100 hover:grayscale-0' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                    {project.comingSoon && (
                      <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <CardTitle className="text-2xl">{project.title}</CardTitle>
                      <span className="text-sm text-muted-foreground shrink-0">{project.year}</span>
                    </div>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="default">{project.category}</Badge>
                    </div>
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
          {filteredProjects.length === 0 && (
            <p className="text-muted-foreground text-lg">
              No projects match this combination of filters. Try a different selection.
            </p>
          )}
        </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
