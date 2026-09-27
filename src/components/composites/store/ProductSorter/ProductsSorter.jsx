// ProductsSorter.jsx
import useProductSorter from "../../../../hooks/buyer/useProductSorter";
import "./ProductsSorter.css";
import Button from "@/components/primitives/Button";
import { useProductControlContext } from "../../../../context/ProductControlContext";

const productsSorterData = [
  {
    id: "default",
    value: "Default",
  },
  {
    id: "price",
    value: "Price",
  },
  {
    id: "rating",
    value: "Rating",
  },
  {
    id: "discount",
    value: "Discount",
  },
];

const ProductsSorter = () => {
  const { sortBy, sortByOrder, handleSortBy, handleSortByOrder } =
    useProductControlContext();

  return (
    <div className="products-sorter">
      <h4 className="products-sorter_title">Sort by</h4>
      <div className="products-sorter_selection">
        <select value={sortBy} onChange={handleSortBy}>
          {productsSorterData.map((each) => (
            <option key={each.id} value={each.value}>
              {each.value}
            </option>
          ))}
        </select>
        <Button disabled={sortBy === "Default"} onClick={handleSortByOrder}>
          {sortByOrder === "asc"
            ? "Asc"
            : sortByOrder === "desc"
              ? "Desc"
              : "---"}
        </Button>
      </div>
    </div>
  );
};

export default ProductsSorter;
