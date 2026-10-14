// hooks/shared/useScrollToTop.js
import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const useScrollToTop = () => {
    const { pathname, hash } = useLocation();
    const navigationType = useNavigationType();

    useLayoutEffect(() => {
        if (hash) return; // let #anchor links handle their own scrolling
        if (navigationType === "POP") return; // back/forward: keep the browser's position

        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        // pathname only, so ?sort / ?filter changes don't jump to the top
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);
};

export default useScrollToTop;