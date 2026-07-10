// Sidebar.jsx
import "./Sidebar.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import useToggle from "@/hooks/shared/useToggle";
import SidebarHeader from "../../../composites/SidebarHeader";
import SidebarFilters from "../../../composites/SidebarFilter";
import SidebarTrending from "../../../composites/SidebarTrending";

const Sidebar = ({ isSidebarOpen, closeSidebar }) => (
  <div className={`sidebar ${isSidebarOpen ? "is-open" : ""}`}>
    <div className="sidebar_content">
      <SidebarHeader />
      <SidebarTrending />
      <SidebarFilters />
    </div>

    <Button className="sidebar_close-btn" onClick={closeSidebar}>
      <Image src={crossIcon} alt="cross icon" />
    </Button>
  </div>
);

export default Sidebar;
