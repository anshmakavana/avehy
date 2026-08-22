import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const useCloseOnNavigationOrResize = (onClose, resizeDelay = 10) => {
    const { pathname } = useLocation();
    const lastWidth = useRef(window.innerWidth);

    // 1. Close on route change
    useEffect(() => {
        onClose();
    }, [pathname, onClose]);

    // 2. Close on significant window width resize
    useEffect(() => {
        let timeoutId;

        const handleResize = () => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                const currentWidth = window.innerWidth;
                // Only trigger if width actually changed (ignores vertical address-bar shifts)
                if (currentWidth !== lastWidth.current) {
                    lastWidth.current = currentWidth;
                    onClose();
                }
            }, resizeDelay);
        };

        window.addEventListener("resize", handleResize);
        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener("resize", handleResize);
        };
    }, [onClose, resizeDelay]);
};

export default useCloseOnNavigationOrResize;