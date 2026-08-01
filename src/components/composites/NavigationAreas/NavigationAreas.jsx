// FilterbarNavigationAreas.jsx
import { Link } from "react-router-dom";
import "./NavigationAreas.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { navigationAreasData } from "../../../constants/navigation";
import NavigationAreasList from "../NavigationAreasList";
import NavigationAreaCategories from "../NavigationAreaCategories";
import { useState } from "react";

const NavigationAreas = () => {
  const [roomSelected, setRoomSelected] = useState({
    selected: false,
    which: "",
  });

  const handleRoomSelect = (roomName) => {
    setRoomSelected({
      selected: true,
      which: roomName,
    });
  };

  const handleGoBack = () => {
    setRoomSelected({
      selected: false,
      which: "",
    });
  };

  return (
    <div className="navigation-areas">
      <div className="navigation-areas_header">
        <Button
          className={`navigation-areas_header_back-btn ${!roomSelected.selected ? "is-hidden" : ""}`}
          onClick={handleGoBack}
        >
          <Image src={chevronIcon} />
        </Button>
        <h3 className="navigation-areas_header_title">
          {roomSelected.selected
            ? `Inside ${roomSelected.which}`
            : "Shop by Rooms"}
        </h3>
      </div>
      {roomSelected.selected ? (
        <NavigationAreaCategories />
      ) : (
        <NavigationAreasList
          navigationAreasData={navigationAreasData}
          toCategories={handleRoomSelect}
        />
      )}
    </div>
  );
};

export default NavigationAreas;
