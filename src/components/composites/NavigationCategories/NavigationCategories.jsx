// FilterbarNavigationCategories.jsx
import { useState } from "react";
import "./NavigationCategories.css";
import { navigationCategoriesData } from "../../../constants/navigations";
import NavigationCategoriesGroup from "../NavigationCategoriesGroup";
import useNavigationCategories from "../../../hooks/buyer/useNavigationCategories";

const NavigationCategories = () => {
  const {activeListId, handleToggle} = useNavigationCategories()
  return (
    <div className="navigation-categories">
      <h3 className="navigation-categories_title">
        Shop by Categories
      </h3>
      <ul className="navigation-categories_groups">
        {navigationCategoriesData.map((each) => (
          <NavigationCategoriesGroup
            key={each.id}
            columnData={each}
            toggleList={handleToggle}
            isOpen={each.id === activeListId}
          />
        ))}
      </ul>
    
    </div>
  );
};

export default NavigationCategories;
