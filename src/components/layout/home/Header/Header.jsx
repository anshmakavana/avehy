import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/composites/home/Navbar";
import Categorybar from "@/components/composites/home/Categorybar";
import Searchbar from "@/components/composites/shared/Searchbar";
import useScrollDirection from "@/hooks/shared/useScrollDirection";

const Header = () => {
  const direction = useScrollDirection();
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setNavHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-sm transition-transform duration-300"
      style={{
        transform: `translateY(${direction === "down" ? -navHeight : 0}px)`,
      }}
    >
      <div ref={navRef} className="max-w-5xl m-auto pt-2 px-4">
        <Navbar />
      </div>

      <div className="max-w-5xl m-auto pt-2 px-4">
        <Searchbar />
        <Categorybar />
      </div>
    </header>
  );
};

export default Header;
