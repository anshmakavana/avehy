// Header.jsx
import "./Header.css";
import Navbar from "@/components/composites/home/Navbar";
import Categorybar from "@/components/composites/home/Categorybar";

const Header = () => {
  return (
    <div className="header">
      <Navbar />
      <Categorybar />
    </div>
  );
};

export default Header;
