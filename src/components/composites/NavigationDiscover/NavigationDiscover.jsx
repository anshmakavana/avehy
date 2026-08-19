// SidebarTrending.jsx
import { NavLink } from "react-router-dom";
import "./NavigationDiscover.css";

const navigationDiscoverData = [
  {
    id: "trending",
    value: "Trending",
  },
  {
    id: "hot-deals",
    value: "Hot deals",
  },
  {
    id: "new-releases",
    value: "New releases",
  },
];

const NavigationDiscover = () => {
  return (
    <div className="navigation-discover">
      <h4 className="navigation-discover_title">Discover</h4>
      <ul className="navigation-discover_list">
        {navigationDiscoverData.map((each) => (
          <li key={each.id}>
            <NavLink
              to={`/discover/${each.id}`}
              className={({ isActive }) => (isActive ? "is-active" : "")}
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
