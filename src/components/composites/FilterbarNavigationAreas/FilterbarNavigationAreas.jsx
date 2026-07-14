// FilterbarNavigationAreas.jsx
import { Link } from "react-router-dom";
import "./FilterbarNavigationAreas.css";
import Button from "../../primitives/Button";
import Image from "../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { filterbarNavigationAreasData } from "../../../constants/navigation";
import FilterbarNavigationCategories from "../FilterbarNavigationCategories";
import FilterbarNavigationAreasWrapper from "../FilterbarNavigationAreasWrapper";
import { useState } from "react";

const FilterbarNavigationAreas = () => {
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
    <div className="filterbar-navigation-areas">
      <div className="filterbar-navigation-areas_header">
        <Button
          className={`filterbar-navigation-areas_header_back-btn ${!roomSelected.selected ? "is-hidden" : ""}`}
          onClick={handleGoBack}
        >
          <Image src={chevronIcon} />
        </Button>
        <h3 className="filterbar-navigation-areas_header_title">
          {roomSelected.selected
            ? `Inside ${roomSelected.which}`
            : "Shop by Rooms"}
        </h3>
      </div>
      {roomSelected.selected ? (
        "Categories which belongs to selected room."
      ) : (
        <FilterbarNavigationAreasWrapper
          filterbarNavigationAreasData={filterbarNavigationAreasData}
          toCategories={handleRoomSelect}
        />
      )}
    </div>
  );
};

export default FilterbarNavigationAreas;
