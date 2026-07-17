// ProductsSorter.jsx
import { useState } from "react";
import "./ProductsSorter.css";
import Button from "@/components/primitives/Button";

const productsSorterData = [
  {
    id: 'default',
    value: "Default",
  },
  {
    id: 'price',
    value: "Price",
  },
  {
    id: 'rating',
    value: "Rating",
  },
  {
    id: 'discount',
    value: "Discount",
  },
];

const ProductsSorter = () => {
  const [selected, setSelected] = useState("Default");
  const [sortOrder, setSortOrder] = useState("---");

  const handleOnSelect = (e) => {
    const selectedValue = e.target.value;
    setSelected(selectedValue);
    setSortOrder(selectedValue !== "Default" ? "asc" : "---");
  };

  const handleSortOrder = () => {
    setSortOrder((prev) => {
      if (prev === "---") return prev;
      return prev === "asc" ? "desc" : "asc";
    });
  };

  return (
    <div className="products-sorter">
      <h4 className="products-sorter_title">Sort by</h4>
      <div className="products-sorter_selection">
        <select value={selected} onChange={handleOnSelect}>
          {productsSorterData.map((each) => (
            <option key={each.id} value={each.value}>
              {each.value}
            </option>
          ))}
        </select>
        <Button disabled={selected === "Default"} onClick={handleSortOrder}>
          {sortOrder === "asc" ? "Asc" : sortOrder === "desc" ? "Desc" : "---"}
        </Button>
      </div>
    </div>
  );
};

export default ProductsSorter;
