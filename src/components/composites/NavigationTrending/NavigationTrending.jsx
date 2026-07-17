// SidebarTrending.jsx
import { Link } from "react-router-dom";
import "./NavigationTrending.css";

const navigationTrendingData = [
  {
    id: "hot-deals",
    value: "Hot deals",
    path: "/store/hot-deals",
  },
  {
    id: "new-releases",
    value: "New releases",
    path: "/store/new-release",
  },
];

const NavigationTrending = () => {
  return (
    <div className="navigation-trending">
      <h4 className="navigation-trending_title">Trending</h4>
      <ul className="navigation-trending_list">
        {navigationTrendingData.map((each) => (
          <li key={each.id}>
            <Link to={each.path}>{each.value}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationTrending;
