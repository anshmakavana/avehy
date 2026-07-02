// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Filterbar from "../../../composites/Filterbar";
import useToggle from "@/hooks/shared/useToggle.js";
import Dropdown from "../../../composites/Dropdown";

const Header = ({ openSidebar }) => {
  const {
    value: isDropdownOpen,
    toggle: toggleDropdown,
    setTrue: openDropdown,
    setFalse: closeDropdown,
  } = useToggle();

  return (
    <div className="header">
      <Dropdown
        isDropdownOpen={isDropdownOpen}
        closeDropdown={closeDropdown}
      />
      <Navbar
        openDropdown={openDropdown}
      />
      <Filterbar openSidebar={openSidebar} />
    </div>
  );
};

export default Header;
