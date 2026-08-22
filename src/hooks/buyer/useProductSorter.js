import { useState } from "react";

const useProductSorter = () => {
    const [selected, setSelected] = useState("Default");
    const [sortOrder, setSortOrder] = useState("---");

    const handleSelect = (e) => {
        const selectedValue = e.target.value;
        setSelected(selectedValue);
        setSortOrder(selectedValue !== "Default" ? "asc" : "---");
    };

    const handleSortOrder = () => {
        setSortOrder((prev) => {
            if (prev === "---") return prev;
            return prev === "asc" ? "desc" : "asc";
        });
    };

    return {
        selected,
        sortOrder,
        handleSelect,
        handleSortOrder,
    }
}

export default useProductSorter