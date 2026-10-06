import Button from "@/components/primitives/Button";
import listIcon from "@/assets/icons/list_icon.svg";
import Image from "@/components/primitives/Image";
import { useUiContext } from "../../../../context/UiContext";

const SidebarTrigger = () => {
  const { openSidebar } = useUiContext();

  return (
    <Button
      className="shrink-0 bg-primary p-1 rounded-sm"
      onClick={() => openSidebar("sidebar-navigation")}
    >
      <Image src={listIcon}/>
    </Button>
  );
};

export default SidebarTrigger;
