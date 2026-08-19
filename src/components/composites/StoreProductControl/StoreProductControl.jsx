// StoreProductControl.jsx
import ProductControl from "../ProductControl";
import Button from "../../primitives/Button";
import "./StoreProductControl.css";

const StoreProductControl = () => {
  return (
    <div className="store-product-control">
      <ProductControl className="store-product-control_deks" />

      <div className="store-product-control_mobile">
        <Button>Filter</Button>
        <Button>Sort by</Button>
      </div>
    </div>
  );
};

export default StoreProductControl;
