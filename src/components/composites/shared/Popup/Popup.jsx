// Popup.jsx
import "./Popup.css";
import Button from "../../../primitives/Button";
import useToggle from "../../../../hooks/shared/useToggle";
import Overlay from "../Overlay/Overlay";

const Popup = ({ children }) => {
  return (
    <div className="popup">
      <div className="popup_content">{children}</div>
    </div>
  );
};

export default Popup;

// const Popup = ({ trigger, children, position = "bottom" }) => {
//   return (
//     <div className="popup-wrapper">
//       <div className="popup-trigger">{trigger}</div>

//       <div className={`popup-card popup-card--${position}`}>
//         <div className="popup-card-content">{children}</div>
//       </div>
//     </div>
//   );
// };

// export default Popup;
