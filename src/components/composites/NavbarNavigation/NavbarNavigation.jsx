import './NavbarNavigation.css'
import NavbarAddress from "../NavbarAddress";
import Searchbar from "../Searchbar";
import NavbarActions from "../NavbarActions";

const NavbarNavigation = () => {
    return (
      <div className="navbar-navigation">
        <NavbarAddress />
        <Searchbar />
        <NavbarActions />
      </div>
    );
}

export default NavbarNavigation