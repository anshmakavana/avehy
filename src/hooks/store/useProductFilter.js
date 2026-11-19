import { useState } from "react";

const useProductFilter = () => {
    const [activeFilter, setActiveFilter] = useState("prices");
    const [checkedItems, setCheckedItems] = useState({});

    const handleToggle = (id) => {
        setActiveFilter((prev) => (prev === id ? "" : id));
    };

    const handleReset = () => {
        setCheckedItems({});
    };

    const handleChange = (groupId, item, isChecked) => {
        const itemKey = `${groupId}-${item.id}`;

        setCheckedItems((prev) => {
            const updated = { ...prev };

            if (isChecked) {
                updated[itemKey] = { groupId, ...item };
            } else {
                delete updated[itemKey];
            }

            return updated;
        });
    };

    return {
        activeFilter,
        checkedItems,
        handleToggle,
        handleReset,
        handleChange,
    };
};

export default useProductFilter;