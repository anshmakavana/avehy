import "./Categorybar.css";
import SidebarTrigger from "../SidebarTrigger";
import CategorybarNavigation from "../CategorybarNavigation";

const Categorybar = () => {
  return (
    <div className="categorybar">
      <SidebarTrigger />
      <CategorybarNavigation />
    </div>
  );
};

export default Categorybar;
