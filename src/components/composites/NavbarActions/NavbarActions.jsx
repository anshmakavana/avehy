// NavbarActions.jsx
import "./NavbarActions.css";
import cartIcon from "@/assets/icons/cart_icon.svg";
import profileIcon from "@/assets/icons/profile_icon.svg";
import menuIcon from "@/assets/icons/menu_icon.svg";
import Button from "../../primitives/Button/Button";
import Image from "../../primitives/Image";
import { NavLink } from "react-router-dom";
import { useUi } from "../../../context/UiContext";

const navbarActions = [
  {
    id: "cart",
    src: cartIcon,
    path: "/cart",
  },
  {
    id: "user",
    src: profileIcon,
    path: "/profile",
  },
];

const NavbarActions = () => {
  const { setActiveDropdown, setIsDropdownOpen } = useUi();

  const openDropdown = () => {
    setActiveDropdown("mobile-nav");
    setIsDropdownOpen(true);
  };

  return (
    <div className="navbar-actions">
      <ul className="navbar-actions_list">
        {navbarActions.map((each) => (
          <li key={each.id}>
            <NavLink
              to={each.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              end={each.path === "/"}
            >
              <img src={each.src} alt={each.id} />
            </NavLink>
          </li>
        ))}
      </ul>
      <Button onClick={openDropdown} className="navbar-actions_menu-btn">
        <Image src={menuIcon} alt="menu_icon" />
      </Button>
    </div>
  );
};

export default NavbarActions;
