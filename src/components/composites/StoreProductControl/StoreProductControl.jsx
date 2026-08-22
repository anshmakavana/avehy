// StoreProductControl.jsx
import ProductControl from "../ProductControl";
import "./StoreProductControl.css";
import { Link } from "react-router-dom";
import Drawer from "../Drawer/Drawer";
import ProductFilter from "../ProductFilter";

const StoreProductControl = () => {
  return (
    <div className="store-product-control">
      <ProductControl className="store-product-control_deks" />

      <div className="store-product-control_mobile">
        <Link>Filter & Sort</Link>
        <Drawer children={<ProductControl />} />
      </div>
    </div>
  );
};

export default StoreProductControl;
