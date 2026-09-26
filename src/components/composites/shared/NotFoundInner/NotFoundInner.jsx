import { Link } from "react-router-dom";
import "./NotFoundInner.css";
import Image from "@/components/primitives/Image";
import infoIcon from "@/assets/icons/info_icon.png";
import Logo from "../../Logo";

const NotFoundInner = () => {
  return (
    <div className="not-found-inner">
      <Logo className="logo-xl" alt="named-logo_black" />

      <div className="not-found-inner_card">
        <div className="not-found-inner_card_msg">
          <Image src={infoIcon} />
          <p>Continue shopping by clicking below button</p>
        </div>
        <Link to="/" className="not-found-inner_card_continue-btn">
          Continue shopping
        </Link>
      </div>
    </div>
  );
};

export default NotFoundInner;
