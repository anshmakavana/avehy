import { useLayoutEffect, useRef } from "react";
import useScrollDirection from "@/hooks/shared/useScrollDirection";

/**
 * Hides part of a sticky header while scrolling down.
 * - headerRef: attach to the sticky <header>
 * - hideRef: attach to the section that slides away
 * The section's height is written to --hide-offset, so no React state is needed.
 */
const useHideOnScroll = () => {
    const direction = useScrollDirection();
    const headerRef = useRef(null);
    const hideRef = useRef(null);

    useLayoutEffect(() => {
        const header = headerRef.current;
        const target = hideRef.current;
        if (!header || !target) return;

        const update = () =>
            header.style.setProperty("--hide-offset", `${target.offsetHeight}px`);

        update();
        const ro = new ResizeObserver(update);
        ro.observe(target);
        return () => ro.disconnect();
    }, []);

    return { headerRef, hideRef, hidden: direction === "down" };
};

export default useHideOnScroll;