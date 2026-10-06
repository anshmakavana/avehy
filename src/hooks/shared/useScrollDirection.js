import { useEffect, useRef, useState } from "react";

/**
 * Returns "up" | "down" based on scroll movement.
 * - threshold: min px scrolled before direction flips (avoids jitter)
 * - topOffset: within this distance from top, always report "up" (show everything)
 */
const useScrollDirection = ({ threshold = 8, topOffset = 10 } = {}) => {
    const [direction, setDirection] = useState("up");
    const lastY = useRef(0);
    const ticking = useRef(false);

    useEffect(() => {
        lastY.current = window.scrollY;

        const update = () => {
            const y = Math.max(window.scrollY, 0); // ignore iOS rubber-band negatives

            if (y <= topOffset) {
                setDirection("up");
            } else if (Math.abs(y - lastY.current) >= threshold) {
                setDirection(y > lastY.current ? "down" : "up");
            } else {
                ticking.current = false;
                return; // small movement, don't update lastY
            }

            lastY.current = y;
            ticking.current = false;
        };

        const onScroll = () => {
            if (!ticking.current) {
                window.requestAnimationFrame(update);
                ticking.current = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [threshold, topOffset]);

    return direction;
};

export default useScrollDirection;