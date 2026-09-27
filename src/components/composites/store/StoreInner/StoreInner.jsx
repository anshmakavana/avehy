import "./StoreInner.css";
import StoreProductControl from "../StoreProductControlDesk";
import StoreContent from "../StoreContent";
import { ProductControlProvider } from "../../../../context/ProductControlContext";

const StoreInner = () => (
  <ProductControlProvider>
    <div className="store-inner">
      <StoreProductControl />
      <StoreContent />
    </div>
  </ProductControlProvider>
);

export default StoreInner;
