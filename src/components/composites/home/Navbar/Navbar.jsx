// Navbar.jsx
import { Link } from "react-router-dom";
import Logo from "../../shared/Logo";
import NavbarAddress from "@/components/composites/shared/NavbarAddress";
import NavbarActions from "@/components/composites/shared/NavbarActions";

const Navbar = () => {
  return (
    <div className="max-w-5xl flex items-center gap-4 m-auto pt-2 px-4">
      <Link to="/" className="shrink-0 flex items-center mr-auto">
        <Logo className="logo-lg" alt="logo_black" />
      </Link>
      <NavbarAddress />
      <NavbarActions />
    </div>
  );
};

export default Navbar;
