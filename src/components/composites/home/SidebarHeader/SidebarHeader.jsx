// SidebarHeader.jsx
import { Link } from "react-router-dom";
import "./SidebarHeader.css";
import Logo from "@/components/composites/shared/Logo";

const SidebarHeader = () => (
  <div className="sidebar-header">
    <Link to="/auth">
      <Logo className="logo-md" alt="named-logo_white" />, Sign in
    </Link>
  </div>
);

export default SidebarHeader;
