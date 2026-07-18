// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import NavbarLinks from "../NavbarLinks";
import NavbarActions from "../NavbarActions";
import Dropdown from "../Dropdown";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar_logo">
        <Logo className="logo-lg" alt="logo_black" />
      </div>
      <div className="navbar_links">
        <NavbarLinks />
      </div>
      <div className="navbar_action">
        <NavbarActions />
      </div>
    </div>
  );
};

export default Navbar;
