import "./StoreInner.css";
import StoreProductControl from "../StoreProductControl";
import StoreContent from "../StoreContent";
import Navbar from "../Navbar";

const StoreInner = () => (
  <div className="store-inner">
    <StoreProductControl />
    <StoreContent />
  </div>
);

export default StoreInner;
