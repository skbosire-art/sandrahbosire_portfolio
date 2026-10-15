import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import portfolioAsset from "@/assets/portfolio.jpg.asset.json";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Contact Form Section */}
        <section className="pt-32 pb-20 px-6 bg-muted">
        <div className="container mx-auto max-w-6xl">
          {/* Header Section - Centered */}
          <div className="text-center mb-16">
            <h2 className="mb-4">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing together.
            </p>
            <p className="text-lg text-muted-foreground mt-4">
              Or email me directly at{" "}
              <a href="mailto:info@sandrahbosire.com" className="text-primary hover:underline font-medium">
                info@sandrahbosire.com
              </a>
            </p>
          </div>

          {/* Content Grid - Form and Steps side by side */}
          <div className="grid md:grid-cols-2 gap-12 items-stretch">
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
              <ContactForm />
            </div>

            <div className="relative flex flex-col py-4 pl-2 min-h-[600px]">
              <img
                src={portfolioAsset.url}
                alt="Sandrah Bosire leaning forward on a desk and smiling"
                className="w-full aspect-[4/3] object-cover object-top rounded-2xl mb-10"
              />

              <div className="flex flex-col gap-8 mt-auto">
                <div className="flex gap-4 items-start relative z-10">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border-4 border-background">
                    <span className="text-lg font-bold text-primary">01</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Discovery Call</h3>
                    <p className="text-muted-foreground">Let's discuss your project goals and understand your vision. We'll explore your requirements and define success metrics.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start relative z-10">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center border-4 border-background">
                    <span className="text-lg font-bold text-secondary">02</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Research & Strategy</h3>
                    <p className="text-muted-foreground">Deep dive into user needs and market research. We'll develop a comprehensive strategy tailored to your audience.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start relative z-10">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center border-4 border-background">
                    <span className="text-lg font-bold text-accent">03</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Design & Deliver</h3>
                    <p className="text-muted-foreground">Bring your vision to life with beautiful designs and seamless implementation. We'll iterate until perfection.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
