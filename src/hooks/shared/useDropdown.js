import { useState, useEffect } from "react"
import { useLocation } from "react-router-dom";

const useDropdown = ({ isDropdownOpen, setIsDropdownOpen }) => {
    const location = useLocation();

    const closeDropdown = () => {
        setIsDropdownOpen(false);
    };

    useEffect(() => {
        if (isDropdownOpen) {
            setIsDropdownOpen(false);
        }
    }, [location.pathname]);

    useEffect(() => {
        const handleResize = () => {
            setIsDropdownOpen(false);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isDropdownOpen, setIsDropdownOpen]);
    return {
        closeDropdown
    }
}

export default useDropdown