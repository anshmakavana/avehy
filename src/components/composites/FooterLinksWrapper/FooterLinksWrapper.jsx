// FooterLinksWrapper.jsx
import "./FooterLinksWrapper.css";
import Button from "../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import useToggle from "@/hooks/shared/useToggle";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const FooterLinksWrapper = ({ columnData }) => {
  const { value: isOpen, toggle, setTrue: open, setFalse: close } = useToggle();
  return (
    <div className="footer-links-wrapper">
      <Button className="footer-links-wrapper_label" onClick={toggle}>
        {columnData.label}
        <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
      </Button>

      <ul className={`footer-links-wrapper_links ${isOpen ? "is-open" : ""}`}>
        {columnData.links.map((link) => (
          <li key={link.id} className="footer-links-wrapper_links_link">
            <a href="#">{link.value}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinksWrapper;
