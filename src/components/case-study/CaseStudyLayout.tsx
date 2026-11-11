import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudyContent, CaseStudyImage } from "./types";

const Figure = ({ image }: { image: CaseStudyImage }) => (
  <figure className="my-6">
    <div className="rounded-xl overflow-hidden bg-muted">
      <img src={image.src} alt={image.alt} className="w-full h-auto" loading="lazy" />
    </div>
    {image.caption && <figcaption className="text-sm text-muted-foreground mt-2">{image.caption}</figcaption>}
  </figure>
);

const Gallery = ({ images }: { images?: CaseStudyImage[] }) => {
  if (!images || images.length === 0) return null;
  if (images.length === 1) return <Figure image={images[0]} />;
  const cols = images.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid grid-cols-1 ${cols} gap-6 my-6`}>
      {images.map((img) => (
        <figure key={img.src}>
          <img src={img.src} alt={img.alt} loading="lazy" className={`w-full rounded-lg ${img.imgClassName ?? "aspect-[4/3] object-contain"}`} />
          {img.caption && <figcaption className="text-sm text-muted-foreground mt-2">{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
};

const Paragraphs = ({ items }: { items: string[] }) => (
  <>
    {items.map((p, i) => (
      <p key={i} className="text-muted-foreground leading-relaxed mb-4">{p}</p>
    ))}
  </>
);

const Section = ({ title, children, muted }: { title: string; children: React.ReactNode; muted?: boolean }) => (
  <section className={muted ? "mb-16 bg-muted/50 p-8 rounded-lg" : "mb-16"}>
    <h2 className="text-3xl font-semibold mb-6">{title}</h2>
    {children}
  </section>
);

const CaseStudyLayout = ({ content }: { content: CaseStudyContent }) => {
  const c = content;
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

            {/* 1. Project description */}
            <header className="mb-16">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h1 className="text-4xl md:text-5xl font-bold">{c.title}</h1>
                <span className="text-muted-foreground shrink-0">{c.year}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {c.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">{c.description}</p>
            </header>

            {c.video && (
              <figure className="mb-16">
                <video
                  src={c.video.src}
                  poster={c.video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={c.video.alt}
                  className="w-full rounded-lg bg-muted aspect-video"
                />
                {c.video.caption && (
                  <figcaption className="text-sm text-muted-foreground mt-2">{c.video.caption}</figcaption>
                )}
              </figure>
            )}

            {c.hero && (
              <div className="mb-16 rounded-lg overflow-hidden bg-muted">
                <img src={c.hero.src} alt={c.hero.alt} className="w-full h-auto" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Role</h3>
                <p className="text-lg">{c.role}</p>
              </div>
              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Tools Used</h3>
                <ul className="flex flex-wrap gap-2">
                  {c.tools.map((t) => (
                    <li key={t} className="border rounded-full px-3 py-1 text-sm">{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 2. Problem statement and goals */}
            <Section title="Problem Statement and Goals" muted>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">{c.problem}</p>
              {c.problemCards && (
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  {c.problemCards.map((p) => (
                    <div key={p.title} className="bg-card border rounded-lg p-6">
                      <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground">{p.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {c.problemNote && <p className="text-muted-foreground leading-relaxed mb-6">{c.problemNote}</p>}
              <h3 className="text-xl font-semibold mb-3">Goals</h3>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                {c.goals.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </Section>

            {/* 3. Process overview */}
            <Section title="Process Overview">
              <ol className="relative pl-8 mb-8">
                <div className="absolute left-[11px] top-3 bottom-3 w-1 bg-primary/30 rounded" aria-hidden="true" />
                {c.timeline.map((m) => (
                  <li key={m.title} className="relative mb-8 last:mb-0">
                    <div className="absolute -left-8 top-1 w-6 h-6 rounded-full bg-primary border-4 border-background shadow z-10" aria-hidden="true" />
                    <div className="ml-4">
                      {m.date && <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-2">{m.date}</span>}
                      <h3 className="text-lg font-semibold mb-1">{m.title}</h3>
                      <p className="text-sm text-muted-foreground">{m.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {c.processText && <Paragraphs items={c.processText} />}
              <Gallery images={c.processImages} />
            </Section>

            {/* 4. Research & methods */}
            <Section title="Research & Methods">
              {c.methods.length > 0 && (
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {c.methods.map((m) => (
                    <div key={m.title} className="bg-card border rounded-lg p-6">
                      <h3 className="text-xl font-semibold mb-2">{m.title}</h3>
                      <p className="text-sm text-muted-foreground">{m.text}</p>
                    </div>
                  ))}
                </div>
              )}
              <Paragraphs items={c.research} />
              <Gallery images={c.researchImages} />
            </Section>

            {/* 5. Key design decisions */}
            <Section title="Key Design Decisions">
              <div className="space-y-4">
                {c.decisions.map((d, i) => (
                  <div key={d.title} className="bg-card border rounded-lg p-6 flex gap-4">
                    <span className="w-10 h-10 shrink-0 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">{i + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{d.title}</h3>
                      <p className="text-muted-foreground">{d.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* 6. Deliverables */}
            <Section title="Deliverables">
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                {c.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <Gallery images={c.deliverableImages} />
              {c.links && c.links.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-6">
                  {c.links.map((l) => (
                    <Button key={l.href} asChild variant="outline">
                      <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    </Button>
                  ))}
                </div>
              )}
            </Section>

            {/* 7. Results */}
            <Section title="Results">
              <Paragraphs items={c.results} />
              <Gallery images={c.resultImages} />
            </Section>

            {/* 8. Reflections */}
            <Section title="Reflections">
              <Paragraphs items={c.reflections} />
              <Gallery images={c.reflectionImages} />
            </Section>

            <div className="border-t pt-8 flex flex-wrap gap-4 justify-between items-center">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Back to Case Studies
                </Link>
              </Button>
              {c.next && (
                <Button asChild variant="outline">
                  <Link to={c.next.href}>
                    Next: {c.next.title}
                    <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudyLayout;
