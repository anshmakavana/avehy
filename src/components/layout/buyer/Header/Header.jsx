// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Filterbar from "../../../composites/Filterbar";
import useToggle from "@/hooks/shared/useToggle.js";

const Header = () => {
  return (
    <div className="header">
      <div className="header_inner">
        <Navbar/>
        <Filterbar/>
      </div>
    </div>
  );
};

export default Header;
