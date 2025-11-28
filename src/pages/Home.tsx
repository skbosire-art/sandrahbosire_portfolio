import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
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
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                <span className="text-sm font-semibold text-primary">5+ Years Experience</span>
              </div>
              <h1 className="text-foreground">
                Crafting intentional research and design that matters
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Sandrah Bosire is a fitness enthusiast passionate about the intersection of research, 
                technology, and creativity. She transforms ideas into inclusive, data-driven solutions 
                that make a real impact, driving social change while helping organizations achieve 
                their business goals.
              </p>
              <div className="flex gap-4">
                <Button 
                  size="lg"
                  onClick={() => window.open('/Kwamboka_Bosire_Resume.pdf', '_blank')}
                >
                  Download Resume <Download className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="relative animate-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                <img
                  src={portfolioImage}
                  alt="Kwamboka Bosire - UX Designer & Researcher"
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
