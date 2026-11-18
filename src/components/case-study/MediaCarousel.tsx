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
      <Carousel setApi={setApi} >
        <CarouselContent>
          {images.map((image, i) => (
            <CarouselItem key={i}>
              <figure>
                <img src={image.src} alt={image.alt} loading="lazy" className="mx-auto w-auto max-w-full h-auto max-h-[720px] rounded-lg border" />
                {image.caption && <figcaption className="text-sm text-muted-foreground mt-2">{image.caption}</figcaption>}
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center gap-4 mt-4">
          <CarouselPrevious className="static translate-y-0 h-11 w-11 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" aria-label="Previous screen" />
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {current + 1} of {images.length}
          </p>
          <CarouselNext className="static translate-y-0 h-11 w-11 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" aria-label="Next screen" />
        </div>
      </Carousel>
    </div>
  );
};

export default MediaCarousel;
