// StoreProductControl.jsx
import ProductControl from "../ProductControl";
import Button from "../../primitives/Button";
import "./StoreProductControl.css";
import { useUi } from "../../../context/UiContext";

const StoreProductControl = () => {
  const { setActiveSidebar, setIsSidebarOpen } = useUi();
  const openSidebar = () => {
    setActiveSidebar("product-control");
    setIsSidebarOpen(true);
  };
  return (
    <div className="store-product-control">
      <ProductControl className="store-product-control_deks" />

      <div className="store-product-control_mobile">
        <Button onClick={openSidebar}>Filters</Button>
        <p>1500 Results</p>
      </div>
    </div>
  );
};

export default StoreProductControl;
