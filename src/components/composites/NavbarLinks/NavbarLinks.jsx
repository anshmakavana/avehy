// NavbarLinks.jsx
import "./NavbarLinks.css";
import { NavLink } from "react-router-dom";

const navbarLinks = [
  {
    id: 'home',
    label: "Home",
  },
  {
    id: 'store',
    label: "Store",
  },
  {
    id: 'about',
    label: "About",
  },
  {
    id: 'contact',
    label: "Contact",
  },
];

const NavbarLinks = () => (
  <ul className="navbar-links">
    {navbarLinks.map((each) => (
      <li key={each.id} className="navbar-links_item">
        <NavLink
          to={each.id}
          className={({ isActive }) => (isActive ? "active" : "")}
          end={each.path === "/"}
        >
          {each.label}
        </NavLink>
      </li>
    ))}
  </ul>
);

export default NavbarLinks;
