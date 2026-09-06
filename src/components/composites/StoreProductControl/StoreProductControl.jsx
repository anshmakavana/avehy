// StoreProductControl.jsx
import ProductControl from "../ProductControl";
import "./StoreProductControl.css";
import Drawer from "../Drawer/Drawer";
import Button from "../../primitives/Button";
import useDrawer from "../../../hooks/shared/useDrawer";
import ProductFilter from "../ProductFilter";
import ProductsSorter from "../ProductSorter";
import Popup from "../Popup/Popup";

const StoreProductControl = () => {
  const [isProductFilterOpen, openProductFilter, closeProductFilter] =
    useDrawer();
  const [isProductSorterOpen, openProductSorter, closeProductSorter] =
    useDrawer();

  return (
    <div className="store-product-control">
      <ProductControl className="store-product-control_deks" />

      <div className="store-product-control_mobile">
        <Button
          className="store-product-control_mobile_btn"
          onClick={openProductFilter}
        >
          Filter
        </Button>
        <Button
          className="store-product-control_mobile_btn"
          onClick={openProductSorter}
        >
          Sort by
        </Button>
        <Drawer isOpen={isProductFilterOpen} closeDrawer={closeProductFilter}>
          <ProductFilter />
        </Drawer>
      </div>
    </div>
  );
};

export default StoreProductControl;
