// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import { Link } from "react-router-dom";
import NavbarNavigation from "../NavbarNavigation";

const Navbar = () => {
  return (
    <div className="navbar">
      <Link to="/" className="navbar_logo">
        <Logo className="logo-lg" alt="logo_black" />
      </Link>
      
      <NavbarNavigation/>
    </div>
  );
};

export default Navbar;
