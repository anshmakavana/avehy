import "./StoreProductControlMob.css";
import Button from "../../../primitives/Button";

const StoreProductControlMob = ({className}) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      <Button className="grow p-1 border-b border-border hover:border-primary">
        Filter
      </Button>
      <Button className="grow p-1 border-b border-border hover:border-primary">
        Sort By
      </Button>
    </div>
  );
};

export default StoreProductControlMob;
