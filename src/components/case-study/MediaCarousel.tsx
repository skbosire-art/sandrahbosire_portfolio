import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import type { CaseStudyImage } from "./types";

const MediaCarousel = ({ images }: { images: CaseStudyImage[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);
  return (
    <div className="my-6">
      <Carousel setApi={setApi} opts={{ breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } }}>
        <CarouselContent>
          {images.map((image, i) => (
            <CarouselItem key={i}>
              <figure>
                <img src={image.src} alt={image.alt} loading="lazy" className="mx-auto h-auto max-h-[720px] w-auto max-w-full rounded-card" />
                {image.caption && <figcaption className="text-sm text-muted-foreground mt-2">{image.caption}</figcaption>}
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center gap-4 mt-4">
          <CarouselPrevious className="static translate-y-0" aria-label="Previous screen" />
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {current + 1} of {images.length}
          </p>
          <CarouselNext className="static translate-y-0" aria-label="Next screen" />
        </div>
      </Carousel>
    </div>
  );
};

export default MediaCarousel;
