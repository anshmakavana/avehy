// Sidebar.jsx
import "./Sidebar.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import useToggle from "@/hooks/shared/useToggle";
import Overlay from "@/components/composites/Overlay";

const Sidebar = ({ isSidebarOpen, closeSidebar }) => {
  return (
    <div>
      {isSidebarOpen && <Overlay isOpen={isSidebarOpen} onClick={closeSidebar} />}
      <div className={`sidebar ${isSidebarOpen ? "is-open" : ""}`}>
        <Button className="sidebar_close-btn" onClick={closeSidebar}>
          <Image src={crossIcon} alt="cross icon" />
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
