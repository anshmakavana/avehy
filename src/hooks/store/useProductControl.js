import { useState } from "react";

const useProductControl = () => {
    const [activeGroup, setActiveGroup] = useState("prices");
    const [activeFilters, setActiveFilters] = useState({});
    const [sortBy, setSortBy] = useState("Default");
    const [sortByOrder, setSortByOrder] = useState("---");

    const handleToggle = (id) => {
        setActiveGroup((prev) => (prev === id ? "" : id));
    };

    const handleReset = () => {
        setActiveFilters({});
    };

    const handleChange = (groupId, item, isChecked) => {
        const itemKey = `${groupId}-${item.id}`;

        setActiveFilters((prev) => {
            const updated = { ...prev };

            if (isChecked) {
                updated[itemKey] = { groupId, ...item };
            } else {
                delete updated[itemKey];
            }

            return updated;
        });
    };

    const handleSortBy = (e) => {
        const selectedValue = e.target.value;
        setSortBy(selectedValue);
        setSortByOrder(selectedValue !== "Default" ? "asc" : "---");
    };

    const handleSortByOrder = () => {
        setSortByOrder((prev) => {
            if (prev === "---") return prev;
            return prev === "asc" ? "desc" : "asc";
        });
    };

    return {
        // Product filter
        activeGroup,
        activeFilters,
        handleToggle,
        handleReset,
        handleChange,

        // Product sorter
        sortBy,
        sortByOrder,
        handleSortBy,
        handleSortByOrder

    };
};

export default useProductControl;