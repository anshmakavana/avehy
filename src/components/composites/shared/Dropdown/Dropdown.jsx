// Dropdown.jsx
import "./Dropdown.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
// import NavigationCategories from "../NavigationCategories";
// import NavigationAreas from "../NavigationAreas";
import { useUiContext } from "../../../../context/UiContext";

const Dropdown = () => {
  const { activeDropdown, isDropdownOpen, setIsDropdownOpen } = useUiContext();

  return (
    <div className={`dropdown ${isDropdownOpen ? "is-open" : ""}`}>
      <div className="dropdown_inner">
        {/* {activeDropdown === "categories" && <NavigationCategories />}
        {activeDropdown === "areas" && <NavigationAreas />} */}
      </div>
      <Button
        className="dropdown_close-btn"
        onClick={() => setIsDropdownOpen(false)}
      >
        <Image src={crossIcon} alt="cross icon" />
      </Button>
    </div>
  );
};

export default Dropdown;
