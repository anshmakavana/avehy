import { Link } from "react-router-dom";
import "./NotFoundCard.css";
import Button from "@/components/primitives/Button";
import Image from "@/components/primitives/Image";
import infoIcon from "@/assets/icons/info_icon.png";

const NotFoundCard = () => {
  return (
    <div className="not-found-card">
      <div className="not-found-card_msg">
        <Image src={infoIcon} />
        <p>Continue shopping by clicking below button</p>
      </div>
      <Link to="/" className="not-found-card_continue-btn">
        Continue shopping
      </Link>
    </div>
  );
};

export default NotFoundCard;
