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
      <Carousel setApi={setApi} className="px-12">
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
        <CarouselPrevious className="left-0" aria-label="Previous screen" />
        <CarouselNext className="right-0" aria-label="Next screen" />
      </Carousel>
      <p className="text-sm text-muted-foreground text-center mt-3" aria-live="polite">
        {current + 1} of {images.length}
      </p>
    </div>
  );
};

export default MediaCarousel;
