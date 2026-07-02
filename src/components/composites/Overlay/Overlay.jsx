// Overlay.jsx
import { createPortal } from "react-dom";
import "./Overlay.css";

const Overlay = ({ isOpen, onClick }) => {
  return createPortal(
    <div className={`overlay ${isOpen ? "is-open" : ""}`} onClick={onClick} />,
    document.body,
  );
};

export default Overlay;
