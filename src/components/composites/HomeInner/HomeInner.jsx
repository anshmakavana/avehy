import "./HomeInner.css";
import DiscoverFeatured from "../DiscoverFeatured";
import DiscoverTrending from "../DiscoverTrending";
import DiscoverHotDeals from "../DiscoverHotDeals";
import DiscoverNewReleases from "../DiscoverNewReleases";

const HomeInner = ({ active }) => {
  const activeHome = () => {
    switch (active) {
      case "trending":
        return <DiscoverTrending />;
      case "hot-deals":
        return <DiscoverHotDeals />;
      case "new-releases":
        return <DiscoverNewReleases />;
      default:
        return <DiscoverFeatured />;
    }
    console.log(active);
  };
  return <div className="home-inner">{activeHome()}</div>;
};

export default HomeInner;
