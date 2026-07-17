// Filterbar.jsx
import "./Utilitybar.css";
import Button from "@/components/primitives/Button";
import listIcon from "@/assets/icons/list_icon.svg";
import Image from "@/components/primitives/Image";
import Searchbar from "@/components/composites/Searchbar";
import Popup from "../Popup";
import UtilitybarNavigation from "../UtilitybarNavigation";
import { useUi } from "../../../context/UiContext";

const Utilitybar = () => {
  const { setActiveSidebar, setIsSidebarOpen } = useUi();

  const openSidebar = () => {
    setActiveSidebar("sidebar-navigation");
    setIsSidebarOpen(true);
  };

  return (
    <div className="utilitybar">
      <Button className="utilitybar_sidebar-opener" onClick={openSidebar}>
        <Image src={listIcon} /> All
      </Button>

      <div className="utilitybar_navigation">
        <UtilitybarNavigation />
      </div>

      <div className="utilitybar_searchbar">
        <Searchbar />
      </div>
    </div>
  );
};

export default Utilitybar;
