import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Contact Form Section */}
      <section className="pt-32 pb-20 px-6 bg-muted/30">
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

export default Contact;
