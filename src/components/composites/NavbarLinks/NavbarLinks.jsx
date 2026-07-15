// NavbarLinks.jsx
import "./NavbarLinks.css";
import { NavLink } from "react-router-dom";

const navbarLinks = [
  {
    id: 1,
    label: "Home",
    path: "/",
  },
  {
    id: 2,
    label: "Store",
    path: "/Store",
  },
  {
    id: 3,
    label: "About",
    path: "/About",
  },
  {
    id: 4,
    label: "Contact",
    path: "/Contact",
  },
];

const NavbarLinks = () => (
  <ul className="navbar-links">
    {navbarLinks.map((each) => (
      <li key={each.id} className="navbar-links_item">
        <NavLink
          to={each.path}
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
