import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Item = { id: string; title: string; heading: HTMLElement };

const SectionNav = ({ articleRef, title, touchTargets = false }: { articleRef: RefObject<HTMLElement>; title: string; touchTargets?: boolean }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState("case-study-title");
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const mobileRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const followingDeepLink = useRef(false);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    followingDeepLink.current = !!window.location.hash;
    const headings = Array.from(article.querySelectorAll<HTMLElement>("[data-section-nav]"));
    const entries = headings.map((heading) => ({
      id: heading.id || heading.closest<HTMLElement>("section[id]")?.id || "",
      title: heading.textContent ?? "",
      heading,
    }));
    setItems(entries);
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = Math.max(128, window.innerHeight / 3);
      let current = entries[0]?.id ?? "case-study-title";
      for (const entry of entries) {
        if (entry.heading.getBoundingClientRect().top <= threshold) current = entry.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = entries[entries.length - 1]?.id ?? current;
      }
      setActiveId(current);
      const intro = article.querySelector("[data-case-study-intro]");
      const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"));
      const nextVisible = !!intro && intro.getBoundingClientRect().bottom <= headerHeight;
      setVisible(nextVisible);
      if (!nextVisible) setOpen(false);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const followHash = () => {
      const entry = entries.find((item) => `#${item.id}` === window.location.hash);
      if (!entry) return;
      document.getElementById(entry.id)?.scrollIntoView({ behavior: "instant", block: "start" });
      entry.heading.focus({ preventScroll: true });
      schedule();
    };
    const stopFollowing = () => { followingDeepLink.current = false; };
    const observer = new ResizeObserver(() => {
      if (followingDeepLink.current) followHash();
      schedule();
    });
    observer.observe(article);
    window.addEventListener("wheel", stopFollowing, { passive: true });
    window.addEventListener("pointerdown", stopFollowing);
    window.addEventListener("keydown", stopFollowing);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", followHash);
    window.addEventListener("load", followHash);
    const initialFrame = requestAnimationFrame(() => { followHash(); update(); });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialFrame);
      observer.disconnect();
      window.removeEventListener("wheel", stopFollowing);
      window.removeEventListener("pointerdown", stopFollowing);
      window.removeEventListener("keydown", stopFollowing);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("load", followHash);
    };
  }, [articleRef, title]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !mobileRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  const jump = (event: MouseEvent<HTMLAnchorElement>, item: Item) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    followingDeepLink.current = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.history.pushState(null, "", `#${item.id}`);
    item.heading.focus({ preventScroll: true });
    if (item.id === "case-study-title") window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    else document.getElementById(item.id)?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    setActiveId(item.id);
    setOpen(false);
  };

  const links = (mobile: boolean) => items.map((item) => (
    <li key={item.id} className="relative">
      <a
        href={`#${item.id}`}
        onClick={(event) => jump(event, item)}
        aria-current={activeId === item.id ? "location" : undefined}
        className={cn(
          "text-sm underline-offset-4 hover:underline motion-safe:transition-colors focus-visible:outline-offset-[-3px]",
          mobile ? "block min-h-11 px-5 py-3" : `group/item flex ${touchTargets ? "min-h-11" : "min-h-8"} items-center gap-3 rounded-sm px-2 py-1.5`,
          activeId === item.id ? "font-bold text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {mobile ? (
          <>
            {activeId === item.id && <span aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 bg-primary" />}
            {item.title}
          </>
        ) : (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "h-0.5 shrink-0 rounded-full motion-safe:transition-all motion-safe:duration-200",
                activeId === item.id
                  ? "w-6 bg-primary"
                  : "w-3 bg-cream/30 group-hover/item:w-4 group-hover/item:bg-cream/70",
              )}
            />
            <span
              className={cn(
                "min-w-0 leading-snug motion-safe:transition-opacity motion-safe:duration-200",
                activeId === item.id
                  ? "truncate opacity-100 group-hover/rail:whitespace-normal group-focus-within/rail:whitespace-normal"
                  : "truncate opacity-0 group-hover/rail:whitespace-normal group-hover/rail:opacity-100 group-focus-within/rail:whitespace-normal group-focus-within/rail:opacity-100",
              )}
            >
              {item.title}
            </span>
          </>
        )}
      </a>
    </li>
  ));

  return (
    <>
      <div className="pointer-events-none absolute inset-y-0 left-[max(1rem,calc(50%-28rem-14rem))] z-30 hidden pt-16 xl:block">
        <nav
          aria-label="On this page"
          className="group/rail pointer-events-auto sticky top-[calc(var(--header-h)+20px)] max-h-[calc(100dvh-var(--header-h)-40px)] w-44 overflow-y-auto rounded-card border border-transparent bg-transparent p-2 motion-safe:transition-[width,background-color,border-color,box-shadow] motion-safe:duration-200 hover:w-56 hover:border-cream/[0.14] hover:bg-surface/95 hover:shadow-lg hover:backdrop-blur-sm focus-within:w-56 focus-within:border-cream/[0.14] focus-within:bg-surface/95 focus-within:shadow-lg focus-within:backdrop-blur-sm"
        >
          <ul className="space-y-0.5">{links(false)}</ul>
        </nav>
      </div>
      {visible && (
        <nav ref={mobileRef} aria-label="On this page" className="fixed inset-x-0 top-[var(--header-h)] z-40 border-b border-cream/[0.12] bg-surface xl:hidden">
          <Button
            ref={buttonRef}
            variant="ghost"
            aria-expanded={open}
            aria-controls="case-study-section-list"
            onClick={() => setOpen((value) => !value)}
            className="h-[var(--section-nav-h)] w-full justify-between gap-3 rounded-none border-0 px-5 text-left focus-visible:outline-offset-[-4px] sm:px-6"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="shrink-0 text-sm font-normal text-muted-foreground">On this page</span>
              <span className="min-w-0 truncate text-sm font-bold text-foreground">{items.find((item) => item.id === activeId)?.title ?? title}</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className={cn("size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200", open && "rotate-180")}
            />
          </Button>
          <ul id="case-study-section-list" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h)-var(--section-nav-h))] overflow-y-auto border-b border-cream/[0.12] bg-surface py-2 shadow-lg">
            {links(true)}
          </ul>
        </nav>
      )}
    </>
  );
};

export default SectionNav;
