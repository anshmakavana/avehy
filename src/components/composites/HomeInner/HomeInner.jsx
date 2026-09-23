import "./HomeInner.css";
import FeaturedPage from "../FeaturedPage";

// import DiscoverTrending from "../DiscoverTrending";
// import DiscoverHotDeals from "../DiscoverHotDeals";
// import DiscoverNewReleases from "../DiscoverNewReleases";

// const COMPONENT_MAP = {
//   trending: DiscoverTrending,
//   "hot-deals": DiscoverHotDeals,
//   "new-releases": DiscoverNewReleases,
// };

const HomeInner = () => {
  // const Component = COMPONENT_MAP[active] || DiscoverFeatured;
  return (
    <div className="home-inner">
      <FeaturedPage />
    </div>
  );
};

export default HomeInner;
