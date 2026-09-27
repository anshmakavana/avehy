// NavbarActions.jsx
import "./NavbarActions.css";
import { Link } from "react-router-dom";
import { navbarActions } from "../../../../constants/navigations";
import Image from "../../../primitives/Image";

const NavbarActions = () => {
  return (
    <div className="navbar-actions">
      <ul className="navbar-actions_list">
        {navbarActions.map((each) => (
          <li key={each.id}>
            <Link to={`/${each.id}`}>
              <Image src={each.src} alt={each.id} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavbarActions;
