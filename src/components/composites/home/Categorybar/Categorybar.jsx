import SidebarTrigger from "../SidebarTrigger";
import CategorybarNavigation from "../CategorybarNavigation";

const Categorybar = () => {
  return (
    <div className="flex items-center gap-3 py-2">
      <SidebarTrigger />
      <CategorybarNavigation />
    </div>
  );
};

export default Categorybar;
