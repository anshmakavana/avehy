import "./StoreInner.css";
import StoreProductControl from "../StoreProductControl";
import StoreContent from "../StoreContent";

const StoreInner = () => (
  <div className="store-inner">
    <StoreProductControl />
    <StoreContent />
  </div>
);

export default StoreInner;
