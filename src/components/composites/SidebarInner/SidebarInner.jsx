// SidebarInner.jsx
import "./SidebarInner.css";
import { useUi } from "../../../context/UiContext";
import SidebarNavigation from "../SidebarNavigation";
import SidebarHeader from "../SidebarHeader";

const SidebarInner = () => {
  const { activeSidebar, isSidebarOpen } = useUi();

  return (
    <div className="sidebar-inner">
      <SidebarHeader />
      {activeSidebar === "sidebar-navigation" && <SidebarNavigation />}
    </div>
  );
};

export default SidebarInner;
