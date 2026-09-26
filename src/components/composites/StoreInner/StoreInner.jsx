import "./StoreInner.css";
import Navbar from "../Navbar";
import StoreProductControl from "../StoreProductControlDesk";
import StoreHeader from "../StoreHeader/StoreHeader";
import StoreContent from "../StoreContent";
import { ProductControlProvider } from "../../../context/ProductControlContext";

const StoreInner = () => (
  <ProductControlProvider>
    <div className="store-inner">
      <StoreHeader />
      <div className="store-inner_main">
        <StoreProductControl />
        <StoreContent />
      </div>
    </div>
  </ProductControlProvider>
);

export default StoreInner;
