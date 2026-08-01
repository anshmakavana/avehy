// ProductControl.jsx
import ProductFilter from "../ProductFilter";
import ProductsSorter from "../ProductSorter";
import "./ProductControl.css";

const ProductControl = ({ className }) => {
  return (
    <div className={`product-control ${className}`}>
      <ProductsSorter />
      <hr />
      <ProductFilter />
      <hr />
    </div>
  );
};

export default ProductControl;
