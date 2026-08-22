// StoreProductControl.jsx
import ProductControl from "../ProductControl";
import "./StoreProductControl.css";
import { Link } from "react-router-dom";

const StoreProductControl = () => {

  return (
    <div className="store-product-control">
      <ProductControl className="store-product-control_deks" />

      <div className="store-product-control_mobile">
        <Link>Filter</Link>
        <Link>Sort by</Link>
      </div>
    </div>
  );
};

export default StoreProductControl;
