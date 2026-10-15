import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const DPN = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <article className="pt-32 pb-20 px-6">
          <div className="container mx-auto max-w-4xl">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Case Studies
              </Link>
            </Button>

            <header className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <h1 className="text-4xl md:text-5xl font-bold break-words">Development Process Navigator</h1>
                <span className="text-muted-foreground shrink-0">2026</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="secondary">UX Design</Badge>
                <Badge variant="secondary">EdTech</Badge>
                <Badge variant="secondary">Product Spec</Badge>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How might we lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?
              </p>
            </header>

            <div className="mb-16 rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
              <span className="text-muted-foreground">Add hero image</span>
            </div>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Executive Summary</h4>
              <div className="grid md:grid-cols-3 gap-6">
                {["Role", "Tools", "Impact"].map((label, index) => (
                  <div key={label} className="bg-card border rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-bold text-primary text-xl">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold mb-2 text-xl">{label}</h3>
                    <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Discovery &amp; Research</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <div className="bg-muted/50 p-8 rounded-lg">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Iterative Design &amp; Architecture</h4>
              <div className="space-y-4 mb-8">
                {["Decision One", "Decision Two", "Decision Three"].map((title, index) => (
                  <div key={title} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">{index + 1}</div>
                    <div className="min-w-0">
                      <h4 className="font-semibold">{title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br />
                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </section>

            <section className="mb-16">
              <h4 className="text-3xl font-semibold mb-6">Final Solution &amp; Prototypes</h4>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {[1, 2].map((screenshot) => (
                  <div key={screenshot} className="bg-muted aspect-video rounded-lg overflow-hidden flex items-center justify-center">
                    <span className="text-muted-foreground">Add screenshot</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="outline">
                  <a href="https://www.figma.com/make/57IwG1mqzyGLHA3xM4dQuR/Development--Process-Navigator?fullscreen=1&t=GYJrIKDHQ9vXsM0Z-1&code-node-id=0-9" target="_blank" rel="noopener noreferrer">View Figma Prototype</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="https://github.com/ASUCICREPO/Development-Process-Navigator" target="_blank" rel="noopener noreferrer">View on GitHub</a>
                </Button>
              </div>
            </section>

            <section className="mb-16 bg-muted/50 p-8 rounded-lg">
              <h4 className="text-3xl font-semibold mb-6">Reflections &amp; Outcomes</h4>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </section>

            <div className="border-t pt-8 flex flex-wrap justify-between items-center gap-4">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  <ArrowLeft className="mr-2 w-4 h-4 shrink-0" />
                  Back to Case Studies
                </Link>
              </Button>
              <Button asChild variant="outline" className="max-w-full h-auto min-h-10 whitespace-normal text-left">
                <Link to="/case-studies/lasercraft">
                  Next: LaserCraft
                  <ArrowLeft className="ml-2 w-4 h-4 rotate-180 shrink-0" />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default DPN;
