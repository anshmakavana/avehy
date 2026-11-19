// SidebarHeader.jsx
import { Link } from "react-router-dom";
import Logo from "@/components/composites/shared/Logo";

const SidebarHeader = () => (
  <Link
    to="/auth"
    className="w-full flex items-center gap-2 bg-primary text-white p-4"
  >
    <Logo className="h-8 w-8" alt="avehy_light" />
    <h1 className="text-white font-bold">Sign in</h1>
  </Link>
);

export default SidebarHeader;
