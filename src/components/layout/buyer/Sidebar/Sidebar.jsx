// Sidebar.jsx
import "./Sidebar.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import useToggle from "@/hooks/shared/useToggle";
import SidebarHeader from "../../../composites/SidebarHeader";
import NavigationTrending from "../../../composites/NavigationTrending";
import { useUi } from "../../../../context/UiContext";
import SidebarInner from "../../../composites/SidebarInner";

const Sidebar = () => {
  const { isSidebarOpen, setIsSidebarOpen } = useUi();

  return (
    <div className={`sidebar ${isSidebarOpen ? "is-open" : ""}`}>
      <div className="sidebar_inner">
        <SidebarInner />
      </div>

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
