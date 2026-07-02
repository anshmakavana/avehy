// NavbarLinks.jsx
import "./NavbarLinks.css";
import { NavLink } from "react-router-dom";

const navbarLinks = [
  {
    id: 1,
    value: "Home",
    path: "/",
  },
  {
    id: 2,
    value: "Store",
    path: "/Store",
  },
  {
    id: 3,
    value: "About",
    path: "/About",
  },
  {
    id: 4,
    value: "Contact",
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
          {each.value}
        </NavLink>
      </li>
    ))}
  </ul>
);

export default NavbarLinks;
