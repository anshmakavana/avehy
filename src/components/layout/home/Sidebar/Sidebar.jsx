// Sidebar.jsx
import "./Sidebar.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import { useUiContext } from "../../../../context/UiContext";
import SidebarHeader from '@/components/composites/home/SidebarHeader'
import SidebarNavigation from "@/components/composites/home/SidebarNavigation";

const Sidebar = () => {
  const { isSidebarOpen, setIsSidebarOpen } = useUiContext();

  return (
    <div className={`sidebar ${isSidebarOpen ? "is-open" : ""}`}>
      <SidebarHeader />
      <SidebarNavigation />

      <Button
        className="sidebar_close-btn"
        onClick={() => setIsSidebarOpen(false)}
      >
        <Image src={crossIcon} alt="cross icon" />
      </Button>
    </div>
  );
};

export default Sidebar;
