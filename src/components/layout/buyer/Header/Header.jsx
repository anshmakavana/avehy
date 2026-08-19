// Header.jsx
import "./Header.css";
import Navbar from "../../../composites/Navbar";
import Utilitybar from "../../../composites/Utilitybar";
import HeaderInner from "../../../composites/HeaderInner";
import useToggle from "@/hooks/shared/useToggle.js";

const Header = () => {
  return (
    <div className="header">
      <HeaderInner />
    </div>
  );
};

export default Header;
