// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Filterbar from "../../../composites/Filterbar";
import useToggle from "@/hooks/shared/useToggle.js";

const Header = () => {
  return (
    <div className="header">
      <Navbar/>
      <Filterbar/>
    </div>
  );
};

export default Header;
