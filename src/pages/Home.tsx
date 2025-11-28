import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in">
              <h1 className="text-foreground">
                UX Designer & Researcher
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Creating meaningful digital experiences through user-centered design and research. 
                Passionate about solving complex problems with simple, elegant solutions.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg">
                  <Link to="/case-studies">
                    View My Work <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">About Me</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop"
                  alt="UX Designer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="mb-4">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground">
              Have a project in mind? Let's discuss how we can collaborate.
            </p>
          </div>
          <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
