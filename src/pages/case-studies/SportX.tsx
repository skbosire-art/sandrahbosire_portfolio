import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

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
                <p className="text-sm text-muted-foreground">UX Design Lead — end-to-end IA, flows, screens, copy</p>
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
                <p className="text-sm text-muted-foreground">Client approved, launching to students in ~2 weeks, Maricopa Chamber of Commerce brand partnership underway</p>
              </div>
            </div>
          </section>

          {/* Discovery & Research */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Discovery & Research</h4>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I started with a solo click-through audit of the existing prototype, counting every screen and field in the onboarding flow: six screens for what was meant to be fast, simple entry. Measured against the client's stated direction toward speed and simplicity, the gap was clear. I brought these findings to the team in walkthrough sessions with Sean Sannier, Arun, and the wider CIC team to validate and sharpen them.
            </p>
            <div className="bg-muted/50 p-8 rounded-lg">
              <p className="text-lg text-muted-foreground leading-relaxed">
                This phase was audit and stakeholder-driven — I didn't yet have direct input from student-athletes themselves. That gap shows up again in Reflections.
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
                  <p className="text-sm text-muted-foreground">Stripped roughly 70% of an inherited academic template — persona selection, fixed question sets, slide upload — down to a focused three-step flow: record pitch, Q&A practice, review and analytics.</p>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              ASU gold as the single accent color, no emojis or em dashes in any copy, mobile-first layout, and 'Opportunity' standardized as the only user-facing label.
            </p>
          </section>

          {/* Final Solution & Prototypes */}
          <section className="mb-16">
            <h4 className="text-3xl font-semibold mb-6">Final Solution & Prototypes</h4>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The product launches to ASU student-athletes in approximately two weeks.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="outline">
                <a href="https://www.figma.com/make/QDgR8xZg3tLDHhH0xwDRlJ/SportX_Project_ChatVersion?fullscreen=1&t=wzBSBrfeMhcpnTGx-1&code-node-id=0-9" target="_blank" rel="noopener noreferrer">View Figma Prototype</a>
              </Button>
              <Button asChild variant="outline">
                <a href="https://github.com/ASUCICREPO/SportX" target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </Button>
            </div>
          </section>

          {/* Reflections & Outcomes */}
          <section className="mb-16 bg-muted/50 p-8 rounded-lg">
            <h4 className="text-3xl font-semibold mb-6">Reflections & Outcomes</h4>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The client's reaction to the final design was strongly positive. The next steps are concrete: usability testing with actual student-athletes, and a partnership with the Maricopa Chamber of Commerce to bring more brands onto the platform for NIL deals. If I were to start over, I'd push to get student-athletes into the room during Discovery, not just stakeholders — their friction points would have shaped the onboarding redesign even earlier.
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
