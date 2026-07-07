// SidebarFiltersWrapper.jsx
import "./SidebarFiltersWrapper.css";
import Button from "../../primitives/Button/Button";
import useToggle from "@/hooks/shared/useToggle";

const SidebarFiltersWrapper = ({ columnData }) => {
  const { value: isOpen, toggle, setTrue: open, setFalse: close } = useToggle();

  return (
    <div className="sidebar-filters-wrapper">
      <Button className="sidebar-filters-wrapper_btn" onClick={toggle}>
        {columnData.label}
      </Button>
      <ul className={`sidebar-filters-wrapper_list ${isOpen ? "is-open" : ""}`}>
        {columnData.filters.map((each) => (
          <li key={each.id}>{each.value}</li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarFiltersWrapper;
