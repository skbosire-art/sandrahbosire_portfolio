import { useEffect, useState } from "react";
import type { UseEmblaCarouselType } from "embla-carousel-react";

export function useVisibleSlides(api: UseEmblaCarouselType[1], minVisibleRatio = 0) {
  const [visible, setVisible] = useState([0]);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      const viewport = api.rootNode().getBoundingClientRect();
      const next = api.slideNodes().flatMap((slide, index) => {
        const bounds = (slide.firstElementChild ?? slide).getBoundingClientRect();
        const width = Math.min(bounds.right, viewport.right) - Math.max(bounds.left, viewport.left);
        return width > Math.max(1, bounds.width * minVisibleRatio) ? [index] : [];
      });
      setVisible((previous) => previous.length === next.length && previous.every((index, i) => index === next[i]) ? previous : next);
    };
    update();
    api.on("scroll", update).on("settle", update).on("select", update).on("reInit", update).on("resize", update);
    return () => { api.off("scroll", update).off("settle", update).off("select", update).off("reInit", update).off("resize", update); };
  }, [api, minVisibleRatio]);

  return visible;
}
