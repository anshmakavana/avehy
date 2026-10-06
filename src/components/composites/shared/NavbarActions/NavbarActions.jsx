// NavbarActions.jsx
import { Link } from "react-router-dom";
import { navbarActions } from "../../../../constants/navigations";
import Image from "../../../primitives/Image";

const NavbarActions = () => {
  return (
    <div className="flex-[0_0_auto] flex items-center gap-4">
      <ul className="flex items-center gap-4">
        {navbarActions.map((each) => (
          <li key={each.id}>
            <Link
              to={`/${each.id}`}
              className="flex p-1 rounded-sm bg-transparent border border-solid border-transparent hover:bg-secondary hover:border-border"
            >
              <Image src={each.src} alt={each.id} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavbarActions;
