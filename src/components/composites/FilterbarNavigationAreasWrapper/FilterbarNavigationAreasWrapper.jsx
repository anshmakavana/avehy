// FilterbarNavigationAreasWrapper.jsx
import Button from "../../primitives/Button";
import "./FilterbarNavigationAreasWrapper.css";
import { Link } from "react-router-dom";

const FilterbarNavigationAreasWrapper = ({
  filterbarNavigationAreasData,
  toCategories,
}) => {
  return (
    <ul className="filterbar-navigation-areas-wrapper">
      {filterbarNavigationAreasData.map((each) => (
        <li key={each.id}>
          <Button onClick={() => toCategories(each.label)}>{each.label}</Button>
        </li>
      ))}
    </ul>
  );
};

export default FilterbarNavigationAreasWrapper;
