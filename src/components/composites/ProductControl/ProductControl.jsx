// ProductControl.jsx
import ProductFilter from "../ProductFilter";
import ProductsSorter from "../ProductSorter";
import "./ProductControl.css";

const ProductControl = () => {
  return (
    <div className="product-control">
      <div className="product-control_product-sorter">
        <ProductsSorter />
      </div>
      <hr />
      <div className="product-control_product-filter">
        <ProductFilter />
      </div>
      <hr />

    </div>
  );
};

export default ProductControl;
