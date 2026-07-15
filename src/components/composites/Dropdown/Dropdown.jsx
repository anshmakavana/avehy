// Dropdown.jsx
import "./Dropdown.css";
import Button from "../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import NavbarLinks from "../NavbarLinks";
import FilterbarNavigationCategories from "../FilterbarNavigationCategories";
import FilterbarNavigationAreas from "../FilterbarNavigationAreas";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useUi } from "../../../context/UiContext";

const Dropdown = ({ children }) => {
  const { activeDropdown, isDropdownOpen, setIsDropdownOpen } = useUi();
  const location = useLocation();

  useEffect(() => {
    if (isDropdownOpen) {
      setIsDropdownOpen(false);
    }
  }, [location.pathname]);

  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsDropdownOpen(false);
  //     activeDropdown(null)
  //   };

  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, [isDropdownOpen, setIsDropdownOpen]);

  return (
    <div className={`dropdown ${isDropdownOpen ? "is-open" : ""}`}>
      {activeDropdown === "mobile-nav" && <NavbarLinks />}
      {activeDropdown === "categories" && <FilterbarNavigationCategories />}
      {activeDropdown === "areas" && <FilterbarNavigationAreas />}
      <Button
        className="dropdown_close-btn"
        onClick={() => setIsDropdownOpen(false)}
      >
        <Image src={crossIcon} alt="cross icon" />
      </Button>
    </div>
  );
};

export default Dropdown;
