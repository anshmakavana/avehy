// SidebarInner.jsx
import "./SidebarInner.css";
import { useUi } from "../../../context/UiContext";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import SidebarNavigation from "../SidebarNavigation";
import ProductControl from "../ProductControl";
import SidebarHeader from "../SidebarHeader";

const SidebarInner = () => {
  const { activeSidebar, isSidebarOpen, setIsSidebarOpen } = useUi();
  const location = useLocation();

  useEffect(() => {
    if (isSidebarOpen) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname]);

  return (
    <div className="sidebar-inner">
      <SidebarHeader />
      {activeSidebar === "sidebar-navigation" && <SidebarNavigation />}
      {activeSidebar === "product-control" && <ProductControl />}
    </div>
  );
};

export default SidebarInner;
