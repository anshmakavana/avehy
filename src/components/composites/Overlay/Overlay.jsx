// Overlay.jsx
import { createPortal } from "react-dom";
import "./Overlay.css";

const Overlay = ({ isOpen, onClick, zIndex = 90 }) => {
  return createPortal(
    <div
      className='overlay'
      style={{zIndex}}
      onClick={onClick}
    />,
    document.body,
  );
};

export default Overlay;
