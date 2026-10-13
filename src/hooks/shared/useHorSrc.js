import { useState, useEffect, useCallback } from 'react';

export function useHorScb(containerRef) {
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(false);
    const [hasOverflow, setHasOverflow] = useState(false);

    const checkScroll = useCallback(() => {
        const el = containerRef.current;
        if (!el) return;

        const { scrollLeft, scrollWidth, clientWidth } = el;
        // Small threshold buffer (2px) to prevent sub-pixel rounding bugs across high-DPI displays
        const maxScroll = scrollWidth - clientWidth;

        setHasOverflow(scrollWidth > clientWidth + 1);
        setIsAtStart(scrollLeft <= 2);
        setIsAtEnd(scrollLeft >= maxScroll - 2);
    }, [containerRef]);

    const scroll = useCallback(
        (direction) => {
            const el = containerRef.current;
            if (!el) return;

            // Best Practice: Scroll by the exact visible width of the container 
            // so it pages cleanly through content like a carousel.
            const scrollAmount = el.clientWidth * 0.85;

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

        // Use ResizeObserver to automatically detect content changes or window resizing 
        // without overloading the main thread.
        const resizeObserver = new ResizeObserver(() => {
            checkScroll();
        });

        resizeObserver.observe(el);
        el.addEventListener('scroll', checkScroll, { passive: true });

        return () => {
            resizeObserver.disconnect();
            el.removeEventListener('scroll', checkScroll);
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