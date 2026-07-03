// NavbarActions.jsx
import "./NavbarActions.css";
import cartIcon from "@/assets/icons/cart_icon.svg";
import profileIcon from "@/assets/icons/profile_icon.svg";
import menuIcon from "@/assets/icons/menu_icon.svg";
import Button from "../../primitives/Button/Button";
import { NavLink } from "react-router-dom";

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

const NavbarActions = ({
  isDropdownOpen,
  toggleDropdown,
  openDropdown,
  closeDropdown,
}) => (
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
      <Button onClick={openDropdown}>
        <img src={menuIcon} alt="menu icon" />
      </Button>
    </li>
  </ul>
);

export default NavbarActions;
