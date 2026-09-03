import { useState, useEffect, useCallback } from 'react';

export function useHorScb(containerRef) {
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(false);
    const [hasOverflow, setHasOverflow] = useState(false);

    const checkScroll = useCallback(() => {
        const el = containerRef.current;
        if (!el) return;

        const { scrollLeft, scrollWidth, clientWidth } = el;
        const maxScroll = scrollWidth - clientWidth;

        setHasOverflow(scrollWidth > clientWidth);
        setIsAtStart(scrollLeft <= 5);
        setIsAtEnd(scrollLeft >= maxScroll - 5);
    }, [containerRef]);

    const scroll = useCallback(
        (direction) => {
            const el = containerRef.current;
            if (!el) return;

            // Scrolls roughly 80% of container width per click
            const scrollAmount = el.clientWidth * 0.8;
            el.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        },
        [containerRef]
    );

    const scrollLeft = useCallback(() => scroll('left'), [scroll]);
    const scrollRight = useCallback(() => scroll('right'), [scroll]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        checkScroll();

        // Listener with passive flag for high-performance scrolling
        el.addEventListener('scroll', checkScroll, { passive: true });
        window.addEventListener('resize', checkScroll);

        return () => {
            el.removeEventListener('scroll', checkScroll);
            window.removeEventListener('resize', checkScroll);
        };
    }, [containerRef, checkScroll]);

    return {
        scrollLeft,
        scrollRight,
        isAtStart,
        isAtEnd,
        hasOverflow
    };
}