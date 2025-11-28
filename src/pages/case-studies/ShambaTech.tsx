import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const ShambaTech = () => {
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
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">IoT</Badge>
              <Badge variant="secondary">UX Research</Badge>
              <Badge variant="secondary">Product Design</Badge>
            </div>
            <h1 className="mb-4">ShambaTech</h1>
            <p className="text-xl text-muted-foreground">
              How might we utilize IoT and cloud services to instill confidence in farmers when 
              monitoring their crops?
            </p>
            <p className="text-sm text-muted-foreground mt-2">2023</p>
          </div>

          <div className="aspect-video rounded-2xl overflow-hidden bg-muted mb-12">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=800&fit=crop"
              alt="ShambaTech"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2>Project Overview</h2>
              <p>
                During my senior year of undergraduate studies, I designed a system for remotely 
                monitoring crop farming utilizing Internet of Things (IoT) technology and cloud services. 
                This innovation aims to assist farmers in implementing precision farming practices.
              </p>
            </section>

            <section className="mb-12">
              <h2>Problem Statement</h2>
              <p>
                The current state of large-scale farming in many areas in Kenya is characterized by 
                outdated and unreliable methods, leading to significant challenges for farmers who lack 
                essential knowledge. Predictive models often fail, resulting in substantial financial 
                losses for the farmer. Crucial factors like soil moisture, air quality, and precise 
                irrigation are not systematically addressed, with many farmers relying on intuition 
                rather than adopting precision farming techniques.
              </p>
              <p>
                In Kenya, existing agricultural systems lack remote monitoring capabilities, and 
                advanced technologies are typically designed for specific organizations, excluding 
                local farmers. To address these issues, our proposed solution leverages IoT to 
                introduce a new standard of reliability and accessibility in crop monitoring and 
                intelligent farming for the agribusiness sector.
              </p>
            </section>

            <section className="mb-12">
              <h2>Objectives</h2>
              <ul>
                <li>To formulate requirement analysis specifications for remote monitoring systems using 
                    sensors and Arduino</li>
                <li>To design a system that after collecting data, stores it on a dashboard and displays 
                    real-time data</li>
                <li>To build a smart monitoring system using Arduino and cloud services</li>
                <li>To implement a user-friendly dashboard where the farmer can quickly start the sensors 
                    and view the data in real-time</li>
                <li>To deploy the system on a model and demonstrate its full functionality</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2>Research Methods</h2>
              <p>
                In my research, I conducted a comprehensive desktop review, analyzing prior academic 
                works and examining existing solutions offered by prominent companies like Microsoft 
                (Farmbeats) and Liquid Telecom. To gain deeper insights, I interviewed a key developer 
                from the Kenya Agricultural and Livestock Research Organisation.
              </p>
              <p>
                Using a snowball sampling technique, I expanded my interview, observation and survey 
                pool, ultimately reaching the desired sample size and scope. The synthesized data was 
                then organized into thematic groups, allowing for the development of relevant personas 
                and user journey maps. These insights played a crucial role in informing the proposed 
                solution and shaping the "how might we" statement, providing a robust foundation for 
                addressing the identified agricultural challenges.
              </p>
              <div className="grid md:grid-cols-3 gap-4 my-6">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Observation</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Interviews</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Desktop Research</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Surveys</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Persona</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="font-semibold">Information Architecture</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2>Key Learnings</h2>
              <ul>
                <li>Understanding farmer needs through comprehensive user research</li>
                <li>Designing IoT systems for reliability in rural environments</li>
                <li>Creating intuitive dashboards for non-technical users</li>
                <li>Balancing technical complexity with user accessibility</li>
              </ul>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default ShambaTech;
