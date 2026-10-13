import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import Image from "../../../primitives/Image";
import Button from "@/components/primitives/Button";

const navBtn =
  "absolute top-1/2 -translate-y-1/2 z-10 cursor-pointer rounded-full bg-white/60 p-[var(--space-sm)] transition-colors duration-300 hover:bg-white";

const Carousel1 = ({ slides = [], autoPlay = true, interval = 3000 }) => {
  // Keep the plugin instance stable across renders
  const autoplay = useRef(
    Autoplay({
      delay: interval,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    autoPlay ? [autoplay.current] : [],
  );
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  if (!slides.length) return null; // after hooks, so no rules-of-hooks issue

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured offers"
    >
      <div className="overflow-hidden aspect-2/1" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className="h-full min-w-0 flex-[0_0_100%] bg-secondary"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="block h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <Button
        className={`${navBtn} left-4`}
        onClick={scrollPrev}
        aria-label="Previous slide"
      >
        <Image
          src={chevronIcon}
          alt=""
          aria-hidden="true"
          className="rotate-90 h-9 w-9 p-2"
        />
      </Button>
      <Button
        className={`${navBtn} right-4`}
        onClick={scrollNext}
        aria-label="Next slide"
      >
        <Image
          src={chevronIcon}
          alt=""
          aria-hidden="true"
          className="-rotate-90 h-9 w-9 p-2"
        />
      </Button>

      <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2">
        {slides.map((slide, index) => (
          <Button
            key={slide.src}
            className="flex h-6 w-6 cursor-pointer items-center justify-center p-0"
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === selected}
          >
            <span
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                index === selected ? "scale-[1.2] bg-white" : "bg-white/50"
              }`}
            />
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Carousel1;
