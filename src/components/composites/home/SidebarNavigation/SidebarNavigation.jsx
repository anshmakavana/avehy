// SidebarNavigation.jsx
import NavigationDiscover from "../NavigationDiscover";
import NavigationHelpSettings from "../NavigationHelpSettings/NavigationHelpSettings";

const SidebarNavigation = () => {
  return (
    <div>
      <NavigationDiscover />
      <hr />
      <NavigationHelpSettings />
      <hr />
    </div>
  );
};

export default SidebarNavigation;
