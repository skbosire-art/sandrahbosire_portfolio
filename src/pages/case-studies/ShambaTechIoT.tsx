import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionNav, { sectionId } from "@/components/case-study/SectionNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const summary = [
  { title: "Role", text: "Researcher, system designer, and developer" },
  { title: "Tools", text: "Arduino, ESP8266/NodeMCU, C++, Python, ThingSpeak, Blynk, Miro" },
  { title: "Evolution", text: "A 2022 water pump prototype that grew into a 2023 senior-year crop monitoring system" },
  { title: "Impact", text: "Prototype sold to the Kenya Agricultural and Livestock Research Organisation (KALRO) for testing with real farmers" },
];

const decisions = [
  { title: "Requirements first", text: "Both systems began with a requirements analysis, then use case models, flows of events, and sequence models before any hardware was wired. A lot of iteration happened at this stage." },
  { title: "From SMS to cloud", text: "Version 1 used an Arduino, an ultrasonic sensor, a 2-channel relay, a GSM module, and a 16x2 LCD. Version 2 moved to an ESP8266/NodeMCU with DHT11 temperature and humidity and soil moisture sensors, sending data to ThingSpeak over Wi-Fi." },
  { title: "Two stations, two audiences", text: "A local station for physical control and a remote station through SMS (Version 1) or a web page and the Blynk app (Version 2), so the user was never forced into one way of checking." },
];

const next = [
  { title: "Predictive analysis", text: "Forecasting with ARIMA or LSTM to optimize watering schedules." },
  { title: "Reinforcement learning", text: "Learning watering schedules through feedback." },
  { title: "Anomaly detection", text: "Flagging irregular sensor patterns." },
  { title: "Personalized care", text: "Recommendations tailored to crop and sensor data." },
];

const ShambaTechIoT = () => {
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

            <header className="mb-16">
              <div data-case-study-intro>
              <div className="mb-5 flex flex-wrap items-baseline gap-4">
                <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor">Shamba<em className="headline-accent">Tech</em></h1>
                <span className="type-label text-muted-foreground">2022 to 2023</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">IoT</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">AgriTech</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">System Design</Badge>
              </div>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How might we use low-cost IoT hardware and cloud services to give people reliable, remote control over scarce resources, first water in the home, then crops on the farm?
              </p>
            </header>

            <div className="mb-16">
              <span className="text-muted-foreground">Add hero photo of the hardware setup</span>
            </div>

            <section id={sectionId("Executive Summary")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Executive Summary</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {summary.map((s, i) => (
                  <div key={s.title} className="text-center">
                    <div className="study-marker mx-auto mb-4 size-12">
                      <span>{i + 1}</span>
                    </div>
                    <h3 className="font-semibold mb-2 text-xl">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.text}</p>
                  </div>
                ))}
              </div>
            </section>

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
                    <path d="M8 3v2.5M12 3v2.5M16 3v2.5M8 18.5V21M12 18.5V21M16 18.5V21M3 8h2.5M3 12h2.5M3 16h2.5M18.5 8H21M18.5 12H21M18.5 16H21" stroke="#00599C" strokeWidth="1.5" strokeLinecap="round"/>
                    <rect x="5.5" y="5.5" width="13" height="13" rx="2.5" fill="#00599C"/>
                    <rect x="9" y="9" width="6" height="6" rx="1" fill="#7FC4F0"/>
                  </svg>
                  <span className="font-medium">ESP8266/NodeMCU</span>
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
                    <rect x="3" y="3" width="10.5" height="10.5" rx="4.5" fill="#3776AB"/>
                    <rect x="10.5" y="10.5" width="10.5" height="10.5" rx="4.5" fill="#FFD43B"/>
                    <circle cx="7.2" cy="7.2" r="1.4" fill="#FFFFFF"/>
                    <circle cx="16.8" cy="16.8" r="1.4" fill="#3776AB"/>
                  </svg>
                  <span className="font-medium">Python</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="24" rx="4" fill="#0064A4"/>
                    <path d="M6 16v-5M10.5 16V7M15 16v-6M19.5 16V9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span className="font-medium">ThingSpeak</span>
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

            <section id={sectionId("Discovery & Research")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Discovery & Research</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                This project started small and grew. Each version taught me what the next one needed to be.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold mb-4 text-xl">Version 1: Water Pumping (2022)</h3>
                  <p className="text-sm font-semibold mb-1">Problem</p>
                  <p className="text-sm text-muted-foreground mb-4">Homeowners wasted water and electricity because they could not see tank levels. Checking meant climbing ladders, which was unsafe. Many switched pumps on and off by intuition, causing overflow and dry runs.</p>
                  <p className="text-sm font-semibold mb-1">Research</p>
                  <p className="text-sm text-muted-foreground">Desktop review of prior academic work, interviews and a survey with homeowners, and one main persona.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-xl">Version 2: Crop Monitoring (2023)</h3>
                  <p className="text-sm font-semibold mb-1">Problem</p>
                  <p className="text-sm text-muted-foreground mb-4">Many Kenyan farmers relied on intuition instead of data on soil moisture and irrigation. Existing agri-tech was built for large organizations. There was no affordable remote monitoring for local farmers.</p>
                  <p className="text-sm font-semibold mb-1">Research</p>
                  <p className="text-sm text-muted-foreground">Desktop review including Microsoft FarmBeats and Liquid Telecom, an interview with a KALRO developer, snowball sampling to expand interviews, observation, and surveys. I then grouped findings by theme into personas and user journey maps.</p>
                </div>
              </div>
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The design idea carried across both versions: a local station on site for hands-on control, and a remote station for monitoring from a distance.
                </p>
              </div>
            </section>

            <section id={sectionId("Iterative Design & Architecture")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Iterative Design & Architecture</h2>
              <div className="space-y-4 mb-8">
                {decisions.map((d, i) => (
                  <div key={d.title} className="flex items-start gap-4">
                    <div className="study-marker size-8">{i + 1}</div>
                    <div>
                      <h4 className="font-semibold">{d.title}</h4>
                      <p className="text-sm text-muted-foreground">{d.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="font-semibold mb-3 text-xl">How Version 1 behaved</h3>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>The pump switches on and sends a GSM alert when the tank drops below 20%.</li>
                <li>A progress alert goes out at 50% during pumping.</li>
                <li>The pump switches off and an alert is sent above 80%.</li>
                <li>The user can text the word "Status" at any time to get the current level.</li>
              </ul>
            </section>

            <section id={sectionId("Final Solution & Prototypes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Final Solution & Prototypes</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Version 2 delivered a working remote monitoring system. The NodeMCU collected temperature, humidity, and soil moisture readings, ThingSpeak stored and visualized them, and a web page and the Blynk app let users view live data and start sensors.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {["Add hardware photo", "Add ThingSpeak dashboard screenshot", "Add Blynk app screenshot"].map((l) => (
                  <div key={l}>
                    <span className="text-sm text-muted-foreground">{l}</span>
                  </div>
                ))}
              </div>
            </section>

            <section id={sectionId("Reflections & Outcomes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Reflections & Outcomes</h2>
              <div className="mb-8 space-y-4">
                <p className="text-muted-foreground leading-relaxed">The prototype was sold to KALRO so it could be tested with real farmers.</p>
                <p className="text-muted-foreground leading-relaxed">I was not involved after the sale, so I never received feedback from the field. I cannot claim results I did not see.</p>
                <p className="text-muted-foreground leading-relaxed">If I did it again, I would push for a longer engagement instead of a clean handoff, so the system could be tested, measured, and improved with the people it was built for.</p>
              </div>
              <h3 className="font-semibold mb-4 text-xl">What I would build next</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {next.map((n) => (
                  <div key={n.title}>
                    <h3 className="font-semibold mb-2 text-xl">{n.title}</h3>
                    <p className="text-sm text-muted-foreground">{n.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                For Version 1 follow-ups: Bluetooth (HC-05) for wireless sensor readings and solar power for energy efficiency.
              </p>
            </section>

            <div className="pt-8 border-t">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  Back to Case Studies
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

export default ShambaTechIoT;
