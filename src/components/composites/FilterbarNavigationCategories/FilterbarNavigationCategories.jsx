// FilterbarNavigationCategories.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import "./FilterbarNavigationCategories.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { filterbarNavigationCategoriesData } from "../../../constants/navigation";
import FilterbarNavigationCategoriesWrapper from "../FilterbarNavigationCategoriesWrapper";

const FilterbarNavigationCategories = () => {
  const [activeListId, setActiveListId] = useState("seating-sleeping");

  const handleOnToggle = (id) => {
    if (activeListId === id) {
      setActiveListId("");
      return;
    }
    setActiveListId(id);
  };

  return (
    <div className="filterbar-navigation-categories">
      <h3 className="filterbar-navigation-categories_title">
        Shop by Categories
      </h3>

      <ul className="filterbar-navigation-categories_list">
        {filterbarNavigationCategoriesData.map((each) => (
          <FilterbarNavigationCategoriesWrapper
            key={each.id}
            columnData={each}
            toggleList={handleOnToggle}
            isOpen={each.id === activeListId}
          />
        ))}
      </ul>
    </div>
  );
};

export default FilterbarNavigationCategories;
