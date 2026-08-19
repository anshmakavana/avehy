import "./HeaderInner.css";
import Navbar from "../Navbar";
import Utilitybar from "../Utilitybar";

const HeaderInner = () => {
  return (
    <div className="header-inner">
      <Navbar />
      <Utilitybar />
    </div>
  );
};

export default HeaderInner;
