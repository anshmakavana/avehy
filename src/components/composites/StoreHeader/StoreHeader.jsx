import "./StoreHeader.css";
import Navbar from "../Navbar";
import StoreProductControlMob from "../StoreProductControlMob";

const StoreHeader = () => {
  return (
    <div className="store-header">
      <Navbar />
      <StoreProductControlMob />
    </div>
  );
};

export default StoreHeader;
