import "./Home.css";
import HomeInner from "../../../components/composites/HomeInner";
import { useParams } from "react-router-dom";

const Home = () => {
  const { activeHomeId } = useParams();

  return (
    <div className="home">
      <HomeInner active={activeHomeId} />
    </div>
  );
};

export default Home;
