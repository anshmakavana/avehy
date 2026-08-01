// SidebarTrending.jsx
import { Link } from "react-router-dom";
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
  {
    id: "sale",
    value: "Sale",
  },
];

const NavigationDiscover = () => {
  return (
    <div className="navigation-discover">
      <h4 className="navigation-discover_title">Discover</h4>
      <ul className="navigation-discover_list">
        {navigationDiscoverData.map((each) => (
          <li key={each.id}>
            <Link to={`store/${each.id}`}>{each.value}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationDiscover;
