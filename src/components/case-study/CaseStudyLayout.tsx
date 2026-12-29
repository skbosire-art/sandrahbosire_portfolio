import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { CaseStudyBlock, CaseStudyContent, CaseStudyImage } from "./types";
import ToolChip from "./ToolChip";
import MediaCarousel from "./MediaCarousel";
import { useEffect, useRef, useState } from "react";
import SectionNav, { sectionId } from "./SectionNav";

const NO_AUDIO_ID = "video-no-audio";

const AccentTitle = ({ title }: { title: string }) => {
  const split = title.lastIndexOf(" ");
  return <>{title.slice(0, split + 1)}<em className="headline-accent">{title.slice(split + 1)}</em></>;
};

const ImagePlaceholder = ({ image }: { image: CaseStudyImage }) => {
  const isVideo = image.kind === "video";
  if (image.neutralPlaceholder) return (
    <div role="img" aria-label={image.alt} style={{ aspectRatio: `${image.width ?? 1600} / ${image.height ?? 900}` }} className="grid w-full place-items-center bg-espresso px-5 text-center">
      <span className="font-mono text-xs text-muted-foreground">Image to come</span>
    </div>
  );
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-card border border-dashed border-muted-foreground/30 bg-surface/60 px-6 py-10 text-center text-muted-foreground">
      <span className="type-label text-orange">{isVideo ? "Video placeholder" : "Image placeholder"}</span>
      <p className="max-w-md text-sm text-muted-foreground">{image.placeholder || image.alt}</p>
    </div>
  );
};

const MonitorFigure = ({ image }: { image: CaseStudyImage }) => (
  <figure className="my-6">
    <div className="mx-auto w-full">
      <div className="relative rounded-card border device-bezel p-[1.8%] pb-[4%]">
        <span aria-hidden="true" className="absolute left-1/2 top-[0.7%] size-1.5 -translate-x-1/2 device-detail" />
        <video src={image.src} controls playsInline loop={image.loop} preload="metadata" poster={image.poster} aria-label={image.alt} aria-describedby={NO_AUDIO_ID} className="block w-full h-auto rounded-sm bg-background" />
      </div>
      <div aria-hidden="true" className="mx-auto h-10 w-[16%] device-alu" />
      <div aria-hidden="true" className="mx-auto h-2.5 w-[32%] rounded-t-md rounded-b-sm device-alu" />
    </div>
    {image.caption && <figcaption className="text-sm text-muted-foreground mt-3">{image.caption}</figcaption>}
  </figure>
);

const Figure = ({ image }: { image: CaseStudyImage }) => image.frame === "monitor" && image.src ? <MonitorFigure image={image} /> : (
  <figure className="my-6">
    <div className={image.unframed ? "overflow-hidden" : "overflow-hidden rounded-card"}>
      {image.src ? (image.kind === "video" ? <video src={image.src} controls playsInline loop={image.loop} preload="metadata" poster={image.poster} aria-label={image.alt} aria-describedby={NO_AUDIO_ID} className={image.loop ? "block mx-auto w-auto max-w-full h-auto max-h-[720px]" : "w-full h-auto"} /> : <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="w-full h-auto" loading="lazy" />) : <ImagePlaceholder image={image} />}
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
          {img.src ? (img.kind === "video" ? <video src={img.src} controls playsInline loop={img.loop} preload="metadata" poster={img.poster} aria-label={img.alt} aria-describedby={NO_AUDIO_ID} className={`w-full h-auto${img.unframed ? "" : " rounded-card"}`} /> : <img src={img.src} alt={img.alt} loading="lazy" className={`w-full ${img.unframed ? "" : "rounded-card"} ${img.imgClassName ?? "aspect-[4/3] object-contain"}`} />) : <ImagePlaceholder image={img} />}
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

const StudyLinks = ({ links, note }: { links?: CaseStudyContent["links"]; note?: string }) => {
  if (!links?.length) return null;
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-4">
        {links.map((link) =>
          link.pending ? (
            <Button key={link.label} asChild variant="outline">
              <a href={link.href}>{link.label}</a>
            </Button>
          ) : (
            <Button key={link.label} asChild variant="outline">
              <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
            </Button>
          )
        )}
      </div>
      {note && <p className="text-xs text-muted-foreground mt-2">{note}</p>}
    </div>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section id={sectionId(title)} className="section-anchor mb-16">
    <h2 data-section-nav tabIndex={-1} className="section-anchor mb-6"><AccentTitle title={title} /></h2>
    {children}
  </section>
);

const EditorialBlocks = ({ blocks }: { blocks: CaseStudyBlock[] }) => (
  <div className="text-lg leading-relaxed text-cream">
    {blocks.map((block, index) => {
      if (block.type === "paragraph") return <p key={index} className="mb-6">{block.text}</p>;
      if (block.type === "label") return <p key={index} className="mb-3 mt-8 font-bold">{block.text}</p>;
      if (block.type === "image") return <Figure key={index} image={block.image} />;
      if (block.type === "quote") return (
        <figure key={index} className="my-8 border-l-2 border-primary pl-6">
          <blockquote><p className="text-xl leading-relaxed">{block.text}</p></blockquote>
          <figcaption className="mt-3 text-sm text-muted-foreground"><cite className="not-italic">{block.author}</cite></figcaption>
        </figure>
      );
      const List = block.ordered ? "ol" : "ul";
      return (
        <List key={index} className={`${block.ordered ? "list-decimal" : "list-disc"} mb-8 space-y-4 pl-6`}>
          {block.items.map((item, i) => (
            <li key={i}>
              <p>{item.lead && <><strong>{item.lead}</strong>{" "}</>}{item.text}</p>
              {item.evidence && <p className="mt-2 italic">{item.evidence}</p>}
              {item.image && <div className="-ml-6"><Figure image={item.image} /></div>}
            </li>
          ))}
        </List>
      );
    })}
  </div>
);

const CaseStudyLayout = ({ content }: { content: CaseStudyContent }) => {
  const c = content;
  const articleRef = useRef<HTMLElement>(null);
  const [phoneVideo, setPhoneVideo] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setPhoneVideo(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <div className="min-h-screen">
      <Navigation />
      {(!c.sections || c.video) && <span id={NO_AUDIO_ID} className="sr-only">This video has no audio.</span>}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <article ref={articleRef} className="section-space relative px-5 sm:px-6">
          <SectionNav articleRef={articleRef} title={c.title} touchTargets={!!c.sections} />
          <div className="container mx-auto max-w-4xl max-xl:[&_:is(a,button,video)]:scroll-mt-[var(--section-nav-h)]">
            <Button asChild variant="ghost" className="mb-8">
              <Link to="/case-studies">
                Back to Case Studies
              </Link>
            </Button>

            {/* 1. Project description */}
            <header className="mb-16">
              <div data-case-study-intro>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-5 gap-y-3">
                <h1 id="case-study-title" data-section-nav tabIndex={-1} className="section-anchor break-words text-balance"><AccentTitle title={c.title} /></h1>
                {!c.sections && <span className="type-label shrink-0 text-muted-foreground">{c.year}</span>}
              </div>
              {c.sections ? <p className="type-label mb-8 text-muted-foreground">{[c.year, ...c.tags].join(" · ")}</p> : (
              <div className="flex flex-wrap gap-2 mb-8">
                {c.tags.map((t) => <Badge key={t} variant="outline" className="border-0 pl-0 text-muted-foreground">{t}</Badge>)}
              </div>
              )}
              </div>
              <p className={`text-xl ${c.sections ? "text-cream" : "text-muted-foreground"} leading-relaxed`}>{c.description}</p>
            </header>

            {c.video && (
              <figure className="mb-16">
                {phoneVideo && c.video.mobile ? (
                  <video
                    key={c.video.mobile.src}
                    src={c.video.mobile.src}
                    poster={c.video.mobile.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={c.video.alt}
                    aria-describedby={c.video.hasAudio ? undefined : NO_AUDIO_ID}
                    className="mx-auto block h-auto max-h-[70dvh] w-auto max-w-full rounded-card bg-background"
                  />
                ) : c.video.frame === "laptop" ? (
                  <div className="mx-auto w-full max-w-3xl">
                    <div className="relative rounded-t-card border device-bezel p-[2.2%] pb-[3%]">
                      <span aria-hidden="true" className="absolute left-1/2 top-[0.9%] size-1.5 -translate-x-1/2 device-detail" />
                      {c.video.src ? (
                        <video
                          src={c.video.src}
                          poster={c.video.poster}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={c.video.alt}
                          aria-describedby={c.video.hasAudio ? undefined : NO_AUDIO_ID}
                          className="block w-full rounded-sm bg-background"
                        />
                      ) : (
                        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-muted-foreground/30 bg-surface/60 px-6 text-center text-muted-foreground">
                          <span className="type-label text-orange">Video placeholder</span>
                          <p className="max-w-md text-sm text-muted-foreground">{c.video.placeholder || c.video.alt}</p>
                        </div>
                      )}
                    </div>
                    <div aria-hidden="true" className="relative mx-auto h-3 w-full rounded-b-card device-alu md:h-4">
                      <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md device-detail" />
                    </div>
                  </div>
                ) : c.video.src ? (
                  <video
                    src={c.video.src}
                    poster={c.video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={c.video.alt}
                    aria-describedby={c.video.hasAudio ? undefined : NO_AUDIO_ID}
                    className="w-full rounded-lg"
                  />
                ) : (
                  <ImagePlaceholder image={{ kind: "video", alt: c.video.alt, placeholder: c.video.placeholder }} />
                )}
                {c.video.caption && (
                  <figcaption className="text-sm text-muted-foreground mt-2">{c.video.caption}</figcaption>
                )}
                <StudyLinks links={c.links} note={c.linksNote} />
              </figure>
            )}

            {c.hero && (
              <div className="mb-16">
                {c.hero.src && !c.hero.neutralPlaceholder ? <img src={c.hero.src} alt={c.hero.alt} className="h-auto w-full rounded-card" /> : <Figure image={c.hero} />}
              </div>
            )}

            {c.sections ? (
              <div className="grid grid-cols-1 gap-6 mb-16 md:grid-cols-2">
                {[{ label: "Role", value: c.role }, { label: "Tools", value: c.tools.map((t) => typeof t === "string" ? t : t.name).join(", ") }, ...(c.facts ?? [])].map((fact) => (
                  <div key={fact.label}>
                    <p className="type-label mb-3 text-muted-foreground">{fact.label}</p>
                    <p className="text-lg leading-relaxed text-cream">{fact.value}</p>
                  </div>
                ))}
              </div>
            ) : (
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-16${c.facts?.length ? " md:auto-rows-fr" : ""}`}>
              <div>
                <h2 className="type-label mb-3 text-muted-foreground">{c.roleLabel ?? "Role"}</h2>
                <p className="text-lg">{c.role}</p>
              </div>
              <div>
                <h2 className="type-label mb-3 text-muted-foreground">Tools Used</h2>
                <ul className="flex flex-wrap gap-2">
                  {c.tools.map((t) => (
                    <ToolChip key={typeof t === "string" ? t : t.name} tool={t} />
                  ))}
                </ul>
                {c.toolsNote && <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.toolsNote}</p>}
              </div>
              {c.facts?.map((f) => (
                <div key={f.label}>
                  <h2 className="type-label mb-3 text-muted-foreground">{f.label}</h2>
                  <p className="text-lg">{f.value}</p>
                </div>
              ))}
            </div>
            )}

            {c.sections ? c.sections.map((section) => (
              <Section key={section.title} title={section.title}>
                <EditorialBlocks blocks={section.blocks} />
              </Section>
            )) : (
            <>
            {c.overview && (
              <Section title="Project Description">
                <Paragraphs items={c.overview} />
              </Section>
            )}

            {/* 2. Problem statement and goals */}
            {(c.problem || c.goals.length > 0) && (
            <Section title={c.sectionTitles?.problem ?? "Problem Statement"}>
              {splitParagraphs(c.problem).map((paragraph, i) => (
                <p key={i} className="text-lg text-muted-foreground leading-relaxed mb-6">{paragraph}</p>
              ))}
              {c.problemCards && (
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  {c.problemCards.map((p) => (
                    <div key={p.title}>
                      <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                      {splitParagraphs(p.text).map((paragraph, i) => (
                        <p key={i} className="text-sm text-muted-foreground">{paragraph}</p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              {c.problemNote && <p className="text-muted-foreground leading-relaxed mb-6">{c.problemNote}</p>}
              {c.goals.length > 0 && (
                <>
                  <h2 id="goals" data-section-nav tabIndex={-1} className="section-anchor headline-accent mb-6 mt-8">Goals</h2>
                  {c.goalsIntro && <Paragraphs items={[c.goalsIntro]} />}
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    {c.goals.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                </>
              )}
            </Section>
            )}

            {/* 3. Process overview */}
            {(c.timeline.length > 0 || (c.processText && c.processText.length > 0) || (c.processImages && c.processImages.length > 0)) && (
            <Section title={c.sectionTitles?.process ?? "Process Overview"}>
              <ol className="relative pl-8 mb-8">
                <div className="absolute bottom-3 left-[11px] top-3 w-px bg-muted-foreground" aria-hidden="true" />
                {c.timeline.map((m) => (
                  <li key={m.title} className="relative mb-8 last:mb-0">
                    <div className="absolute -left-6 top-2 size-2 bg-cream" aria-hidden="true" />
                    <div className="ml-4">
                      {m.date && <span className="type-label mb-2 block text-muted-foreground">{m.date}</span>}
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
            )}

            {/* 4. Research & methods */}
            {(c.methods.length > 0 || c.research.length > 0 || (c.researchImages && c.researchImages.length > 0)) && (
            <Section title={c.sectionTitles?.research ?? "Research & Methods"}>
              {c.methods.length > 0 && (c.methodsFlat ? (
                <div className="space-y-10 mb-6">
                  {c.methods.map((m) => (
                    <div key={m.title}>
                      <h3 className="text-xl font-semibold mb-3">{m.title}</h3>
                      <Paragraphs items={splitParagraphs(m.text)} />
                      {m.carousel && m.images?.length ? <MediaCarousel images={m.images} /> : m.images?.map((image, i) => (
                        <figure key={i} className="my-6">
                          {image.src ? (
                            <img src={image.src} alt={image.alt} loading="lazy" className="h-auto w-full rounded-card" />
                          ) : (
                            <ImagePlaceholder image={image} />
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
                    <div key={m.title}>
                      <h3 className="text-xl font-semibold mb-2">{m.title}</h3>
                      {splitParagraphs(m.text).map((paragraph, i) => (
                        <p key={i} className={`text-sm text-muted-foreground${i > 0 ? " mt-4" : ""}`}>{paragraph}</p>
                      ))}
                      <Gallery images={m.images} />
                    </div>
                  ))}
                </div>
              ))}
              {c.research.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === c.researchHighlightIndex
                      ? "text-lg text-muted-foreground leading-relaxed mb-6"
                      : "text-muted-foreground leading-relaxed mb-4"
                  }
                >
                  {p}
                </p>
              ))}
              <Gallery images={c.researchImages} />
            </Section>
            )}

            {/* 5. Key design decisions */}
            {c.decisions.length > 0 && (
            <Section title={c.sectionTitles?.decisions ?? "Key Design Decisions"}>
              <div className={c.decisionsFlat ? "space-y-10" : "space-y-4"}>
                {c.decisions.map((d, i) => (
                  <div key={d.title}>
                  <div className={c.decisionsFlat ? "flex gap-4 pt-6" : "flex gap-4"}>
                    <span className="type-label shrink-0 pt-1 text-muted-foreground">{i + 1}</span>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{d.title}</h3>
                      {splitParagraphs(d.text).map((paragraph, pIndex) => (
                        <p key={pIndex} className={`text-muted-foreground${pIndex > 0 ? " mt-2" : ""}`}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                  <Gallery images={d.images} />
                  {d.note && <p className="text-sm text-muted-foreground mt-2">{d.note}</p>}
                  </div>
                ))}
              </div>
              {c.decisionsFooter && (
                <div className="mt-8">
                  <Paragraphs items={c.decisionsFooter} />
                </div>
              )}
              <Gallery images={c.decisionsFooterImages} />
            </Section>
            )}

            {/* 6. Deliverables */}
            {!c.hideDeliverables && <Section title={c.sectionTitles?.deliverables ?? "Deliverables"}>
              {c.deliverablesIntro && <Paragraphs items={[c.deliverablesIntro]} />}
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                {c.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <Gallery images={c.deliverableImages} />
              {c.deliverablesNote && <p className="text-sm text-muted-foreground mt-2">{c.deliverablesNote}</p>}
              <StudyLinks links={c.links} note={c.linksNote} />
            </Section>}

            {/* 7. Results */}
            {(c.results.length > 0 || (c.resultImages && c.resultImages.length > 0)) && (
            <Section title={c.sectionTitles?.results ?? "Results"}>
              <Paragraphs items={c.results} />
              <Gallery images={c.resultImages} />
              {c.hideDeliverables && <StudyLinks links={c.links} note={c.linksNote} />}
            </Section>
            )}

            {/* 8. Reflections */}
            {(c.reflections.length > 0 || (c.reflectionImages && c.reflectionImages.length > 0)) && (
            <Section title={c.sectionTitles?.reflections ?? "Reflections"}>
              {c.reflectionImagesFirst && <Gallery images={c.reflectionImages} />}
              {c.reflections.map((p, i) => (
                <div key={i}>
                  <p className="text-muted-foreground leading-relaxed mb-4">{p}</p>
                  {c.reflectionQuote && (c.reflectionQuote.afterParagraphIndex ?? 0) === i && (
                    <blockquote className="border-l-4 border-primary pl-6 my-6">
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {c.reflectionQuote.text}
                      </p>
                      <footer className="text-sm text-muted-foreground mt-2">{c.reflectionQuote.author}</footer>
                    </blockquote>
                  )}
                </div>
              ))}
              {!c.reflectionImagesFirst && <Gallery images={c.reflectionImages} />}
            </Section>
            )}

            </>
            )}

            <div className="border-t pt-8 flex flex-wrap gap-4 justify-between items-center">
              <Button asChild variant="outline">
                <Link to="/case-studies">
                  Back to Case Studies
                </Link>
              </Button>
              {c.next && (
                <Button asChild variant="outline" className="h-auto max-w-full whitespace-normal text-left">
                  <Link to={c.next.href}>
                    Next: {c.next.title}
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
