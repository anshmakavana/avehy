import "./SidebarTrigger.css";
import Button from "@/components/primitives/Button";
import listIcon from "@/assets/icons/list_icon.svg";
import Image from "@/components/primitives/Image";
import { useUiContext } from "../../../../context/UiContext";

const SidebarTrigger = () => {
  const { openSidebar } = useUiContext();

  return (
    <Button
      className="sidebar-trigger"
      onClick={() => openSidebar("sidebar-navigation")}
    >
      <Image src={listIcon} />
    </Button>
  );
};

export default SidebarTrigger;
