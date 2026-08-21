// FilterbarNavigationCategories.jsx
import { useState } from "react";
import "./NavigationCategories.css";
import { navigationCategoriesData } from "../../../constants/navigations";
import NavigationCategoriesGroup from "../NavigationCategoriesGroup";

const NavigationCategories = () => {
  const [activeListId, setActiveListId] = useState("seating");

  const handleOnToggle = (id) => {
    if (activeListId === id) {
      setActiveListId("");
      return;
    }
    setActiveListId(id);
  };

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
            toggleList={handleOnToggle}
            isOpen={each.id === activeListId}
          />
        ))}
      </ul>
    
    </div>
  );
};

export default NavigationCategories;
