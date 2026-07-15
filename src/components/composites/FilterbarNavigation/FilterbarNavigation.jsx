// FilterbarNavigation.jsx
import "./FilterbarNavigation.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { useUi } from "../../../context/UiContext";

const filterbarNavigationItems = [
  { id: "categories", label: "Categories" },
  { id: "areas", label: "Areas" },
];

const FilterbarNavigation = () => {
  const { setActiveDropdown, setIsDropdownOpen } = useUi();

  const openDropdown = (e) => {
    setActiveDropdown(e.target.id);
    setIsDropdownOpen(true);
  };

  return (
    <ul className="filterbar-navigation">
      {filterbarNavigationItems.map((each) => (
        <li key={each.id}>
          <Button onClick={openDropdown} id={each.id}>
            {each.label}
            <Image src={chevronIcon} />
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default FilterbarNavigation;
