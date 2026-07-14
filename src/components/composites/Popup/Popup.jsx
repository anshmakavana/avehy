// Popup.jsx
import "./Popup.css";
import Button from "../../primitives/Button";
import useToggle from "../../../hooks/shared/useToggle";
import Overlay from "../Overlay/Overlay";

const Popup = ({ trigger, children, position = "top"}) => {
  return (
    <div className="popup-wrapper" tabIndex={0}>
      <div className="popup-trigger">{trigger}</div>

      <div
        className={`popup-card popup-card--${position}`}
      >
        <div className="popup-card-content">{children}</div>
      </div>
    </div>
  );
};

export default Popup;
