import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import adminAnalytics from "@/assets/sportx-07-admin-analytics.png.asset.json";
import adminStudents from "@/assets/sportx-08-admin-students.png.asset.json";
import adminKnowledgeBase from "@/assets/sportx-09-admin-knowledge-base.png.asset.json";

const SportX = () => {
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

          {/* Header */}
          <header className="mb-16">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl md:text-5xl font-bold">SportX Athlete Brand Studio</h1>
              <span className="text-muted-foreground">2026</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="secondary">UX Design</Badge>
              <Badge variant="secondary">Product Strategy</Badge>
              <Badge variant="secondary">AI/SaaS</Badge>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?
            </p>
          </header>

          {/* Hero Image Placeholder */}
          <div className="mb-16 rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
            <span className="text-muted-foreground">Add SportX screenshot</span>
          </div>

          {/* Executive Summary */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Executive Summary</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-primary text-xl">1</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Role</h3>
                <p className="text-sm text-muted-foreground">UX Design Lead. I owned the information architecture, flows, screens and copy end to end.</p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-primary text-xl">2</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Tools</h3>
                <p className="text-sm text-muted-foreground">Figma Make, Amazon Bedrock, ASU/CIC infrastructure</p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-bold text-primary text-xl">3</span>
                </div>
                <h3 className="font-semibold mb-2 text-xl">Impact</h3>
                <p className="text-sm text-muted-foreground">The client responded strongly to the design. The product is not live yet. Student testing and a brand partnership with the Maricopa Chamber of Commerce are next.</p>
              </div>
            </div>
          </section>

          {/* Discovery & Research */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Discovery & Research</h4>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I started with a solo click-through audit of the existing prototype, counting every screen and field in the onboarding flow. It had six screens for what was meant to be fast, simple entry. Against the client's direction toward speed and simplicity, the gap was clear. I then walked the findings through with the cloud developer, a teammate and the wider CIC team to check and sharpen them.
            </p>
            <div className="bg-muted/50 p-8 rounded-lg">
              <p className="text-lg text-muted-foreground leading-relaxed">
                This phase was an audit and stakeholder meetings. I had no direct input from student-athletes. That gap comes back in Reflections.
              </p>
            </div>
          </section>

          {/* Iterative Design & Architecture */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Iterative Design & Architecture</h4>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">1</div>
                <div>
                  <h4 className="font-semibold">Wizard → Guided Chat</h4>
                  <p className="text-sm text-muted-foreground">Replaced the 6-screen form wizard with a chat-only onboarding experience using inline chip answers.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">2</div>
                <div>
                  <h4 className="font-semibold">Simplifying Status</h4>
                  <p className="text-sm text-muted-foreground">Reduced outreach tracking to three states: Draft, Sent, Deal Landed.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">3</div>
                <div>
                  <h4 className="font-semibold">Cutting the Interview Coach</h4>
                  <p className="text-sm text-muted-foreground">The interview coach started as an inherited academic template with persona selection, fixed question sets and slide upload. I cut it down to a three-step flow: record a pitch, practice Q&A, and review analytics.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">4</div>
                <div>
                  <h4 className="font-semibold">An admin view for program staff</h4>
                  <p className="text-sm text-muted-foreground">Staff needed to see the program and steer the AI, not only the athletes. I designed an admin dashboard with three parts: analytics on the outreach pipeline, a list of student-athletes, and a knowledge base.</p>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Design rules I held across the product: ASU gold as the single accent color, a mobile-first layout, no emojis in copy, and 'Opportunity' as the only user-facing label.
            </p>
          </section>

          {/* Final Solution & Prototypes */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Final Solution & Prototypes</h4>
            <p className="text-muted-foreground leading-relaxed mb-6">
              SportX Athlete Brand Studio is a tool for ASU student-athletes who want brand partnerships and career opportunities. A short guided chat with tap-to-answer chips replaces the old six-screen wizard. The product then surfaces opportunities with the right contacts, helps draft outreach, and tracks each pitch as Draft, Sent or Deal Landed.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              An interview coach lets an athlete record a pitch, practice Q&A, and review analytics before a real conversation. The product is not live yet. It is on its way to student-athletes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Staff get an admin dashboard, which is built into the product. The knowledge base is how the AI is guided. Documents staff upload, such as NIL compliance policies, outreach templates and partnership guidelines, shape discovery results, outreach drafts and compliance behavior across the platform.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
                <span className="text-muted-foreground">Add screenshot: chat onboarding</span>
              </div>
              <div className="rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
                <span className="text-muted-foreground">Add screenshot: outreach tracking</span>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-4">Admin dashboard</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <figure>
                <img src={adminAnalytics.url} alt="Admin dashboard analytics tab showing the outreach pipeline" className="w-full h-auto rounded-lg border" />
                <figcaption className="text-sm text-muted-foreground mt-2">Analytics: the outreach pipeline</figcaption>
              </figure>
              <figure>
                <img src={adminStudents.url} alt="Admin dashboard student list with search and sport filter" className="w-full h-auto rounded-lg border" />
                <figcaption className="text-sm text-muted-foreground mt-2">Students: search and filter athletes</figcaption>
              </figure>
              <figure>
                <img src={adminKnowledgeBase.url} alt="Admin knowledge base where staff upload documents that guide the AI" className="w-full h-auto rounded-lg border" />
                <figcaption className="text-sm text-muted-foreground mt-2">Knowledge base: documents that guide the AI</figcaption>
              </figure>
            </div>
            <p className="text-xs text-muted-foreground mb-8">Screens from the design file. Names and numbers shown are sample data.</p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="outline">
                <a href="https://www.figma.com/make/QDgR8xZg3tLDHhH0xwDRlJ/SportX_Project_ChatVersion?fullscreen=1&t=wzBSBrfeMhcpnTGx-1&code-node-id=0-9" target="_blank" rel="noopener noreferrer">View Figma Prototype</a>
              </Button>
              <Button asChild variant="outline">
                <a href="https://github.com/ASUCICREPO/SportX" target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </Button>
              <Button asChild variant="outline">
                <a href="https://cic.asu.edu/challenges/sportx-connect-asu" target="_blank" rel="noopener noreferrer">Read the ASU CIC page</a>
              </Button>
            </div>
          </section>

          {/* Reflections & Outcomes */}
          <section className="mb-16 bg-muted/50 p-8 rounded-lg">
            <h4 className="text-3xl font-semibold mb-6">Reflections & Outcomes</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The client responded strongly to the final design. The product is not live yet, so I cannot report usage. The next steps are testing with student-athletes and a partnership with the Maricopa Chamber of Commerce to bring more brands onto the platform for NIL deals.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              If I started over, I would get student-athletes into the room during Discovery, not only stakeholders. Their friction points would have shaped the onboarding redesign sooner. I designed for them without ever sitting down with one.
            </p>
          </section>

          {/* Navigation */}
          <div className="border-t pt-8 flex justify-between items-center">
            <Button asChild variant="outline">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Case Studies
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/case-studies/cda-petroglyph">
                Next: CDA Petroglyph Analyzer
                <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default SportX;
