import "./DiscoverFeatured.css";
import Carousel from "../Carousel";
import { featuredCarouselSlides } from "../../../constants/navigations";

const DiscoverFeatured = () => {
  return (
    <div className="discover-featured">
      <Carousel slides={featuredCarouselSlides} />
    </div>
  );
};

export default DiscoverFeatured;
