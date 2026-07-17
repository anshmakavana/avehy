// FooterLinksGroup.jsx
import "./FooterLinksGroup.css";
import Button from "../../primitives/Button/Button";
import Image from "@/components/primitives/Image";
import useToggle from "@/hooks/shared/useToggle";
import chevronIcon from "@/assets/icons/chevron_icon.svg";
import { Link } from "react-router-dom";

const FooterLinksGroup = ({ columnData }) => {
  const { value: isOpen, toggle, setTrue: open, setFalse: close } = useToggle();

  return (
    <li className="footer-links-group">
      <Button className="footer-links-group_title" onClick={toggle}>
        {columnData.label}
        <Image src={chevronIcon} className={isOpen ? "rotate" : ""} />
      </Button>

      <ul className={`footer-links-group_links ${isOpen ? "is-open" : ""}`}>
        {columnData.links.map((link) => (
          <li key={link.id}>
            <Link to={link.value}>{link.value}</Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default FooterLinksGroup;
