import "./Carousel.css";
import React, { useState, useEffect } from "react";
import chevronIcon from "../../../assets/icons/chevron_icon.svg";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";

export default function Carousel({ slides, autoPlay = true, interval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1,
    );
  };

  // Automation logic using useEffect
  useEffect(() => {
    if (!autoPlay || !slides || slides.length === 0) return;

    const timer = setInterval(() => {
      handleNext();
    }, interval);

    // Clean up the timer when the component unmounts or dependencies change
    return () => clearInterval(timer);
  }, [currentIndex, autoPlay, interval, slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="carousel">
      {/* Navigation Buttons */}
      <Button
        className="carousel_btn prev"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <Image src={chevronIcon} alt="prev" />
      </Button>
      <Button
        className="carousel_btn next"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <Image src={chevronIcon} alt="next" />
      </Button>

      {/* Main Track */}
      <div
        className="carousel_track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div className="carousel_track_slides" key={index}>
            {slide}
          </div>
        ))}
      </div>

      {/* Indicators/Dots */}
      <div className="carousel_indicators">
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
}
