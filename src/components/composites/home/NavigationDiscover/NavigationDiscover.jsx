// SidebarTrending.jsx (NavigationDiscover.jsx)
import { NavLink } from "react-router-dom";
import { navigationDiscoverData } from "@/constants/navigations";

const NavigationDiscover = () => {
  return (
    <div className="pt-4">
      <h4 className="font-bold pb-2 pl-4">Discover</h4>
      <ul className="flex flex-col gap-0.5 pb-2">
        {navigationDiscoverData.map((each) => (
          <li key={each.id} className="flex">
            <NavLink
              to={`/discover/${each.id}`}
              className={({ isActive }) =>
                `grow py-2 pl-4 ${
                  isActive ? "bg-secondary font-medium" : "hover:bg-secondary"
                }`
              }
            >
              {each.value}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationDiscover;
