import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudyContent, CaseStudyImage } from "./types";
import ToolChip from "./ToolChip";
import MediaCarousel from "./MediaCarousel";
import { useRef } from "react";
import SectionNav, { sectionId } from "./SectionNav";

const NO_AUDIO_ID = "video-no-audio";

const ImagePlaceholder = ({ image }: { image: CaseStudyImage }) => (
  <div className={`w-full rounded-lg border border-dashed bg-muted flex flex-col items-center justify-center p-6 text-center text-muted-foreground ${image.imgClassName ?? "aspect-[4/3]"}`}>
    <span className="text-xs font-semibold">Image to add</span>
    {image.placeholder && <p className="text-sm mt-2">{image.placeholder}</p>}
    {!image.placeholder && image.alt && <p className="text-sm mt-2">{image.alt}</p>}
  </div>
);

const MonitorFigure = ({ image }: { image: CaseStudyImage }) => (
  <figure className="my-6">
    <div className="mx-auto w-full">
      <div className="relative rounded-2xl border device-bezel p-[1.8%] pb-[4%]">
        <span aria-hidden="true" className="absolute left-1/2 top-[0.7%] h-1.5 w-1.5 -translate-x-1/2 rounded-full device-detail" />
        <video src={image.src} controls playsInline loop={image.loop} preload="metadata" poster={image.poster} aria-label={image.alt} aria-describedby={NO_AUDIO_ID} className="block w-full h-auto rounded-sm bg-background" />
      </div>
      <div aria-hidden="true" className="mx-auto h-10 w-[16%] device-alu" />
      <div aria-hidden="true" className="mx-auto h-2.5 w-[32%] rounded-t-md rounded-b-sm device-alu device-shadow-sm" />
    </div>
    {image.caption && <figcaption className="text-sm text-muted-foreground mt-3">{image.caption}</figcaption>}
  </figure>
);

const Figure = ({ image }: { image: CaseStudyImage }) => image.frame === "monitor" && image.src ? <MonitorFigure image={image} /> : (
  <figure className="my-6">
    <div className={image.unframed || (image.kind === "video" && image.loop) ? "overflow-hidden" : "rounded-xl overflow-hidden bg-muted"}>
      {image.src ? (image.kind === "video" ? <video src={image.src} controls playsInline loop={image.loop} preload="metadata" poster={image.poster} aria-label={image.alt} aria-describedby={NO_AUDIO_ID} className={image.loop ? "block mx-auto w-auto max-w-full h-auto max-h-[720px]" : "w-full h-auto rounded-lg border"} /> : <img src={image.src} alt={image.alt} className="w-full h-auto" loading="lazy" />) : <ImagePlaceholder image={image} />}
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
      {images.map((img, i) => (
        <figure key={i}>
          {img.src ? (img.kind === "video" ? <video src={img.src} controls playsInline loop={img.loop} preload="metadata" poster={img.poster} aria-label={img.alt} aria-describedby={NO_AUDIO_ID} className="w-full h-auto rounded-lg border" /> : <img src={img.src} alt={img.alt} loading="lazy" className={`w-full rounded-lg ${img.imgClassName ?? "aspect-[4/3] object-contain"}`} />) : <ImagePlaceholder image={img} />}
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

const splitParagraphs = (text: string) => text.split("\n\n");

const StudyLinks = ({ links }: { links?: CaseStudyContent["links"] }) => {
  if (!links?.length) return null;
  return (
    <div className="flex flex-wrap gap-4 mt-6">
      {links.map((link) => (
        <Button key={link.href} asChild variant="outline">
          <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        </Button>
      ))}
    </div>
  );
};

const Section = ({ title, children, muted }: { title: string; children: React.ReactNode; muted?: boolean }) => (
  <section id={sectionId(title)} className={`scroll-mt-28 max-xl:scroll-mt-32 ${muted ? "mb-16 bg-muted/50 p-6 sm:p-8 rounded-lg" : "mb-16"}`}>
    <h2 data-section-nav tabIndex={-1} className="text-3xl font-semibold mb-6">{title}</h2>
    {children}
  </section>
);

const CaseStudyLayout = ({ content }: { content: CaseStudyContent }) => {
  const c = content;
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen">
      <Navigation />
      <span id={NO_AUDIO_ID} className="sr-only">This video has no audio.</span>
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article ref={articleRef} className="relative pt-32 pb-20 px-5 sm:px-6">
          <SectionNav articleRef={articleRef} title={c.title} />
          <div className="container mx-auto max-w-4xl">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Case Studies
              </Link>
            </Button>

            {/* 1. Project description */}
            <header className="mb-16">
              <div data-case-study-intro>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h1 id="case-study-title" data-section-nav tabIndex={-1} className="scroll-mt-28 max-xl:scroll-mt-32 text-4xl md:text-5xl font-bold">{c.title}</h1>
                <span className="text-muted-foreground shrink-0">{c.year}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {c.tags.map((t) => <Badge key={t} variant="secondary" className="bg-tag hover:bg-tag/80">{t}</Badge>)}
              </div>
              </div>
              <p className="text-xl text-muted-foreground leading-relaxed">{c.description}</p>
            </header>

            {c.video && (
              <figure className="mb-16">
                {c.video.frame === "laptop" ? (
                  <div className="mx-auto w-full max-w-3xl">
                    <div className="relative rounded-t-2xl border device-bezel p-[2.2%] pb-[3%]">
                      <span aria-hidden="true" className="absolute left-1/2 top-[0.9%] h-1.5 w-1.5 -translate-x-1/2 rounded-full device-detail" />
                      <video
                        src={c.video.src}
                        poster={c.video.poster}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={c.video.alt}
                        aria-describedby={NO_AUDIO_ID}
                        className="block w-full rounded-sm bg-background"
                      />
                    </div>
                    <div aria-hidden="true" className="relative left-1/2 -translate-x-1/2 w-[110%] sm:w-[114%] max-w-[calc(100vw-2.5rem)] sm:max-w-[calc(100vw-3rem)] h-3 rounded-b-xl device-alu device-shadow-sm md:h-4">
                      <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md device-detail" />
                    </div>
                  </div>
                ) : (
                  <video
                    src={c.video.src}
                    poster={c.video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={c.video.alt}
                        aria-describedby={NO_AUDIO_ID}
                    className="w-full rounded-lg"
                  />
                )}
                {c.video.caption && (
                  <figcaption className="text-sm text-muted-foreground mt-2">{c.video.caption}</figcaption>
                )}
                <StudyLinks links={c.links} />
              </figure>
            )}

            {c.hero && (
              <div className="mb-16 rounded-lg overflow-hidden bg-muted">
                {c.hero.src ? <img src={c.hero.src} alt={c.hero.alt} className="w-full h-auto" /> : <Figure image={c.hero} />}
              </div>
            )}

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-16${c.facts?.length ? " md:auto-rows-fr" : ""}`}>
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">{c.roleLabel ?? "Role"}</h2>
                <p className="text-lg">{c.role}</p>
              </div>
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Tools Used</h2>
                <ul className="flex flex-wrap gap-2">
                  {c.tools.map((t) => (
                    <ToolChip key={typeof t === "string" ? t : t.name} tool={t} />
                  ))}
                </ul>
              </div>
              {c.facts?.map((f) => (
                <div key={f.label} className="bg-card border rounded-lg p-6">
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">{f.label}</h2>
                  <p className="text-lg">{f.value}</p>
                </div>
              ))}
            </div>


            {c.overview && (
              <Section title="Project Description">
                <Paragraphs items={c.overview} />
              </Section>
            )}

            {/* 2. Problem statement and goals */}
            <Section title="Problem Statement" muted>
              {splitParagraphs(c.problem).map((paragraph, i) => (
                <p key={i} className="text-lg text-muted-foreground leading-relaxed mb-6">{paragraph}</p>
              ))}
              {c.problemCards && (
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  {c.problemCards.map((p) => (
                    <div key={p.title} className="bg-card border rounded-lg p-6">
                      <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                      {splitParagraphs(p.text).map((paragraph, i) => (
                        <p key={i} className="text-sm text-muted-foreground">{paragraph}</p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              {c.problemNote && <p className="text-muted-foreground leading-relaxed mb-6">{c.problemNote}</p>}
              <h2 id="goals" data-section-nav tabIndex={-1} className="scroll-mt-28 max-xl:scroll-mt-32 text-3xl font-semibold mb-6 mt-10">Goals</h2>
              {c.goalsIntro && <Paragraphs items={[c.goalsIntro]} />}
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
                      {m.image && <Figure image={m.image} />}
                    </div>
                  </li>
                ))}
              </ol>
              {c.processText && <Paragraphs items={c.processText} />}
              <Gallery images={c.processImages} />
            </Section>

            {/* 4. Research & methods */}
            <Section title="Research & Methods">
              {c.methods.length > 0 && (c.methodsFlat ? (
                <div className="space-y-10 mb-6">
                  {c.methods.map((m) => (
                    <div key={m.title}>
                      <h3 className="text-xl font-semibold mb-3">{m.title}</h3>
                      <Paragraphs items={splitParagraphs(m.text)} />
                      {m.carousel && m.images?.length ? <MediaCarousel images={m.images} /> : m.images?.map((image, i) => (
                        <figure key={i} className="my-6">
                          {image.src ? (
                            <img src={image.src} alt={image.alt} loading="lazy" className="w-full h-auto rounded-lg border" />
                          ) : (
                            <ImagePlaceholder image={{ ...image, imgClassName: "aspect-[16/10]" }} />
                          )}
                          {image.caption && <figcaption className="text-sm text-muted-foreground mt-2">{image.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={c.methodsStacked ? "grid grid-cols-1 gap-6 mb-6" : "grid md:grid-cols-2 gap-6 mb-6"}>
                  {c.methods.map((m) => (
                    <div key={m.title} className="bg-card border rounded-lg p-6">
                      <h3 className="text-xl font-semibold mb-2">{m.title}</h3>
                      {splitParagraphs(m.text).map((paragraph, i) => (
                        <p key={i} className={`text-sm text-muted-foreground${i > 0 ? " mt-4" : ""}`}>{paragraph}</p>
                      ))}
                      <Gallery images={m.images} />
                    </div>
                  ))}
                </div>
              ))}
              <Paragraphs items={c.research} />
              <Gallery images={c.researchImages} />
            </Section>

            {/* 5. Key design decisions */}
            <Section title="Key Design Decisions">
              <div className={c.decisionsFlat ? "space-y-10" : "space-y-4"}>
                {c.decisions.map((d, i) => (
                  <div key={d.title}>
                  <div className={c.decisionsFlat ? "flex gap-4 pt-6" : "bg-card border rounded-lg p-6 flex gap-4"}>
                    <span className="w-10 h-10 shrink-0 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">{i + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{d.title}</h3>
                      <p className="text-muted-foreground">{d.text}</p>
                    </div>
                  </div>
                  <Gallery images={d.images} />
                  {d.note && <p className="text-sm text-muted-foreground mt-2">{d.note}</p>}
                  </div>
                ))}
              </div>
            </Section>

            {/* 6. Deliverables */}
            {!c.hideDeliverables && <Section title="Deliverables">
              {c.deliverablesIntro && <Paragraphs items={[c.deliverablesIntro]} />}
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                {c.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <Gallery images={c.deliverableImages} />
              {c.deliverablesNote && <p className="text-sm text-muted-foreground mt-2">{c.deliverablesNote}</p>}
              <StudyLinks links={c.links} />
            </Section>}

            {/* 7. Results */}
            <Section title="Results">
              <Paragraphs items={c.results} />
              <Gallery images={c.resultImages} />
              {c.hideDeliverables && <StudyLinks links={c.links} />}
            </Section>

            {/* 8. Reflections */}
            <Section title="Reflections">
              {c.reflectionImagesFirst && <Gallery images={c.reflectionImages} />}
              <Paragraphs items={c.reflections} />
              {!c.reflectionImagesFirst && <Gallery images={c.reflectionImages} />}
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
