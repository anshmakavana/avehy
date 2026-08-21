import { useState, useEffect } from "react";

const useCarousel = ({slides, autoPlay, interval}) => {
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

    return{currentIndex, setCurrentIndex, handlePrev, handleNext}
}

export default useCarousel