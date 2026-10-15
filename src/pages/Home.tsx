import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import portfolioAsset from "@/assets/sandrah-bosire-headshot.jpg.asset.json";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import designDecadesCover from "@/assets/madonna-magazine.png";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-in">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-2">
                  <span className="text-sm font-medium text-accent">UX Design · Research · SaaS · AI Products</span>
                </div>
                <h1 className="text-foreground leading-tight">
                  Designed for <span className="text-primary">Humans</span>, Engineered for{" "}
                  <span className="text-primary">Impact</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg">
                  Sandrah Bosire fuses technical depth with UX strategy to craft end-to-end SaaS and AI-powered
                  products. Currently a UX Designer and Engineer at ASU's AI Cloud Innovation Center while pursuing her
                  Master's in User Experience, she combines a Computer Science foundation with deep research to
                  transform complex technical ideas into inclusive, data-driven, human-centred solutions. A fitness
                  enthusiast at heart, Sandrah treats every product build like a training cycle: prepare, iterate, and
                  refine to achieve peak performance.
                </p>
                <div className="flex gap-4 pt-4">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    onClick={() => window.open("/Kwamboka_Bosire_Resume.pdf", "_blank")}
                  >
                    Download Resume <Download className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="relative animate-in" style={{ animationDelay: "0.2s" }}>
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                  <img
                    src={portfolioAsset.url}
                    alt="Sandrah Bosire - UX Designer & Researcher"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-8 -left-4 bg-background border-4 border-primary rounded-2xl p-6 shadow-xl">
                  <div className="text-4xl font-bold text-primary mb-1">3+</div>
                  <div className="text-sm text-muted-foreground">Years of Experience</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Separator */}
        <div className="px-6">
          <div className="container mx-auto">
            <div className="section-separator"></div>
          </div>
        </div>

        {/* Projects Section */}
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16 animate-in">
              <h2 className="mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A selection of case studies showcasing my approach to user-centered design and research
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
              {/* Project 1 */}
              <Link to="/case-studies/design-through-decades">
                <Card className="overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer h-full flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={designDecadesCover}
                      alt="Design through the decades magazine cover"
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">Design through the decades</CardTitle>
                      <span className="text-sm text-muted-foreground">2025</span>
                    </div>
                    <CardDescription className="text-base">
                      Exploring the evolution of design principles and methodologies across different eras, creating a
                      comprehensive visual journey through design history.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">UX Research</Badge>
                      <Badge variant="secondary">UI Design</Badge>
                      <Badge variant="secondary">Editorial Design</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Project 2 */}
              <Link to="/case-studies/lasercraft">
                <Card
                  className="overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer opacity-70 grayscale-[30%] hover:opacity-100 hover:grayscale-0 h-full flex flex-col"
                  style={{ animationDelay: "0.1s" }}
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                      alt="LaserCraft from flat to form"
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground">Coming Soon</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">LaserCraft from flat to form</CardTitle>
                      <span className="text-sm text-muted-foreground">2025</span>
                    </div>
                    <CardDescription className="text-base">
                      Transforming 2D designs into 3D reality through laser cutting technology, bridging digital design
                      with physical fabrication.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Product Design</Badge>
                      <Badge variant="secondary">Innovation</Badge>
                      <Badge variant="secondary">Print</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Project 3 */}
              <Link to="/case-studies/shambatech">
                <Card
                  className="overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer opacity-70 grayscale-[30%] hover:opacity-100 hover:grayscale-0 h-full flex flex-col"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                      alt="ShambaTech"
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground">Coming Soon</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">ShambaTech</CardTitle>
                      <span className="text-sm text-muted-foreground">2023</span>
                    </div>
                    <CardDescription className="text-base">
                      Empowering farmers with technology-driven solutions for sustainable agriculture, connecting
                      farming communities with modern tools and resources.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">AgriTech</Badge>
                      <Badge variant="secondary">Mobile App</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              {/* Project 4 */}
              <Link to="/case-studies/de-jure">
                <Card
                  className="overflow-hidden hover:shadow-lg transition-smooth animate-in cursor-pointer opacity-70 grayscale-[30%] hover:opacity-100 hover:grayscale-0 h-full flex flex-col"
                  style={{ animationDelay: "0.3s" }}
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop"
                      alt="DeJure"
                      className="w-full h-full object-cover transition-smooth hover:scale-105"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground">Coming Soon</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-2xl">DeJure</CardTitle>
                      <span className="text-sm text-muted-foreground">2022</span>
                    </div>
                    <CardDescription className="text-base">
                      Democratizing access to legal information and services, making legal processes more accessible and
                      understandable for everyday users.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">LegalTech</Badge>
                      <Badge variant="secondary">Web Platform</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg" variant="outline">
                <Link to="/case-studies">View All Case Studies</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Section Separator */}
        <div className="px-6">
          <div className="container mx-auto">
            <div className="section-separator"></div>
          </div>
        </div>

        {/* Contact Form Section */}
        <section className="py-20 px-6 bg-muted">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4">Let's Work Together</h2>
                  <p className="text-lg text-muted-foreground">
                    Have a project in mind? I'd love to hear about it. Send me a message and let's create something
                    amazing together.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">01</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Discovery Call</h3>
                      <p className="text-muted-foreground">Let's discuss your project goals</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-secondary">02</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Research & Strategy</h3>
                      <p className="text-muted-foreground">Deep dive into user needs</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-accent">03</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Design & Deliver</h3>
                      <p className="text-muted-foreground">Bring your vision to life</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
