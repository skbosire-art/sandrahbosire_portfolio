import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const DeJure = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <article className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/case-studies">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Case Studies
            </Link>
          </Button>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold leading-none tracking-tight">De Jure Website</h3>
              <span className="text-sm text-muted-foreground">2023</span>
            </div>
            <p className="text-xl text-muted-foreground mb-4">
              How might we develop a dedicated website for De Jure that establishes an independent 
              online presence from the World Bank's main page to effectively communicate the 
              organization's mission and achievements?
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Web Design</Badge>
              <Badge variant="secondary">Information Architecture</Badge>
              <Badge variant="secondary">Stakeholder Research</Badge>
            </div>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=800&fit=crop"
              alt="De Jure Website"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                During my internship at the World Bank, I was given the responsibility of designing 
                and creating prototypes for the De Jure department's independent website. The goal 
                was to develop a separate website that would enable easy accessibility and discovery 
                of the department's information online.
              </p>
              <p>
                This involved designing unique website layouts, considering user experience, and 
                implementing interactive prototypes to showcase the functionality and features of the 
                website. By collaborating with the De Jure department, I ensured that their specific 
                requirements and branding were incorporated into the design.
              </p>
            </section>

            <section className="mb-12">
              <h2>Problem Statement</h2>
              <p>
                The De Jure initiative needed an independent digital presence separate from the 
                World Bank's main website to effectively communicate their research on artificial 
                intelligence in judicial systems. The challenge was to create a platform that would 
                make their complex research accessible to diverse stakeholders while maintaining 
                credibility and alignment with World Bank standards.
              </p>
            </section>

            <section className="mb-12">
              <h2>Design Approach</h2>
              <p>
                I conducted stakeholder interviews to understand the department's needs and their 
                target audience. The design process focused on creating clear information architecture 
                that would help users navigate complex research topics. I developed multiple layout 
                options and interactive prototypes to test different approaches to content presentation.
              </p>
              <div className="aspect-video rounded-xl overflow-hidden bg-muted my-6">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop"
                  alt="Website design mockup"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="mb-12">
              <h2>Key Features</h2>
              <ul>
                <li>Clear navigation structure for research content and resources</li>
                <li>Responsive design optimized for various devices and screen sizes</li>
                <li>Accessible design following WCAG guidelines</li>
                <li>Integration with World Bank branding while maintaining unique identity</li>
                <li>Search functionality for research papers and reports</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2>Impact</h2>
              <p>
                The internship at the World Bank provided me with an invaluable opportunity to 
                contribute to the development of an independent website that enhanced the department's 
                online presence and accessibility. The project demonstrated the importance of 
                stakeholder collaboration and the value of user-centered design in institutional 
                contexts.
              </p>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default DeJure;
