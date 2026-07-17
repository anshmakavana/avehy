// Dropdown.jsx
import "./Dropdown.css";
import Button from "../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import NavbarLinks from "../NavbarLinks";
import NavigationCategories from "../NavigationCategories";
import NavigationAreas from "../NavigationAreas";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useUi } from "../../../context/UiContext";

const Dropdown = ({ children }) => {
  const { activeDropdown, isDropdownOpen, setIsDropdownOpen } = useUi();
  const location = useLocation();

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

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
      <div className="dropdown_inner">
        {activeDropdown === "mobile-nav" && <NavbarLinks />}
        {activeDropdown === "categories" && <NavigationCategories />}
        {activeDropdown === "areas" && <NavigationAreas />}
      </div>
      <Button className="dropdown_close-btn" onClick={closeDropdown}>
        <Image src={crossIcon} alt="cross icon" />
      </Button>
    </div>
  );
};

export default Dropdown;
