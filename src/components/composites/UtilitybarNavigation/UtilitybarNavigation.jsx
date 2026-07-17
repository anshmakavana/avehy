// FilterbarNavigation.jsx
import "./UtilitybarNavigation.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { useUi } from "../../../context/UiContext";

const utilitybarNavigationItems = [
  { id: "categories", label: "Categories" },
  { id: "areas", label: "Areas" },
];

const UtilitybarNavigation = () => {
  const { setActiveDropdown, setIsDropdownOpen } = useUi();

  const openDropdown = (id) => {
    setActiveDropdown(id);
    setIsDropdownOpen(true);
  };

  return (
    <ul className="utilitybar-navigation">
      {utilitybarNavigationItems.map((each) => (
        <li key={each.id}>
          <Button onClick={() => openDropdown(each.id)}>
            {each.label}
            <Image src={chevronIcon} />
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default UtilitybarNavigation;
