import "./Carousel1.css";
import useCarousel from "@/hooks/shared/useCarousel";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import Image from "../../../primitives/Image";
import Button from "@/components/primitives/Button";

const Carousel1 = ({ slides, autoPlay = true, interval = 3000 }) => {
  const { currentIndex, setCurrentIndex, handlePrev, handleNext } = useCarousel(
    { slides, autoPlay, interval },
  );

  return (
    <div className="carousel1">
      {/* Navigation Buttons */}
      <Button
        className="carousel1_btn prev"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <Image src={chevronIcon} alt="prev" />
      </Button>
      <Button
        className="carousel1_btn next"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <Image src={chevronIcon} alt="next" />
      </Button>

      {/* Main Track */}
      <div
        className="carousel1_track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div className="carousel1_track_slides" key={index}>
            <Image src={slide.src} alt={slide.alt} />
          </div>
        ))}
      </div>

      {/* Indicators/Dots */}
      <div className="carousel1_indicators">
        {slides.map((_, index) => (
          <Button
            key={index}
            className={index === currentIndex ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel1;
