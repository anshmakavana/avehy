// BuyerLayout.jsx
import "./BuyerLayout.css";
import Header from "../Header";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import Dropdown from "../../../composites/Dropdown";
import Overlay from "../../../composites/Overlay/Overlay";
import { Outlet } from "react-router-dom";
import { useUi } from "../../../../context/UiContext";

const BuyerLayout = () => {
  const { isSidebarOpen, isDropdownOpen, closeAllPanels } = useUi();

  return (
    <div className="buyer-layout">
      <Header />

      <main className="buyer-layout_main">
        <Outlet />
      </main>

      <Footer />

      <Dropdown />

      <Sidebar />

      <Overlay
        isOpen={isSidebarOpen || isDropdownOpen}
        onClick={closeAllPanels}
      />
    </div>
  );
};

export default BuyerLayout;
