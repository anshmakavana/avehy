// NavbarActions.jsx
import "./NavbarActions.css";
import cartIcon from "@/assets/icons/cart_icon.svg";
import profileIcon from "@/assets/icons/profile_icon.svg";
import menuIcon from "@/assets/icons/menu_icon.svg";
import wishIcon from "@/assets/icons/heart_icon.svg";
import Button from "../../primitives/Button/Button";
import Image from "../../primitives/Image";
import { Link } from "react-router-dom";

const navbarActions = [
  {
    id: "wishlist",
    src: wishIcon,
  },
  {
    id: "cart",
    src: cartIcon,
  },
  {
    id: "profile",
    src: profileIcon,
  },
];

const NavbarActions = () => {
  return (
    <div className="navbar-actions">
      <ul className="navbar-actions_list">
        {navbarActions.map((each) => (
          <li key={each.id}>
            <Link to={`/${each.id}`}>
              <img src={each.src} alt={each.id} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavbarActions;
