// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Utilitybar from "../../../composites/Utilitybar";
import useToggle from "@/hooks/shared/useToggle.js";

const Header = () => {
  return (
    <div className="header">
      <div className="header_inner">
        <Navbar/>
        <Utilitybar/>
      </div>
    </div>
  );
};

export default Header;
