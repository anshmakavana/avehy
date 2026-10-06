import Button from "../../../primitives/Button";
import Image from "../../../primitives/Image";
import locationIcon from "@/assets/icons/location_icon.svg";

const NavbarAddress = () => {
  return (
    <Button className="shrink-0 flex items-center gap-1 border border-border rounded-sm py-1 px-2 hover:bg-secondary hover:border-border">
      <p> 395010 </p>
      <Image src={locationIcon} />
    </Button>
  );
};

export default NavbarAddress;
