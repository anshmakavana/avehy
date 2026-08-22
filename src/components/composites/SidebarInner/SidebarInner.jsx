// SidebarInner.jsx
import "./SidebarInner.css";
import { useUiContext } from "../../../context/UiContext";
import SidebarNavigation from "../SidebarNavigation";
import SidebarHeader from "../SidebarHeader";

const SidebarInner = () => {
  const { activeSidebar, isSidebarOpen } = useUiContext();

  return (
    <div className="sidebar-inner">
      <SidebarHeader />
      {activeSidebar === "sidebar-navigation" && <SidebarNavigation />}
    </div>
  );
};

export default SidebarInner;
