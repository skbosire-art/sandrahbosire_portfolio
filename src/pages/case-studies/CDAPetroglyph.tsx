import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionNav, { sectionId } from "@/components/case-study/SectionNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { petroglyph } from "@/content/case-studies/petroglyph";

const CDAPetroglyph = () => {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen">
      <Navigation />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article ref={articleRef} className="section-space relative px-5 sm:px-6">
          <SectionNav articleRef={articleRef} title="Petroglyph Analyzer" />
          <div className="container mx-auto max-w-4xl max-xl:[&_:is(a,button,video)]:scroll-mt-[var(--section-nav-h)]">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                Back to Case Studies
              </Link>
            </Button>

            <header className="mb-16">
              <div data-case-study-intro>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor break-words">Petroglyph <em className="headline-accent">Analyzer</em></h1>
                <span className="type-label text-muted-foreground shrink-0">{petroglyph.timeline}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">UX Design</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">AI Product</Badge>
                <Badge variant="outline" className="border-0 pl-0 text-muted-foreground">Research Tool</Badge>
              </div>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How might we help archaeologists review hundreds of petroglyph panels with AI, without the interface ever telling them what a carving means?
              </p>
            </header>

            <div className="mb-16">
              <span className="text-muted-foreground">Add hero image: Petroglyph Analyzer review screen</span>
            </div>

            <section id={sectionId("Executive Summary")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Executive Summary</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Role", text: `${petroglyph.role} on the ASU AI Cloud Innovation Center team, powered by AWS. I started on the design work, then took over as lead around the midpoint when the original lead designer moved to other work. I worked remotely, 10 hours apart from the team.` },
                  { label: "Tools", text: "Figma. I worked with a cloud developer, a second designer, CDA archaeologists and data specialists. The tool runs on AWS: SageMaker and Amazon Bedrock." },
                  { label: "Impact", text: `${petroglyph.outcome} Per the ASU blog, review time per panel dropped from about 30 minutes to about 5. That is a team result, not a measure of my design alone.` },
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
                The Center for Digital Antiquity documents thousands of petroglyphs. Coding one panel by hand took about 30 minutes, and the results varied between field teams because the coding schema is complex. Photos came in faster than anyone could process them.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I talked with CDA archaeologists, field researchers, and the data analysts and curators who manage the records in tDAR. Much of the rest came from stakeholder meetings and sprint reviews. I also learned the system itself. The cloud developer onboarded me and walked me through the architecture, so I understood what the tool could actually do before I designed around it.
              </p>
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The hardest problem was not speed. It was keeping the interface descriptive and never interpretive. These are living Indigenous cultural materials. If a screen says 'sun symbol', the tool has made a claim about meaning.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-6">
                I had no patterns to borrow. People have mental models for ride apps and food orders. Nobody has one for petroglyphs. Taking over from the original lead designer at the midpoint meant learning the domain and the design at the same time.
              </p>
            </section>

            <section id={sectionId("Iterative Design & Architecture")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Iterative Design &amp; Architecture</h2>
              <div className="space-y-4 mb-8">
                {[
                  { title: "From one panel to batch", lines: ["The first version took one panel at a time. Researchers told me they usually work with many images and that uploading one by one would be tedious.", "I redesigned it around batch upload. The final tool handles batches of 75 to 300 panels."] },
                  { title: "Human editing as a backstop", lines: ["The model can make mistakes or hallucinate, so I added editing. Researchers can correct any result and flag poor segmentation.", "An expert always has the last word."] },
                  { title: "Keep the language descriptive", lines: ["I used neutral wording and took the CDA's coding schema as the only vocabulary.", "Visible limits state what the tool does not do."] },
                ].map(({ title, lines }, index) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="study-marker size-8">{index + 1}</div>
                    <div className="min-w-0">
                      <h4 className="font-semibold">{title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {lines[0]}<br />
                        {lines[1]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The architecture shaped the flow. Per the blog, a custom YOLOv8 model on Amazon SageMaker segments each glyph, and Claude on Amazon Bedrock classifies each cropped instance against the CDA schema. Corrections feed a retraining loop. The cloud developer's walkthroughs helped me design the review step around what the model could and could not return.
              </p>
              <div>
                <span className="text-muted-foreground text-center px-4">Add before and after screens, and the flow diagram</span>
              </div>
            </section>

            <section id={sectionId("Final Solution & Prototypes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Final Solution &amp; Prototypes</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The Petroglyph Analyzer lets a researcher upload a batch of panel images, review what the model found, correct it, and flag anything that needs retraining. My work was the experience around the models: the upload flow, the review and edit screens, and the wording that keeps the output descriptive.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Before handoff I walked researchers through the prototype and took their feedback. That was a walkthrough, not formal usability testing.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {["Add screenshot: batch upload", "Add screenshot: review and edit"].map((screenshot) => (
                  <div key={screenshot}>
                    <span className="text-muted-foreground">{screenshot}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="outline">
                  <a href="#">View Figma Prototype</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="#">View on GitHub</a>
                </Button>
                <Button asChild variant="outline">
                  <a href="https://cic.asu.edu/challenges/petroglyph-analyzer-cda" target="_blank" rel="noopener noreferrer">Read the ASU blog post</a>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Links pending</p>
            </section>

            <section id={sectionId("Reflections & Outcomes")} className="section-anchor mb-16">
              <h2 data-section-nav tabIndex={-1} className="section-anchor text-3xl font-semibold mb-6">Reflections &amp; Outcomes</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Per the ASU blog, the team reports review time per panel dropping from about 30 minutes to about 5. It also reports about $530 a month saved on idle GPU cost and about 50% lower classification cost with batch inference. Those figures come from the team's engineering, not from a study of my design.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 mb-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  "The team at AI CIC pulled it together in a remarkably collaborative, efficient, and transparent manner."
                </p>
                <footer className="text-sm text-muted-foreground mt-2">Preservation Anthropologist, Archaeology Southwest</footer>
              </blockquote>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                CIC projects usually take two months. This one ran from March to July because of how sensitive and complex the work was. I loved it. Designing a system for a domain with no templates taught me more than any polished consumer app.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                If I did it again, I would get into the architecture earlier and document the design decisions more formally for handoff. The next step is to test it with researchers on a real batch, not only a walkthrough.
              </p>
            </section>

            <div className="border-t pt-8 flex flex-wrap justify-between items-center gap-4">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  Back to Case Studies
                </Link>
              </Button>
              <Button asChild variant="outline" className="max-w-full whitespace-normal text-left">
                <Link to="/case-studies/dpn">
                  Next: Development Process Navigator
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

export default CDAPetroglyph;
