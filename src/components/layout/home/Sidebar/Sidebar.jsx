// Sidebar.jsx
import "./Sidebar.css";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import crossIcon from "@/assets/icons/cross_icon.svg";
import { useUiContext } from "../../../../context/UiContext";
import SidebarHeader from "@/components/composites/home/SidebarHeader";
import SidebarNavigation from "@/components/composites/home/SidebarNavigation";

const Sidebar = () => {
  const { isSidebarOpen, setIsSidebarOpen } = useUiContext();

  return (
    <div
      className={`w-70 fixed top-0 left-0 z-110 h-screen  overscroll-contain bg-white transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-80"}`}
    >
      <SidebarHeader />
      <SidebarNavigation />

      <Button
        className="absolute top-15 -right-10 flex items-center justify-center p-2 border-none bg-white"
        onClick={() => setIsSidebarOpen(false)}
      >
        <Image src={crossIcon} alt="cross icon" />
      </Button>
    </div>
  );
};

export default Sidebar;
