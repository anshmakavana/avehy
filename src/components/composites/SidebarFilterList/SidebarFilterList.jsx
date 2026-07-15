// SidebarFilterWrapper.jsx
import { useState, useEffect } from "react";
import "./SidebarFilterList.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import InputGroup from "../InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const SidebarFilterList = ({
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
    <ul className="sidebar-filter-list">
      <li className="sidebar-filter-list_item">
        <Button className={isOpen ? "is-open" : ""} onClick={handleOnClick}>
          <p className="sidebar-filter-list_item_label">{columnData.label}</p>
          {checkedCount > 0 && <p>{checkedCount}</p>}
          <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
        </Button>
        <div
          className={`sidebar-filter-list_item_buffer ${isOpen ? "is-open" : ""}`}
        ></div>
        <ul
          className={`sidebar-filter-list_item_options ${isOpen ? "is-open" : ""}`}
        >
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
          className={`sidebar-filter-list_item_buffer ${isOpen ? "is-open" : ""}`}
        ></div>
      </li>
    </ul>
  );
};

export default SidebarFilterList;
