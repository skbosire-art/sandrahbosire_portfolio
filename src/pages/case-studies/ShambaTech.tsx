import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionNav, { sectionId } from "@/components/case-study/SectionNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Users, Eye, LayoutGrid, Target, Cpu, Layers, Lightbulb, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const ShambaTech = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <article ref={articleRef} className="section-space relative px-5 sm:px-6">
        <SectionNav articleRef={articleRef} title="ShambaTech" />
        <div className="container mx-auto max-w-4xl max-xl:[&_:is(a,button,video)]:scroll-mt-[var(--section-nav-h)]">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/case-studies">
              Back to Case Studies
            </Link>
          </Button>

          {/* Header */}
          <header className="mb-16">
            <div data-case-study-intro>
            <div className="mb-5 flex flex-wrap items-baseline gap-4">
              <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor">Shamba<em className="headline-accent">Tech</em></h1>
              <span className="type-label text-muted-foreground">2023</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">IoT</Badge>
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">AgriTech</Badge>
              <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">System Design</Badge>
            </div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How might we leverage IoT technology and cloud services to help Kenyan farmers implement precision farming practices and remotely monitor their crops for optimal productivity?
            </p>
          </header>

          {/* Hero Image */}
          <div className="mb-16 overflow-hidden rounded-card">
            <img 
              src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&h=600&fit=crop" 
              alt="ShambaTech IoT Farming System" 
              className="w-full h-auto" 
            />
          </div>

          {/* Project Description */}
          <section id={sectionId("Project Description")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Project Description</h2>
            <p className="text-muted-foreground leading-relaxed">
              During my senior year of undergraduate studies, I designed a system for remotely monitoring crop farming utilizing Internet of Things (IoT) technology and cloud services. This innovation aims to assist farmers in implementing precision farming practices.
            </p>
          </section>

          {/* Tools Used */}
          <section id={sectionId("Tools Used")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Tools Used</h2>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#00979D"/>
                  <path d="M11 7h2v6h-2zM11 15h2v2h-2z" fill="#00979D"/>
                </svg>
                <span className="font-medium">Arduino</span>
              </div>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" fill="#00599C"/>
                  <text x="8" y="16" fontSize="8" fill="white" fontWeight="bold">C++</text>
                </svg>
                <span className="font-medium">C++</span>
              </div>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="24" height="24" rx="4" fill="#23C48E"/>
                  <path d="M12 6l-6 6 6 6 6-6-6-6z" fill="white"/>
                </svg>
                <span className="font-medium">Blynk</span>
              </div>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="24" height="24" rx="4" fill="#FFD02F" />
                  <path d="M5 8.5C5 7.11929 6.11929 6 7.5 6C8.88071 6 10 7.11929 10 8.5C10 9.88071 8.88071 11 7.5 11C6.11929 11 5 9.88071 5 8.5Z" fill="#050038" />
                  <path d="M14 8.5C14 7.11929 15.1193 6 16.5 6C17.8807 6 19 7.11929 19 8.5C19 9.88071 17.8807 11 16.5 11C15.1193 11 14 9.88071 14 8.5Z" fill="#050038" />
                  <path d="M9.5 15.5C9.5 14.1193 10.6193 13 12 13C13.3807 13 14.5 14.1193 14.5 15.5C14.5 16.8807 13.3807 18 12 18C10.6193 18 9.5 16.8807 9.5 15.5Z" fill="#050038" />
                </svg>
                <span className="font-medium">Miro</span>
              </div>
            </div>
          </section>

          {/* Problem Statement */}
          <section id={sectionId("Problem Statement")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Problem Statement</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              The current state of large-scale farming in many areas in Kenya is characterized by outdated and unreliable methods, leading to significant challenges for farmers who lack essential knowledge. Predictive models often fail, resulting in substantial financial losses for the farmer. Crucial factors like soil moisture, air quality, and precise irrigation are not systematically addressed, with many farmers relying on intuition rather than adopting precision farming techniques.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              In Kenya, existing agricultural systems lack remote monitoring capabilities, and advanced technologies are typically designed for specific organizations, excluding local farmers. To address these issues, our proposed solution leverages IoT to introduce a new standard of reliability and accessibility in crop monitoring and intelligent farming for the agribusiness sector.
            </p>
          </section>

          {/* Objectives */}
          <section id={sectionId("Objectives")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Objectives</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>1</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Requirement Analysis</h3>
                <p className="text-sm text-muted-foreground">Formulate requirement analysis specifications for remote monitoring systems using sensors and Arduino</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>2</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Data Dashboard</h3>
                <p className="text-sm text-muted-foreground">Design a system that collects data, stores it on a dashboard and displays real-time data</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>3</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Smart Monitoring</h3>
                <p className="text-sm text-muted-foreground">Build a smart monitoring system using Arduino and cloud services</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>4</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">User-Friendly Interface</h3>
                <p className="text-sm text-muted-foreground">Implement a dashboard where farmers can quickly start sensors and view real-time data</p>
              </div>
              <div className="text-center">
                <div className="study-marker mx-auto mb-4 size-12">
                  <span>5</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">System Deployment</h3>
                <p className="text-sm text-muted-foreground">Deploy the system on a model and demonstrate its full functionality</p>
              </div>
            </div>
          </section>

          {/* Research Methods */}
          <section id={sectionId("Research Methods")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Research Methods</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Monitor className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Desktop Research</h3>
                  <p className="text-sm text-muted-foreground">Academic works and existing solutions analysis</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Users className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Interviews</h3>
                  <p className="text-sm text-muted-foreground">Direct engagement with stakeholders</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <LayoutGrid className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Information Architecture</h3>
                  <p className="text-sm text-muted-foreground">System structure and organization</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-12">
                  <Eye className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">Observation</h3>
                  <p className="text-sm text-muted-foreground">Field study and user behavior analysis</p>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              In my research, I conducted a comprehensive desktop review, analyzing prior academic works and examining existing solutions offered by prominent companies like Microsoft (Farmbeats) and Liquid Telecom. To gain deeper insights, I interviewed a key developer from the Kenya Agricultural and Livestock Research Organisation. Using a snowball sampling technique, I expanded my interview, observation and survey pool, ultimately reaching the desired sample size and scope. The synthesized data was then organized into thematic groups, allowing for the development of relevant personas and user journey maps.
            </p>
          </section>

          {/* Solution */}
          <section id={sectionId("Proposed Solution")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Proposed Solution</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The proposed solution suggests having two stations for the farmer's convenience:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="study-marker mb-4 size-12">
                  <Target className="size-6" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Local Station</h3>
                <p className="text-sm text-muted-foreground">Located on the farm, allowing the farmer to physically manipulate it and providing a hands-on approach for control and management.</p>
              </div>
              <div>
                <div className="study-marker mb-4 size-12">
                  <Cpu className="size-6" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Remote Station</h3>
                <p className="text-sm text-muted-foreground">Accessible through web or phone application, enabling the farmer to manipulate and control farm operations from a distance.</p>
              </div>
            </div>
          </section>

          {/* Design Methods */}
          <section id={sectionId("Design Methods")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Design Methods</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The proposed solution led to a comprehensive requirements analysis for the system, followed by the creation of system design elements such as use case models, flow of events, sequence flow models, and more. These steps were taken to provide clear guidance for the systematic development of the system. Iteration is key during this process.
            </p>
            <div className="flex items-start gap-4">
              <div className="study-marker size-12">
                <Layers className="size-6" />
              </div>
              <div>
                <h3 className="font-semibold text-xl">System Design Elements</h3>
                <p className="text-sm text-muted-foreground">Use case models, flow of events, sequence flow models, and iterative development</p>
              </div>
            </div>
          </section>

          {/* Outcomes */}
          <section id={sectionId("Outcomes")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Outcomes</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The project implemented a comprehensive remote monitoring system utilizing ESP8266 Wi-Fi Module that uses NodeMCU as the central controller, seamlessly interfacing with various sensors including the DHT11 for temperature and humidity and a soil moisture sensor.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">1</div>
                <div>
                  <h4 className="font-semibold">ESP8266 Wi-Fi Module Integration</h4>
                  <p className="text-sm text-muted-foreground">Efficiently communicated with sensors, collecting real-time data transmitted to ThingSpeak IoT platform via Wi-Fi</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">2</div>
                <div>
                  <h4 className="font-semibold">ThingSpeak Platform</h4>
                  <p className="text-sm text-muted-foreground">Served as a centralized hub for storing, managing and visualizing the collected data</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-8">3</div>
                <div>
                  <h4 className="font-semibold">Web Page & Blynk App</h4>
                  <p className="text-sm text-muted-foreground">Dynamically presented sensor data offering intuitive web control and mobile app interface for users</p>
                </div>
              </div>
            </div>
          </section>

          {/* Learnings */}
          <section id={sectionId("Learnings")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Learnings</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The project successfully developed a remote plant monitoring system using the NodeMCU IoT platform, integrating various sensors, data transmission to ThingSpeak, and a dedicated web page for real-time monitoring of temperature, humidity, and soil moisture levels. The NodeMCU proved to be a reliable and cost-effective solution for data processing and communication. The project demonstrated effective remote plant monitoring, emphasizing informed decision-making in plant care through secure cloud-based data storage and user-friendly data visualization.
            </p>
          </section>

          {/* Recommendations */}
          <section id={sectionId("Recommendations")} className="section-anchor mb-16">
            <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Recommendations</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Looking forward, it would be beneficial incorporating machine learning or AI techniques for enhanced capabilities and intelligent plant care:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="study-marker size-10">
                  <TrendingUp className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Predictive Analysis</h4>
                  <p className="text-sm text-muted-foreground">Time series forecasting using ARIMA or LSTM to forecast conditions and optimize watering schedules</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-10">
                  <Lightbulb className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Reinforcement Learning</h4>
                  <p className="text-sm text-muted-foreground">Algorithms that can learn optimal watering schedules through trial and feedback</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-10">
                  <Eye className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Anomaly Detection</h4>
                  <p className="text-sm text-muted-foreground">Identify irregular sensor patterns, prompting timely interventions</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="study-marker size-10">
                  <Users className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Personalized Care</h4>
                  <p className="text-sm text-muted-foreground">ML-powered recommendations tailored to user preferences, plant species, and sensor data</p>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation */}
          <div className="border-t pt-8 flex flex-wrap gap-4 sm:gap-0 justify-between items-center">
            <Button asChild variant="outline">
              <Link to="/case-studies/lasercraft">
                Previous: LaserCraft
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/case-studies/de-jure">
                Next: De Jure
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

export default ShambaTech;
