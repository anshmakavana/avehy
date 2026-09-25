import "./StoreInner.css";
import Navbar from "../Navbar";
import StoreProductControl from "../StoreProductControl";
import StoreContent from "../StoreContent";
import { ProductControlProvider } from "../../../context/ProductControlContext";

const StoreInner = () => (
  <ProductControlProvider>
    <div className="store-inner">
      <div className="store-inner_header">
        
        <Navbar />

      </div>
      {/* <StoreProductControl /> */}
      <StoreContent />
    </div>
  </ProductControlProvider>
);

export default StoreInner;
