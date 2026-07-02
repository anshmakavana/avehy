// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import NavbarLinks from "../NavbarLinks";
import NavbarActions from "../NavbarActions";
import Dropdown from "../Dropdown";

const Navbar = ({ openDropdown }) => {
  return (
    <div className="navbar">
      <Logo className="logo-sm" />
      <NavbarLinks />
      <NavbarActions openDropdown={openDropdown} />
    </div>
  );
};

export default Navbar;
