import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Contact Form Section */}
        <section className="section-space bg-ink px-5 sm:px-8">
        <div className="container mx-auto max-w-6xl">
          {/* Header Section - Centered */}
          <div className="text-center mb-16">
            <h1 className="mb-4">Let's <em className="headline-accent">Work Together</em></h1>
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

          <div className="mx-auto w-full max-w-2xl">
            <ContactForm />
          </div>
        </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
