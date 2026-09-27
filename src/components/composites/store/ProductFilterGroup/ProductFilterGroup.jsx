import "./ProductFilterGroup.css";
import Button from "@/components/primitives/Button";
import Image from "@/components/primitives/Image";
import InputGroup from "@/components/composites/shared/InputGroup";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const ProductFilterGroup = ({
  columnData,
  isOpen,
  activeFilters,
  handleToggle,
  handleChange,
}) => {
  const { id, label, value: options } = columnData;

  // Filter checked items relevant ONLY to this specific group
  const groupCheckedCount = Object.keys(activeFilters).filter((key) =>
    key.startsWith(`${id}-`),
  ).length;

  const sortedValues = [...options].sort((a, b) => {
    const aChecked = !!activeFilters[`${id}-${a.id}`];
    const bChecked = !!activeFilters[`${id}-${b.id}`];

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
          const isChecked = !!activeFilters[itemKey];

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
