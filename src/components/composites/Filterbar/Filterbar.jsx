// Filterbar.jsx
import "./Filterbar.css";
import Button from "@/components/primitives/Button";
import listIcon from "@/assets/icons/list_icon.svg";
import Image from "@/components/primitives/Image";
import Searchbar from "@/components/composites/Searchbar";
import Popup from "../Popup";
import FilterbarNavigation from "../FilterbarNavigation";
import { useUi } from "../../../context/UiContext";

const Filterbar = () => {
  const {isSidebarOpen, setIsSidebarOpen} = useUi();

  return (
    <div className="filterbar">
      <Button
        className="filterbar_open-btn"
        aria-label="Filter"
        onClick={() => setIsSidebarOpen(true)}
      >
        <Image src={listIcon} /> All
      </Button>

      <div className="filterbar_navigation">
        <FilterbarNavigation />
      </div>

      <div className="filterbar_searchbar">
        <Searchbar />
      </div>
    </div>
  );
};

export default Filterbar;
