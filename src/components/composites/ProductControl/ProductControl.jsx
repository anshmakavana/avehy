// ProductControl.jsx
import "./ProductControl.css";
import ProductFilter from "../ProductFilter";
import ProductsSorter from "../ProductSorter";
import { useProductControlContext } from "../../../context/ProductControlContext";

const ProductControl = ({ className }) => {
  const {
    // Product filter
    activeGroup,
    activeFilters,
    handleToggle,
    handleReset,
    handleChange,

    // Product sorter
    sortBy,
    sortByOrder,
    handleSortBy,
    handleSortByOrder,
  } = useProductControlContext();

  return (
    <div className={`product-control ${className}`}>
      <ProductsSorter
        sortBy={sortBy}
        sortByOrder={sortByOrder}
        handleSortBy={handleSortBy}
        handleSortByOrder={handleSortByOrder}
      />
      <hr />
      <ProductFilter
        activeGroup={activeGroup}
        activeFilters={activeFilters}
        handleToggle={handleToggle}
        handleReset={handleReset}
        handleChange={handleChange}
      />
      <hr />
    </div>
  );
};

export default ProductControl;
