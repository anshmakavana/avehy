import "./Home.css";
import HomeInner from "../../../components/composites/HomeInner";
import { useParams } from "react-router-dom";

const Home = () => {
  const { discoverId } = useParams();

  return (
    <div className="home">
      <HomeInner active={discoverId} />
    </div>
  );
};

export default Home;
