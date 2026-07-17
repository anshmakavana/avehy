// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import NavbarLinks from "../NavbarLinks";
import NavbarActions from "../NavbarActions";
import Dropdown from "../Dropdown";

const Navbar = () => {
  return (
    <div className="navbar">
      <Logo className="logo-lg" alt='logo_black' />
      <NavbarLinks />
      <NavbarActions/>
    </div>
  );
};

export default Navbar;
