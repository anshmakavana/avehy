// Drawer.jsx
import "./Drawer.css";
import useDrawer from "../../../../hooks/shared/useDrawer";
import Button from "../../../primitives/Button";
import closeIcon from "@/assets/icons/cross_icon.svg";
import Image from "../../../primitives/Image";

const Drawer = ({ children, isOpen, closeDrawer }) => {
  return (
    <div className={`drawer ${isOpen ? "is-open" : ""}`}>
      <Button
        className="drawer_card_close-btn"
        aria-label="close"
        onClick={closeDrawer}
      >
        <Image src={closeIcon} />
      </Button>
      <div className="drawer_card_content">{children}</div>
    </div>
  );
};

export default Drawer;
