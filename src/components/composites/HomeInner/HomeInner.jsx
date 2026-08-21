import "./HomeInner.css";
import DiscoverFeatured from "../DiscoverFeatured";
import DiscoverTrending from "../DiscoverTrending";
import DiscoverHotDeals from "../DiscoverHotDeals";
import DiscoverNewReleases from "../DiscoverNewReleases";

const COMPONENT_MAP = {
  "trending": DiscoverTrending,
  "hot-deals": DiscoverHotDeals,
  "new-releases": DiscoverNewReleases,
};

const HomeInner = ({ active }) => {
  const Component = COMPONENT_MAP[active] || DiscoverFeatured;
  return (
    <div className="home-inner">
      <Component />
    </div>
  );
};

export default HomeInner;
