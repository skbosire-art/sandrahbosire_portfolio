import { useEffect, useId, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import designDecadesCover from "@/assets/madonna-magazine.png";
import laserCraftCardAsset from "@/assets/Makerspace_Hayden.jpg.asset.json";
import sportxCardAsset from "@/assets/sportx.jpg.asset.json";
import petroglyphCardAsset from "@/assets/cda.webp.asset.json";
import { arizonaScienceCenter, arizonaScienceCenterHomepage } from "@/content/case-studies/arizonaScienceCenter";

type Category = "Customer-Facing" | "Academic" | "Personal" | "UX Research";
type SortOrder = "newest" | "oldest";
type ProjectMedia =
  | { type: "placeholder"; alt: string }
  | { type: "image"; src: string; alt: string; poster?: string }
  | { type: "video"; src: string; alt: string; poster: string };
type Project = {
  title: string;
  description: string;
  tags: string[];
  category: Category;
  year: string;
  link: string;
  media?: ProjectMedia;
};

const projects: Project[] = [
    {
      title: arizonaScienceCenter.title,
      description: "Nine people tested the Arizona Science Center website. All nine got through the ticket task. Then we asked them to find an event on a date.",
      tags: arizonaScienceCenter.tags,
      category: "UX Research",
      year: "2026",
      link: "/case-studies/arizona-science-center",
      media: { type: "placeholder", alt: arizonaScienceCenterHomepage.alt },
    },
    {
      title: "Design through the decades",
      description: "Exploring the evolution of design principles and methodologies across different eras, creating a comprehensive visual journey through design history.",
      tags: ["UX Research", "UI Design", "Editorial Design"],
      category: "Personal",
      media: { type: "image", src: designDecadesCover, alt: "Design through the decades" },
      year: "2025",
      link: "/case-studies/design-through-decades",
    },
    {
      title: "LaserCraft from flat to form",
      description: "How might we help a first-time student finish a safe laser cut at the ASU Makerspace, and choose the right material when a flat design becomes a 3D object?",
      tags: ["Technical Documentation", "Information Design", "Research"],
      category: "Personal",
      media: { type: "image", src: laserCraftCardAsset.url, alt: "LaserCraft from flat to form" },
      year: "2025",
      link: "/case-studies/lasercraft",
    },
    {
      title: "ShambaTech",
      description: "How might we utilize IoT and cloud services to instill confidence in farmers when monitoring their crops?",
      tags: ["IoT", "UX Research", "Product Design"],
      category: "Academic",
      year: "2023",
      link: "/case-studies/shambatech",
    },
    {
      title: "ShambaTech IoT",
      description: "How might we use low-cost IoT hardware and cloud services to give people reliable, remote control over scarce resources, first water in the home, then crops on the farm?",
      tags: ["IoT", "AgriTech", "System Design"],
      category: "Academic",
      year: "2022 to 2023",
      link: "/case-studies/shambatech-iot",
    },

    {
      title: "De Jure Website",
      description: "How might we develop a dedicated website for De Jure that establishes an independent online presence from the World Bank's main page to effectively communicate the organization's mission and achievements?",
      tags: ["Web Design", "Information Architecture", "Stakeholder Research"],
      category: "Customer-Facing",
      year: "2023",
      link: "/case-studies/de-jure",
    },
    {
      title: "E-Masomo",
      description: "How might we address the issues concerning engagement of lecturers and instructors in the virtual classroom environment in order to enhance the interactive nature of online learning to mitigate the impact of the COVID-19 pandemic on students' educational experiences?",
      tags: ["EdTech", "User Research", "Interactive Design"],
      category: "Academic",
      year: "2022",
      link: "/case-studies/e-masomo",
    },
    {
      title: "Automated Water Pumping System",
      description: "How might we use IoT to automate home water pumping system in order to conserve water and electricity?",
      tags: ["IoT", "System Design", "Sustainability"],
      category: "Academic",
      year: "2022",
      link: "/case-studies/water-pumping",
    },
    {
      title: "SPORTx Athlete Brand Studio",
      description: "How might we help student-athletes discover brand partnership and career opportunities, connect with the right contacts, and confidently pitch themselves, without the process feeling like paperwork?",
      tags: ["UX Design", "Product Strategy", "AI/SaaS"],
      category: "Customer-Facing",
      media: { type: "image", src: sportxCardAsset.url, alt: "SPORTx Athlete Brand Studio" },
      year: "2026",
      link: "/case-studies/sportx",
    },
    {
      title: "Petroglyph Analyzer",
      description: "How might we help archaeologists review hundreds of petroglyph panels with AI, without the interface ever telling them what a carving means?",
      tags: ["UX Design", "AI Product", "Research Tool"],
      category: "Customer-Facing",
      media: { type: "image", src: petroglyphCardAsset.url, alt: "Petroglyph Analyzer" },
      year: "2026",
      link: "/case-studies/cda-petroglyph",
    },
    {
      title: "Development Process Navigator",
      description: "How might we help business students see a development process, not just read about it, so they can practice it in class?",
      tags: ["UX Design", "EdTech", "Product Spec"],
      category: "Customer-Facing",
      year: "2026",
      link: "/case-studies/dpn",
    },
  ];

const categories = ["All", "Customer-Facing", "Academic", "Personal", "UX Research"] as const;
const sortOptions: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];
const latestYear = (year: string) => Math.max(0, ...(year.match(/\b\d{4}\b/g) ?? []).map(Number));
const mediaStyle = "size-full object-cover";

function OptionPill({ pressed, onClick, children, borderless = false }: { pressed: boolean; onClick: () => void; children: React.ReactNode; borderless?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      style={borderless ? { border: "0 none transparent" } : undefined}
      className={cn(
        "min-h-11 rounded-button px-4 py-2 text-sm font-medium motion-safe:transition-colors",
        pressed ? "action-primary border border-transparent" : "action-secondary",
      )}
    >
      {children}
    </button>
  );
}

function PlaceholderCover({ title }: { title: string }) {
  return (
    <div aria-hidden="true" className={cn("grid place-items-center bg-[radial-gradient(ellipse_at_22%_18%,rgb(var(--muted-text)/0.16),transparent_72%)] p-5 text-center", mediaStyle)}>
      <span className="max-w-[16ch] break-words text-balance font-display text-[clamp(2.25rem,5vw,5rem)] leading-none tracking-tight text-cream">{title}</span>
    </div>
  );
}

function VideoCover({ media, title }: { media: Extract<ProjectMedia, { type: "video" }>; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const pausedByVisitor = useRef(false);
  const [readyToPlay, setReadyToPlay] = useState(false);
  const syncPlayback = useRef<(() => void) | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || videoFailed || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let disposed = false;
    const sync = () => {
      const allowed = onScreen && !motion.matches && !document.hidden;
      setReadyToPlay(allowed);
      if (!allowed || pausedByVisitor.current) {
        video.pause();
        setPlaying(false);
        return;
      }
      video.muted = true;
      void video.play().catch(() => { if (!disposed) setPlaying(false); });
    };
    syncPlayback.current = sync;
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      sync();
    }, { threshold: 0.15 });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      syncPlayback.current = null;
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [videoFailed]);

  return (
    <div className="relative size-full">
      {posterFailed ? <PlaceholderCover title={title} /> : (
        <img src={media.poster} alt={media.alt} loading="lazy" decoding="async" className={mediaStyle} onError={() => setPosterFailed(true)} />
      )}
      <video
        ref={ref}
        src={media.src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setVideoFailed(true); }}
        className={cn("pointer-events-none absolute inset-0 motion-reduce:invisible", mediaStyle, !playing && "invisible")}
      />
      {!videoFailed && (
        <button
          type="button"
          aria-label={`${playing ? "Pause" : "Play"} ${title} preview`}
          aria-disabled={!readyToPlay}
          className="action-secondary absolute bottom-4 right-4 z-10 min-h-11 rounded-button bg-ink px-4 text-sm hover:bg-espresso aria-disabled:cursor-not-allowed"
          onClick={() => {
            if (!readyToPlay) return;
            pausedByVisitor.current = playing;
            syncPlayback.current?.();
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
}

function ProjectCover({ project, eager }: { project: Project; eager: boolean }) {
  const [failed, setFailed] = useState(false);
  const media = project.media;
  return (
    <div className="aspect-[4/5] overflow-hidden rounded-card bg-espresso sm:aspect-[16/10]">
      {media?.type === "placeholder" ? (
        <div role="img" aria-label={media.alt} className="grid size-full place-items-center bg-espresso">
          <span className="font-mono text-xs text-muted-foreground">Image to come</span>
        </div>
      ) : !media || failed ? <PlaceholderCover title={project.title} /> : media.type === "video" ? (
        <VideoCover media={media} title={project.title} />
      ) : (
        <img src={media.src} alt={media.alt} loading={eager ? "eager" : "lazy"} decoding="async" className={mediaStyle} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function ProjectTile({ project, eager }: { project: Project; eager: boolean }) {
  const titleId = useId();
  const linkLabelId = useId();
  const ref = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const tile = ref.current;
    if (!tile || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(tile);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={cn(
        "group relative rounded-card border bg-surface p-2 text-cream hover:bg-espresso sm:p-4",
        entered && "motion-safe:[animation:fadeInUp_0.5s_ease-out_both]",
      )}
    >
      <ProjectCover project={project} eager={eager} />
      <div className="px-3 pb-4 pt-5 sm:px-6 sm:pb-6 sm:pt-8 lg:px-8">
        <p className="type-label text-muted-foreground">{project.category} · {project.year}</p>
        <h2 id={titleId} className="mt-2 break-words text-balance">{project.title}</h2>
        <p className={cn("mt-3 max-w-[66ch] text-base leading-relaxed text-muted-foreground sm:text-lg", project.category !== "UX Research" && "line-clamp-2")}>{project.description}</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mt-7">
          <ul className="flex flex-wrap gap-2 self-center">
            {project.tags.map((tag) => (
              <li key={tag} className={project.category === "UX Research" ? "py-1 pr-2 font-mono text-xs text-muted-foreground" : "rounded-button border bg-espresso px-2 py-1 font-mono text-xs text-muted-foreground"}>{tag}</li>
            ))}
          </ul>
          <Link to={project.link} aria-labelledby={`${linkLabelId} ${titleId}`} className="action-primary inline-flex min-h-11 items-center rounded-button px-4 text-sm font-semibold underline-offset-4 after:absolute after:inset-0 after:rounded-card group-hover:underline focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[3px] focus-visible:after:outline-primary">
            <span id={linkLabelId}>View case study</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

const CaseStudies = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const sortLabel = sortOptions.find(({ value }) => value === sortOrder)!.label;
  const filteredProjects = projects
    .filter((project) => activeCategory === "All" || project.category === activeCategory)
    .sort((a, b) => (sortOrder === "newest" ? -1 : 1) * (latestYear(a.year) - latestYear(b.year)));

  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content" tabIndex={-1} className="section-space mx-auto max-w-[1180px] px-5 focus:outline-none sm:px-10">
        <header className="mb-8 border-b pb-8 sm:mb-10 sm:pb-12">
          <h1 className="mb-4">Case <em className="headline-accent">Studies</em></h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-xl">
            A selection of projects showcasing my approach to solving design challenges
            through research, iteration, and user-centered thinking.
          </p>
        </header>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-8 sm:mb-12">
          <div role="group" aria-labelledby="project-type-label">
            <p id="project-type-label" className="type-label mb-2.5 text-muted-foreground">Project Type</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const count = category === "All" ? projects.length : projects.filter((project) => project.category === category).length;
                return (
                  <OptionPill key={category} borderless={category !== "All"} pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
                    {category} ({count})
                  </OptionPill>
                );
              })}
            </div>
          </div>
          <div role="group" aria-labelledby="project-sort-label">
            <p id="project-sort-label" className="type-label mb-2.5 text-muted-foreground">Sort</p>
            <div className="flex flex-wrap gap-2">
              {sortOptions.map(({ value, label }) => (
                <OptionPill key={value} borderless={value === "oldest"} pressed={sortOrder === value} onClick={() => setSortOrder(value)}>{label}</OptionPill>
              ))}
            </div>
          </div>
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? "case study" : "case studies"}, {sortLabel.toLowerCase()}
        </p>
        {filteredProjects.length > 0 ? (
          <ul className="space-y-9 sm:space-y-14">
            {filteredProjects.map((project, index) => (
              <li key={project.link}><ProjectTile project={project} eager={index === 0} /></li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-muted-foreground">No projects match this filter. Try a different selection.</p>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;
