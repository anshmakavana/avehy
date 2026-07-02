// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Filterbar from "../../../composites/Filterbar";
import useToggle from "@/hooks/shared/useToggle.js";

const Header = ({ openSidebar, openDropdown }) => {

  return (
    <div className="header">
      <Navbar
        openDropdown={openDropdown}
      />
      <Filterbar openSidebar={openSidebar} />
    </div>
  );
};

export default Header;
