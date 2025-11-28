import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import portfolioImage from "@/assets/portfolio.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-2">
                <span className="text-primary text-lg">✦</span>
                <span className="text-sm font-medium text-accent">UX Designer & Researcher</span>
              </div>
              <h1 className="text-foreground leading-tight">
                Crafting Intentional <span className="text-primary">Research & Design</span> That Matters
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Sandrah Bosire is a fitness enthusiast passionate about the intersection of research, 
                technology, and creativity. She transforms ideas into inclusive, data-driven solutions 
                that make a real impact, driving social change while helping organizations achieve 
                their business goals.
              </p>
              <div className="flex gap-4 pt-4">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-foreground font-semibold"
                  onClick={() => window.open('/Kwamboka_Bosire_Resume.pdf', '_blank')}
                >
                  Download Resume <Download className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="relative animate-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                <img
                  src={portfolioImage}
                  alt="Sandrah Bosire - UX Designer & Researcher"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-8 -left-4 bg-background border-4 border-primary rounded-2xl p-6 shadow-xl">
                <div className="text-4xl font-bold text-primary mb-1">5+</div>
                <div className="text-sm text-muted-foreground">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-in">
            <h2 className="mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A selection of case studies showcasing my approach to user-centered design and research
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Project 1 */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-2xl transition-all duration-500 animate-in">
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
                  alt="E-commerce Platform Redesign"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    UX Research
                  </span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                    UI Design
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">E-commerce Platform Redesign</h3>
                <p className="text-muted-foreground mb-4">
                  Redesigned the shopping experience for a leading retail brand, increasing conversion rates by 45% through user research and iterative testing.
                </p>
                <div className="text-sm text-muted-foreground">2023</div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-2xl transition-all duration-500 animate-in" style={{ animationDelay: "0.1s" }}>
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-secondary/20 to-accent/20">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                  alt="Healthcare Mobile App"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                    Mobile Design
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    Accessibility
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Healthcare Mobile App</h3>
                <p className="text-muted-foreground mb-4">
                  Created a patient-centered mobile health application that improved patient engagement by 60% through accessible design and intuitive workflows.
                </p>
                <div className="text-sm text-muted-foreground">2023</div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-2xl transition-all duration-500 animate-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-accent/20 to-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                  alt="Financial Dashboard"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                    Data Visualization
                  </span>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                    Dashboard
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Financial Dashboard</h3>
                <p className="text-muted-foreground mb-4">
                  Designed an intuitive interface for complex financial data, reducing user task completion time by 35% through strategic information architecture.
                </p>
                <div className="text-sm text-muted-foreground">2022</div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-2xl transition-all duration-500 animate-in" style={{ animationDelay: "0.3s" }}>
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                <img
                  src="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop"
                  alt="Educational Platform"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    User Research
                  </span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                    Design System
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Educational Platform</h3>
                <p className="text-muted-foreground mb-4">
                  Built an engaging learning experience for students that increased course completion rates by 50% through research-driven interaction design.
                </p>
                <div className="text-sm text-muted-foreground">2022</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/case-studies">View All Case Studies</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div>
                <h2 className="mb-4">Let's Work Together</h2>
                <p className="text-lg text-muted-foreground">
                  Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing together.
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

      <Footer />
    </div>
  );
};

export default Home;
