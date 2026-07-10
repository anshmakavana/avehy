// SidebarHeader.jsx
import { Link } from "react-router-dom";
import "./SidebarHeader.css";
import Image from "@/components/primitives/Image";
import wannatieLogo from "@/assets/others/logos/wannatie_v2_white.png";

const SidebarHeader = () => (
  <div className="sidebar-header">
    <Link to="/auth">
      <Image src={wannatieLogo} />
      <p>annatie, sign in</p>
    </Link>
  </div>
);

export default SidebarHeader;
