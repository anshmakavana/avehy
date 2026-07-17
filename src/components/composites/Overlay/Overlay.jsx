// Overlay.jsx
import { createPortal } from "react-dom";
import "./Overlay.css";
import { useUi } from "../../../context/UiContext";

const Overlay = () => {
  const { isSidebarOpen, isDropdownOpen, closeAllPanels } = useUi();

  return createPortal(
    <div
      className={`overlay ${isDropdownOpen || isSidebarOpen ? "is-open" : ""}`}
      onClick={closeAllPanels}
    />,
    document.body,
  );
};

export default Overlay;
