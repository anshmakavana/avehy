import Image from "../../../primitives/Image/Image";
import Button from "../../../primitives/Button/Button";
import chevronIcon from "@/assets/icons/chevron_icon.svg";

const NavigationBack = () => {
  return (
    <div className="flex items-center gap-2">
      <Button className="">
        <Image src={chevronIcon} className="transform rotate-90 scale-120"/>
      </Button>
      <h1 className="text-xl font-medium">Back</h1>
    </div>
  );
};

export default NavigationBack;
