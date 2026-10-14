// layouts/store/Header.jsx
import Navbar from "@/components/composites/store/Navbar";
import Searchbar from "@/components/composites/shared/Searchbar";
import StoreProductControlMob from "@/components/composites/store/StoreProductControlMob";
import useHideOnScroll from "@/hooks/shared/useHideOnScroll";

const Header = () => {
  const { headerRef, hideRef, hidden } = useHideOnScroll();

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none focus-within:translate-y-0 ${
        hidden ? "-translate-y-(--hide-offset)" : "translate-y-0"
      }`}
    >
      <div ref={hideRef}>
        <Navbar />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-2">
        <Searchbar />
        <StoreProductControlMob className="pt-2" />
      </div>
    </header>
  );
};

export default Header;
