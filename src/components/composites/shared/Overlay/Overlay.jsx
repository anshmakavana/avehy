// Overlay.jsx
import { createPortal } from "react-dom";
import "./Overlay.css";
import { useUiContext } from "../../../../context/UiContext";

const Overlay = () => {
  const { isSidebarOpen, closeAllPanels } = useUiContext();

  return createPortal(
    <div
      className={`overlay ${isSidebarOpen ? "is-open" : ""}`}
      onClick={closeAllPanels}
    />,
    document.body,
  );
};

export default Overlay;
