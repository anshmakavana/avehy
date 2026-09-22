// SidebarInner.jsx
import "./SidebarInner.css";
import SidebarNavigation from "../SidebarNavigation";
import SidebarHeader from "../SidebarHeader";

const SidebarInner = () => {
  return (
    <div className="sidebar-inner">
      <SidebarHeader />
      <SidebarNavigation />
    </div>
  );
};

export default SidebarInner;
