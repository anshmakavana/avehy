import { useRef } from "react";
import { useHorScb } from "../../../../hooks/shared/useHorSrc";
import Image from "../../../primitives/Image";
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
          className={`hor-scb1_btn hor-scb1_btn-left ${isLeftDisabled ? "changer" : ""}`}
          onClick={scrollLeft}
          disabled={isLeftDisabled}
          aria-label="Previous card"
        >
          <svg
            className="icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2b2d42"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6.5 10L12 15.5L17.5 10" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          type="button"
          className={`hor-scb1_btn hor-scb1_btn-right ${isRightDisabled ? "changer" : ""}`}
          onClick={scrollRight}
          disabled={isRightDisabled}
          aria-label="Next card"
        >
          <svg
            className="icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2b2d42"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6.5 10L12 15.5L17.5 10" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default HorScb1;
