import { useEffect, useRef } from "react";
import "./Header.css";
import Navbar from "@/components/composites/home/Navbar";
import Categorybar from "@/components/composites/home/Categorybar";
import Searchbar from "@/components/composites/shared/Searchbar";
import useScrollDirection from "@/hooks/shared/useScrollDirection";

const Header = () => {
  const direction = useScrollDirection();
  const headerRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const nav = navRef.current;
    if (!header || !nav) return;

    let timer;
    const ro = new ResizeObserver(() => {
      header.style.setProperty("--nav-h", `${nav.offsetHeight}px`);

      // no transition while the size is changing
      header.dataset.resizing = "true";
      clearTimeout(timer);
      timer = setTimeout(() => delete header.dataset.resizing, 150);
    });

    ro.observe(nav);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white shadow-sm transition-transform duration-300 data-[resizing=true]:transition-none"
      style={{
        transform:
          direction === "down"
            ? "translateY(calc(var(--nav-h, 0px) * -1))"
            : "none",
      }}
    >
      <div ref={navRef}>
        <Navbar />
      </div>

      <div className="max-w-5xl m-auto px-4">
        <Searchbar />
        <Categorybar />
      </div>
    </header>
  );
};

export default Header;
