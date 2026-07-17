// ProductFilterGroup.jsx
import { useState, useEffect } from "react";
import "./ProductFilterGroup.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import InputGroup from "../InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const ProductFilterGroup = ({
  columnData,
  toggleFilter,
  isOpen,
  resetTrigger,
}) => {
  const [checkedItems, setCheckedItems] = useState({});
  const checkedCount = Object.keys(checkedItems).length;

  const handleOnToggle = () => {
    const { id } = columnData;
    toggleFilter(id);
  };

  const handleOnChange = (each, isChecked) => {
    setCheckedItems((prev) => {
      const updatedCheckedItems = {
        ...prev,
        [each.id]: {
          id: each.id,
          value: each.value,
        },
      };

      if (!isChecked) {
        delete updatedCheckedItems[each.id];
      }
      // console.log(updatedCheckedItems)
      return updatedCheckedItems;
    });
  };

  useEffect(() => {
    if (resetTrigger > 0) {
      setCheckedItems({});
    }
  }, [resetTrigger]);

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
    <li className="product-filter-group">
      <Button
        className={`product-filter-group_title ${isOpen ? "is-open" : ""}`}
        onClick={handleOnToggle}
      >
        <p>{columnData.label}</p>
        {checkedCount > 0 && <span>{checkedCount}</span>}
        <Image src={chevronIcon} />
      </Button>
      <div
        className={`product-filter-group_buffer ${isOpen ? "is-open" : ""}`}
      ></div>
      <ul className={`product-filter-group_options ${isOpen ? "is-open" : ""}`}>
        {sortedValues.map((each) => (
          <li key={each.id}>
            <InputGroup
              type="checkbox"
              className="input-group_checkbox"
              label={each.value}
              inputId={each.id}
              checked={!!checkedItems[each.id]}
              onChange={(e) => handleOnChange(each, e.target.checked)}
            />
          </li>
        ))}
      </ul>
      <div
        className={`product-filter-group_buffer ${isOpen ? "is-open" : ""}`}
      ></div>
    </li>
  );
};

export default ProductFilterGroup;
