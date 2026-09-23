import { Link } from "react-router-dom";
import "./FeaturedPage.css";
import Image from "../../primitives/Image";
import redirectIcon from "../../../assets/icons/redirect_icon.svg";
import Carousel1 from "../carousels/Carousel1";
import { featuredCarouselSlides } from "../../../constants/navigations";
import Grid1 from "../grids/Grid1";
import HorScb1 from "../hor_scbs/HorScb1";
import { featuredEcGrid } from "../../../constants/navigations";
import { featuredEcHorScb } from "../../../constants/navigations";

const FeaturedPage = () => {
  return (
    <div className="featured-page">
      <Carousel1 slides={featuredCarouselSlides} />
      <div className="featured-page_ec">
        <div className="featured-page_ec_title">
          <h3>
            Everyone <span>Can</span>
          </h3>
          <p>Sit in comfort and style</p>
        </div>
        <Grid1 gridData={featuredEcGrid} />
        <Link to="/store/" className="featured-page_action">
          Shop Now
          <Image src={redirectIcon} alt="redirect_icon" />
        </Link>
        <HorScb1 horScbData={featuredEcHorScb} />
      </div>
    </div>
  );
};

export default FeaturedPage;
