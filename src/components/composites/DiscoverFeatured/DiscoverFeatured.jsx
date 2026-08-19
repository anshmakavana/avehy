import "./DiscoverFeatured.css";
import Carousel from "../Carousel";

const DiscoverFeatured = () => {
  const customSlides = [
    <img src="https://placehold.co/600x400" alt="Slide 1" />,
    <img src="https://placehold.co/600x400" alt="Slide 2" />,
    <img src="https://placehold.co/600x400" alt="Slide 3" />,
    <img src="https://placehold.co/600x400" alt="Slide 4" />,
  ];

  return (
    <div className="discover-featured">
      <Carousel slides={customSlides} />
    </div>
  );
};

export default DiscoverFeatured;
