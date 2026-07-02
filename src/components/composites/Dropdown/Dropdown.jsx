// Dropdown.jsx
import "./Dropdown.css";
import Button from "../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import Overlay from "@/components/composites/Overlay";
import NavbarLinks from "../NavbarLinks";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const Dropdown = ({ isDropdownOpen, closeDropdown }) => {
  const location = useLocation();

  useEffect(() => {
    if (isDropdownOpen) {
      closeDropdown();
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isDropdownOpen) {
        closeDropdown();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isDropdownOpen, closeDropdown]);

  return (
    <>
      {isDropdownOpen && <Overlay isOpen={isDropdownOpen} onClick={closeDropdown} zIndex={52}/>}
      <div className={`dropdown ${isDropdownOpen ? "is-open" : ""}`}>
        <NavbarLinks />
        <Button className="dropdown_close-btn" onClick={closeDropdown}>
          <Image src={crossIcon} alt="cross icon" />
        </Button>
      </div>
    </>
  );
};

export default Dropdown;
