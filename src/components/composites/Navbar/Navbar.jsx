// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import { Link } from "react-router-dom";
import NavbarAddress from "../../../../../../weboster/my-app/src/components/composites/NavbarAddress";
import NavbarActions from "../NavbarActions";

const Navbar = () => {
  return (
    <div className="navbar">
      <Link to='/' className="navbar_logo">
        <Logo className="logo-lg" alt="logo_black" />
      </Link>
      <NavbarAddress />
      <NavbarActions />
    </div>
  );
};

export default Navbar;
