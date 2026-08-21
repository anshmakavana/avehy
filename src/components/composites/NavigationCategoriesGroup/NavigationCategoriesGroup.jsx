// NavigationCategoriesGroup.jsx
import "./NavigationCategoriesGroup.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { Link } from "react-router-dom";

const NavigationCategoriesGroup = ({ columnData, toggleList, isOpen }) => {
  const handleOnClick = () => {
    const { id } = columnData;
    toggleList(id);
  };

  return (
    <li className="navigation-categories-group">
      <Button
        className="navigation-categories-group_title"
        onClick={handleOnClick}
      >
        {columnData.label}
        <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
      </Button>
      <ul
        className={`navigation-categories-group_links ${isOpen ? "is-open" : ""}`}
      >
        {columnData.subCategories.map((each) => (
          <li key={each.id}>
            <Link to={`/categories/${each.id}`}>{each.label}</Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default NavigationCategoriesGroup;
