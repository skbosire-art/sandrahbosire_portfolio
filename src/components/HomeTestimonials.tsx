import { useEffect, useId, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials, type Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";
import { useVisibleSlides } from "@/hooks/use-visible-slides";

const excerptLength = 260;
const arrowStyle = "grid size-11 shrink-0 place-items-center rounded-button border-none border-transparent text-cream hover:bg-cream/5 motion-safe:transition-colors";

function excerpt(quote: string) {
  if (quote.length <= excerptLength) return quote;
  const firstPart = quote.slice(0, excerptLength);
  const lastSpace = firstPart.search(/\s+\S*$/);
  const end = lastSpace >= excerptLength / 2 ? lastSpace : excerptLength;
  return quote.slice(0, end).trimEnd();
}

function attribution({ role, organization, project, name }: Testimonial) {
  return [name, role, organization, project].filter(Boolean).join(" · ");
}

function TestimonialCarousel({ entries }: { entries: Testimonial[] }) {
  const multiple = entries.length > 1;
  const [viewport, api] = useEmblaCarousel({
    active: multiple,
    loop: multiple,
    watchFocus: false,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);
  const visibleSlides = useVisibleSlides(multiple ? api : undefined, 0.5);
  const [expanded, setExpanded] = useState<number | null>(null);
  const id = useId();
  const slidesId = `${id}-slides`;
  const headingId = `${id}-heading`;
  const current = entries[active];

  useEffect(() => {
    if (!api || !multiple) return;
    const onSelect = () => {
      setActive(api.selectedScrollSnap());
      setExpanded(null);
    };
    onSelect();
    api.on("select", onSelect).on("reInit", onSelect);
    return () => { api.off("select", onSelect).off("reInit", onSelect); };
  }, [api, multiple]);

  return (
    <section aria-labelledby={headingId} className="section-space border-t bg-ink px-5 text-cream sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p aria-hidden="true" className="type-label mb-4 flex items-center gap-4 text-primary before:h-px before:w-8 before:bg-primary">Kind words</p>
        <h2 id={headingId} className="mb-8">Kind words</h2>
        <div
          role={multiple ? "group" : undefined}
          aria-roledescription={multiple ? "carousel" : undefined}
          aria-labelledby={multiple ? headingId : undefined}
          onKeyDown={(event) => {
            if (!api || !multiple || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.target instanceof HTMLElement && event.target.closest("[aria-expanded]")) return;
            if (event.key === "ArrowLeft") api.scrollPrev();
            else if (event.key === "ArrowRight") api.scrollNext();
            else if (event.key === "Home") api.scrollTo(0);
            else if (event.key === "End") api.scrollTo(entries.length - 1);
            else return;
            event.preventDefault();
          }}
        >
          <div ref={viewport} className="overflow-hidden" id={slidesId}>
            <div className="flex items-start [touch-action:pan-y_pinch-zoom]">
              {entries.map((entry, index) => {
                const shortQuote = excerpt(entry.quote);
                const isLong = shortQuote !== entry.quote;
                const isExpanded = expanded === index;
                const quoteId = `${id}-quote-${index}`;
                return (
                  <figure
                    key={index}
                    role={multiple ? "group" : undefined}
                    aria-roledescription={multiple ? "slide" : undefined}
                    aria-label={multiple ? `${index + 1} of ${entries.length}` : undefined}
                    aria-hidden={active !== index ? true : undefined}
                    className="relative min-w-0 flex-[0_0_100%] px-1 pb-2 pt-1 sm:pl-20 sm:pr-5 sm:pt-3"
                  >
                    <span aria-hidden="true" className="pointer-events-none block h-9 select-none font-display text-[5.5rem] leading-[0.9] text-cream/30 sm:absolute sm:left-0 sm:top-0 sm:h-auto sm:text-[8rem]">“</span>
                    <blockquote id={quoteId} className="whitespace-pre-wrap break-words font-display text-[clamp(2.125rem,5.8vw,4.75rem)] font-normal not-italic leading-[1.02] tracking-[-0.025em] text-cream">
                      {isLong && !isExpanded ? <>{shortQuote}<span aria-hidden="true">…</span></> : entry.quote}
                    </blockquote>
                    {isLong && (
                      <button
                        type="button"
                        tabIndex={active === index && visibleSlides.includes(index) ? undefined : -1}
                        onFocus={(event) => {
                          if (!api || !event.currentTarget.matches(":focus-visible")) return;
                          api.rootNode().scrollLeft = 0;
                          api.scrollTo(index, true);
                        }}
                        className="action-secondary mt-4 inline-flex min-h-11 items-center rounded-button px-4 text-sm font-semibold"
                        aria-expanded={isExpanded}
                        aria-controls={quoteId}
                        onClick={() => setExpanded(isExpanded ? null : index)}
                      >
                        {isExpanded ? "Read less" : "Read more"}
                      </button>
                    )}
                    <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t pt-4 sm:mt-8 sm:pt-5">
                      <span className="type-label leading-relaxed text-muted-foreground">{attribution(entry)}</span>
                      {entry.placeholder && <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Placeholder</span>}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
          {multiple && (
            <div className="mt-5 flex items-center gap-2 sm:ml-20 sm:mt-7 sm:gap-4">
              <button type="button" onClick={() => api?.scrollPrev()} className={arrowStyle} aria-label="Previous testimonial" aria-controls={slidesId}>
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <div role="group" aria-label="Choose a testimonial" className="flex min-w-0 flex-wrap">
                {entries.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => api?.scrollTo(index)}
                    aria-current={active === index ? "true" : undefined}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-controls={slidesId}
                    className="grid size-11 place-items-center rounded-button hover:bg-surface"
                  >
                    <span aria-hidden="true" className={cn("size-2 rounded-full", active === index ? "bg-cream" : "border border-muted-foreground")} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => api?.scrollNext()} className={arrowStyle} aria-label="Next testimonial" aria-controls={slidesId}>
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {multiple ? `${active + 1} of ${entries.length}. ` : ""}
            {current.placeholder ? "Placeholder. " : ""}
            {excerpt(current.quote)} {attribution(current)}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomeTestimonials() {
  return testimonials.length > 0 ? <TestimonialCarousel entries={testimonials} /> : null;
}
