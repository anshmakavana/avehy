import "./ProductFilterGroup.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import InputGroup from "../InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const ProductFilterGroup = ({
  columnData,
  isOpen,
  handleToggle,
  checkedItems,
  handleChange,
}) => {
  const { id, label, value: options } = columnData;

  // Filter checked items relevant ONLY to this specific group
  const groupCheckedCount = Object.keys(checkedItems).filter((key) =>
    key.startsWith(`${id}-`),
  ).length;

  const sortedValues = [...options].sort((a, b) => {
    const aChecked = !!checkedItems[`${id}-${a.id}`];
    const bChecked = !!checkedItems[`${id}-${b.id}`];

    if (bChecked && !aChecked) return 1;
    if (aChecked && !bChecked) return -1;

    return a.value.localeCompare(b.value);
  });

  return (
    <li className="product-filter-group">
      <Button
        className={`product-filter-group_title ${isOpen ? "is-open" : ""}`}
        onClick={() => handleToggle(id)}
      >
        <p>{label}</p>
        {groupCheckedCount > 0 && <span>{groupCheckedCount}</span>}
        <Image src={chevronIcon} />
      </Button>

      <div
        className={`product-filter-group_buffer ${isOpen ? "is-open" : ""}`}
      />

      <ul className={`product-filter-group_options ${isOpen ? "is-open" : ""}`}>
        {sortedValues.map((each) => {
          const itemKey = `${id}-${each.id}`;
          const isChecked = !!checkedItems[itemKey];

          return (
            <li key={itemKey}>
              <InputGroup
                type="checkbox"
                className="input-group_checkbox"
                label={each.value}
                checked={isChecked}
                onChange={(e) => handleChange(id, each, e.target.checked)}
              />
            </li>
          );
        })}
      </ul>

      <div
        className={`product-filter-group_buffer ${isOpen ? "is-open" : ""}`}
      />
    </li>
  );
};

export default ProductFilterGroup;
