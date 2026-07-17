import StoreContent from "../../../components/composites/StoreContent";
import StoreProductControl from "../../../components/composites/StoreProductControl";
import "./Store.css";
import { Outlet } from "react-router-dom";

const Store = () => (
  <div className="store">
    <div className="store_inner">
      <div className="store_inner_product-control">
        <StoreProductControl />
      </div>
      <div className="store_inner_content">
        <StoreContent />
      </div>
    </div>
  </div>
);

export default Store;
