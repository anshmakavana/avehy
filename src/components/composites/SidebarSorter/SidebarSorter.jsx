// SidebarSorter.jsx
import { useState } from "react";
import "./SidebarSorter.css";
import Button from "@/components/primitives/Button";

const sidebarSorterData = [
  {
    id: 1,
    value: "Default",
  },
  {
    id: 2,
    value: "Price",
  },
  {
    id: 3,
    value: "Rating",
  },
  {
    id: 4,
    value: "Discount",
  },
];

const SidebarSorter = () => {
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
    <div className="sidebar-sorter">
      <h4 className="sidebar-sorter_title">Sort by</h4>
      <div className="sidebar-sorter_selection">
        <select value={selected} onChange={handleOnSelect}>
          {sidebarSorterData.map((each) => (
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

export default SidebarSorter;
