import "./HeaderInner.css";
import Navbar from "../Navbar";
import Categorybar from "../Categorybar";

const HeaderInner = () => {
  return (
    <div className="header-inner">
      <Navbar />
      <Categorybar />
    </div>
  );
};

export default HeaderInner;
