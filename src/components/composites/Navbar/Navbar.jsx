// Navbar.jsx
import "./Navbar.css";
import Logo from "../Logo";
import NavbarAddress from "../../../../../../weboster/my-app/src/components/composites/NavbarAddress";
import NavbarActions from "../NavbarActions";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar_logo">
        <Logo className="logo-lg" alt="logo_black" />
      </div>
      <NavbarAddress />
      <NavbarActions />
    </div>
  );
};

export default Navbar;
