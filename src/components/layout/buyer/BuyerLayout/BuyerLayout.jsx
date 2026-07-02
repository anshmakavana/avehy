// BuyerLayout.jsx
import "./BuyerLayout.css";
import Header from "../Header";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import Dropdown from "../../../composites/Dropdown";
import Overlay from "../../../composites/Overlay/Overlay";
import { Outlet } from "react-router-dom";
import useToggle from "@/hooks/shared/useToggle.js";

const BuyerLayout = () => {
  const {
    value: isSidebarOpen,
    toggle: toggleSidebar,
    setTrue: openSidebar,
    setFalse: closeSidebar,
  } = useToggle();

  const {
    value: isDropdownOpen,
    toggle: toggleDropdown,
    setTrue: openDropdown,
    setFalse: closeDropdown,
  } = useToggle();

  const closeOverlay = () => {
    if (isSidebarOpen) {
    }
  };

  const closeAllPanels = () => {
    closeSidebar();
    closeDropdown();
  };

  return (
    <div className="buyer-layout">
      <Header openSidebar={openSidebar} openDropdown={openDropdown} />

      <main className="buyer-layout_main">
        <Outlet />
      </main>

      <Footer />

      <Dropdown isDropdownOpen={isDropdownOpen} closeDropdown={closeDropdown} />

      <Sidebar isSidebarOpen={isSidebarOpen} closeSidebar={closeSidebar} />

      <Overlay
        isOpen={isSidebarOpen || isDropdownOpen}
        onClick={closeAllPanels}
      />
    </div>
  );
};

export default BuyerLayout;
