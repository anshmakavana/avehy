import { createContext, useContext, useState, useCallback } from "react";
import useCloseOnNavigationOrResize from "../hooks/shared/useCloseOnNavigationOrResize";

const UiContext = createContext();

export const UiProvider = ({ children }) => {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'categories', 'areas', etc.
  const [activeSidebar, setActiveSidebar] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = (id) => {
    setActiveSidebar(id);
    setIsSidebarOpen(true);
  };

  const openDropdown = (id) => {
    setActiveDropdown(id);
    setIsDropdownOpen(true);
  };

  // Wrap in useCallback to ensure stable reference for useEffect dependencies
  const closeAllPanels = useCallback(() => {
    setIsDropdownOpen(false);
    setIsSidebarOpen(false);
    setActiveDropdown(null);
    setActiveSidebar(null);
  }, []);

  // Automatically trigger closeAllPanels on resize and route changes
  useCloseOnNavigationOrResize(closeAllPanels);

  return (
    <UiContext.Provider
      value={{
        activeDropdown,
        setActiveDropdown,
        activeSidebar,
        setActiveSidebar,
        isDropdownOpen,
        setIsDropdownOpen,
        isSidebarOpen,
        setIsSidebarOpen,
        openSidebar,
        openDropdown,
        closeAllPanels,
      }}
    >
      {children}
    </UiContext.Provider>
  );
};

export const useUiContext = () => {
  const context = useContext(UiContext);
  if (!context) {
    throw new Error("useUiContext must be used within a UiProvider");
  }
  return context;
};
