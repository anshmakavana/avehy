// SidebarTrending.jsx
import { Link } from "react-router-dom";
import "./SidebarTrending.css";

const sidebarTrendingData = [
  {
    id: "hotDeals",
    value: "Hot deals",
    path: "/store",
  },
  {
    id: "newReleases",
    value: "New releases",
    path: "/store",
  },
];

const SidebarTrending = () => {
  return (
    <div className="sidebar-trending">
      <h4 className="sidebar-trending_heading">Trending</h4>
      <ul className="sidebar-trending_list">
        {sidebarTrendingData.map((each) => (
          <li key={each.id}>
            <Link to={each.path}>{each.value}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarTrending;
