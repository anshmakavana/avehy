import { useRef } from "react";
import { useHorScb } from "../../../../hooks/shared/useHorSrc";
import Image from "../../../primitives/Image";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const HorScb1 = ({ cardsCount = 12, horScbData }) => {
  const containerRef = useRef(null);
  const { scrollLeft, scrollRight, isAtStart, isAtEnd, hasOverflow } =
    useHorScb(containerRef);

  const isLeftDisabled = !hasOverflow || isAtStart;
  const isRightDisabled = !hasOverflow || isAtEnd;

  return (
    <div className="bg-transparent">
      <div className="flex flex-col justify-center relative">
        {/* Scrollable Track Container */}
        <ul
          ref={containerRef}
          className="flex justify-start gap-4 overflow-x-auto overflow-y-hidden bg-transparent scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory scroll-smooth touch-pan-x"
        >
          {horScbData.map((item, index) => (
            <li
              key={item.id || index}
              className="h-95 shrink-0 basis-70 bg-quaternary border border-border rounded-md overflow-hidden snap-start snap-always"
            >
              <Image
                src={item.src}
                alt={item.alt || `Card ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </li>
          ))}
        </ul>

        {/* Previous Button */}
        <button
          type="button"
          onClick={scrollLeft}
          disabled={isLeftDisabled}
          aria-label="Previous card"
          className={`absolute left-0 z-10 p-2 mx-4 bg-white/60 hover:bg-white rounded-full border-none transition-opacity duration-200 rotate-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            isLeftDisabled
              ? "invisible opacity-0 pointer-events-none"
              : "visible opacity-100"
          }`}
        >
          <Image
            src={chevronIcon}
            alt="prev"
            className="w-9 h-9 pointer-events-none"
          />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={scrollRight}
          disabled={isRightDisabled}
          aria-label="Next card"
          className={`absolute right-0 z-10 p-2 mx-4 bg-white/60 hover:bg-white rounded-full border-none transition-opacity duration-200 -rotate-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
            isRightDisabled
              ? "invisible opacity-0 pointer-events-none"
              : "visible opacity-100"
          }`}
        >
          <Image
            src={chevronIcon}
            alt="next"
            className="w-9 h-9 pointer-events-none"
          />
        </button>
      </div>
    </div>
  );
};

export default HorScb1;
