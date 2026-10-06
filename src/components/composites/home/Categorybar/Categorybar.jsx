import SidebarTrigger from "../SidebarTrigger";
import CategorybarNavigation from "../CategorybarNavigation";

const Categorybar = () => {
  return (
    <div className="max-w-5xl flex items-center gap-3 m-auto py-2">
      <SidebarTrigger />
      <CategorybarNavigation />
    </div>
  );
};

export default Categorybar;
