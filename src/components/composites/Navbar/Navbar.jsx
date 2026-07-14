// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import NavbarLinks from "../NavbarLinks";
import NavbarActions from "../NavbarActions";
import Dropdown from "../Dropdown";

const Navbar = () => {
  return (
    <div className="navbar">
      <Logo className="logo-sm" alt='logo_dark' />
      <NavbarLinks />
      <NavbarActions/>
    </div>
  );
};

export default Navbar;
