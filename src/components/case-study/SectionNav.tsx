import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Item = { id: string; title: string; heading: HTMLElement };

const SectionNav = ({ articleRef, title }: { articleRef: RefObject<HTMLElement>; title: string }) => {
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
      const nextVisible = !!intro && intro.getBoundingClientRect().bottom <= 69;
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
          "block text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          mobile ? "min-h-11 px-5 py-3" : "py-2 pl-4 pr-1",
          activeId === item.id ? "font-bold text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {!mobile && activeId === item.id && <span aria-hidden="true" className="absolute -left-px top-2 bottom-2 w-0.5 bg-primary" />}
        {item.title}
      </a>
    </li>
  ));

  return (
    <>
      <div className="absolute inset-y-0 left-[max(1rem,calc(50%-28rem-11rem))] hidden w-44 pt-32 xl:block">
        <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto p-1">
          <ul className="border-l border-border">{links(false)}</ul>
        </nav>
      </div>
      {visible && (
        <nav ref={mobileRef} aria-label="On this page" className="fixed inset-x-0 top-[69px] z-40 border-b border-border bg-background xl:hidden">
          <Button
            ref={buttonRef}
            variant="ghost"
            aria-expanded={open}
            aria-controls="case-study-section-list"
            onClick={() => setOpen((value) => !value)}
            className="h-12 w-full justify-start rounded-none px-5 text-left hover:bg-background hover:text-foreground motion-reduce:transition-none"
          >
            <span className="shrink-0 text-xs font-normal text-muted-foreground">On this page</span>
            <span className="min-w-0 flex-1 truncate font-bold text-foreground">{items.find((item) => item.id === activeId)?.title ?? title}</span>
            <ChevronDown aria-hidden="true" />
          </Button>
          <ul id="case-study-section-list" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-9rem)] overflow-y-auto border-b border-border bg-background py-2">
            {links(true)}
          </ul>
        </nav>
      )}
    </>
  );
};

export default SectionNav;