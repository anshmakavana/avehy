import { useEffect, useState } from "react";

/**
 * Returns "up" | "down" based on scroll movement.
 * - threshold: min px scrolled before direction flips (avoids jitter)
 * - topOffset: within this distance from top, always report "up"
 */
const useScrollDirection = ({ threshold = 8, topOffset = 10 } = {}) => {
    const [direction, setDirection] = useState("up");

    useEffect(() => {
        let lastY = window.scrollY;
        let frame = 0;

        const update = () => {
            frame = 0;

            // Clamp to the real scroll range to ignore iOS rubber-band at both ends.
            const maxY = Math.max(
                document.documentElement.scrollHeight - window.innerHeight,
                0
            );
            const y = Math.min(Math.max(window.scrollY, 0), maxY);

            if (y <= topOffset) {
                setDirection("up");
            } else if (Math.abs(y - lastY) < threshold) {
                return; // small movement: keep lastY so it can accumulate
            } else {
                setDirection(y > lastY ? "down" : "up");
            }

            lastY = y;
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
        };
    }, [threshold, topOffset]);

    return direction;
};

export default useScrollDirection;