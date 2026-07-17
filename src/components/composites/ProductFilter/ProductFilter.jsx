// FilterOptions.jsx
import { useState } from "react";
import "./ProductFilter.css";
import Button from "@/components/primitives/Button";
import ProductFilterGroup from "../ProductFilterGroup";

const productFilterData = [
  {
    id: "prices",
    label: "Set price range",
    value: [
      { id: 1, value: "0 - 499" },
      { id: 2, value: "500 - 999" },
      { id: 3, value: "1000 - 1999" },
      { id: 4, value: "2000 - 3999" },
      { id: 5, value: "Above 4000" },
    ],
  },
  {
    id: "colors",
    label: "Filter by color",
    value: [
      { id: 1, value: "Red" },
      { id: 2, value: "Blue" },
      { id: 3, value: "Green" },
      { id: 4, value: "Yellow" },
      { id: 5, value: "Black" },
    ],
  },
  {
    id: "materials",
    label: "Filter by material",
    value: [
      { id: 1, value: "Wood" },
      { id: 2, value: "Iron" },
      { id: 3, value: "Steel" },
      { id: 4, value: "Fiber" },
      { id: 5, value: "Stone" },
    ],
  },
  {
    id: "brands",
    label: "Filter by brand",
    value: [
      { id: 1, value: "Guru" },
      { id: 2, value: "CMND" },
      { id: 3, value: "Bhole" },
      { id: 4, value: "Vsnu" },
      { id: 5, value: "Lxmi" },
    ],
  },
];

const ProductFilter = () => {
  const [activeFilter, setActiveFilter] = useState("prices");
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleOnToggle = (id) => {
    if (id === activeFilter) {
      setActiveFilter("");
      return;
    }
    setActiveFilter(id);
  };

  const handleOnReset = () => {
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <div className="product-filter">
      <div className="product-filter_header">
        <h4 className="product-filter_header_title">Filter products</h4>
        <Button
          className="product-filter_header_clear-btn"
          onClick={handleOnReset}
        >
          Reset
        </Button>
      </div>
      
      <ul className="product-filter_groups">
        {productFilterData.map((each) => (
          <ProductFilterGroup
            key={each.id}
            columnData={each}
            toggleFilter={handleOnToggle}
            isOpen={each.id === activeFilter}
            resetTrigger={resetTrigger}
          />
        ))}
      </ul>
    </div>
  );
};

export default ProductFilter;
