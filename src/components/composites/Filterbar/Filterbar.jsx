// Filterbar.jsx
import "./Filterbar.css";
import Button from "@/components/primitives/Button";
import filterIcon from "@/assets/icons/filter_icon.svg";
import Image from "@/components/primitives/Image";
import Searchbar from "@/components/composites/Searchbar";

const Filterbar = ({ openSidebar }) => (
  <div className="filterbar">
    <Button
      className="filterbar_open-btn"
      aria-label="Filter"
      onClick={openSidebar}
    >
      <Image src={filterIcon} />
    </Button>
    <Searchbar />
  </div>
);

export default Filterbar;
