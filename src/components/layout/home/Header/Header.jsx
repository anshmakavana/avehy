// layouts/home/Header.jsx
import Navbar from "@/components/composites/home/Navbar";
import Categorybar from "@/components/composites/home/Categorybar";
import Searchbar from "@/components/composites/shared/Searchbar";
import useHideOnScroll from "@/hooks/shared/useHideOnScroll";

const Header = () => {
  const { headerRef, hideRef, hidden } = useHideOnScroll();

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white shadow-ring-sm transition-transform duration-300 motion-reduce:transition-none has-[a:focus-visible,button:focus-visible]:translate-y-0 ${
        hidden ? "-translate-y-(--hide-offset)" : "translate-y-0"
      }`}
    >
      <div ref={hideRef} className="mx-auto max-w-5xl px-4 pt-2">
        <Navbar />
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-2">
        <Searchbar />
        <Categorybar />
      </div>
    </header>
  );
};

export default Header;
