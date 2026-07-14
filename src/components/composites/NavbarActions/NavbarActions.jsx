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
    id: 1,
    alt: "cart",
    src: cartIcon,
    path: "/cart",
  },
  {
    id: 2,
    alt: "profile",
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
    <ul className="navbar-actions">
      {navbarActions.map((each) => (
        <li key={each.id} className="navbar-actions_item">
          <NavLink
            to={each.path}
            className={({ isActive }) => (isActive ? "active" : "")}
            end={each.path === "/"}
          >
            <img src={each.src} alt={each.alt} />
          </NavLink>
        </li>
      ))}
      <li key="menu" className="navbar-actions_item">
        <Button onClick={openDropdown} className="navbar-actions_menu-btn">
          <Image src={menuIcon} alt="menu_icon" />
        </Button>
      </li>
    </ul>
  );
};

export default NavbarActions;
