// Filterbar.jsx
import "./Utilitybar.css";
import Button from "@/components/primitives/Button";
import listIcon from "@/assets/icons/list_icon.svg";
import Image from "@/components/primitives/Image";
import Searchbar from "@/components/composites/Searchbar";
import UtilitybarNavigation from "../UtilitybarNavigation";
import { useUiContext } from "../../../context/UiContext";

const Utilitybar = () => {
  const { openSidebar } = useUiContext();

  return (
    <div className="utilitybar">
      <Button
        className="utilitybar_sidebar-opener"
        onClick={() => openSidebar("sidebar-navigation")}
      >
        <Image src={listIcon} />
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
