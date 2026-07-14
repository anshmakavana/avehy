// SidebarHeader.jsx
import { Link } from "react-router-dom";
import "./SidebarHeader.css";
import Image from "@/components/primitives/Image";
import Logo from "@/components/composites/Logo";

const SidebarHeader = () => (
  <div className="sidebar-header">
    <Link to='/auth'>
      <Logo className="named-logo-md" alt="named-logo_light" />, Sign in
    </Link>
  </div>
);

export default SidebarHeader;
