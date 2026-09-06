import { useRef } from "react";
import { useHorScb } from "../../../../hooks/shared/useHorSrc";
import Image from "../../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import "./HorScb1.css";

const HorScb1 = ({ cardsCount = 12, horScbData }) => {
  const containerRef = useRef(null);
  const { scrollLeft, scrollRight, isAtStart, isAtEnd, hasOverflow } =
    useHorScb(containerRef);

  const isLeftDisabled = !hasOverflow || isAtStart;
  const isRightDisabled = !hasOverflow || isAtEnd;

  return (
    <div className="hor-scb1">
      <div className="hor-scb1_track">
        {/* Scrollable Track Container */}
        <ul className="hor-scb1_track_display" ref={containerRef}>
          {horScbData.map((item, index) => (
            <li key={item.id || index} className="hor-scb1_track_display_card">
              <Image
                src={item.src}
                alt={item.alt || `Card ${index + 1}`}
                loading="lazy"
              />
            </li>
          ))}
        </ul>

        {/* Previous Button */}
        <button
          type="button"
          className={`hor-scb1_btn hor-scb1_btn-left ${isLeftDisabled ? "hide" : ""}`}
          onClick={scrollLeft}
          disabled={isLeftDisabled}
          aria-label="Previous card"
        >
          <Image src={chevronIcon} alt="prev" />
        </button>

        {/* Next Button */}
        <button
          type="button"
          className={`hor-scb1_btn hor-scb1_btn-right ${isRightDisabled ? "hide" : ""}`}
          onClick={scrollRight}
          disabled={isRightDisabled}
          aria-label="Next card"
        >
          <Image src={chevronIcon} alt="next" />
        </button>
      </div>
    </div>
  );
};

export default HorScb1;
