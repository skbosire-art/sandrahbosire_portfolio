import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionNav, { sectionId } from "@/components/case-study/SectionNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const DPN = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article ref={articleRef} className="section-space relative px-5 sm:px-6">
          <SectionNav articleRef={articleRef} title="Development Process Navigator" />
          <div className="container mx-auto max-w-4xl max-xl:[&_:is(a,button,video)]:scroll-mt-[var(--section-nav-h)]">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                Back to Case Studies
              </Link>
            </Button>

            <header className="mb-16">
              <div data-case-study-intro>
              <div className="mb-5 flex flex-wrap items-baseline gap-4">
                <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor break-words">Development Process <em className="headline-accent">Navigator</em></h1>
                <span className="type-label shrink-0 text-muted-foreground">2026, ongoing</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">UX Design</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">EdTech</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">Product Spec</Badge>
              </div>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How might we help business students see a development process, not just read about it, so they can practice it in class?
              </p>
            </header>

            <div className="mb-16">
              <span className="text-muted-foreground">Add hero image: Development Process Navigator</span>
            </div>

            <section id={sectionId("Executive Summary")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Executive Summary</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Role", text: "UX and requirements lead on the ASU Cloud Innovation Center team. I designed the interface, wrote the requirements and UI/UX spec, and wrote the instructor guide for handoff." },
                  { label: "Tools", text: "Figma Make, a software requirements specification, a UI/UX spec and an instructor user guide. A browser-based drag-and-drop tool for ASU's W. P. Carey School of Business." },
                  { label: "Impact", text: "Lecturers and students used the tool live in a real class session, and client and instructor feedback was positive. A Part 2 redesign is in progress." },
                ].map(({ label, text }, index) => (
                  <div key={label} className="text-center">
                    <div className="study-marker mx-auto mb-4 size-12">
                      <span>{index + 1}</span>
                    </div>
                    <h3 className="font-semibold mb-2 text-xl">{label}</h3>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id={sectionId("Discovery & Research")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Discovery &amp; Research</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                W. P. Carey wanted students to understand a development process by working with it. Slides and text describe the stages. They do not let a student try to order them or place the work that belongs in each one.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We started with a card sorting day. Stakeholders came in to brainstorm with us, sorting process stages and activities into groups. That session shaped the solution and set the tool's two activities.
              </p>
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  After the tool was built, we attended a live class session while lecturers and students used it. Two things stood out. Some students got stuck on the drag and drop itself. Others got stuck on the content, the process stages they did not yet understand.
                </p>
              </div>
            </section>

            <section id={sectionId("Iterative Design & Architecture")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Iterative Design &amp; Architecture</h2>
              <div className="space-y-4 mb-8">
                {[
                  { title: "Two activities, one flow", line1: "The card sorting day gave us two activities. Students order the stages of a development process, then match items to the stages they belong to.", line2: "Each activity builds on the one before it." },
                  { title: "Specs the build could follow", line1: "I wrote a software requirements specification and a UI/UX spec ready for Figma Make.", line2: "The goal was that the team and the client read the same plan." },
                  { title: "Handoff for instructors", line1: "I wrote an instructor user guide so lecturers could run the exercise without us in the room.", line2: "Instructors were part of the design, not only users of it." },
                ].map(({ title, line1, line2 }, index) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="study-marker size-8">{index + 1}</div>
                    <div className="min-w-0">
                      <h4 className="font-semibold">{title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {line1}<br />
                        {line2}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                The live class session turned into the brief for Part 2. We are redesigning with the stakeholders now, and the work covers four areas: fixing the drag and drop issues, clearer content and guidance for students, features for instructors, and new activities.
              </p>
            </section>

            <section id={sectionId("Final Solution & Prototypes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Final Solution &amp; Prototypes</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The Development Process Navigator is a browser-based drag-and-drop tool. In the first activity a student puts the stages of a development process in order. In the second, they match items to the stages they belong to. Lecturers run it in class with the instructor guide.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {["Add screenshot: ordering activity", "Add screenshot: matching activity"].map((screenshot) => (
                  <div key={screenshot}>
                    <span className="text-muted-foreground">{screenshot}</span>
                  </div>
                ))}
              </div>
              <div className="mb-8">
                <span className="text-muted-foreground">Add card sorting board and spec pages</span>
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

            <section id={sectionId("Reflections & Outcomes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Reflections &amp; Outcomes</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Lecturers and students used the tool live in a real class, and the client and instructors gave positive feedback. I have no measured learning results. The evidence so far is what we saw in the room.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The class session showed me two problems I should have caught sooner. Drag and drop felt fine to us and not to every student. And students who did not know the stages could not use a tool built to teach them.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For Part 2, I would test drag and drop with students earlier, prototype the content for people who have never seen the stages, bring instructors into the design reviews, and write the spec to match how the tool is actually built.
              </p>
            </section>

            <div className="border-t pt-8 flex flex-wrap justify-between items-center gap-4">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  Back to Case Studies
                </Link>
              </Button>
              <Button asChild variant="outline" className="max-w-full whitespace-normal text-left">
                <Link to="/case-studies/lasercraft">
                  Next: LaserCraft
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
