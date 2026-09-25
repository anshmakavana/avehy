// Navbar.jsx
import "./Navbar.css";
import { Link } from "react-router-dom";
import Logo from "../Logo";
import NavbarAddress from "../NavbarAddress";
import Searchbar from "../Searchbar";
import NavbarActions from "../NavbarActions";

const Navbar = () => {
  return (
    <div className="navbar">
      <Link to="/" className="navbar_logo">
        <Logo className="logo-lg" alt="logo_black" />
      </Link>
      <NavbarAddress />
      <Searchbar />
      <NavbarActions />
    </div>
  );
};

export default Navbar;
