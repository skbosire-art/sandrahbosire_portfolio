import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Photo = { src: string; alt: string; title: string; caption: string };

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary";
const face = "absolute inset-0 rounded-card [backface-visibility:hidden]";
const tiltMedia = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function PhotoViewer({ photos, index, opener, onClose, onStep }: {
  photos: readonly Photo[];
  index: number;
  opener: HTMLButtonElement | null;
  onClose: () => void;
  onStep: (step: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string>();
  const photo = photos[index];
  const counter = `${index + 1} of ${photos.length}`;

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const root = document.documentElement;
    const body = document.body;
    const oldRootOverflow = root.style.overflow;
    const oldBodyOverflow = body.style.overflow;
    dialog.showModal();
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const fade = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" })
      : undefined;

    return () => {
      fade?.cancel();
      dialog.close();
      root.style.overflow = oldRootOverflow;
      body.style.overflow = oldBodyOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [opener]);

  useEffect(() => {
    for (const step of [-1, 1]) {
      const preload = new Image();
      preload.src = photos[(index + step + photos.length) % photos.length].src;
    }
  }, [index, photos]);

  const iconClass = `inline-flex size-11 shrink-0 items-center justify-center rounded-button text-cream hover:text-primary ${focusRing}`;

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="side-quest-photo-title"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-ink/[0.92] p-0 text-cream backdrop:bg-transparent"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }
        if (event.key === "Tab") {
          const controls = event.currentTarget.querySelectorAll("button");
          const edge = event.shiftKey ? controls[0] : controls[controls.length - 1];
          if (document.activeElement === edge) {
            event.preventDefault();
            (event.shiftKey ? controls[controls.length - 1] : controls[0]).focus();
          }
        }
      }}
    >
      <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 pb-4 pt-3 sm:px-8 sm:pb-6">
        <button ref={closeRef} type="button" aria-label="Close photo viewer" onClick={onClose} className={`pointer-events-auto self-end ${iconClass}`}>
          <X aria-hidden="true" className="size-6" />
        </button>
        <div className="my-auto flex flex-col items-center gap-3">
          <div
            className="pointer-events-auto flex max-w-full touch-pan-y justify-center"
            onPointerDown={(event) => {
              if (event.pointerType === "touch") {
                swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
                event.currentTarget.setPointerCapture(event.pointerId);
              }
            }}
            onPointerCancel={() => { swipe.current = null; }}
            onPointerUp={(event) => {
              const start = swipe.current;
              swipe.current = null;
              if (start?.id !== event.pointerId) return;
              const dx = event.clientX - start.x;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(event.clientY - start.y)) onStep(dx < 0 ? 1 : -1);
            }}
          >
            {failedSrc === photo.src ? (
              <div className="grid min-h-32 justify-items-center content-center gap-2 px-4 text-center text-sm text-muted-foreground">
                <ImageOff aria-hidden="true" className="size-5" />
                <span>Photo unavailable: {photo.alt}</span>
              </div>
            ) : (
              <img key={photo.src} src={photo.src} alt={photo.alt} draggable={false} onError={() => setFailedSrc(photo.src)} className="block h-auto max-h-[min(80dvh,max(5rem,calc(100dvh-14rem)))] w-auto max-w-full rounded-card object-contain" />
            )}
          </div>
          <div className="pointer-events-auto max-w-xl text-center">
            <h3 id="side-quest-photo-title" className="text-2xl sm:text-4xl">{photo.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{photo.caption}</p>
          </div>
          <div className="pointer-events-auto flex items-center gap-3">
            <button type="button" aria-label="Previous photo" onClick={() => onStep(-1)} className={iconClass}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <span aria-hidden="true" className="min-w-[7ch] text-center font-mono text-sm tabular-nums">{counter}</span>
            <button type="button" aria-label="Next photo" onClick={() => onStep(1)} className={iconClass}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{photo.title}. {counter}.</p>
        </div>
      </div>
    </dialog>
  );
}

function FlipCard({ photo, flipped, photoContent, onFlip, onBack, onView, registerFront, registerBack }: {
  photo: Photo;
  flipped: boolean;
  photoContent: ReactNode;
  onFlip: () => void;
  onBack: () => void;
  onView: (button: HTMLButtonElement) => void;
  registerFront: (button: HTMLButtonElement | null) => void;
  registerBack: (button: HTMLButtonElement | null) => void;
}) {
  const front = useRef<HTMLButtonElement | null>(null);
  const back = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const flatten = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    tilt.current?.style.removeProperty("--photo-rx");
    tilt.current?.style.removeProperty("--photo-ry");
  };

  useLayoutEffect(() => {
    if (front.current) front.current.inert = flipped;
    if (back.current) back.current.inert = !flipped;
    if (flipped) flatten();
    return flatten;
  }, [flipped]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (flipped || event.pointerType !== "mouse" || !window.matchMedia(tiltMedia).matches || front.current?.matches(":focus-visible")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 2 - 1;
    const y = (event.clientY - rect.top) / rect.height * 2 - 1;
    const magnitude = Math.max(1, Math.hypot(x, y));
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      tilt.current?.style.setProperty("--photo-rx", `${5 * y / magnitude}deg`);
      tilt.current?.style.setProperty("--photo-ry", `${-5 * x / magnitude}deg`);
      frame.current = null;
    });
  };

  return (
    <div className="min-w-0">
      <div className="aspect-[4/3] [perspective:1000px]" onPointerMove={move} onPointerLeave={flatten}>
        <div ref={tilt} className="size-full [transform-style:preserve-3d] motion-safe:[transform:rotateX(var(--photo-rx,0deg))_rotateY(var(--photo-ry,0deg))] motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out">
          <div className={`relative size-full [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-500 motion-safe:[transition-timing-function:ease] ${flipped ? "motion-safe:[transform:rotateY(180deg)]" : ""}`}>
            <button
              ref={(button) => { front.current = button; registerFront(button); }}
              type="button"
              aria-label={`Show the story: ${photo.title}`}
              aria-hidden={flipped}
              tabIndex={flipped ? -1 : undefined}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) flatten(); }}
              onClick={onFlip}
              className={`${face} block w-full ${focusRing} ${flipped ? "pointer-events-none motion-reduce:invisible" : ""}`}
            >
              {photoContent}
            </button>
            <div
              ref={back}
              aria-hidden={!flipped}
              className={`${face} flex flex-col gap-1 bg-espresso p-2 min-[620px]:p-3 xl:p-4 motion-safe:[transform:rotateY(180deg)] ${flipped ? "" : "pointer-events-none motion-reduce:invisible"}`}
            >
              <div tabIndex={flipped ? 0 : -1} className={`min-h-0 flex-1 overflow-y-auto rounded-button p-1 ${focusRing}`}>
                <h3 className="text-xl leading-none sm:text-2xl">{photo.title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{photo.caption}</p>
              </div>
              <div className="grid shrink-0 gap-1 px-1 pb-1">
                <Button type="button" aria-haspopup="dialog" tabIndex={flipped ? undefined : -1} className={focusRing} onClick={(event) => onView(event.currentTarget)}>
                  View full photo
                </Button>
                <Button ref={registerBack} type="button" variant="secondary" tabIndex={flipped ? undefined : -1} className={focusRing} onClick={onBack}>
                  Back to photo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className={`mt-2 font-mono text-sm text-muted-foreground ${flipped ? "invisible" : ""}`}>{photo.title}</p>
    </div>
  );
}

export default function PhotoFlipGallery({ photos, renderPhoto }: { photos: readonly Photo[]; renderPhoto: (photo: Photo) => ReactNode }) {
  const [flipped, setFlipped] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const fronts = useRef<(HTMLButtonElement | null)[]>([]);
  const backs = useRef<(HTMLButtonElement | null)[]>([]);
  const opener = useRef<HTMLButtonElement | null>(null);
  const focusNext = useRef<{ face: "front" | "back"; index: number } | null>(null);

  const closeCard = (index: number) => {
    focusNext.current = { face: "front", index };
    setFlipped(null);
  };

  useLayoutEffect(() => {
    const next = focusNext.current;
    if (!next) return;
    focusNext.current = null;
    (next.face === "front" ? fronts.current : backs.current)[next.index]?.focus({ preventScroll: true });
  }, [flipped]);

  useEffect(() => {
    if (flipped === null || active !== null) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        closeCard(flipped);
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [active, flipped]);

  const step = (delta: number) => setActive((index) => index === null ? null : (index + delta + photos.length) % photos.length);

  return (
    <div className="mt-8 sm:mt-10">
      <div className="grid grid-cols-1 gap-6 min-[560px]:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <FlipCard
            key={photo.src}
            photo={photo}
            flipped={flipped === index}
            photoContent={renderPhoto(photo)}
            onFlip={() => { focusNext.current = { face: "back", index }; setFlipped(index); }}
            onBack={() => closeCard(index)}
            onView={(button) => { opener.current = button; setActive(index); }}
            registerFront={(button) => { fronts.current[index] = button; }}
            registerBack={(button) => { backs.current[index] = button; }}
          />
        ))}
      </div>
      {active !== null && (
        <PhotoViewer photos={photos} index={active} opener={opener.current} onStep={step} onClose={() => setActive(null)} />
      )}
    </div>
  );
}
