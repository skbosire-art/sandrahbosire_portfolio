import { useEffect, useRef, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ImageOff, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import HomeTestimonials from "@/components/HomeTestimonials";
import { useVisibleSlides } from "@/hooks/use-visible-slides";
import sportxCover from "@/assets/sportx.jpg.asset.json";
import petroglyphCover from "@/assets/cda.webp.asset.json";
import laserCover from "@/assets/Makerspace_Hayden.jpg.asset.json";
import manualCover from "@/assets/lasercraft-manual-cover-cropped.png.asset.json";
import decadesCover from "@/assets/madonna-magazine.png";
import sportxVideo from "@/assets/sportx-hero-laptop.mp4.asset.json";
import sportxPoster from "@/assets/sportx-hero-laptop-poster.png.asset.json";
import { sportx } from "@/content/case-studies/sportx";
import { petroglyph } from "@/content/case-studies/petroglyph";
import { lasercraft } from "@/content/case-studies/lasercraft";
import { designThroughDecades } from "@/content/case-studies/designThroughDecades";

const gutter = "mx-auto w-full max-w-[1280px] px-5 sm:px-10";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const action = "inline-flex min-h-11 items-center justify-center rounded-button px-4 text-sm font-semibold underline-offset-4 hover:underline motion-safe:transition-colors";

const projects = [
  {
    id: "sportx",
    name: "SPORTx Athlete Brand Studio",
    image: sportxCover.url,
    alt: "SPORTx stadium scoreboard and field",
    preview: { src: sportxVideo.url, poster: sportxPoster.url },
    year: "2026",
    tags: "UX Design · Product Strategy · AI/SaaS",
    outcome: sportx.results[0].match(/The product is live[^.]+\./)?.[0] ?? sportx.results[0],
    accent: "Athlete Brand Studio",
    description: "How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?",
  },
  {
    id: "cda-petroglyph",
    name: "Petroglyph Analyzer",
    image: petroglyphCover.url,
    alt: "Petroglyph carvings of a rider, horned figures and a wheel motif",
    year: "2026",
    tags: "UX Design · AI Product · Research Tool",
    spec: `${petroglyph.role} · ${petroglyph.timeline}`,
    outcome: petroglyph.outcome,
    accent: "Analyzer",
    description: "How might we help archaeologists review hundreds of petroglyph panels with AI, without the interface ever telling them what a carving means?",
  },
  {
    id: "lasercraft",
    name: "LaserCraft from flat to form",
    image: laserCover.url,
    alt: "ASU Library Makerspace banner",
    year: "2025",
    tags: "Technical Documentation · Information Design · Research",
    spec: `${lasercraft.role.split(".")[0]} · ${lasercraft.year}`,
    outcome: lasercraft.results[0],
    accent: "from flat to form",
    description: "How might we help a first-time student finish a safe laser cut at the ASU Makerspace, and choose the right material when a flat design becomes a 3D object?",
  },
  {
    id: "design-through-decades",
    name: "Design through the decades",
    image: decadesCover,
    alt: "Design through the decades magazine cover",
    year: "2025",
    tags: "UX Research · UI Design · Editorial Design",
    outcome: designThroughDecades.results[0].split(". ")[1],
    accent: "the decades",
    description: "Exploring the evolution of design principles and methodologies across different eras, creating a comprehensive visual journey through design history.",
  },
];

type Project = (typeof projects)[number];
const projectPath = (project: Project) => `/case-studies/${project.id}`;

function Photo({ src, alt, className, eager = false }: { src: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn(className, "grid min-h-12 place-items-center bg-muted text-muted-foreground")}>
      <ImageOff aria-hidden="true" className="size-6" />
    </div>
  ) : (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={className} />
  );
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={cn(className, entered && "motion-safe:[animation:fadeInUp_0.55s_ease-out_both]")}>{children}</div>;
}

function ProjectPreview({ project, preview, active, tabbable, onActivate, onFocus }: {
  project: Pick<Project, "name" | "image" | "alt">;
  preview: NonNullable<Project["preview"]>;
  active: boolean;
  tabbable: boolean;
  onActivate: () => void;
  onFocus: (element: HTMLElement) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active) video.current?.pause();
  }, [active]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-card bg-surface">
      {!failed && (
        <video
          ref={video}
          src={preview.src}
          poster={preview.poster}
          preload="none"
          playsInline
          controls={started}
          tabIndex={started && tabbable ? 0 : -1}
          aria-label={`${project.name} video preview`}
          className={cn("size-full object-contain focus-visible:outline-offset-[-4px]", started ? "block" : "hidden")}
          onPlay={onActivate}
          onError={() => setFailed(true)}
        />
      )}
      {(!started || failed) && (
        <Photo src={project.image} alt={project.alt} eager className="size-full object-cover" />
      )}
      {!started && !failed && (
        <button
          type="button"
          tabIndex={tabbable ? undefined : -1}
          onFocus={(event) => onFocus(event.currentTarget)}
          onClick={() => {
            onActivate();
            setStarted(true);
            void video.current?.play().catch(() => { /* Native controls remain available. */ });
            requestAnimationFrame(() => video.current?.focus({ preventScroll: true }));
          }}
          aria-label={`Play preview: ${project.name}`}
          className={cn(action, focus, "action-secondary absolute bottom-4 left-4 gap-2 bg-ink hover:bg-espresso")}
        >
          <Play aria-hidden="true" className="size-4 fill-current" />
          Play preview
        </button>
      )}
      {failed && <p role="status" className="absolute inset-x-0 bottom-0 bg-ink p-3 text-sm text-cream">Video unavailable. You can still view the case study below.</p>}
    </div>
  );
}

function ProjectCarousel() {
  const [viewport, api] = useEmblaCarousel({
    align: "start",
    loop: true,
    watchFocus: false,
    watchDrag: (_api, event) => !(event.target instanceof Element && event.target.closest("video,button")),
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);
  const visibleSlides = useVisibleSlides(api);
  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => { api.off("select", sync).off("reInit", sync); };
  }, [api]);
  const current = projects[active];
  const arrow = "grid size-11 shrink-0 place-items-center rounded-button border-none border-transparent text-cream hover:bg-cream/5 motion-safe:transition-colors";

  return (
    <section aria-labelledby="featured-projects" className="section-space border-t bg-ink">
      <div
        className={gutter}
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="featured-projects"
        onKeyDown={(event) => {
          if (!api || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target instanceof HTMLVideoElement) return;
          const slideHasFocus = event.target instanceof HTMLElement && api.rootNode().contains(event.target);
          if (event.key === "ArrowLeft") api.scrollPrev(slideHasFocus);
          else if (event.key === "ArrowRight") api.scrollNext(slideHasFocus);
          else if (event.key === "Home") api.scrollTo(0, slideHasFocus);
          else if (event.key === "End") api.scrollTo(projects.length - 1, slideHasFocus);
          else return;
          event.preventDefault();
          if (slideHasFocus) api.slideNodes()[api.selectedScrollSnap()]?.querySelector("a")?.focus({ preventScroll: true });
        }}
      >
        <div className="mb-6 sm:mb-9">
          <p className="type-label mb-4 flex items-center gap-4 text-primary before:h-px before:w-8 before:bg-primary">Work</p>
          <h2 id="featured-projects" tabIndex={-1}>Featured <em className="headline-accent">Projects</em></h2>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">A selection of case studies showcasing my approach to user-centered design and research</p>
        </div>
        <div ref={viewport} id="project-slides" className="overflow-hidden rounded-card">
          <div className="-ml-4 flex [touch-action:pan-y_pinch-zoom] sm:-ml-6">
            {projects.map((project, index) => {
              const tabbable = visibleSlides.includes(index);
              const revealOnFocus = (element: HTMLElement) => {
                if (!api || !element.matches(":focus-visible")) return;
                api.rootNode().scrollLeft = 0;
                api.scrollTo(index, true);
              };
              return (
              <div key={project.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${projects.length}`} className="min-w-0 flex-[0_0_94%] pl-4 sm:flex-[0_0_58%] sm:pl-6 lg:flex-[0_0_42%]">
                <div className="flex h-full flex-col">
                {project.preview && (
                  <ProjectPreview
                    project={project}
                    preview={project.preview}
                    active={active === index}
                    tabbable={tabbable}
                    onActivate={() => api?.scrollTo(index)}
                    onFocus={revealOnFocus}
                  />
                )}
                <Link
                  to={projectPath(project)}
                  tabIndex={tabbable ? undefined : -1}
                  onFocus={(event) => revealOnFocus(event.currentTarget)}
                  className="group flex grow flex-col rounded-card focus-visible:outline-offset-[-4px]"
                >
                  {!project.preview && (
                    <div className="aspect-video overflow-hidden rounded-card">
                      <Photo src={project.image} alt={project.alt} className="size-full object-cover" />
                    </div>
                  )}
                  <div className="flex grow items-start justify-between gap-3 p-2 pt-4">
                    <div>
                      <h3 className="group-hover:underline underline-offset-4">{project.name.slice(0, -project.accent.length)}<em className="headline-accent">{project.accent}</em></h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground">{project.outcome}</p>
                      {project.preview && <p className="mt-2 text-sm font-semibold text-primary underline underline-offset-4">View case study</p>}
                    </div>
                  </div>
                </Link>
                </div>
              </div>
              );
            })}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <div className="flex w-full items-center justify-between sm:w-auto sm:gap-4">
            <button type="button" className={arrow} aria-label="Previous project" aria-controls="project-slides" onClick={() => api?.scrollPrev()}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <div className="flex" role="group" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Show ${project.name}`}
                  aria-current={index === active ? "true" : undefined}
                  aria-controls="project-slides"
                  onClick={() => api?.scrollTo(index)}
                  className="grid size-11 place-items-center rounded-button hover:bg-espresso"
                >
                  <span aria-hidden="true" className={cn("size-2 rounded-full", index === active ? "bg-cream" : "border border-muted-foreground")} />
                </button>
              ))}
            </div>
            <button type="button" className={arrow} aria-label="Next project" aria-controls="project-slides" onClick={() => api?.scrollNext()}>
              <ChevronRight aria-hidden="true" className="size-5" />
              </button>
          </div>
          <Link to="/case-studies" className={cn(action, "action-secondary")}>
            View All Case Studies
          </Link>
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
          <p className="mb-1 font-semibold text-foreground"><span className="sr-only">{current.name}. </span>{current.year} · {current.tags}</p>
          <p>{current.description}</p>
        </div>
      </div>
    </section>
  );
}

function SportxFilm() {
  const [failed, setFailed] = useState(false);
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const alt = "Demo video of the SPORTx Athlete Brand Studio product, made by Sandrah Bosire";
  return failed ? (
    <Photo src={sportxPoster.url} alt={alt} className="aspect-video w-full rounded-card object-contain" />
  ) : (
    <div className="mx-auto w-full max-w-4xl">
      <div style={{ borderColor: "rgba(0, 0, 0, 0)", borderStyle: "none", borderWidth: "0px" }} className="device-bezel rounded-t-card border p-[2%]">
        <div className="relative overflow-hidden rounded-md">
        <video
          ref={video}
          controls={started}
          playsInline
          preload="none"
          poster={sportxPoster.url}
          src={sportxVideo.url}
          onError={() => setFailed(true)}
          aria-label={alt}
          tabIndex={started ? undefined : -1}
          className={cn("block aspect-video w-full bg-card object-contain focus-visible:outline-offset-[-4px]", focus)}
        />
        {!started && (
          <div className="absolute inset-0 grid place-items-center">
            <Photo src={sportxPoster.url} alt="" className="absolute inset-0 size-full object-cover" />
            <button
              type="button"
              className={cn("action-secondary relative grid size-12 place-items-center rounded-button bg-ink", focus)}
              aria-label="Play SPORTx demo"
              onClick={() => {
                setStarted(true);
                video.current?.play().catch(() => { /* Native controls remain available. */ });
                requestAnimationFrame(() => video.current?.focus({ preventScroll: true }));
              }}
            >
              <Play aria-hidden="true" className="ml-0.5 size-6 fill-current" />
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

const printMedia = "mx-auto block max-h-[570px] w-auto max-w-full object-contain [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent),linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] [mask-composite:intersect]";

const chapters = [
  { project: projects[0], backgroundClass: "bg-[color:var(--device-bezel)]", media: <SportxFilm /> },
  {
    project: projects[2],
    backgroundClass: "bg-ink",
    media: <Photo src={manualCover.url} alt="Intro to Laser Cutting manual for the ASU Makerspace at Hayden Library, written by Sandrah Bosire, shown on two tablet screens" className={printMedia} />,
  },
  {
    project: projects[3],
    backgroundClass: "bg-[color:var(--device-bezel)]",
    media: <Photo src={decadesCover} alt={projects[3].alt} className={printMedia} />,
  },
];

export default function HomeLaunch() {
  return (
    <div className="bg-ink text-cream">
      <section aria-labelledby="intro-heading" className="section-space bg-ink">
        <div className={cn(gutter, "flex min-h-[clamp(248px,35svh,400px)] flex-col items-center justify-center text-center")}>
          <Reveal className="flex w-full flex-col items-center">
            <h1 id="intro-heading" className="max-w-[19ch] text-balance">
              Designed for Humans, <em className="headline-accent">Engineered for Impact</em>
            </h1>
            <p className="mt-5 max-w-[60ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sandrah Bosire fuses technical depth with UX strategy to craft end-to-end SaaS and AI-powered products.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-7">
              <a href="#featured-projects" className={cn(action, "action-primary")}>
                View projects
              </a>
              <Link to="/contact" className={cn(action, "action-secondary")}>Contact</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectCarousel />

      {chapters.map(({ project, backgroundClass, media }) => (
        <section key={project.id} aria-labelledby={`${project.id}-chapter`} className={cn("section-space border-t", backgroundClass)}>
          <div className={gutter}>
            <Reveal className="mx-auto max-w-4xl text-center">
              <p className="type-label mb-4 text-muted-foreground">{project.year} · {project.tags}</p>
              <h2 id={`${project.id}-chapter`} className="text-balance">{project.name.slice(0, -project.accent.length)}<em className="headline-accent">{project.accent}</em></h2>
              <p className="mx-auto mt-4 max-w-[62ch] text-pretty text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">{project.description}</p>
              <Link to={projectPath(project)} className={cn(action, "action-primary mt-6")} aria-label={`View case study: ${project.name}`}>
                View case study
              </Link>
            </Reveal>
            {/* Preserve the media's previous width and gap without the padded frame. */}
            <Reveal className="mx-auto mt-[49px] w-[calc(100%-34px)] max-w-[990px] sm:mt-[81px] sm:w-[calc(100%-66px)] sm:max-w-[958px]">
              {media}
            </Reveal>
          </div>
        </section>
      ))}

      <HomeTestimonials />
    </div>
  );
}
