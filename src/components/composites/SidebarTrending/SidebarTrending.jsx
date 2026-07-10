// SidebarTrending.jsx
import "./SidebarTrending.css";

const sidebarTrendingData = [
  {
    id: "hotDeals",
    value: "Hot deals",
  },
  {
    id: "newReleases",
    value: "New releases",
  },
];

const SidebarTrending = () => {
  return (
    <div className="sidebar-trending">
      <h4 className="sidebar-trending_heading">Trending</h4>
      <ul className="sidebar-trending_list">
        {sidebarTrendingData.map((each) => (
          <li key={each.id}>
            <a href="#">{each.value}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarTrending;
