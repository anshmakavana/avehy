import "./NotFound.css";
import Logo from "@/components/composites/Logo";
import NotFoundCard from "../../../components/composites/NotFoundCard";

const NotFound = () => (
  <div className="not-found">
    <Logo className="logo-xl" alt="named-logo_black"/>
    <div className="not-found_card">
      <NotFoundCard />
    </div>
  </div>
);

export default NotFound;
