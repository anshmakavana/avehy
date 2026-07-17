// SidebarInner.jsx
import "./SidebarInner.css";
import { useUi } from "../../../context/UiContext";
import SidebarNavigation from "../SidebarNavigation";
import ProductControl from "../ProductControl";
import SidebarHeader from "../SidebarHeader";

const SidebarInner = () => {
  const { activeSidebar } = useUi();
  return (
    <div className="sidebar-inner">
      <SidebarHeader />
      {activeSidebar === "sidebar-navigation" && <SidebarNavigation />}
      {activeSidebar === "product-control" && <ProductControl />}
    </div>
  );
};

export default SidebarInner;
