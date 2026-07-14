// SidebarFilterWrapper.jsx
import { useState, useEffect } from "react";
import "./SidebarFilterWrapper.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import InputGroup from "../InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const SidebarFilterWrapper = ({
  columnData,
  toggleFilter,
  isOpen,
  resetTrigger,
}) => {
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    if (resetTrigger > 0) {
      setCheckedItems({});
    }
  }, [resetTrigger]);

  const handleOnClick = () => {
    const { id } = columnData;
    toggleFilter(id);
  };

  const handleOnChange = (each, isChecked) => {
    setCheckedItems((prev) => {
      const updated = {
        ...prev,
        [each.id]: {
          id: each.id,
          value: each.value,
          isChecked: true,
        },
      };

      if (!isChecked) {
        delete updated[each.id];
      }
      return updated;
    });
  };

  const checkedCount = Object.keys(checkedItems).length;

  const sortedValues = [...columnData.value].sort((a, b) => {
    const aChecked = !!checkedItems[a.id];
    const bChecked = !!checkedItems[b.id];

    // 1. If 'b' is checked and 'a' is not, move 'b' up
    if (bChecked && !aChecked) return 1;

    // 2. If 'a' is checked and 'b' is not, move 'a' up
    if (aChecked && !bChecked) return -1;

    // 3. Tie-breaker: If both are checked OR both are unchecked,
    // sort them alphabetically (A-Z)
    return a.value.localeCompare(b.value);
  });
  return (
    <li className="sidebar-filter-wrapper">
      <Button
        className={`sidebar-filter-wrapper_btn ${isOpen ? "is-open" : ""}`}
        onClick={handleOnClick}
      >
        <p className="sidebar-filter-wrapper_btn_text">{columnData.label}</p>
        {checkedCount > 0 && (
          <p className="sidebar-filter-wrapper_btn_counter">{checkedCount}</p>
        )}
        <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
      </Button>
      <div
        className={`sidebar-filter-wrapper_list_buffer ${isOpen ? "is-open" : ""}`}
      ></div>
      <ul className={`sidebar-filter-wrapper_list ${isOpen ? "is-open" : ""}`}>
        {sortedValues.map((each) => (
          <li key={each.id} className="sidebar-filter-wrapper_list_item">
            <InputGroup
              type="checkbox"
              label={each.value}
              className="input-group_checkbox"
              checked={!!checkedItems[each.id]}
              onChange={(e) => handleOnChange(each, e.target.checked)}
            />
          </li>
        ))}
      </ul>
      <div
        className={`sidebar-filter-wrapper_list_buffer ${isOpen ? "is-open" : ""}`}
      ></div>
    </li>
  );
};

export default SidebarFilterWrapper;
