// SidebarFilter.jsx
import { useState } from "react";
import "./SidebarFilter.css";
import Button from "@/components/primitives/Button";
import SidebarFilterWrapper from "../SidebarFilterWrapper";

const sidebarFilterData = [
  {
    id: "areas",
    label: "Shop by area",
    value: [
      { id: 1, value: "Bedroom" },
      { id: 2, value: "Kitchen" },
      { id: 3, value: "Office" },
      { id: 4, value: "Garage" },
      { id: 5, value: "Living Room" },
      { id: 6, value: "Dining Room" },
      { id: 7, value: "Balcony & Outdoor" },
      { id: 8, value: "Kids Room" },
      { id: 9, value: "Entryway" },
      { id: 10, value: "Bar & Lounge" },
      { id: 11, value: "Bathroom" },
      { id: 12, value: "Guest Room" },
      { id: 13, value: "Gaming Setup" },
      { id: 14, value: "Store Room" },
    ],
  },
  {
    id: "categories",
    label: "Shop by category",
    value: [
      { id: 1, value: "Bed" },
      { id: 2, value: "Table" },
      { id: 3, value: "Sofa" },
      { id: 4, value: "Wardrobe" },
      { id: 5, value: "Chair" },
    ],
  },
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
  {
    id: "discounts",
    label: "Discount",
    value: [
      { id: 1, value: "0% - 24%" },
      { id: 2, value: "25% - 49%" },
      { id: 3, value: "50% - 74%" },
    ],
  },
];

const SidebarFilter = () => {
  const [openedFilterId, setOpenedFilterId] = useState("areas");
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleOnToggle = (id) => {
    if (id === openedFilterId) {
      setOpenedFilterId("");
      return;
    }
    setOpenedFilterId(id);
  };

  const handleOnReset = () => {
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <div className="sidebar-filter">
      <div className="sidebar-filter_header">
        <h4 className="sidebar-filter_header_title">Filter products</h4>
        <Button
          children="Reset"
          className="sidebar-filter_header_clear-btn"
          onClick={handleOnReset}
        />
      </div>
      <ul className="sidebar-filter_list">
        {sidebarFilterData.map((each) => (
          <SidebarFilterWrapper
            key={each.id}
            columnData={each}
            toggleFilter={handleOnToggle}
            isOpen={each.id === openedFilterId}
            resetTrigger={resetTrigger}
          />
        ))}
      </ul>
    </div>
  );
};

export default SidebarFilter;
