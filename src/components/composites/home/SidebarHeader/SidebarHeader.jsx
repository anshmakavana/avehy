// SidebarHeader.jsx
import { Link } from "react-router-dom";
import "./SidebarHeader.css";
import Logo from "@/components/composites/shared/Logo";

const SidebarHeader = () => (
  <Link
    to="/auth"
    className="w-full flex items-center bg-primary text-white p-4"
  >
    <Logo className="logo-md" alt="named-logo_white" />
    <h1 className="text-white font-bold">, Sign in {">"}</h1>
  </Link>
);

export default SidebarHeader;
