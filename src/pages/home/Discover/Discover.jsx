import "./Discover.css";
import { useParams } from "react-router-dom";
import DiscoverInner from "../../../components/composites/home/DiscoverInner";

const Discover = () => {
  const { discoverId } = useParams();

  return (
    <div className="discover">
      <DiscoverInner discoverId={discoverId} />
    </div>
  );
};

export default Discover;
