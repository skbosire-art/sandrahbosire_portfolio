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

          <ol aria-label="Working together" className="grid grid-cols-3 gap-3 sm:gap-8 mb-12 [&_p]:break-words [&_p]:text-xs sm:[&_p]:text-base">
                <li className="relative min-w-0 before:absolute before:top-6 before:left-1/2 before:h-1 before:w-[calc(100%+0.75rem)] sm:before:w-[calc(100%+2rem)] before:bg-primary/30">
                  <div className="relative z-10 mx-auto mb-4 flex-shrink-0 w-12 h-12 rounded-full bg-background flex items-center justify-center border-4 border-primary">
                    <span className="text-lg font-bold text-primary">01</span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-lg font-semibold mb-2">Discovery Call</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Let's discuss your project goals and understand your vision. We'll explore your requirements and define success metrics.</p>
                  </div>
                </li>

                <li className="relative min-w-0 before:absolute before:top-6 before:left-1/2 before:h-1 before:w-[calc(100%+0.75rem)] sm:before:w-[calc(100%+2rem)] before:bg-primary/30">
                  <div className="relative z-10 mx-auto mb-4 flex-shrink-0 w-12 h-12 rounded-full bg-background flex items-center justify-center border-4 border-primary">
                    <span className="text-lg font-bold text-primary">02</span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-lg font-semibold mb-2">Research & Strategy</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Deep dive into user needs and market research. We'll develop a comprehensive strategy tailored to your audience.</p>
                  </div>
                </li>

                <li className="relative min-w-0">
                  <div className="relative z-10 mx-auto mb-4 flex-shrink-0 w-12 h-12 rounded-full bg-background flex items-center justify-center border-4 border-primary">
                    <span className="text-lg font-bold text-primary">03</span>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-lg font-semibold mb-2">Design & Deliver</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Bring your vision to life with beautiful designs and seamless implementation. We'll iterate until perfection.</p>
                  </div>
                </li>
          </ol>

          {/* Contact form and full portrait */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
              <ContactForm />
            </div>
            <img
              src={portfolioAsset.url}
              alt="Sandrah Bosire leaning forward on a desk and smiling"
              className="block w-full h-auto rounded-2xl"
            />
          </div>
        </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
