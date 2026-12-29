import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import HomeLaunch from "@/components/HomeLaunch";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HomeLaunch />

        {/* Section Separator */}
        <div className="px-5 sm:px-6">
          <div className="container mx-auto">
            <div className="section-separator"></div>
          </div>
        </div>

        {/* Contact Form Section */}
        <section className="section-space bg-ink px-5 sm:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4">Let's <em className="headline-accent">Work Together</em></h2>
                  <p className="text-lg text-muted-foreground">
                    Have a project in mind? I'd love to hear about it. Send me a message and let's create something
                    amazing together.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="type-label pt-1 text-muted-foreground">01</span>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Discovery Call</h3>
                      <p className="text-muted-foreground">Let's discuss your project goals</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="type-label pt-1 text-muted-foreground">02</span>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Research & Strategy</h3>
                      <p className="text-muted-foreground">Deep dive into user needs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="type-label pt-1 text-muted-foreground">03</span>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Design & Deliver</h3>
                      <p className="text-muted-foreground">Bring your vision to life</p>
                    </div>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
