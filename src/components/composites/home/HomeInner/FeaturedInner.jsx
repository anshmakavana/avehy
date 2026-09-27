import "./FeaturedInner.css";
import { Link } from "react-router-dom";
import Image from "@/components/primitives/Image";
import redirectIcon from "@/assets/icons/redirect_icon.svg";
import Carousel1 from "@/components/composites/carousels/Carousel1";
import Grid1 from "@/components/composites/grids/Grid1";
import HorScb1 from "@/components/composites/hor_scbs/HorScb1";
import { featuredCarouselSlides } from "@/constants/navigations";
import { featuredEcGrid } from "@/constants/navigations";
import { featuredEcHorScb } from "@/constants/navigations";

const FeaturedInner = () => {
  return (
    <div className="featured-inner">
      <Carousel1 slides={featuredCarouselSlides} />
      <div className="featured-inner_ec">
        <div className="featured-inner_ec_title">
          <h3>
            Everyone <span>Can</span>
          </h3>
          <p>Sit in comfort and style</p>
        </div>
        <Grid1 gridData={featuredEcGrid} />
        <Link to="/store/" className="featured-inner_action">
          Shop Now
          <Image src={redirectIcon} alt="redirect_icon" />
        </Link>
        <HorScb1 horScbData={featuredEcHorScb} />
      </div>
    </div>
  );
};

export default FeaturedInner;
