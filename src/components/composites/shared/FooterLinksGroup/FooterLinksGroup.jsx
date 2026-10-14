import { memo, useId } from "react";
import { Link } from "react-router-dom";
import Button from "../../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import useToggle from "@/hooks/shared/useToggle";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const FooterLinksGroup = ({ columnData, isDesktop }) => {
  const { value: isOpen, toggle } = useToggle();
  const panelId = useId();
  const expanded = isDesktop || isOpen;

  return (
    <li className="bg-white">
      {isDesktop ? (
        <h3 className="py-2 text-accent">{columnData.label}</h3>
      ) : (
        <h3>
          <Button
            type="button"
            className="w-full py-2 flex justify-between items-center text-accent cursor-pointer"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
          >
            {columnData.label}
            <Image
              src={chevronIcon}
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              className={`size-6 transition-transform duration-200 motion-reduce:transition-none ${
                isOpen ? "-rotate-180" : "rotate-0"
              }`}
            />
          </Button>
        </h3>
      )}

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        } ${isDesktop ? "" : "border-b border-border"}`}
      >
        <ul
          className={`min-h-0 overflow-hidden pl-4 md:pl-0 md:overflow-visible transition-[visibility] duration-200 ${
            expanded ? "visible" : "invisible"
          }`}
        >
          {columnData.links.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                className="text-primary inline-block w-full py-1 hover:underline focus-visible:underline"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export default memo(FooterLinksGroup);
