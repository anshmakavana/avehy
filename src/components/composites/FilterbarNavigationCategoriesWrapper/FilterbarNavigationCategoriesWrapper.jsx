// FilterbarNavigationCategoriesWrapper.jsx
import "./FilterbarNavigationCategoriesWrapper.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import InputGroup from "../InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { Link } from "react-router-dom";
import caretRightIcon from "@/assets/icons/caret_right.svg";

const FilterbarNavigationCategoriesWrapper = ({
  columnData,
  toggleList,
  isOpen,
}) => {
  const handleOnClick = () => {
    const { id } = columnData;
    toggleList(id);
  };

  return (
    <li className="filterbar-navigation-categories-wrapper">
      <Button
        className={`filterbar-navigation-categories-wrapper_label ${isOpen ? "is-open" : ""}`}
        onClick={handleOnClick}
      >
        {columnData.label}
        <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
      </Button>
      <div
        className={`filterbar-navigation-categories-wrapper_buffer ${isOpen ? "is-open" : ""}`}
      ></div>
      <ul
        className={`filterbar-navigation-categories-wrapper_list ${isOpen ? "is-open" : ""}`}
      >
        {columnData.subCategories.map((each) => (
          <li key={each.id}>
            <Link to={`/store/categories/${each.id}`}>{each.label}</Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default FilterbarNavigationCategoriesWrapper;
