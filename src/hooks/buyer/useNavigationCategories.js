import { useState } from "react";

const useNavigationCategories = () => {
    const [activeListId, setActiveListId] = useState("seating");

    const handleToggle = (id) => {
        if (activeListId === id) {
            setActiveListId("");
            return;
        }
        setActiveListId(id);
    };

    return { activeListId, handleToggle }
}

export default useNavigationCategories