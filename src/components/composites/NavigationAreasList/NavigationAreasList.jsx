// FilterbarNavigationAreasWrapper.jsx
import Button from "../../primitives/Button";
import "./NavigationAreasList.css";
import { Link } from "react-router-dom";

const NavigationAreasList = ({
  navigationAreasData,
  toCategories,
}) => {
  return (
    <ul className="navigation-areas-list">
      {navigationAreasData.map((each) => (
        <li key={each.id}>
          <Button onClick={() => toCategories(each.label)}>{each.label}</Button>
        </li>
      ))}
    </ul>
  );
};

export default NavigationAreasList;
