import { Link } from "react-router-dom";
import { navigationHelpSettingsData } from "@/constants/navigations";

const NavigationHelpSettings = () => {
  return (
    <div className="pt-4">
      <h4 className="font-bold pb-2 pl-4">Help & Settings</h4>
      <ul className="pb-2">
        {navigationHelpSettingsData.map((each) => (
          <li key={each.id} className="flex">
            <Link
              to={`/${each.id}`}
              className="grow py-2 pl-4 hover:bg-secondary"
            >
              {each.value}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationHelpSettings;
