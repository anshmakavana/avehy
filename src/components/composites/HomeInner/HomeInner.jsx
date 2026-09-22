import "./HomeInner.css";
import DiscoverFeatured from "../DiscoverFeatured";

// Home category pages

// Home discover pages
import DiscoverTrending from "../DiscoverTrending";
import DiscoverHotDeals from "../DiscoverHotDeals";
import DiscoverNewReleases from "../DiscoverNewReleases";
import CategoryPage from "../CategoryPage";

const COMPONENT_MAP = {
  // Home category pages
  "category-page": CategoryPage,

  // Home discover pages
  trending: DiscoverTrending,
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
