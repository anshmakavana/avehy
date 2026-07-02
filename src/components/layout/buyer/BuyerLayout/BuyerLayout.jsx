// BuyerLayout.jsx
import "./BuyerLayout.css";
import Header from "../Header";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import { Outlet } from "react-router-dom";
import useToggle from "@/hooks/shared/useToggle.js";

const BuyerLayout = () => {
  const {
    value: isSidebarOpen,
    toggle: toggleSidebar,
    setTrue: openSidebar,
    setFalse: closeSidebar,
  } = useToggle();

  return (
    <div className="buyer-layout">
      <Header openSidebar={openSidebar} />

      <main className="buyer-layout_main">
        <Outlet />
      </main>

      <Footer />

      <Sidebar isSidebarOpen={isSidebarOpen} closeSidebar={closeSidebar} />
    </div>
  );
};

export default BuyerLayout;
